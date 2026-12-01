import { SignJWT, jwtVerify } from 'jose';

/**
 * Session signing key.
 *
 * There is deliberately NO hardcoded fallback secret: a guessable key
 * would let anyone forge an admin session cookie. Instead:
 *
 * - production: JWT_SECRET (32+ chars) must be set in the environment.
 *   Without it, signing throws and verification fails closed, so admin
 *   login and every admin API stay locked until the secret exists.
 * - development: an ephemeral per-process secret keeps `next dev` usable;
 *   sessions simply reset on each restart.
 */

const MIN_SECRET_LENGTH = 32;
let warned = false;
let ephemeralSecret: Uint8Array | null = null;

function getSecret(): Uint8Array | null {
  const secret = process.env.JWT_SECRET;
  if (secret && secret.length >= MIN_SECRET_LENGTH) {
    return new TextEncoder().encode(secret);
  }

  if (process.env.NODE_ENV !== 'production') {
    if (!warned) {
      warned = true;
      console.warn(
        '[jwt] JWT_SECRET is not set — using an ephemeral dev-only secret (sessions reset on restart). Set JWT_SECRET to 32+ characters before deploying.'
      );
    }
    if (!ephemeralSecret) {
      ephemeralSecret = crypto.getRandomValues(new Uint8Array(64));
    }
    return ephemeralSecret;
  }

  if (!warned) {
    warned = true;
    console.error(
      '[jwt] JWT_SECRET is missing or shorter than 32 characters. Admin login and all admin APIs are disabled until a strong secret is configured.'
    );
  }
  return null;
}

export async function signJWT(payload: { id: string; email: string; name: string; role: string }) {
  const secret = getSecret();
  if (!secret) {
    throw new Error('JWT_SECRET is not configured');
  }
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('24h')
    .sign(secret);
}

export async function verifyJWT(token: string) {
  const secret = getSecret();
  if (!secret) return null; // fail closed in production without a secret
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload as { id: string; email: string; name: string; role: string };
  } catch {
    return null;
  }
}
