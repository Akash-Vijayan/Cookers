import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import {
  getAuthUser,
  rateLimit,
  tooManyRequests,
  readJsonBody,
  badRequest,
  clientIp,
  str,
  optionalStr,
  isEmail,
  isPhone,
  isDateString,
  isNumberInRange,
} from '@/lib/apiGuard';

interface BookingBody {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  eventType?: unknown;
  date?: unknown;
  time?: unknown;
  venue?: unknown;
  guestCount?: unknown;
  packageId?: unknown;
  estimatedPrice?: unknown;
  specialRequests?: unknown;
  optionalServices?: unknown;
}

export async function GET() {
  try {
    const payload = await getAuthUser();
    if (!payload || payload.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Admin sees all bookings (guest bookings have no linked user)
    const bookings = await prisma.booking.findMany({
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
        package: true,
      },
      orderBy: { date: 'asc' },
    });

    return NextResponse.json({ success: true, bookings });
  } catch (error) {
    console.error('Fetch Bookings API Error:', error);
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    // Guest submissions are public: cap how often one IP can file them.
    const ip = clientIp(req);
    const limit = rateLimit(`bookings:ip:${ip}`, 10, 60 * 60);
    if (!limit.ok) return tooManyRequests(limit.retryAfter);

    const parsed = await readJsonBody<BookingBody>(req, 16 * 1024);
    if (parsed.response) return parsed.response;
    const body = parsed.body ?? {};

    const payload = await getAuthUser();

    // If the request comes from a logged-in user (e.g. admin), contact fields are optional.
    // Guests must provide name and a phone or email so we can reach them.
    const isGuest = !payload;
    const contactName = str(body.name, 100) ?? (isGuest ? null : payload!.name);
    const contactPhone = optionalStr(body.phone, 20);
    const contactEmailRaw = optionalStr(body.email, 254);
    const contactEmail = contactEmailRaw ?? (isGuest ? null : payload!.email);

    if (isGuest && (!contactName || (!contactPhone && !contactEmail))) {
      return badRequest(
        'Please provide your name and a phone number or email so we can contact you.'
      );
    }
    if (contactPhone && !isPhone(contactPhone)) {
      return badRequest('Please provide a valid phone number.');
    }
    if (contactEmail && !isEmail(contactEmail)) {
      return badRequest('Please provide a valid email address.');
    }

    // Basic Validations
    const eventType = str(body.eventType, 100);
    const date = typeof body.date === 'string' ? body.date : '';
    const time = str(body.time, 20);
    const venue = str(body.venue, 300);
    const specialRequests = optionalStr(body.specialRequests, 2000);
    const optionalServices = optionalStr(body.optionalServices, 1000);
    const packageId = optionalStr(body.packageId, 40);

    if (!eventType || !date || !time || !venue) {
      return badRequest('Please fill in all required booking fields.');
    }
    if (!isDateString(date)) {
      return badRequest('Please provide a valid event date.');
    }
    if (!/^\d{1,2}:\d{2}\s?(AM|PM)?$/i.test(time) && !/^\d{2}:\d{2}$/.test(time)) {
      return badRequest('Please provide a valid event time.');
    }

    const guestCount =
      typeof body.guestCount === 'string'
        ? Number.parseInt(body.guestCount, 10)
        : typeof body.guestCount === 'number'
          ? Math.trunc(body.guestCount)
          : NaN;
    if (!Number.isInteger(guestCount) || guestCount <= 0 || guestCount > 100_000) {
      return badRequest('Guest count must be between 1 and 100000.');
    }

    if (!isNumberInRange(body.estimatedPrice, 0, 100_000_000)) {
      return badRequest('Please provide a valid estimated price.');
    }

    // Optional package reference must look like an id and actually exist,
    // otherwise Prisma would throw on the relation (500) or store a dangling id.
    if (packageId) {
      if (!/^[0-9a-f-]{36}$/i.test(packageId)) {
        return badRequest('Invalid package reference.');
      }
      const pkg = await prisma.package.findUnique({ where: { id: packageId } });
      if (!pkg) return badRequest('Unknown package reference.');
    }

    // For guest bookings, prepend contact details to the booking notes so the
    // team can reach the customer without an account on file.
    const contactNote = isGuest
      ? [
          `Contact: ${contactName}`,
          contactPhone ? `Phone: ${contactPhone}` : null,
          contactEmail ? `Email: ${contactEmail}` : null,
        ]
          .filter(Boolean)
          .join(' | ')
      : null;

    const bookingNotes = [contactNote, specialRequests].filter(Boolean).join(' — ') || null;

    // Create Booking
    const newBooking = await prisma.booking.create({
      data: {
        userId: payload?.id ?? null,
        eventType,
        date,
        time,
        venue,
        guestCount,
        packageId: packageId || null,
        estimatedPrice: body.estimatedPrice as number,
        specialRequests: bookingNotes,
        optionalServices: optionalServices || null,
        status: 'PENDING', // Default state
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Booking request submitted successfully.',
      booking: newBooking,
    });
  } catch (error) {
    console.error('Create Booking API Error:', error);
    return NextResponse.json(
      { error: 'Failed to create booking. Please try again.' },
      { status: 500 }
    );
  }
}
