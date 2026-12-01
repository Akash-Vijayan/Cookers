import type { MetadataRoute } from 'next';
import { BUSINESS } from '@/lib/seo';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BUSINESS.name,
    short_name: BUSINESS.name,
    description: BUSINESS.tagline,
    start_url: '/',
    display: 'standalone',
    background_color: '#F6F4EF',
    theme_color: '#9D2932',
    icons: [
      {
        // 180x180 square icon: the browser fetches manifest icons during load,
        // so keep this file small (~5KB) instead of the 67KB source logo.
        src: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };
}
