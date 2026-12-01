import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import bcrypt from 'bcryptjs';
import { signJWT } from '@/lib/jwt';
import { cookies } from 'next/headers';
import {
  clientIp,
  rateLimit,
  tooManyRequests,
  readJsonBody,
  badRequest,
  isEmail,
} from '@/lib/apiGuard';

interface LoginBody {
  email?: unknown;
  password?: unknown;
}

export async function POST(req: Request) {
  try {
    const ip = clientIp(req);

    // Brute-force protection: cap attempts per IP and per target account.
    const ipLimit = rateLimit(`login:ip:${ip}`, 10, 15 * 60);
    if (!ipLimit.ok) return tooManyRequests(ipLimit.retryAfter);

    const parsed = await readJsonBody<LoginBody>(req, 2048);
    if (parsed.response) return parsed.response;

    const email =
      typeof parsed.body?.email === 'string' ? parsed.body.email.trim().toLowerCase() : '';
    const password = typeof parsed.body?.password === 'string' ? parsed.body.password : '';

    if (!email || !password || !isEmail(email) || password.length > 512) {
      return badRequest('Please provide both email and password.');
    }

    const emailLimit = rateLimit(`login:email:${email}`, 5, 15 * 60);
    if (!emailLimit.ok) return tooManyRequests(emailLimit.retryAfter);

    // Find user
    const user = await prisma.user.findUnique({
      where: { email },
    });

    // Same message for unknown user and wrong password (no user enumeration).
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid email or password.' },
        { status: 401 }
      );
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'Invalid email or password.' },
        { status: 401 }
      );
    }

    // Sign JWT token
    const token = await signJWT({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    // Set secure cookie
    const cookieStore = await cookies();
    cookieStore.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24, // 24 hours
    });

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Login API Error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}
