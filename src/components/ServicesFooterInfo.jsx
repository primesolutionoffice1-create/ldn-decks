import React from 'react';
import Link from 'next/link';
import styles from './ServicesFooterInfo.module.css';
import { SERVICE_AREAS } from '@/lib/serviceAreaCatalog';

const areaBadges = SERVICE_AREAS.filter((area) => area.kind === 'county' || area.kind === 'independent-city');

export default function ServicesFooterInfo() {
  return (
    <section className={styles.footerInfoSection}>
      <div className={styles.container}>
        <div className={styles.contentWrap}>
           <h2>Serving Northern Virginia Homeowners</h2>
           <p className={styles.mainDesc}>
             Loudoun Decks provides outdoor living services across multiple regions. We are deeply committed to turning local backyards into beautiful focal points.
           </p>

           <div className={styles.countiesWrap}>
             {areaBadges.map((area) => (
               <div key={area.id} className={styles.countyBadge}>{area.name}</div>
             ))}
           </div>

           <p className={styles.citiesText}>
              Independent cities in the service area are Alexandria, Falls Church, the City of Fairfax, Manassas, and Manassas Park. They are not part of the neighboring counties. <Link href="/areas-we-serve" style={{ color: 'var(--site-color)', fontWeight: 600 }}>View all service areas</Link>.
           </p>
        </div>
      </div>
    </section>
  );
}
