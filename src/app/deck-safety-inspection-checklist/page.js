import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import SimpleCTA from '@/components/SimpleCTA';
import ContactHome from '@/components/ContactHome';
import RelatedGuides from '@/components/RelatedGuides';
import { buildMetadata } from '@/lib/seo';
import NamedAuthor from '@/components/NamedAuthor';
import CallLink from '@/components/CallLink';
import { BUSINESS_PHONE_DISPLAY, ORG_ID, WEBSITE_ID } from '@/lib/business';

const PAGE_PATH = '/deck-safety-inspection-checklist';
const PAGE_URL = `https://ldndecks.com${PAGE_PATH}`;
const PAGE_NAME = 'Deck Safety Inspection Checklist | Is Your Deck Safe? (2026)';
const PAGE_DESCRIPTION = '15-point deck safety inspection checklist. Check for rot, structural issues, railing stability, and code compliance. Free professional inspection available.';
const PAGE_UPDATED = '2026-12-03';

export const metadata = buildMetadata({
  path: PAGE_PATH,
  title: PAGE_NAME,
  description: PAGE_DESCRIPTION,
  image: '/social/deck-safety-inspection-checklist-social.png',
});

const INSPECTION_SERVICE = '/services/deck-inspection';

const faqs = [
  {
    q: 'How often should a homeowner in Northern Virginia inspect a deck?',
    parts: [
      { text: 'Check the deck in spring, after winter weather, and again in fall, before cold weather. Include the house connection, posts, and hardware, including on a composite deck. When the deck is older, has never been checked, or you are planning work, book a ' },
      { text: 'professional deck inspection in Northern Virginia', href: INSPECTION_SERVICE },
      { text: '.' },
    ],
  },
  {
    q: 'What warning signs mean a deck needs a closer look?',
    parts: [
      { text: 'Look for a gap or water staining where the deck meets the house, soft wood at posts or joists, bounce underfoot, and railings or stairs that move when you push them. Ledger separation, where the deck pulls away from the house, is the condition to treat as urgent. These signs are clues. A ' },
      { text: 'deck inspection in Loudoun, Fairfax, and Prince William counties', href: INSPECTION_SERVICE },
      { text: ' separates a surface issue from a framing problem.' },
    ],
  },
  {
    q: 'What does a deck inspection check?',
    parts: [
      { text: 'An inspection checks the ledger and flashing, posts and the footings that can be seen, beams and joists, hangers and fasteners, railings, and stairs. The list on this page is the homeowner walk-through. A ' },
      { text: 'deck safety inspection from Loudoun Decks', href: INSPECTION_SERVICE },
      { text: ' is the on-site review, with a written note on repair, resurfacing, or replacement.' },
    ],
  },
  {
    q: 'Should I get a deck inspection before replacement?',
    parts: [
      { text: 'Yes. Inspect the frame before you replace the deck or cover it with new boards. New decking does not repair a weak ledger, post, beam, or joist. A ' },
      { text: 'deck inspection before replacement', href: INSPECTION_SERVICE },
      { text: ' shows what can stay and what the written scope should include.' },
    ],
  },
  {
    q: 'Who should I call for a deck inspection in Northern Virginia?',
    parts: [
      { text: 'Call Loudoun Decks at ' },
      { text: BUSINESS_PHONE_DISPLAY, tel: true },
      { text: '. We inspect residential decks for homeowners in Loudoun County, Fairfax County, Prince William County, Arlington County, Alexandria, Falls Church, and Stafford County. The visit follows the structural items on this checklist and ends with a written recommendation, with no obligation to start a project. You can ' },
      { text: 'request a Northern Virginia deck inspection', href: INSPECTION_SERVICE },
      { text: ' when you are ready.' },
    ],
  },
];

function faqAnswerText(parts) {
  return parts.map((part) => part.text).join('');
}

const pageGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: PAGE_NAME,
      description: PAGE_DESCRIPTION,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      dateModified: PAGE_UPDATED,
      mainEntity: { '@id': `${PAGE_URL}#faq` },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '[data-speakable]'],
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      url: PAGE_URL,
      isPartOf: { '@id': `${PAGE_URL}#webpage` },
      mainEntity: faqs.map((faq, index) => ({
        '@type': 'Question',
        '@id': `${PAGE_URL}#faq-${index + 1}`,
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faqAnswerText(faq.parts),
        },
      })),
    },
  ],
};

