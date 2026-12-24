import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import LocalBusinessSchema from '@/components/LocalBusinessSchema';
import SimpleCTA from '@/components/SimpleCTA';
import GoogleMapEmbed from '@/components/GoogleMapEmbed';
import ContactHome from '@/components/ContactHome';
import { buildMetadata } from '@/lib/seo';
import WebPageSchema from '@/components/WebPageSchema';
import NamedAuthor from '@/components/NamedAuthor';
import CallLink from '@/components/CallLink';
import GeoAnswerBlock from '@/components/GeoAnswerBlock';
import CityLeadFormSection from '@/components/CityLeadFormSection';

const PATH = '/deck-builder-clifton-va';
const PAGE_URL = 'https://ldndecks.com/deck-builder-clifton-va';
const PAGE_TITLE = 'Deck Builder in Clifton, VA | Loudoun Decks';
const PAGE_DESCRIPTION = 'Clifton deck builder for Fairfax County parcels. The homepage permit table has no Town of Clifton timeline. Call (571) 655-7207.';
const UPDATED = '2026-12-03';

export const metadata = buildMetadata({
  path: PATH,
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  image: '/social/fairfax-county-deck-builder-hub-social.png',
});

const faqs = [
  {
    q: 'Who builds decks in Clifton, VA?',
    a: 'Loudoun Decks LLC is a Virginia Class A contractor (DPOR license #2705191673), owned by Nicolae (Nick) Zugrav. The office is in Centreville. Clifton is named under Fairfax County on the areas page. Material samples are brought to the home during the free on-site estimate, and estimate visits are by appointment.',
  },
  {
    q: 'What should a deck project in Clifton plan for?',
    a: 'Clifton projects should confirm whether the parcel is inside the Town of Clifton or in Fairfax County before drawings are filed. Most Clifton-address properties are large-lot homes in Fairfax County, and many do not have a planned-community association. Confirm association status for the specific property. Deck scope, footing, framing, and drainage are confirmed in the written estimate.',
  },
  {
    q: 'What deck services does Loudoun Decks offer in Clifton?',
    a: 'These are services named on the Loudoun Decks site, not a separate menu invented for Clifton. The work includes new custom decks, deck replacement, deck repair, and deck resurfacing when the existing frame is structurally sound. The homepage lists Trex, TimberTech, Fiberon, AZEK, and Wolf as composite and PVC options. Loudoun Decks is a Virginia Class A contractor (#2705191673), BBB A+ Accredited, and backs projects with a 5-Year Workmanship Warranty. Screened porches, open porches, and front porches are included, along with pergolas and gazebos. Patios, fencing, railings, under-deck patios, and fire pits are included when that scope is part of the project. Homeowners should verify current Trex profile details directly with Trex.',
  },
  {
    q: 'How are permits handled for Clifton?',
    a: 'Loudoun Decks identifies permit triggers and structural-drawing needs, and prepares the building permit for the office that covers the parcel. What the written scope includes is confirmed in that scope. For a Fairfax County parcel, the permit note used here is the one published on the Loudoun Decks homepage. The table lists Fairfax County plan review at 3–5 weeks through PLUS / Building Development Division, calls Fairfax County the most documentation-heavy jurisdiction in Northern Virginia, and says sealed structural drawings, ledger bolt schedules, and footing depths are required up front. The homepage permit table has no Town of Clifton row, so this page gives no Town of Clifton timeline. Loudoun Decks handles the submission.',
  },
  {
    q: 'Which documented project does this Clifton page cite?',
    a: 'No Clifton project page was found. Nearby planning context is on the Fairfax deck builder page and the Fairfax County hub.',
  },
  {
    q: 'How do I contact Loudoun Decks about a Clifton deck?',
    a: 'Clifton is listed under Fairfax County on the areas page. Loudoun Decks serves Loudoun, Fairfax, and Prince William Counties, plus Arlington and Stafford. The office is in Centreville. Loudoun Decks LLC, 13704 Winding Oak Cir, Centreville, VA 20121. Phone (571) 655-7207. Email office@ldndecks.com. Free consultations and estimates are available for homeowners in the service area. The contact page says the team calls back within 1 business day.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
};

export default function CliftonDeckBuilderPage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <LocalBusinessSchema city="Clifton" url={PAGE_URL} description={PAGE_DESCRIPTION} />
      <WebPageSchema
        dateModified={UPDATED}
        url={PAGE_URL}
        name={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        speakable
      />
      <section style={{ background: 'var(--color-dark)', color: '#fff', padding: '4rem 0' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>Deck builder in Clifton, VA</h1>
          <p data-speakable="true" style={{ color: '#ccc', fontSize: '1.1rem' }}>{PAGE_DESCRIPTION}</p>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <CallLink style={{ background: 'var(--color-primary)', color: '#fff', padding: '0.75rem 2rem', fontWeight: 600, borderRadius: 6, textDecoration: 'none' }}>Call (571) 655-7207</CallLink>
            <Link href="/get-estimate" style={{ border: '2px solid #fff', color: '#fff', padding: '0.75rem 2rem', fontWeight: 600, borderRadius: 6, textDecoration: 'none' }}>Get Free Estimate</Link>
          </div>
          <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#aaa' }}>Virginia Class A contractor, DPOR license #2705191673. Office: 13704 Winding Oak Cir, Centreville, VA 20121.</p>
        </div>
      </section>
      <CityLeadFormSection
        city="Clifton"
        county="Fairfax County"
        service="deck replacement, composite deck, or screened porch"
      />
      <GeoAnswerBlock
        question="Who builds decks in Clifton, VA?"
        answer={faqs[0].a}
        facts={[faqs[1].a]}
        links={[
          { href: '/get-estimate', label: 'Request a Clifton estimate' },
          { href: '/deck-builder-fairfax-va', label: 'Deck builder in Fairfax' },
        ]}
      />
      <article style={{ padding: '4rem 0' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ position: 'relative', width: '100%', height: '400px', borderRadius: '12px', overflow: 'hidden', marginBottom: '2rem' }}>
            <Image
              src="/images/img11.jpeg"
              alt="Deck photo on the Loudoun Decks Clifton, VA page"
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 900px) 100vw, 900px"
            />
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1rem' }}>Planning a deck in Clifton</h2>
          <p style={{ marginBottom: '1rem', lineHeight: 1.7 }}>{faqs[0].a}</p>
          <p style={{ marginBottom: '2rem', lineHeight: 1.7 }}>{faqs[1].a}</p>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1rem' }}>Services in Clifton</h2>
          <p style={{ marginBottom: '1rem', lineHeight: 1.7 }}>{faqs[2].a}</p>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/services/new-decks" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>New custom decks</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/services/deck-replacement" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Deck replacement</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/services/deck-repair" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Deck repair</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/services/deck-resurfacing" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Deck resurfacing</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/services/porches" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Screened, open, and front porches</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/services/gazebo-pergola" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Pergolas and gazebos</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/services" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Patios, fencing, railings, and outdoor living</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/areas-we-serve" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Areas we serve</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/about/certifications-and-licenses" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Licenses, Class A contractor, and BBB A+</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/contact" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Contact</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/get-estimate" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Request an estimate</Link></li>
          </ul>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, margin: '2rem 0 1rem' }}>Permits</h2>
          <p style={{ marginBottom: '1rem', lineHeight: 1.7 }}>Loudoun Decks identifies permit triggers and structural-drawing needs, and prepares the building permit for the office that covers the parcel. What the written scope includes is confirmed in that scope.</p>
          <p style={{ marginBottom: '1rem', lineHeight: 1.7 }}>For a Fairfax County parcel, the permit note used here is the one published on the Loudoun Decks homepage. The table lists Fairfax County plan review at 3–5 weeks through PLUS / Building Development Division, calls Fairfax County the most documentation-heavy jurisdiction in Northern Virginia, and says sealed structural drawings, ledger bolt schedules, and footing depths are required up front. The homepage permit table has no Town of Clifton row, so this page gives no Town of Clifton timeline. Loudoun Decks handles the submission.</p>
          <p style={{ marginBottom: '2rem', lineHeight: 1.7 }}>
            <Link href="/" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Homepage permit table</Link>
          </p>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1rem' }}>A documented project</h2>
          <p style={{ marginBottom: '1rem', lineHeight: 1.7 }}>{faqs[4].a}</p>
          <p style={{ marginBottom: '2rem', lineHeight: 1.7 }}>
            <Link href="/deck-builder-fairfax-va" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Deck builder in Fairfax</Link>
          </p>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1rem' }}>Service area</h2>
          <p style={{ marginBottom: '1rem', lineHeight: 1.7 }}>Clifton is listed under Fairfax County on the areas page. The Fairfax page is the county deck-builder page. Loudoun Decks serves Loudoun, Fairfax, and Prince William Counties, plus Arlington and Stafford. The office is in Centreville.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
            <Link href="/deck-builder-fairfax-va" style={{ padding: '0.4rem 0.8rem', border: '1px solid #e5e5e5', borderRadius: 20, fontSize: '0.9rem', textDecoration: 'none', color: 'var(--color-dark)' }}>Fairfax</Link>
            <Link href="/deck-builder-burke-va" style={{ padding: '0.4rem 0.8rem', border: '1px solid #e5e5e5', borderRadius: 20, fontSize: '0.9rem', textDecoration: 'none', color: 'var(--color-dark)' }}>Burke</Link>
            <Link href="/deck-builder-centreville-va" style={{ padding: '0.4rem 0.8rem', border: '1px solid #e5e5e5', borderRadius: 20, fontSize: '0.9rem', textDecoration: 'none', color: 'var(--color-dark)' }}>Centreville</Link>
            <Link href="/deck-builder-springfield-va" style={{ padding: '0.4rem 0.8rem', border: '1px solid #e5e5e5', borderRadius: 20, fontSize: '0.9rem', textDecoration: 'none', color: 'var(--color-dark)' }}>Springfield</Link>
          </div>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1rem' }}>Contact</h2>
          <p style={{ marginBottom: '2rem', lineHeight: 1.7 }}>{faqs[5].a}</p>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1rem' }}>FAQ</h2>
          {faqs.map((faq) => (
            <details key={faq.q} style={{ border: '1px solid #e5e5e5', borderRadius: 8, padding: '1.25rem', marginBottom: '0.75rem' }}>
              <summary style={{ fontWeight: 600, cursor: 'pointer', fontSize: '1.05rem' }}>{faq.q}</summary>
              <p style={{ marginTop: '1rem', lineHeight: 1.7, color: '#555' }}>{faq.a}</p>
            </details>
          ))}

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, margin: '2.5rem 0 1rem' }}>Related pages</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/deck-builder-fairfax-va" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Deck builder in Fairfax</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/deck-permit-fairfax-county-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Fairfax County deck permit guide</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/near-you/fairfax-county" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Fairfax County deck builder hub</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/screened-porch-contractor-fairfax-county" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Screened porch contractor in Fairfax County</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link href="/get-estimate" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Request an estimate</Link></li>
          </ul>
        </div>
      </article>
      <section style={{ padding: '2rem 1.5rem' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <GoogleMapEmbed city="Clifton" />
        </div>
      </section>
      <SimpleCTA title="Request a Clifton deck estimate" buttonText="Get Free Estimate" link="/get-estimate" />
      <NamedAuthor context="Clifton, VA" lastUpdated={UPDATED} />
      <ContactHome
        pageContext={{
          city: 'Clifton',
          county: 'Fairfax County',
          service: 'Clifton deck replacement, composite deck, or screened porch',
          pageType: 'local_city_landing_page',
        }}
      />
    </>
  );
}
