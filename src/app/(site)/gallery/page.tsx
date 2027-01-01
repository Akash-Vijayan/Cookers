import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import GalleryClient from './GalleryClient';
import BreadcrumbsJsonLd from '@/components/BreadcrumbsJsonLd';
import FaqSection from '@/components/FaqSection';
import AreasWeServe from '@/components/AreasWeServe';
import { pageMeta } from '@/lib/seo';
import { getEventPhotos } from '@/lib/gallery';
import { GALLERY_STOCK } from '@/lib/site-data.mjs';

export const metadata: Metadata = pageMeta({
  title: 'Wedding Catering Photo Gallery in Kanyakumari',
  description:
    'Photos from real DD Cookers events: wedding receptions, banquets, live cooking counters, and buffet setups across Kanyakumari. See our work.',
  path: '/gallery',
});

// Stock photos come from src/lib/site-data.mjs — no database needed.

export default async function GalleryPage() {
  const folderItems = await getEventPhotos();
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
