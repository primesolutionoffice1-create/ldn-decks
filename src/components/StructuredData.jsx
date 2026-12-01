import React from 'react';
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
} from '@/lib/business';
import { areaServedSchema } from '@/lib/serviceAreaCatalog';
import JsonLd from './JsonLd';

export default function StructuredData() {
  const organization = {
    ...buildOrganizationSchema(),
    areaServed: areaServedSchema(),
  };
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      buildWebSiteSchema(),
    ],
  };

  return <JsonLd data={graph} />;
}
