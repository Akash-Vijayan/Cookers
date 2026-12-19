import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // /admin/ stays blocked while ADMIN_UI_ENABLED is false (the login
      // page also carries a noindex safeguard, but Google cannot see a
      // noindex on a path it is told not to crawl).
      disallow: ['/admin/', '/api/'],
    },
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
