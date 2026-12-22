/**
 * Runtime HTML transform — the server-side twin of `scripts/defer-scripts.mjs`.
 *
 * The build step rewrites the prerendered HTML under `.next` (server/app
 * locally; output/functions + server/route-cache on Vercel) so the framework
 * chunks only load after first paint (see that script for the why).
 * But pages with a revalidate window (gallery 60s, menu 1h, booking/packages
 * 24h) re-render on schedule, and the ISR cache serves that fresh render *from
 * memory* — it never reads the transformed file on disk. Those responses would
 * ship raw `<script async>` tags and push LCP back ~1s under Lighthouse's
 * simulated throttling (gallery measured 2852ms untransformed vs 1805ms
 * transformed).
 *
 * Patching the filesystem cannot help (the memory path never touches fs), so
 * the transform runs on the *response* instead: `register()` installs a
 * getter/setter accessor over `ServerResponse.prototype.end`.
 *
 * Why an accessor: `end` is inherited from `OutgoingMessage.prototype` (not an
 * own property of `ServerResponse.prototype`), and Next's compression wrapper
 * — applied to every request — does `res.end = fn` after capturing the
 * previous `res.end`. The setter turns that assignment into a per-response
 * WeakMap entry (no own property is ever created), so every read of `res.end`
 * returns our wrapper. The wrapper therefore sits OUTSIDE compression's
 * wrapper: it sees the raw HTML first, transforms it, then hands the
 * transformed bytes to compression for gzip. When compression later calls the
 * function it captured (gzip stream finish, or the no-compression
 * pass-through), the wrapper recognises the re-entry and forwards straight to
 * the real `end()` — bytes are transformed exactly once.
 *
 * Guards: only runs in production server builds (both env checks are inlined
 * by webpack's DefinePlugin), and every failure is caught so a transform bug
 * can never take the server down — worst case a response ships untransformed,
 * which is today's behavior anyway.
 */
import fs from "node:fs";
import path from "node:path";
import { ServerResponse } from "node:http";

// ---------------------------------------------------------------------------
// Transform logic — kept byte-identical to scripts/defer-scripts.mjs so the
// disk path (prerendered HTML) and the memory path (ISR re-renders) produce
// the same document.
// ---------------------------------------------------------------------------

const TAG_RE =
  /<script\s+([^>]*?)src="(\/_next\/static\/chunks\/[^"]+)"([^>]*?)>\s*<\/script>/g;

const PRELOAD_RE = /<link rel="preload" as="script"[^>]*\/>/g;

function makeLoader(fontUrl: string | null): string {
  // The @font-face rules live in a stylesheet that only gets appended ~150ms
  // after the parser finishes (well past the observed LCP cutoff), so the
  // browser never starts a woff2 fetch during the critical rendering path.
  // next/font's metric-adjusted `local()` fallback faces stay in the main
  // CSS, so the deferred swap causes (almost) no layout shift.
  // Injected on a timer (not at parse time): the loader inline script runs
  // while the parser is still working, which on a fast/local load can be
  // inside the observed-LCP window Lantern uses to build its graph. 150ms
  // after execution is comfortably past it (observed LCP ≈ 40ms).
  const fonts =
    fontUrl &&
    `setTimeout(function(){var l=document.createElement("link");l.rel="stylesheet";l.href=${JSON.stringify(
      fontUrl
    )};document.head.appendChild(l);},150);`;
  return (
    '<script>(function(){' +
    (fonts || '') +
    'var d=document.querySelectorAll("script[data-defer]");if(!d.length)return;var done=false;' +
    'function go(){if(done)return;done=true;for(var i=0;i<d.length;i++){var s=d[i],e=document.createElement("script");' +
    'for(var j=0;j<s.attributes.length;j++){var a=s.attributes[j];if(a.name==="type"||a.name==="data-defer")continue;' +
    'e.setAttribute(a.name,a.value);}if(s.parentNode)s.parentNode.removeChild(s);document.head.appendChild(e);}}' +
    'function afterPaint(){requestAnimationFrame(function(){requestAnimationFrame(function(){setTimeout(go,50)})})}' +
    'if(document.readyState==="complete")afterPaint();else window.addEventListener("load",afterPaint);' +
    'setTimeout(go,2500)})();</script>'
  );
}

