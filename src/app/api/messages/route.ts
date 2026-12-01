import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import {
  isAdmin,
  rateLimit,
  tooManyRequests,
  readJsonBody,
  badRequest,
  clientIp,
  str,
  isEmail,
} from '@/lib/apiGuard';

interface MessageBody {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

export async function GET() {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ success: true, messages });
  } catch (error) {
    console.error('Fetch Messages API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch messages.' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    // Public contact form: cap submissions per IP to stop DB flooding.
    const ip = clientIp(req);
    const limit = rateLimit(`messages:ip:${ip}`, 5, 10 * 60);
    if (!limit.ok) return tooManyRequests(limit.retryAfter);

    const parsed = await readJsonBody<MessageBody>(req, 4096);
    if (parsed.response) return parsed.response;
    const body = parsed.body ?? {};

    const name = str(body.name, 100);
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const message = str(body.message, 2000);

    if (!name || !email || !message) {
      return badRequest('Please enter your name, email, and message.');
    }
    if (!isEmail(email)) {
      return badRequest('Please enter a valid email address.');
    }

    const newMessage = await prisma.contactMessage.create({
      data: {
        name,
        email,
        message,
        status: 'UNREAD',
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Your message has been sent successfully.',
      contactMessage: newMessage,
    });
  } catch (error) {
    console.error('Create Message API Error:', error);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }
}
