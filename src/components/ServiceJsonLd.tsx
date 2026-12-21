import React from 'react';
import JsonLd from '@/components/JsonLd';
import { absoluteUrl } from '@/lib/seo';

interface ServiceJsonLdProps {
  name: string;
  description: string;
  slug: string; // e.g. "/services/catering"
}

// Emits Service + BreadcrumbList structured data for a service detail page.
export default function ServiceJsonLd({ name, description, slug }: ServiceJsonLdProps) {
  const url = absoluteUrl(slug);

  const service = {
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    description,
    serviceType: name,
    url,
    areaServed: { '@type': 'City', name: 'Kanyakumari' },
    provider: { '@id': `${absoluteUrl('/')}#business` },
  };

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Services',
        item: absoluteUrl('/services'),
      },
      { '@type': 'ListItem', position: 3, name, item: url },
    ],
  };

  return <JsonLd data={[service, breadcrumb]} />;
}
