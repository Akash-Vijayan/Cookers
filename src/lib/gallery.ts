import fs from 'node:fs/promises';
import path from 'node:path';
import { cacheLife } from 'next/cache';

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);

export interface EventPhoto {
  id: string;
  imageUrl: string;
  category: string;
  caption: string;
}

/**
 * Reads real event photos dropped into public/images/events/.
 * Naming convention: "Category - Caption.jpg"
 *   e.g. "Weddings - Reception at Nagercoil.jpg"
 * Files without " - " fall under the "Events" category using the file name as caption.
 */
export async function getEventPhotos(): Promise<EventPhoto[]> {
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
    return [];
  }
}
