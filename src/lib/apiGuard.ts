import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyJWT } from '@/lib/jwt';

/**
 * Shared API hardening helpers: rate limiting, capped body reads,
 * admin session checks and small input validators used by every route
 * under src/app/api.
 *
 * Rate-limit state is in-memory and per process, which matches the
 * single-process `next start` deployment used for this site. If the app
 * is ever scaled to multiple instances, swap this for a shared store
 * (Redis/Upstash) — the call sites stay the same.
 */

/* ------------------------------------------------------------------ */
/* Client identification                                               */
/* ------------------------------------------------------------------ */

/** First hop of x-forwarded-for (set by nginx/vercel/etc.), else x-real-ip. */
export function clientIp(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const real = req.headers.get('x-real-ip');
  if (real) return real.trim();
  return 'unknown';
}

/* ------------------------------------------------------------------ */
/* Rate limiting                                                       */
/* ------------------------------------------------------------------ */

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();
let lastSweep = Date.now();
const SWEEP_INTERVAL_MS = 60_000;

/**
 * Fixed-window counter. Returns `{ ok: false, retryAfter }` (seconds)
 * once `limit` requests with the same key landed inside `windowSec`.
 */
export function rateLimit(
  key: string,
  limit: number,
  windowSec: number
): { ok: true } | { ok: false; retryAfter: number } {
  const now = Date.now();

  // Drop expired buckets occasionally so the map cannot grow unbounded.
  if (now - lastSweep > SWEEP_INTERVAL_MS) {
    lastSweep = now;
    for (const [k, b] of buckets) {
      if (b.resetAt <= now) buckets.delete(k);
    }
  }

  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowSec * 1000 });
    return { ok: true };
  }
  if (bucket.count >= limit) {
    return { ok: false, retryAfter: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)) };
  }
  bucket.count += 1;
  return { ok: true };
}

export function tooManyRequests(retryAfter: number): NextResponse {
  return NextResponse.json(
    { error: 'Too many requests. Please wait a moment and try again.' },
    { status: 429, headers: { 'Retry-After': String(retryAfter) } }
  );
}

/* ------------------------------------------------------------------ */
/* Response helpers                                                    */
/* ------------------------------------------------------------------ */

export function unauthorized(): NextResponse {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}

export function badRequest(message: string): NextResponse {
  return NextResponse.json({ error: message }, { status: 400 });
}

export function forbidden(message: string): NextResponse {
  return NextResponse.json({ error: message }, { status: 403 });
}

function payloadTooLarge(): NextResponse {
  return NextResponse.json({ error: 'Request body too large.' }, { status: 413 });
}

/* ------------------------------------------------------------------ */
/* Body reading with a hard size cap                                   */
/* ------------------------------------------------------------------ */

type ParsedBody<T> =
  | { body: T; response?: undefined }
  | { body?: undefined; response: NextResponse };

/**
 * Reads and parses a JSON body while refusing anything larger than
 * `maxBytes` (checked against Content-Length and again while streaming,
 * so a chunked request cannot bypass the cap).
 */
export async function readJsonBody<T = Record<string, unknown>>(
  req: Request,
  maxBytes = 8192
): Promise<ParsedBody<T>> {
  const declared = Number(req.headers.get('content-length') ?? 0);
  if (Number.isFinite(declared) && declared > maxBytes) {
    return { response: payloadTooLarge() };
  }

  let text = '';
  try {
    const reader = req.body?.getReader();
    if (reader) {
      const decoder = new TextDecoder();
      let total = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        total += value.byteLength;
        if (total > maxBytes) {
          try {
            await reader.cancel();
          } catch {
            // stream already gone — nothing to do
          }
          return { response: payloadTooLarge() };
        }
        text += decoder.decode(value, { stream: true });
      }
      text += decoder.decode();
    } else {
      text = await req.text();
      if (text.length > maxBytes) return { response: payloadTooLarge() };
    }
  } catch {
    return { response: badRequest('Invalid request body.') };
  }

  try {
    return { body: JSON.parse(text) as T };
  } catch {
    return { response: badRequest('Invalid JSON payload.') };
  }
}

/* ------------------------------------------------------------------ */
/* Auth                                                                */
/* ------------------------------------------------------------------ */

export interface AuthPayload {
  id: string;
  email: string;
  name: string;
  role: string;
}

/** Reads the session cookie and verifies it. Null when absent/invalid. */
export async function getAuthUser(): Promise<AuthPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  if (!token) return null;
  return (await verifyJWT(token)) as AuthPayload | null;
}

/** True only for a valid session with the ADMIN role. */
export async function isAdmin(): Promise<boolean> {
  const user = await getAuthUser();
  return user?.role === 'ADMIN';
}

/* ------------------------------------------------------------------ */
/* Input validators                                                    */
/* ------------------------------------------------------------------ */

/** Trimmed non-empty string within `max` chars, or null when invalid. */
export function str(value: unknown, max: number): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > max) return null;
  return trimmed;
}

/** Like `str()` but empty input maps to null instead of failing. */
export function optionalStr(value: unknown, max: number): string | null {
  if (value === null || value === undefined || value === '') return null;
  return str(value, max);
}

export function isEmail(value: string): boolean {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/** Conservative phone shape: optional +, 8–15 digits with spaces/dashes. */
export function isPhone(value: string): boolean {
  return /^\+?[0-9][0-9\s-]{7,17}$/.test(value);
}

export function isDateString(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
}

/** Positive finite number inside [min, max]. */
export function isNumberInRange(value: unknown, min: number, max: number): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max;
}

/** Only real image references: same-origin paths or https URLs.
 *  Blocks javascript:/data: and other schemes in stored image fields. */
export function isSafeImageUrl(value: string): boolean {
  return value.startsWith('/') || value.startsWith('https://');
}
