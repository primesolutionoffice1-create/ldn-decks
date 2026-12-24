'use client';

import { usePathname } from 'next/navigation';
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
} from '@/lib/business';
import JsonLd from './JsonLd';

const PPC_LICENSE_HOLD_PATH = '/deck-replacement-northern-virginia';

function redactHeldLicenseClaims(organization) {
  const next = structuredClone(organization);
  if (Array.isArray(next.hasCredential)) {
    next.hasCredential = next.hasCredential.filter((credential) => {
      const name = String(credential?.name || '');
      return !/Virginia Class A|VA Class A|2705191673/i.test(name);
    });
  }
  if (next.founder?.hasCredential) {
    const founderCredential = String(next.founder.hasCredential.name || next.founder.hasCredential || '');
    if (/Virginia Class A|VA Class A|2705191673/i.test(founderCredential)) {
      delete next.founder.hasCredential;
    }
  }
  return next;
}

export default function StructuredData() {
  const pathname = usePathname();
  const organization = pathname === PPC_LICENSE_HOLD_PATH
    ? redactHeldLicenseClaims(buildOrganizationSchema())
    : buildOrganizationSchema();
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      buildWebSiteSchema(),
    ],
  };

  return <JsonLd data={graph} />;
}
