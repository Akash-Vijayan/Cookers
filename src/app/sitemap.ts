import type { MetadataRoute } from 'next';
import { cacheLife } from 'next/cache';
import { absoluteUrl } from '@/lib/seo';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  'use cache';
  // Regenerated daily so `lastModified` stays fresh without running per request.
  cacheLife('days');

  const currentDate = new Date().toISOString();

  // The 11 public pages only — /admin and /api must never appear here.
  const routes = [
    '',
    '/about',
    '/services',
    '/services/catering',
    '/services/cooking',
    '/services/stall',
    '/menu',
    '/gallery',
    '/packages',
    '/booking',
    '/contact',
  ];

  return routes.map((route) => ({
    url: absoluteUrl(route),
    lastModified: currentDate,
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