export default function DeckInspectionPage() {
  const checks = [
    {
      area: 'Ledger Board (CRITICAL)', items: [
        'No gap between deck frame and house wall',
        'Flashing intact above the ledger no water running behind it',
        'No rust stains or water damage on siding below the connection',
        'Lag bolts/screws tight and not corroded',
        'No soft or spongy wood at attachment points',
      ]
    },
    {
      area: 'Support Posts & Footings', items: [
        'Post bases not rotting (poke test screwdriver should not sink in)',
        'Posts are plumb (straight vertical, not leaning)',
        'Concrete footings not cracked or heaving',
        'Post-to-beam connections secure (bolts/brackets tight)',
        'No pest damage at base (carpenter bees, termites)',
      ]
    },
    {
      area: 'Beams & Joists', items: [
        'No visible sagging when viewed from the side',
        'No cracks or splits in beams',
        'Joists not soft or spongy (poke test underneath)',
        'Joist hangers intact and not rusted through',
        'No bounce or flex when walking on the deck',
      ]
    },
    {
      area: 'Railings & Stairs', items: [
        'Railing posts do not wobble (push test with body weight)',
        'Balusters secure none loose or missing',
        'Railing height meets code (36" min, 42" in some areas)',
        'Stair stringers solid (not cracked or pulling away)',
        'Stair treads secure no wobble or flex',
        'Handrail graspable and continuous on all stairs',
      ]
    },
    {
      area: 'Deck Surface', items: [
        'No soft spots (step test no areas feel spongy)',
        'No severe splintering (hazard for bare feet)',
        'Board fasteners not popping up',
        'No excessive warping or cupping',
        'Boards don\'t flex more than 1/4" underfoot between joists',
      ]
    },
  ];

  // HowTo JSON-LD was removed 2026-05-27: Google deprecated HowTo rich
  // results in August 2023. The visible 5-area inspection checklist
  // below remains. See vault Schema Implementation Plan and the
  // HowTo sentinel in scripts/validate-seo-schema.mjs.
  return (
    <>
      <JsonLd data={pageGraph} />
      <section style={{ background: 'var(--color-dark)', color: '#fff', padding: '4rem 0' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ position: 'relative', width: '100%', height: '400px', borderRadius: '12px', overflow: 'hidden', marginBottom: '2rem' }}>
            <Image
              src="/images/img61.jpeg"
              alt="Professional deck safety inspection in Northern Virginia"
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 900px) 100vw, 900px"
              quality={70}
              priority
            />
          </div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>Deck Safety Inspection Checklist</h1>
          <p style={{ color: '#ccc', fontSize: '1.1rem' }}>15-point checklist to determine if your deck is safe or if it needs repair or replacement</p>
        </div>
      </section>
      <section style={{ background: '#ffebee', borderLeft: '4px solid #c62828', padding: '1.5rem 0' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>
          <p style={{ fontWeight: 600, color: '#c62828', marginBottom: '0.5rem' }}>Safety Warning:</p>
          <p>Deck collapses can cause serious injuries. One of the most common causes of deck collapse is <strong>ledger board failure</strong> (deck detaching from the house). If your deck is over 15 years old, has never been inspected, or shows any of the warning signs below get a professional inspection before your next gathering.</p>
        </div>
      </section>
      <article style={{ padding: '4rem 0' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>

          {checks.map((section) => (
            <div key={section.area} style={{ marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem', borderBottom: '2px solid var(--color-primary)', paddingBottom: '0.5rem' }}>{section.area}</h2>
              {section.items.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '1.2rem', lineHeight: 1.4 }}>☐</span>
                  <p style={{ lineHeight: 1.6 }}>{item}</p>
                </div>
              ))}
            </div>
          ))}

          <div style={{ background: '#fff3e0', borderRadius: 8, padding: '1.5rem', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.75rem' }}>How to Score Your Deck</h2>
            <ul style={{ paddingLeft: '1.5rem' }}>
              <li style={{ marginBottom: '0.5rem', lineHeight: 1.7 }}><strong style={{ color: '#2e7d32' }}>All items pass:</strong> Your deck is in good shape. Re-inspect in 6 months.</li>
              <li style={{ marginBottom: '0.5rem', lineHeight: 1.7 }}><strong style={{ color: '#f57c00' }}>1-3 items fail (non-structural):</strong> Schedule repairs before next season.</li>
              <li style={{ marginBottom: '0.5rem', lineHeight: 1.7 }}><strong style={{ color: '#c62828' }}>Any CRITICAL item fails (ledger, posts, joists, bounce):</strong> Stop using the deck and get a professional inspection immediately.</li>
            </ul>
          </div>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1rem' }}>When to Call a Professional</h2>
          <ul style={{ paddingLeft: '1.5rem', marginBottom: '2rem' }}>
            <li style={{ marginBottom: '0.5rem', lineHeight: 1.7 }}>Deck is over 15 years old and has never been professionally inspected</li>
            <li style={{ marginBottom: '0.5rem', lineHeight: 1.7 }}>Any structural concern (ledger, posts, joists, bounce)</li>
            <li style={{ marginBottom: '0.5rem', lineHeight: 1.7 }}>Planning to sell your home (inspection issues will come up)</li>
            <li style={{ marginBottom: '0.5rem', lineHeight: 1.7 }}>Hosting a large gathering</li>
            <li style={{ marginBottom: '0.5rem', lineHeight: 1.7 }}>Deck was built without permits (unknown construction quality)</li>
          </ul>
          <p style={{ marginBottom: '2rem', lineHeight: 1.7 }}>We offer <strong>free deck inspections</strong>. We check every structural element and give you an honest assessment with photos repair, resurface, or replace. No obligation. <CallLink style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Call (571) 655-7207</CallLink>.</p>
          <p style={{ marginBottom: '2rem', lineHeight: 1.7 }}>
            If any critical item fails, the next step is not a cosmetic upgrade. Start with our{' '}
            <Link href="/services/deck-repair" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>deck repair service</Link>
            {' '}for an inspection-first repair path, or review{' '}
            <Link href="/services/deck-replacement" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>deck replacement</Link>
            {' '}when the main frame, ledger, posts, or footings are no longer practical to save.
          </p>
          <p style={{ marginBottom: '2rem', lineHeight: 1.7 }}>
            For the two failure points homeowners ask about most, review our guides to{' '}
            <Link href="/tools/deck-footing-depth-calculator-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>deck footing depth planning</Link>
            {', '}
            <Link href="/education/deck-stair-construction-diagram" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>deck stair stringers, treads and risers</Link>
            {' '}and{' '}
            <Link href="/education/ledger-board-flashing-deck-attachment-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>ledger board flashing</Link>
            {' '}before deciding whether the deck needs repair, resurfacing or replacement.
            For stairs specifically, use the printable{' '}
            <Link href="/education/deck-stair-safety-inspection-checklist" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>deck stair safety checklist</Link>
            {', model the layout with the '}
            <Link href="/tools/deck-stair-calculator" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Virginia deck stair calculator</Link>
            {', and review the '}
            <Link href="/education/common-deck-stair-inspection-failures-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>common deck stair inspection failures</Link>
            {' '}that often show up during county inspections or home-sale reviews.
          </p>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1rem' }}>How this checklist differs from the structural guide</h2>
          <p style={{ marginBottom: '2rem', lineHeight: 1.7 }}>
            This page is the homeowner walk-through: five areas, a pass or fail score, and the point at which to stop using the deck.
            The{' '}
            <Link href="/insights/structural-deck-inspection-guide-for-homeowners" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>structural deck inspection guide for homeowners</Link>
            {' '}is a different page. It explains when a professional evaluation is useful before resurfacing, replacement, or a heavier use, what a visual review cannot confirm, and which questions to ask. Use this checklist to look. Use that guide to plan the visit.
          </p>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.5rem' }}>FAQ</h2>
          {faqs.map((faq) => (
            <details key={faq.q} style={{ border: '1px solid #e5e5e5', borderRadius: 8, padding: '1.25rem', marginBottom: '0.75rem' }}>
              <summary style={{ fontWeight: 600, cursor: 'pointer', fontSize: '1.05rem' }}>{faq.q}</summary>
              <p style={{ marginTop: '1rem', lineHeight: 1.7, color: '#555' }}>
                {faq.parts.map((part, index) => {
                  if (part.href) {
                    return <Link key={`${faq.q}-${index}`} href={part.href} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{part.text}</Link>;
                  }
                  if (part.tel) {
                    return <CallLink key={`${faq.q}-${index}`} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{part.text}</CallLink>;
                  }
                  return <span key={`${faq.q}-${index}`}>{part.text}</span>;
                })}
              </p>
            </details>
          ))}

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, margin: '2.5rem 0 1rem' }}>Related</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {[
              ['/services/deck-repair', 'Deck Repair Service'],
              ['/services/deck-replacement', 'Deck Replacement Service'],
              ['/services/deck-inspection', 'Professional Deck Inspection Service'],
              ['/tools/deck-footing-depth-calculator-virginia', 'Deck Footing Depth Calculator Virginia'],
              ['/tools/deck-stair-calculator', 'Virginia Deck Stair Calculator'],
              ['/education/deck-stair-safety-inspection-checklist', 'Deck Stair Safety Checklist PDF'],
              ['/education/common-deck-stair-inspection-failures-virginia', 'Common Deck Stair Inspection Failures'],
              ['/education/deck-stair-construction-diagram', 'Deck Stair Construction Diagram'],
              ['/education/ledger-board-flashing-deck-attachment-virginia', 'Ledger Board Flashing Guide'],
              ['/deck-maintenance-checklist-virginia', 'Deck Maintenance Checklist'],
              ['/how-long-does-a-composite-deck-last', 'How Long Does a Deck Last?'],
              ['/porch-repair-vs-replacement-northern-virginia', 'Repair vs Replacement'],
            ].map(([href, text]) => (
              <li key={href} style={{ marginBottom: '0.5rem' }}><Link href={href} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{text} →</Link></li>
            ))}
          </ul>
        </div>
      </article>
      <SimpleCTA title="Free Professional Deck Inspection" buttonText="Schedule Inspection" link="/get-estimate" />
      <NamedAuthor context="Northern Virginia" lastUpdated={PAGE_UPDATED} />

      <RelatedGuides currentPath="/deck-safety-inspection-checklist" />

      <ContactHome />
    </>
  );
}
