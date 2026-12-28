import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import fs from 'node:fs/promises';
import path from 'node:path';
import { cacheLife } from 'next/cache';
import GalleryClient from './GalleryClient';
import BreadcrumbsJsonLd from '@/components/BreadcrumbsJsonLd';
import FaqSection from '@/components/FaqSection';
import AreasWeServe from '@/components/AreasWeServe';
import { pageMeta } from '@/lib/seo';
import { GALLERY_STOCK } from '@/lib/site-data.mjs';

export const metadata: Metadata = pageMeta({
  title: 'Wedding Catering Photo Gallery in Kanyakumari',
  description:
    'Photos from real DD Cookers events: wedding receptions, banquets, live cooking counters, and buffet setups across Kanyakumari. See our work.',
  path: '/gallery',
});

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);

interface GalleryPhoto {
  id: string;
  imageUrl: string;
  category: string;
  caption: string;
}

// Reads real event photos dropped into public/images/events/.
// Naming convention: "Category - Caption.jpg"
//   e.g. "Weddings - Reception at Nagercoil.jpg"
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

// Stock photos come from src/lib/site-data.mjs — no database needed.

export default async function GalleryPage() {
  const folderItems = await getFolderItems();
  // Reversed to match the old database query (orderBy createdAt: 'desc') so
  // the photo order stays exactly as visitors currently see it.
  const stockItems = GALLERY_STOCK.slice().reverse();

  return (
    <div className="bg-background min-h-screen">
      <BreadcrumbsJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
        ]}
      />
      <GalleryClient folderItems={folderItems} stockItems={stockItems} />

      {/* Below-the-fold context: process, areas, FAQ */}
      <div className="mx-auto max-w-4xl space-y-12 px-4 pb-24">
        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-foreground">
            How we serve your event
          </h2>
          <p className="text-sm leading-relaxed text-foreground/75">
            Every photo above is from a real event we cooked for and served ourselves. We plan
            the menu with you, cook fresh on the day, set up the buffet or live counters,
            serve your guests in uniform, and clean up after the meal. Want the same at your
            event? See our <Link href="/packages" className="font-semibold text-brass hover:text-carmine transition">catering packages</Link> or
            check the full <Link href="/menu" className="font-semibold text-brass hover:text-carmine transition">catering menu</Link>.
          </p>
        </div>

        <AreasWeServe />

        <FaqSection
          faqs={[
            {
              question: 'Are these photos from real DD Cookers events?',
              answer:
                'Yes. They are from weddings, receptions, house warmings, and company events we have catered across Kanyakumari and nearby areas.',
            },
            {
              question: 'Can my event be photographed like these?',
              answer:
                'Yes. Tell us if you want photos of your setup, and our team will share them with you after the event.',
            },
            {
              question: 'How do I book DD Cookers for my event?',
              answer:
                'Call or WhatsApp 918508404151, or send your event details through our online booking form. We reply within 24 hours to confirm your booking.',
            },
          ]}
          heading="Gallery questions"
          intro="Answers about our event photos and booking."
          id="gallery-faq-heading"
        />
      </div>
    </div>
  );
}
