import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { isAdmin, readJsonBody, badRequest, unauthorized } from '@/lib/apiGuard';

// Same shapes the admin dashboard filters on (BookingsAdminClient).
const ALLOWED_STATUS = ['PENDING', 'APPROVED', 'REJECTED', 'COMPLETED'];

interface StatusBody {
  status?: unknown;
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!(await isAdmin())) return unauthorized();

    const { id } = await params;
    const parsed = await readJsonBody<StatusBody>(req, 1024);
    if (parsed.response) return parsed.response;

    const status =
      typeof parsed.body?.status === 'string' ? parsed.body.status.toUpperCase() : '';
    if (!ALLOWED_STATUS.includes(status)) {
      return badRequest('Invalid booking status.');
    }

    try {
      const updatedBooking = await prisma.booking.update({
        where: { id },
        data: { status },
      });
      return NextResponse.json({
        success: true,
        message: `Booking status updated to ${status}.`,
        booking: updatedBooking,
      });
    } catch (error) {
      // P2025 = record not found
      if ((error as { code?: string })?.code === 'P2025') {
        return NextResponse.json({ error: 'Booking not found.' }, { status: 404 });
      }
      throw error;
    }
  } catch (error) {
    console.error('Update Booking API Error:', error);
    return NextResponse.json({ error: 'Failed to update booking status.' }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!(await isAdmin())) return unauthorized();

    const { id } = await params;

    try {
      await prisma.booking.delete({
        where: { id },
      });
    } catch (error) {
      if ((error as { code?: string })?.code === 'P2025') {
        return NextResponse.json({ error: 'Booking not found.' }, { status: 404 });
      }
      throw error;
    }

    return NextResponse.json({
      success: true,
      message: 'Booking request deleted successfully.',
    });
  } catch (error) {
    console.error('Delete Booking API Error:', error);
    return NextResponse.json({ error: 'Failed to delete booking.' }, { status: 500 });
  }
}
