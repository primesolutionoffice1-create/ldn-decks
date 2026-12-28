'use client';

import { usePathname } from 'next/navigation';
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
} from '@/lib/business';
import JsonLd from './JsonLd';

const PPC_HOLD_PATH = '/deck-replacement-northern-virginia';
const BLOCKED_CREDENTIAL = /Trex Platinum|TimberTech Certified|TimberTech Pro|Class A Contractor License|Virginia Class A|VA Class A|#?2705191673/i;

function credentialName(credential) {
  if (!credential) return '';
  if (typeof credential === 'string') return credential;
  return String(credential.name || '');
}

function redactPpcHoldClaims(organization) {
  const next = structuredClone(organization);
  if (Array.isArray(next.hasCredential)) {
    next.hasCredential = next.hasCredential.filter(
      (credential) => !BLOCKED_CREDENTIAL.test(credentialName(credential)),
    );
    if (next.hasCredential.length === 0) delete next.hasCredential;
  } else if (BLOCKED_CREDENTIAL.test(credentialName(next.hasCredential))) {
    delete next.hasCredential;
  }
  if (next.founder?.hasCredential && BLOCKED_CREDENTIAL.test(credentialName(next.founder.hasCredential))) {
    delete next.founder.hasCredential;
  }
  return next;
}

export default function StructuredData() {
  const pathname = usePathname();
  const organization = pathname === PPC_HOLD_PATH
    ? redactPpcHoldClaims(buildOrganizationSchema())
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
