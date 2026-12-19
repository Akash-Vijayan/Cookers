import React from 'react';
import JsonLd from '@/components/JsonLd';
import { absoluteUrl } from '@/lib/seo';

export interface Crumb {
  name: string;
  /** Route path (e.g. "/menu"). Omit only for the current page's last crumb
   *  if its URL is unknown — prefer always passing it. */
  path?: string;
}

/**
 * BreadcrumbList structured data that mirrors the visible breadcrumb nav
 * rendered by PageIntro / the service pages.
 */
export default function BreadcrumbsJsonLd({ items }: { items: Crumb[] }) {
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.path ? { item: absoluteUrl(item.path) } : {}),
    })),
  };

  return <JsonLd data={breadcrumb} />;
}
