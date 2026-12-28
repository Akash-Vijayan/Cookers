// Centralized SEO / structured-data helpers for DD Cookers.
// Single source of truth for business facts used in metadata + JSON-LD.

import type { Metadata } from 'next';

// FINAL_DOMAIN — single source of truth for the production origin.
// Every canonical, OG/Twitter URL, sitemap and JSON-LD @id derives from this.
// MUST be the www host: the site serves on www and all other host variants
// (http/https, apex) 308-redirect to https://www.ddcookers.com — canonicals,
// sitemap <loc> and schema @ids must match the URL that actually returns 200
// or Google sees conflicting canonical/redirect signals.
export const SITE_URL = 'https://www.ddcookers.com';
export const SITE_NAME = 'DD Cookers';

// Appended by the layout title template (`%s | DD Cookers`).
export const BRAND = 'DD Cookers';

// Site-wide default social share image (1200x630). See public/images/og-default.jpg.
export const OG_IMAGE_PATH = '/images/og-default.jpg';

export const BUSINESS = {
  name: 'DD Cookers',
  legalName: 'DD Cookers',
  tagline:
    'Traditional catering and live cooking counters in Kanyakumari since 2010.',
  telephone: '+91 85084 04151',
  email: 'ddcookers@gmail.com',
  priceRange: '₹₹',
  currenciesAccepted: 'INR',
  paymentAccepted: 'Cash, UPI, Bank transfer',
  foundingDate: '2010',
  image: `${SITE_URL}/images/logo.png`,
  logo: `${SITE_URL}/images/logo.png`,
  // Verified address (matches contact page + existing CateringService schema)
  address: {
    streetAddress: '6/20, Chukkuparai Therivilai, Yezhusattupathu',
    addressLocality: 'Kanyakumari',
    addressRegion: 'Tamil Nadu',
    postalCode: '629702',
    addressCountry: 'IN',
  },
  geo: {
    // Business coordinates as listed on the Google Maps listing for
    // 6/20, Chukkuparai Therivilai (replaces the earlier town-level
    // approximation so schema matches the profile Google already has).
    latitude: 8.095458,
    longitude: 77.529238,
  },
  // Matches the visible "Areas we serve" copy on the site. Marthandam,
  // Thuckalay and Colachel are Kanyakumari district towns — covered by the
  // site's existing "all of Kanyakumari district" service claim.
  areaServed: ['Kanyakumari', 'Nagercoil', 'Marthandam', 'Thuckalay', 'Colachel', 'Kovalam', 'Tamil Nadu'],
  // Matches the "Operating Hours" card on the contact page (Mon–Sun, 09:00–22:00)
  openingHours: 'Mo-Su 09:00-22:00',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '09:00',
      closes: '22:00',
    },
  ],
} as const;

// Builds an absolute URL from a path. "/" and "" both return the bare origin
// (no trailing slash) so the home canonical never differs from SITE_URL.
export function absoluteUrl(path: string = ''): string {
  if (!path || path === '/') return SITE_URL;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

interface PageMetaInput {
  /** Page title WITHOUT the brand — the layout template appends " | DD Cookers". */
  title: string;
  description: string;
  /** Route path, e.g. "/" or "/menu". */
  path: string;
  /** Optional override for the share image (site-relative or absolute URL). */
  image?: string;
}

/**
 * Complete Metadata object for a page: title (brand appended by template),
 * description, canonical, and FULL openGraph + twitter blocks.
 *
 * Next.js replaces the whole `openGraph`/`twitter` object when a page defines
 * one — so always return every field via this helper, never a partial object.
 */
export function pageMeta({ title, description, path, image }: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const socialTitle = `${title} | ${BRAND}`;
  const imageUrl = image ?? absoluteUrl(OG_IMAGE_PATH);

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: imageUrl,
          // Only the known 1200x630 default carries dimensions; a custom
          // override must not claim width/height it may not have.
          ...(image ? {} : { width: 1200, height: 630 }),
          alt: socialTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [imageUrl],
    },
  };
}
