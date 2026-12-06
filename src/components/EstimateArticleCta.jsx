'use client';

import Link from 'next/link';
import styles from './SimpleCTA.module.css';
import { trackCtaClick } from '@/lib/tracking';
import { ESTIMATE_CTA_TEXT } from '@/lib/estimateCtaPlacements';

// Visual model: SimpleCTA on /screened-porch-builder-northern-virginia.
// Imported only by the homepage and the allowlisted education/blog templates.
export default function EstimateArticleCta({ location, serviceHref = null, serviceLabel = null }) {
  return (
    <section className={styles.ctaSection} aria-label={ESTIMATE_CTA_TEXT} data-estimate-cta={location}>
      <div className={styles.container}>
        <h2>{ESTIMATE_CTA_TEXT}</h2>
        <Link
          href="/get-estimate"
          className={styles.btn}
          style={{ whiteSpace: 'normal', textAlign: 'center', maxWidth: '100%' }}
          data-cta-location={location}
          onClick={() => trackCtaClick({
            ctaLocation: location,
            ctaText: ESTIMATE_CTA_TEXT,
            ctaLabel: ESTIMATE_CTA_TEXT,
            href: '/get-estimate',
          })}
        >
          {ESTIMATE_CTA_TEXT}
        </Link>
        {serviceHref && serviceLabel ? (
          <p style={{ margin: '24px 0 0' }}>
            <Link href={serviceHref} style={{ color: '#fff', fontWeight: 700 }}>
              {serviceLabel}
            </Link>
          </p>
        ) : null}
      </div>
    </section>
  );
}
