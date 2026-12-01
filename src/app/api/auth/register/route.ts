import { NextResponse } from 'next/server';

/**
 * Registration is intentionally disabled: the site is guest-booking only
 * and customer accounts are not offered (see site requirements). The
 * endpoint stays in the tree so the flow can be re-enabled later behind
 * an explicit flag — until then it must never create users.
 */
export async function POST() {
  return NextResponse.json(
    { error: 'Registration is not available.' },
    { status: 403 }
  );
}
