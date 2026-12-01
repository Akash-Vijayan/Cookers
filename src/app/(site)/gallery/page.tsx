import React from 'react';
import type { Metadata } from 'next';
import fs from 'node:fs/promises';
import path from 'node:path';
import { cacheLife, cacheTag } from 'next/cache';
import { prisma } from '@/lib/db';
import GalleryClient from './GalleryClient';

export const metadata: Metadata = {
  title: "Our Past Events & Photo Gallery | DD Cookers Catering Tirunelveli",
  description:
    "Photos from DD Cookers past events — wedding receptions, banquets, live cooking counters, and buffet setups from real celebrations we have catered across Tirunelveli.",
  alternates: {
    canonical: "https://ddcookers.com/gallery",
  },
};

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);

interface GalleryPhoto {
  id: string;
  imageUrl: string;
  category: string;
  caption: string;
}

// Reads real event photos dropped into public/images/events/.
// Naming convention: "Category - Caption.jpg"
//   e.g. "Weddings - Reception at Palayamkottai.jpg"
// Files without " - " fall under the "Events" category using the file name as caption.
async function getFolderItems(): Promise<GalleryPhoto[]> {
  'use cache';
  // Short revalidate so photos dropped into public/images/events/ show up quickly.
  cacheLife('minutes');
  try {
    const dir = path.join(process.cwd(), 'public', 'images', 'events');
    const files = await fs.readdir(dir);
    return files
      .filter((file) => IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
      .sort((a, b) => a.localeCompare(b))
      .map((file, index) => {
        const base = file.slice(0, file.lastIndexOf('.')) || file;
        const separator = base.indexOf(' - ');
        const category = separator > 0 ? base.slice(0, separator).trim() : 'Events';
        const caption = separator > 0 ? base.slice(separator + 3).trim() : base;
        return {
          id: `event-${index}`,
          imageUrl: `/images/events/${encodeURIComponent(file)}`,
          category,
          caption,
        };
      });
  } catch {
    // Folder missing or unreadable — fall back to stock photos
    return [];
  }
}

async function getGalleryItems(): Promise<GalleryPhoto[]> {
  'use cache';
  cacheTag('gallery-items');
  cacheLife('days');
  try {
    return await prisma.galleryItem.findMany({
      orderBy: { createdAt: 'desc' },
      select: { id: true, imageUrl: true, category: true, caption: true },
    });
  } catch (error) {
    console.error('Fetch gallery items error:', error);
    return [];
  }
}

export default async function GalleryPage() {
  const folderItems = await getFolderItems();
  const stockItems = await getGalleryItems();

  return (
    <div className="bg-background min-h-screen">
      <GalleryClient folderItems={folderItems} stockItems={stockItems} />
    </div>
  );
}
