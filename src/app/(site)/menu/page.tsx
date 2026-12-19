import React from 'react';
import type { Metadata } from 'next';
import { cacheLife, cacheTag } from 'next/cache';
import { prisma } from '@/lib/db';
import MenuClient from './MenuClient';
import JsonLd from '@/components/JsonLd';
import BreadcrumbsJsonLd from '@/components/BreadcrumbsJsonLd';
import { absoluteUrl, pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Catering Menu & Food Prices',
  description:
    'See the full DD Cookers catering menu with per-plate prices: South Indian tiffin, royal biryani, live snack counters, and desserts. Get a free quote.',
  path: '/menu',
});

// Tagged so the admin menu API can invalidate it with revalidateTag('menu-items').
async function getMenuItems() {
  'use cache';
  cacheTag('menu-items');
  // The SQLite database exists only during the build on Vercel (the runtime
  // has no database), so a background re-render would cache an empty menu.
  // Keep the baked data until the next deploy or an admin revalidateTag.
  cacheLife({ revalidate: 315360000 });
  try {
    return await prisma.menuItem.findMany({
      orderBy: { name: 'asc' },
      // Only the fields the client component and JSON-LD use — keeps the
      // RSC flight payload (and the prerendered HTML) lean.
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        category: true,
        availability: true,
        dietaryTag: true,
        imageUrl: true,
      },
    });
  } catch (error) {
    console.error('Fetch menu items error:', error);
    return [];
  }
}

export default async function MenuPage() {
  const menuItems = await getMenuItems();

  // Group items by category for a well-structured Menu schema
  const sections = menuItems.reduce<Record<string, typeof menuItems>>(
    (acc, item) => {
      (acc[item.category] ||= []).push(item);
      return acc;
    },
    {}
  );

  const menuJsonLd = {
    "@type": "Menu",
    "@id": `${absoluteUrl("/menu")}#menu`,
    name: "DD Cookers Catering Menu",
    inLanguage: "en-IN",
    hasMenuSection: Object.entries(sections).map(([category, items]) => ({
      "@type": "MenuSection",
      name: category,
      hasMenuItem: items.map((item) => ({
        "@type": "MenuItem",
        name: item.name,
        description: item.description,
        offers: {
          "@type": "Offer",
          price: item.price ?? undefined,
          priceCurrency: "INR",
        },
        suitableForDiet:
          item.dietaryTag === "VEG"
            ? { "@type": "RestrictedDiet", name: "Vegetarian Diet" }
            : item.dietaryTag === "VEGAN"
              ? { "@type": "RestrictedDiet", name: "Vegan Diet" }
              : undefined,
      })),
    })),
  };

  return (
    <div className="bg-background min-h-screen">
      {menuItems.length > 0 && <JsonLd data={menuJsonLd} />}
      <BreadcrumbsJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Menu', path: '/menu' },
        ]}
      />
      <MenuClient initialItems={menuItems} />
    </div>
  );
}
