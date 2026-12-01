import React from 'react';
import type { Metadata } from 'next';
import { cacheLife, cacheTag } from 'next/cache';
import { prisma } from '@/lib/db';
import BookingWizard from './BookingWizard';

export const metadata: Metadata = {
  title: "Online Event Booking & Catering Calculator | DD Cookers Tirunelveli",
  description: "Book your event catering online with DD Cookers. Interactive wizard to select guest counts, event dates, packages, live counters, and instantly submit quote requests.",
  alternates: {
    canonical: "https://ddcookers.com/booking",
  },
};

async function getBookingFormOptions() {
  'use cache';
  cacheTag('packages', 'services');
  cacheLife('days');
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
    </div>
  );
}