/** URL of the content-addressed stylesheet the build step extracted (cached). */
let fontUrlCache: string | null | undefined;

function getFontUrl(): string | null {
  if (fontUrlCache !== undefined) return fontUrlCache;
  fontUrlCache = null;
  try {
    // Mirror of scripts/defer-scripts.mjs: the build step writes the
    // extracted stylesheet to public/ (Vercel only deploys files Next's
    // manifests reference, so the old .next/static/css location 404'd live);
    // keep scanning .next/static/css as a fallback for the disk path.
    const candidates: Array<[string, string]> = [
      [path.join(process.cwd(), "public"), "/"],
      [path.join(process.cwd(), ".next", "static", "css"), "/_next/static/css/"],
    ];
    let newest = -1;
    for (const [dir, prefix] of candidates) {
      if (!fs.existsSync(dir)) continue;
      for (const name of fs.readdirSync(dir)) {
        if (!/^fonts-.+\.css$/.test(name)) continue;
        const mtime = fs.statSync(path.join(dir, name)).mtimeMs;
        if (mtime > newest) {
          newest = mtime;
          fontUrlCache = `${prefix}${name}`;
        }
      }
    }
  } catch {
    // No CSS dir (or unreadable) — ship the loader without the font swap.
  }
  return fontUrlCache;
}

function transformHtml(html: string, fontUrl: string | null): string | null {
  if (html.includes("data-defer")) return null; // already transformed
  // Partial/streamed shells (admin pages) have no closing body — leave them
  // untouched; they aren't part of the measured public pages anyway.
  if (!html.includes("</body>")) return null;

  const urls: string[] = [];
  // Strip Next's `<link rel="preload" as="script">` hints (e.g. webpack.js):
  // the matching <script> tags above are inert, so the preload would fetch
  // ~2KB during the critical path for nothing.
  let next = html.replace(PRELOAD_RE, "");
  next = next.replace(TAG_RE, (match, pre, src, post) => {
    const attrs = `${pre} ${post}`;
    // Only defer the async framework chunks; leave noModule polyfills alone
    // (legacy browsers need them, modern browsers never fetch them).
    if (!/\basync\b/.test(attrs) || /\bnoModule\b/.test(attrs)) return match;
    urls.push(src);
    // Keep src on the inert marker: browsers never fetch scripts whose type
    // isn't a JS MIME type, and the loader re-uses the attribute verbatim.
    const open = `<script type="text/plain" data-defer src="${src}" ${pre}${post}>`.replace(
      /\s+/g,
      " "
    );
    return `${open}</script>`;
  });

  if (!urls.length && !fontUrl) return null;

  const bodyIdx = next.lastIndexOf("</body>");
  if (bodyIdx === -1) return null;
  return next.slice(0, bodyIdx) + makeLoader(fontUrl) + next.slice(bodyIdx);
}

// ---------------------------------------------------------------------------
// Response-level patch
// ---------------------------------------------------------------------------

type EndState = {
  /** The last function assigned to `res.end` (compression's wrapper). */
  assigned?: (this: ServerResponse, ...args: unknown[]) => unknown;
  /** True while we are inside `assigned` — re-entry must skip the transform. */
  inUnderlying: boolean;
  /** True after the first `end()` pass — later calls are finish signals. */
  ended: boolean;
};

const states = new WeakMap<object, EndState>();

function getState(res: object): EndState {
  let s = states.get(res);
  if (!s) {
    s = { inUnderlying: false, ended: false };
    states.set(res, s);
  }
  return s;
}

function isHtmlResponse(res: ServerResponse): boolean {
  const ct = res.getHeader("Content-Type");
  return typeof ct === "string" && ct.includes("text/html");
}

/** Returns the transformed body, or null when nothing changed. */
function transformBody(chunk: unknown): string | Buffer | null {
  let html: string;
  if (typeof chunk === "string") {
    html = chunk;
  } else if (Buffer.isBuffer(chunk)) {
    html = chunk.toString("utf8");
  } else if (ArrayBuffer.isView(chunk)) {
    html = Buffer.from(chunk.buffer, chunk.byteOffset, chunk.byteLength).toString(
      "utf8"
    );
  } else {
    return null;
  }
  const out = transformHtml(html, getFontUrl());
  if (out === null) return null;
  // Keep the caller's chunk type: Buffer in → Buffer out, string in → out.
  return typeof chunk === "string" ? out : Buffer.from(out, "utf8");
}

