// Centralized SEO / structured-data helpers for DD Cookers.
// Single source of truth for business facts used in metadata + JSON-LD.

export const SITE_URL = 'https://ddcookers.com';
export const SITE_NAME = 'DD Cookers';

export const BUSINESS = {
  name: 'DD Cookers',
  legalName: 'DD Cookers',
  tagline:
    'Premium traditional catering and live cooking theater in Tirunelveli since 2008.',
  telephone: '+91 87542 57970',
  email: 'info@ddcookers.com',
  priceRange: '₹₹',
  currenciesAccepted: 'INR',
  paymentAccepted: 'Cash, UPI, Bank transfer',
  foundingDate: '2008',
  image: `${SITE_URL}/images/logo.png`,
  logo: `${SITE_URL}/images/logo.png`,
  // Verified address (matches contact page + existing CateringService schema)
  address: {
    streetAddress: '6/20, Chukkuparai Therivilai, Agastheeswaram',
    addressLocality: 'Kovalam',
    addressRegion: 'Tamil Nadu',
    postalCode: '629701',
    addressCountry: 'IN',
  },
  geo: {
    // Kovalam, Agastheeswaram, Tamil Nadu — approximate coordinates
    latitude: 8.0627,
    longitude: 77.5556,
  },
  areaServed: ['Tirunelveli', 'Kovalam', 'Nagercoil', 'Tamil Nadu'],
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

export function absoluteUrl(path: string = ''): string {
  if (!path) return SITE_URL;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}
