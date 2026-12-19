import React from 'react';
import type { Metadata } from 'next';
import { cacheLife, cacheTag } from 'next/cache';
import { prisma } from '@/lib/db';
import Link from 'next/link';
import BookingWizard from './BookingWizard';
import FaqSection from '@/components/FaqSection';
import AreasWeServe from '@/components/AreasWeServe';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Online Catering Quote Calculator',
  description:
    'Book your event catering online with DD Cookers. Pick guest counts, dates, and packages, then send your quote request. Get a free quote today.',
  path: '/booking',
});

async function getBookingFormOptions() {
  'use cache';
  cacheTag('packages', 'services');
  // Build-time data: the Vercel runtime has no database, so a background
  // re-render would cache empty options. Refreshes on the next deploy.
  cacheLife({ revalidate: 315360000 });
  try {
    const packages = await prisma.package.findMany({
      orderBy: { price: 'asc' },
    });
    const services = await prisma.service.findMany({
      orderBy: { name: 'asc' },
    });
    return { packages, services };
  } catch (error) {
    console.error('Error fetching booking wizard options:', error);
    return { packages: [], services: [] };
  }
}

export default async function BookingPage() {
  const { packages, services } = await getBookingFormOptions();

  // No Suspense here: BookingWizard no longer reads useSearchParams, so it
  // prerenders fully — the h1 paints with the HTML instead of after hydration.
  return (
    <div className="bg-background min-h-screen pt-28 lg:pt-36">
      <BookingWizard packages={packages} services={services} />

      {/* Below-the-fold help content for guests who read before filling the form */}
      <div className="mx-auto max-w-4xl space-y-12 px-4 pb-24">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="space-y-4 rounded-3xl border border-border bg-card p-8">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              How online booking works
            </h2>
            <p className="text-sm leading-relaxed text-foreground/75">
              Fill the four steps above: your event type, guest count and date, food choices,
              and contact details. Our team checks the date, sends a free quote within 24
              hours, and confirms your booking after a short call. Prefer to talk first? See
              our <Link href="/packages" className="font-semibold text-brass hover:text-carmine transition">catering packages</Link> or{' '}
              <Link href="/contact" className="font-semibold text-brass hover:text-carmine transition">contact us</Link> directly.
            </p>
          </div>
          <div className="space-y-4 rounded-3xl border border-border bg-card p-8">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              Who books online
            </h2>
            <p className="text-sm leading-relaxed text-foreground/75">
              Families planning weddings and house warmings, companies arranging dinners and
              annual days, and hosts of birthdays and private parties all use this form. It
              takes about two minutes, and there is no payment online — you only pay after we
              confirm your event.
            </p>
          </div>
        </div>

        <AreasWeServe />

        <FaqSection
          faqs={[
            {
              question: 'Is the online quote free?',
              answer:
                'Yes. Sending a booking request costs nothing and does not lock you in. We send your price, and you confirm only when you are happy.',
            },
            {
              question: 'What happens after I send my request?',
              answer:
                'Our team calls you within 24 hours to confirm your date, menu choices, and final price. Your event is booked once you approve the quote.',
            },
            {
              question: 'Can I change my menu after booking?',
              answer:
                'Yes. You can change dishes, add or remove live counters, and adjust guest counts until a few days before your event. Just call or WhatsApp 918754257970.',
            },
          ]}
          heading="Booking questions"
          intro="Simple answers about our online catering quote form."
          id="booking-faq-heading"
        />
      </div>
    </div>
  );
}
