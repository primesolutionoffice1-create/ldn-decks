import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ContactHome from '@/components/ContactHome';
import RelatedGuides from '@/components/RelatedGuides';
import styles from '../[slug]/ProjectPage.module.css';
import { buildMetadata } from '@/lib/seo';
import WebPageSchema from '@/components/WebPageSchema';
import NamedAuthor from '@/components/NamedAuthor';
import { COVERAGE_SENTENCE } from '@/lib/serviceAreaCatalog';

export async function generateMetadata() {
  return buildMetadata({
    path: '/showcase/rooftop-deck-washington-dc',
    title: 'Rooftop Deck Project | Loudoun Decks',
    description: `A completed rooftop deck project. ${COVERAGE_SENTENCE}.`,
    image: '/social/rooftop-deck-washington-dc-social.png',
  });
}

export default function RooftopDCPage() {
  return (
    <main className={styles.projectMain}>
      <WebPageSchema dateModified="2026-12-01" url="https://ldndecks.com/showcase/rooftop-deck-washington-dc" name="Rooftop Deck Project | Loudoun Decks" description={`${COVERAGE_SENTENCE}.`} speakable />
      <section className={styles.hero}>
        <div className={styles.container}>
          <Link href="/showcase" className={styles.backLink}>← Back to Showcase</Link>
          <h1 className={styles.title}>ROOFTOP DECK CONSTRUCTION</h1>
          <p className={styles.location}>Washington, DC</p>
        </div>
      </section>

      <section className={styles.content}>
        <div className={styles.container}>
          <div className={styles.imageGrid}>
            <div className={styles.mainImage}>
              <Image 
                src="/showcase/img07.jpeg" 
                alt="Custom rooftop deck with a pedestal system and cable railings" 
                width={1200} 
                height={800} 
                className={styles.img}
                priority
              />
            </div>
            <div className={styles.sidebar}>
              <div className={styles.detailsBox}>
                <h3>Project Details</h3>
                <ul>
                  <li><strong>Location:</strong> Washington, DC</li>
                  <li><strong>Date:</strong> March 2025</li>
                  <li><strong>Type:</strong> Rooftop Outdoor Living</li>
                  <li><strong>Status:</strong> Completed</li>
                </ul>
                <Link href="/get-estimate" className={styles.ctaButton}>Get a Rooftop Deck Quote</Link>
              </div>
            </div>
          </div>

          <div className={styles.description}>
            <h2>Completed rooftop deck, March 2025</h2>
            <p>
              This page is a case study of a completed rooftop deck in Washington, DC. The project date is March 2025, and the project type listed here is Rooftop Outdoor Living.
            </p>
            <p>
              The project photo shows a pedestal system and cable railings. The recorded work ran from engineering schematics to final installation, and the deck surface is composite.
            </p>
            <p>
              Loudoun Decks currently serves Northern Virginia only.
            </p>
          </div>
        </div>
      </section>

      <NamedAuthor context="Northern Virginia" lastUpdated="2026-05-26" />


      <RelatedGuides currentPath="/showcase/rooftop-deck-washington-dc" />


      <ContactHome />
    </main>
  );
}
