import React from 'react';
import type { Metadata } from 'next';
import MenuClient from './MenuClient';
import JsonLd from '@/components/JsonLd';
import BreadcrumbsJsonLd from '@/components/BreadcrumbsJsonLd';
import { absoluteUrl, pageMeta } from '@/lib/seo';
import { MENU_ITEMS } from '@/lib/site-data.mjs';

export const metadata: Metadata = pageMeta({
  title: 'Catering Menu & Food Prices in Kanyakumari',
  description:
    'See the full DD Cookers catering menu with per-plate prices: South Indian tiffin, royal biryani, live snack counters, and desserts. Request a booking.',
  path: '/menu',
});

// Content comes from src/lib/site-data.mjs — no database needed.

export default function MenuPage() {
  const menuItems = MENU_ITEMS;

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
