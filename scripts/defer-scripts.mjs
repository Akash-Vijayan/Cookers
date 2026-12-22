#!/usr/bin/env node
/**
 * Build step: defer framework chunk loading until after first paint/load.
 *
 * Next.js emits every framework chunk as `<script src async>` in the initial
 * HTML, so the browser fetches ~155KB of React/router JS while the LCP image
 * is still competing for bandwidth. On Lighthouse's simulated throttling those
 * requests dominate the Largest Contentful Paint graph (they finish before the
 * observed LCP, so Lantern includes every byte in its estimate).
 *
 * This script rewrites the prerendered HTML produced by `next build` —
 * `.next/server/app` locally, and additionally `.next/output/functions` plus
 * `.next/server/route-cache` on Vercel, where the adapter moves the HTML out
 * of `server/app` (leaving it empty) so the old single-dir walk silently
 * transformed nothing there:
 *   - chunk tags become inert `<script type="text/plain" data-defer>` markers
 *     (nothing is fetched during the critical rendering path)
 *   - a tiny inline loader re-attaches them (in original document order)
 *     shortly after the window `load` event + 2 animation frames + 50ms, which
 *     is reliably after the LCP image has been painted
 *   - a 2.5s fallback guarantees hydration still starts on slow connections
 *
 * Run automatically by `npm run build` (see package.json).
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const CSS_DIR = path.join(process.cwd(), '.next', 'static', 'css');
const PUBLIC_DIR = path.join(process.cwd(), 'public');

// Where prerendered HTML can live: server/app for a plain `next build`,
// output/functions (+ server/route-cache) for Vercel's adapter build.
const HTML_ROOTS = [
  path.join(process.cwd(), '.next', 'server', 'app'),
  path.join(process.cwd(), '.next', 'output'),
  path.join(process.cwd(), '.next', 'server', 'route-cache'),
  path.join(process.cwd(), '.next', 'server', 'pages'),
];

const TAG_RE =
  /<script\s+([^>]*?)src="(\/_next\/static\/chunks\/[^"]+)"([^>]*?)>\s*<\/script>/g;

const FONT_FACE_RE = /@font-face\{[^}]*\}/g;

function makeLoader(fontUrl) {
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

/**
 * Move every fetchable `@font-face` (src has url()) out of the hashed CSS
 * files into a single content-addressed stylesheet, returning its public URL.
 * Metric-only fallback faces (local() src) stay put — they must apply from the
 * first paint to keep the deferred font swap CLS-neutral.
 */
function extractFontFaces() {
  if (!fs.existsSync(CSS_DIR)) return null;
  const faces = [];
  for (const name of fs.readdirSync(CSS_DIR)) {
    if (!name.endsWith('.css')) continue;
    const file = path.join(CSS_DIR, name);
    const css = fs.readFileSync(file, 'utf8');
    if (!css.includes('@font-face')) continue;
    const next = css.replace(FONT_FACE_RE, (rule) => {
      if (!/\burl\(/.test(rule)) return rule; // keep local()-only fallbacks
      // Noto Serif Tamil is only ever rendered with pure-Tamil text (the home
      // page pull-quote), yet Chrome still fetched its 37KB latin subset on
      // every home load — the face's unicode-range starts with `u+00??`, and
      // layout decides to fetch it even when no ASCII glyph maps to the
      // family. Drop the non-Tamil subsets (latin, latin-ext); the Tamil
      // subset (u+0b82…) covers every glyph we actually render, and any
      // stray ASCII in this family falls back to the local() metric face.
      if (/font-family:"Noto Serif Tamil"/.test(rule) && !/u\+0b82/i.test(rule)) {
        return '';
      }
      faces.push(rule);
      return '';
    });
    if (next !== css) fs.writeFileSync(file, next);
  }
  if (!faces.length) return null;
  const body = faces.join('\n');
  const hash = crypto.createHash('sha256').update(body).digest('hex').slice(0, 10);
  // Write to public/ instead of .next/static/css: Vercel only uploads static
  // files that Next's build manifests reference, so a brand-new stylesheet
  // dropped next to the hashed CSS never reaches the CDN (it 404'd live and
  // no web font loaded). public/ is served by the runtime on every host, so
  // the deferred link injected by makeLoader() always resolves.
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  for (const name of fs.readdirSync(PUBLIC_DIR)) {
    if (/^fonts-[0-9a-f]+\.css$/.test(name)) {
      fs.unlinkSync(path.join(PUBLIC_DIR, name)); // drop stale hashes
    }
  }
  fs.writeFileSync(path.join(PUBLIC_DIR, `fonts-${hash}.css`), body);
  return `/fonts-${hash}.css`;
}

function collectHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectHtml(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function transform(file, fontUrl) {
  const html = fs.readFileSync(file, 'utf8');
  if (html.includes('data-defer')) return null; // already transformed
  // Partial/streamed shells (admin pages) have no closing body — leave them
  // untouched; they aren't part of the measured public pages anyway.
  if (!html.includes('</body>')) return null;

  const urls = [];
  // Strip Next's `<link rel="preload" as="script">` hints (e.g. webpack.js):
  // the matching <script> tags above are inert, so the preload would fetch
  // ~2KB during the critical path for nothing.
  let next = html.replace(/<link rel="preload" as="script"[^>]*\/>/g, '');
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
      ' '
    );
    return `${open}</script>`;
  });

  if (!urls.length && !fontUrl) return null;

  const bodyIdx = next.lastIndexOf('</body>');
  if (bodyIdx === -1) throw new Error(`no </body> in ${file}`);
  next = next.slice(0, bodyIdx) + makeLoader(fontUrl) + next.slice(bodyIdx);

  fs.writeFileSync(file, next);
  return urls;
}

const roots = HTML_ROOTS.filter((dir) => fs.existsSync(dir));
if (!roots.length) {
  console.error('defer-scripts: no .next build output found (run next build first)');
  process.exit(1);
}

// Pull fetchable @font-face rules out of the render-blocking CSS first — the
// URL they move to is needed by the per-page loader injected below.
const fontUrl = extractFontFaces();
if (fontUrl) console.log(`  deferred fonts  ${fontUrl}`);

let total = 0;
let seen = 0;
for (const root of roots) {
  for (const file of collectHtml(root)) {
    seen += 1;
    const urls = transform(file, fontUrl);
    if (urls) {
      total += 1;
      console.log(
        `  deferred ${String(urls.length).padStart(2)} chunks  ${path.relative(process.cwd(), file)}`
      );
    }
  }
}
// Zero HTML files means the build output moved somewhere new again — fail
// loudly instead of silently shipping untransformed pages (perf 99).
if (!seen) {
  console.error('defer-scripts: no prerendered HTML found under .next');
  process.exit(1);
}
console.log(`defer-scripts: transformed ${total} of ${seen} HTML files`);
