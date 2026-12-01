import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import {
  isAdmin,
  readJsonBody,
  badRequest,
  unauthorized,
  str,
  isNumberInRange,
  isSafeImageUrl,
} from '@/lib/apiGuard';
import { revalidateTag } from 'next/cache';

interface CreateMenuBody {
  name?: unknown;
  description?: unknown;
  price?: unknown;
  category?: unknown;
  dietaryTag?: unknown;
  imageUrl?: unknown;
  availability?: unknown;
}

export async function POST(req: Request) {
  try {
    if (!(await isAdmin())) return unauthorized();

    const parsed = await readJsonBody<CreateMenuBody>(req, 8192);
    if (parsed.response) return parsed.response;
    const body = parsed.body ?? {};

    const name = str(body.name, 120);
    const description = str(body.description, 1000);
    const category = str(body.category, 60);
    const dietaryTag = str(body.dietaryTag, 30);

    if (!name || !description || !category || !dietaryTag) {
      return badRequest(
        'Please fill in name, description, price, category, and dietary tag.'
      );
    }
    if (!isNumberInRange(body.price, 0, 1_000_000)) {
      return badRequest('Please provide a valid price.');
    }

    const imageUrl =
      typeof body.imageUrl === 'string' && body.imageUrl.trim()
        ? body.imageUrl.trim().slice(0, 500)
        : 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80';
    if (!isSafeImageUrl(imageUrl)) {
      return badRequest('Image must be a site path or an https URL.');
    }

    const newItem = await prisma.menuItem.create({
      data: {
        name,
        description,
        price: body.price as number,
        category,
        dietaryTag: dietaryTag.toUpperCase(),
        imageUrl,
        availability: body.availability !== undefined ? Boolean(body.availability) : true,
      },
    });

    revalidateTag('menu-items', 'max');

    return NextResponse.json({
      success: true,
      message: 'New dish created successfully.',
      menuItem: newItem,
    });
  } catch (error) {
    console.error('Create Menu Item API Error:', error);
    return NextResponse.json(
      { error: 'Failed to create menu item. Please try again.' },
      { status: 500 }
    );
  }
}
