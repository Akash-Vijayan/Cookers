import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import {
  isAdmin,
  readJsonBody,
  badRequest,
  unauthorized,
  str,
  optionalStr,
  isNumberInRange,
  isSafeImageUrl,
} from '@/lib/apiGuard';
import { revalidateTag } from 'next/cache';

interface UpdateMenuBody {
  name?: unknown;
  description?: unknown;
  price?: unknown;
  category?: unknown;
  dietaryTag?: unknown;
  imageUrl?: unknown;
  availability?: unknown;
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!(await isAdmin())) return unauthorized();

    const { id } = await params;
    const parsed = await readJsonBody<UpdateMenuBody>(req, 8192);
    if (parsed.response) return parsed.response;
    const body = parsed.body ?? {};

    // Dynamically build update data — only known, validated fields.
    const updateData: Record<string, unknown> = {};

    if (body.name !== undefined) {
      const name = str(body.name, 120);
      if (!name) return badRequest('Invalid item name.');
      updateData.name = name;
    }
    if (body.description !== undefined) {
      const description = str(body.description, 1000);
      if (!description) return badRequest('Invalid item description.');
      updateData.description = description;
    }
    if (body.price !== undefined) {
      const price =
        typeof body.price === 'string' ? Number.parseFloat(body.price) : body.price;
      if (!isNumberInRange(price, 0, 1_000_000)) return badRequest('Invalid price.');
      updateData.price = price;
    }
    if (body.category !== undefined) {
      const category = str(body.category, 60);
      if (!category) return badRequest('Invalid category.');
      updateData.category = category;
    }
    if (body.dietaryTag !== undefined) {
      const dietaryTag = str(body.dietaryTag, 30);
      if (!dietaryTag) return badRequest('Invalid dietary tag.');
      updateData.dietaryTag = dietaryTag.toUpperCase();
    }
    if (body.imageUrl !== undefined) {
      const imageUrl = optionalStr(body.imageUrl, 500);
      if (imageUrl !== null && !isSafeImageUrl(imageUrl)) {
        return badRequest('Image must be a site path or an https URL.');
      }
      updateData.imageUrl = imageUrl;
    }
    if (body.availability !== undefined) {
      updateData.availability = Boolean(body.availability);
    }

    if (Object.keys(updateData).length === 0) {
      return badRequest('No valid fields to update.');
    }

    try {
      const updatedItem = await prisma.menuItem.update({
        where: { id },
        data: updateData,
      });
      revalidateTag('menu-items', 'max');
      return NextResponse.json({
        success: true,
        message: 'Menu item updated successfully.',
        menuItem: updatedItem,
      });
    } catch (error) {
      if ((error as { code?: string })?.code === 'P2025') {
        return NextResponse.json({ error: 'Menu item not found.' }, { status: 404 });
      }
      throw error;
    }
  } catch (error) {
    console.error('Update Menu Item API Error:', error);
    return NextResponse.json({ error: 'Failed to update menu item.' }, { status: 500 });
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
      await prisma.menuItem.delete({
        where: { id },
      });
    } catch (error) {
      if ((error as { code?: string })?.code === 'P2025') {
        return NextResponse.json({ error: 'Menu item not found.' }, { status: 404 });
      }
      throw error;
    }

    revalidateTag('menu-items', 'max');

    return NextResponse.json({
      success: true,
      message: 'Menu item deleted successfully.',
    });
  } catch (error) {
    console.error('Delete Menu Item API Error:', error);
    return NextResponse.json({ error: 'Failed to delete menu item.' }, { status: 500 });
  }
}
