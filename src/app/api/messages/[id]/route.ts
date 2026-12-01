import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { isAdmin, readJsonBody, badRequest, unauthorized } from '@/lib/apiGuard';

// Same shapes the admin dashboard filters on (MessagesAdminClient).
const ALLOWED_STATUS = ['UNREAD', 'RESOLVED'];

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
      return badRequest('Invalid message status.');
    }

    try {
      const updatedMessage = await prisma.contactMessage.update({
        where: { id },
        data: { status },
      });
      return NextResponse.json({
        success: true,
        message: `Message status updated to ${status}.`,
        contactMessage: updatedMessage,
      });
    } catch (error) {
      if ((error as { code?: string })?.code === 'P2025') {
        return NextResponse.json({ error: 'Message not found.' }, { status: 404 });
      }
      throw error;
    }
  } catch (error) {
    console.error('Update Message API Error:', error);
    return NextResponse.json({ error: 'Failed to update message status.' }, { status: 500 });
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
      await prisma.contactMessage.delete({
        where: { id },
      });
    } catch (error) {
      if ((error as { code?: string })?.code === 'P2025') {
        return NextResponse.json({ error: 'Message not found.' }, { status: 404 });
      }
      throw error;
    }

    return NextResponse.json({
      success: true,
      message: 'Message deleted successfully.',
    });
  } catch (error) {
    console.error('Delete Message API Error:', error);
    return NextResponse.json({ error: 'Failed to delete message.' }, { status: 500 });
  }
}