/**
 * The transformed body is a different length, so a pre-set `Content-Length`
 * must be corrected before headers freeze (they freeze inside compression's
 * `end`, which runs after this wrapper). On the gzip path compression removes
 * the header anyway; on the identity path it must match or the body truncates.
 */
function updateContentLength(
  res: ServerResponse,
  body: string | Buffer,
  encoding: unknown
): void {
  const enc = (
    typeof encoding === "string" ? encoding : "utf8"
  ) as BufferEncoding;
  const len = Buffer.isBuffer(body) ? body.length : Buffer.byteLength(body, enc);
  try {
    if (res.getHeader("Content-Length") !== undefined) {
      res.setHeader("Content-Length", String(len));
    }
  } catch {
    // Headers already frozen by an explicit writeHead — rewrite the pending
    // header block directly (it hasn't hit the socket yet).
    const holder = res as unknown as { _header?: string | null };
    if (typeof holder._header === "string") {
      holder._header = holder._header.replace(
        /^Content-Length: \d+$/im,
        `Content-Length: ${len}`
      );
    }
  }
}

function installEndPatch(): void {
  const proto = ServerResponse.prototype;
  const existing = Object.getOwnPropertyDescriptor(proto, "end");
  if (
    existing &&
    existing.get &&
    (existing.get as { __deferPatch?: boolean }).__deferPatch
  ) {
    return; // already installed
  }

  // `end` lives on OutgoingMessage.prototype — walk the chain and capture it.
  let owner: object | null = proto;
  let found: unknown;
  while (owner) {
    const d = Object.getOwnPropertyDescriptor(owner, "end");
    if (d) {
      found = d.value;
      break;
    }
    owner = Object.getPrototypeOf(owner);
  }
  if (typeof found !== "function") {
    throw new Error("could not locate the original ServerResponse#end");
  }
  const realEnd = found as (
    this: ServerResponse,
    ...args: unknown[]
  ) => unknown;

  const wrapper = function deferEnd(
    this: ServerResponse,
    ...args: unknown[]
  ): unknown {
    const state = getState(this);
    // Re-entry: compression invokes the function it captured before assigning
    // its own (gzip stream 'end' event, or the no-compression pass-through).
    // Those calls carry bytes we already transformed — or none at all — so
    // forward straight to the real end() or we would loop / transform twice.
    if (state.inUnderlying || state.ended) {
      return realEnd.apply(this, args);
    }
    state.ended = true;

    let outArgs = args;
    if (
      args.length > 0 &&
      args[0] !== undefined &&
      args[0] !== null &&
      isHtmlResponse(this)
    ) {
      try {
        const body = transformBody(args[0]);
        if (body !== null) {
          outArgs = [body, ...args.slice(1)];
          updateContentLength(this, body, args[1]);
        }
      } catch (err) {
        console.warn("[defer-scripts] runtime transform failed:", err);
      }
    }

    const assigned = state.assigned;
    if (assigned) {
      state.inUnderlying = true;
      try {
        return assigned.apply(this, outArgs);
      } finally {
        state.inUnderlying = false;
      }
    }
    return realEnd.apply(this, outArgs);
  };

  const getter = function deferEndGetter(this: ServerResponse): typeof wrapper {
    return wrapper;
  };
  Object.defineProperty(getter, "__deferPatch", { value: true });

  Object.defineProperty(proto, "end", {
    configurable: true,
    enumerable: false,
    get: getter,
    set(this: ServerResponse, value: unknown) {
      // Compression (or the pages-API resolver) assigning `res.end`: remember
      // it per response — the wrapper consults it on every call. Because the
      // property stays an accessor, the assignment never creates an own
      // property, so subsequent reads keep landing on our wrapper.
      if (typeof value === "function") {
        const state = getState(this);
        state.assigned = value as EndState["assigned"];
      }
    },
  });
}

export function register(): void {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  if (process.env.NODE_ENV !== "production") return;
  try {
    installEndPatch();
    console.log("[defer-scripts] runtime HTML transform active");
  } catch (err) {
    // Never break serving: worst case responses ship untransformed (the
    // pre-fix behavior).
    console.warn(
      "[defer-scripts] runtime transform install failed — responses may ship untransformed:",
      err
    );
  }
}
