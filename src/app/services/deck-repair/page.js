import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ServicesHeader from '@/components/ServicesHeader';
import ServiceMain from '@/components/ServiceMain';
import ServiceInclusions from '@/components/ServiceInclusions';
import ServiceContentExpansion from '@/components/ServiceContentExpansion';
import ProcessSteps from '@/components/ProcessSteps';
import ServicesFAQ from '@/components/ServicesFAQ';
import ContactHome from '@/components/ContactHome';
import JsonLd from '@/components/JsonLd';
import RelatedGuides from '@/components/RelatedGuides';
import ServiceAreasGrid from '@/components/ServiceAreasGrid';
import ServicesCallToAction from '@/components/ServicesCallToAction';
import { buildMetadata } from '@/lib/seo';
import NamedAuthor from '@/components/NamedAuthor';
import GeoAnswerBlock from '@/components/GeoAnswerBlock';
import DecisionSupportSection from '@/components/DecisionSupportSection';
import { BUSINESS, FOUNDER_ID, ORG_ID, WEBSITE_ID } from '@/lib/business';

const PAGE_TITLE = 'Deck Repair Near Me in Northern Virginia | Loudoun Decks';
const PAGE_DESCRIPTION = 'Deck repair in Loudoun, Fairfax, and Prince William. Inspection of rot, railings, and ledgers. Written estimate. Call (571) 655-7207.';
const PAGE_UPDATED = '2026-11-25';
const PAGE_URL = 'https://ldndecks.com/services/deck-repair';

// buildMetadata trims descriptions to 155 characters. The published title and
// description stay the full approved strings.
const metadataBase = buildMetadata({
  path: '/services/deck-repair',
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  image: '/social/deck-repair-social.png',
});

export const metadata = {
  ...metadataBase,
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  openGraph: {
    ...metadataBase.openGraph,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
  twitter: {
    ...metadataBase.twitter,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const repairInclusions = [
  {
    title: "Structural Post Replacement",
    desc: "We replace rotted 6x6 support posts with code-compliant, pressure-treated lumber and reinforced concrete footings."
  },
  {
    title: "Sinking Deck Leveling",
    desc: "Advanced shimming and structural reinforcement to correct sinking or uneven decks in Loudoun and Fairfax soils."
  },
  {
    title: "Inspection Failure Fixes",
    desc: "Surgical repairs to railings, stairs, and ledgers specifically designed to meet strict Northern Virginia county building codes."
  },
  {
    title: "Rot Prevention & Sealing",
    desc: "Surface preparation and appropriate sealing for exposed framing where it is part of the approved repair scope."
  },
  {
    title: "Joist & Ledger Repair",
    desc: "Correction or reinforcement of critical connection points where the deck meets the house, based on inspection findings."
  }
];

const repairFAQs = [
  {
    q: 'When does a deck repair become a rebuild?',
    a: 'A deck repair may be enough when an assessment confirms isolated damage and an otherwise suitable structure. A repair becomes a rebuild when structural problems are widespread, repeated, or tied to the deck main load path. Serious ledger issues, failing footings, extensive rot, unstable stairs, leaning rail posts, or major framing movement usually point toward replacement or substantial rebuilding rather than a cosmetic repair. Replacing surface boards does not resolve a structural problem. The written estimate after that inspection is the project scope.',
  },
  {
    q: 'Does a deck repair need a permit in Virginia?',
    a: 'This site does not publish one Virginia-wide rule for a deck repair. Some deck repairs may not need permits when they are minor and non-structural, but structural repairs can trigger permit or inspection requirements. Ledger work, footings, stairs, guardrails, framing changes, and major load-bearing corrections should be reviewed under the county rules for that property before work begins. Loudoun County states that all decks require both a building permit and a zoning permit, and incorporated towns can differ. Fairfax County requires a building permit for a deck attached to the house, over 200 square feet, more than 18 inches above grade, or within a setback or easement. Prince William County requires a permit when a deck is attached to the house, over 200 square feet, more than 30 inches above grade, or within a setback or easement. Arlington County requires a permit for any deck attached to the house, or any freestanding deck 30 inches or more above grade. Read the Loudoun County deck permit guide, the Fairfax County deck permit guide, the Prince William County deck permit guide, and the Arlington County deck permit guide, and confirm the current county instructions before the repair starts.',
    links: [
      { phrase: 'Loudoun County deck permit guide', href: '/deck-permit-loudoun-county-virginia' },
      { phrase: 'Fairfax County deck permit guide', href: '/deck-permit-fairfax-county-virginia' },
      { phrase: 'Prince William County deck permit guide', href: '/deck-permit-prince-william-county-virginia' },
      { phrase: 'Arlington County deck permit guide', href: '/deck-permit-arlington-county-virginia' },
    ],
  },
  {
    q: 'What does a typical deck repair job include?',
    a: 'A deck repair starts with an inspection of the posts, ledger, joists, stairs, and railings. The written scope can include replacement of a rotted support post, correction of a sinking or uneven deck, railing and stair repairs, ledger and joist reinforcement, and sealing of exposed framing when that work is part of the approved scope. The inspection decides which of those items belong in the job. The written estimate after the site visit is the project price.',
  },
  {
    q: "Can a rotted deck post be replaced without tearing down the whole deck?",
    a: "Yes. We use temporary structural bracing to support the deck while we remove the rotted post and install a new, code-compliant support system."
  },
  {
    q: "How much does structural deck repair cost in Northern Virginia?",
    a: "Structural deck repair pricing should be confirmed after an on-site inspection. The final scope depends on what the inspection finds in the posts, ledger, joists, stairs, railings, access, and any permit or inspection requirements. Loudoun Decks separates repair recommendations from replacement recommendations so you can compare the safest practical option before approving work."
  },
  {
    q: "My deck failed inspection. Can you help me pass?",
    a: "Yes. We review the inspector's notes and prepare a repair scope for the items needed to address Loudoun, Fairfax, or other Northern Virginia county requirements."
  },
  {
    q: "How do I know if my deck is structurally unsafe?",
    a: "Warning signs include a 'spongy' feel when walking, visible rot at the base of posts, rusted ledger flashing, or railings that wobble when pushed."
  }
];

const repairDecisionColumns = [
  {
    title: "Repair is the right first quote when",
    items: [
      "The issue is isolated to one post, one railing run, one stair set, a localized ledger detail, or a short list of failed inspection items.",
      "The deck is still level, the main framing is not soft or bouncy, and the load path can be corrected without rebuilding the whole structure.",
      "You need a written structural repair scope before deciding whether resurfacing or replacement is necessary.",
    ],
  },
  {
    title: "Do not buy a patch when",
    items: [
      "Multiple joists, beams, posts, stairs, or the ledger connection show rot, movement, or unsafe fastening.",
      "The deck is pulling away from the house, footings are shifting, or the frame cannot safely support new composite boards.",
      "Repair costs are trending toward replacement without resetting permits, framing, railings, and long-term deck value.",
    ],
  },
  {
    title: "Best next step",
    items: [
      "Inspect stairs, ledger flashing, posts, footings, and railings before choosing repair, resurfacing, or replacement.",
      "Use the calculator and decision guides for planning, then request a site-specific written scope.",
      "Ask for photos of the observed damage, a written repair scope and clear exclusions for concealed conditions.",
    ],
  },
];

const repairGeoAnswers = [
  {
    id: 'when-deck-repair-is-enough',
    q: 'When is deck repair enough?',
    a: 'Deck repair may be enough when damage is isolated to specific boards, rail sections, fasteners, stairs, or limited framing members and the rest of the structure is sound. The key question is whether the deck can be repaired safely without hiding deeper ledger, footing, joist, or beam problems.',
  },
  {
    id: 'when-repair-becomes-replacement',
    q: 'When should repair turn into replacement?',
    a: 'Repair should turn into replacement when structural problems are widespread, repeated, or tied to the deck main load path. Serious ledger issues, failing footings, extensive rot, unstable stairs, leaning rail posts, or major framing movement usually point toward replacement or substantial rebuilding rather than cosmetic repair.',
  },
  {
    id: 'common-structural-deck-repairs',
    q: 'What structural deck repairs are common?',
    a: 'Common structural deck repairs include joist replacement, beam reinforcement, stair repair, railing-post correction, ledger flashing repairs, fastener replacement, footing evaluation, and localized framing correction. The right repair depends on how the deck was built, how water moved through the structure, and whether the issue affects safety.',
  },
  {
    id: 'deck-repair-permits',
    q: 'Do deck repairs need permits?',
    a: 'Some deck repairs may not need permits when they are minor and non-structural, but structural repairs can trigger permit or inspection requirements. Ledger work, footings, stairs, guardrails, framing changes, and major load-bearing corrections should be reviewed carefully under local county requirements before work begins.',
  },
  {
    id: 'deck-repair-timeline',
    q: 'How fast can deck repair be completed?',
    a: 'Deck repair timing depends on inspection findings, material availability, weather, permit needs, and whether the damage is cosmetic or structural. Small repairs may be completed faster, while ledger, footing, stair, or framing work needs more careful planning because safety and code compliance matter more than speed.',
  },
  {
    id: 'damaged-deck-safety',
    q: 'Is it safe to use a damaged deck?',
    a: 'Do not use a deck or stairs that appear unstable until a qualified professional has assessed them. Loose railings, soft boards, sagging stairs, ledger separation, severe rot or visible movement can indicate structural risk. Keep people away from affected areas and do not test the structure by loading it.',
  },
];

const structuralRepairTriageSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": "https://ldndecks.com/services/deck-repair#structural-repair-triage",
  name: "Northern Virginia structural deck repair triage path",
  description: "Inspection-first path for unsafe stairs, loose railings, ledger rot, failed inspections, and repair-vs-replacement decisions.",
  itemListOrder: "https://schema.org/ItemListOrderAscending",
  numberOfItems: 7,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Identify the visible safety symptom",
      url: "https://ldndecks.com/deck-safety-inspection-checklist"
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Review stair construction and common stair failures",
      url: "https://ldndecks.com/education/deck-stair-construction-diagram"
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Check ledger flashing and deck-to-house attachment risk",
      url: "https://ldndecks.com/education/ledger-board-flashing-deck-attachment-virginia"
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Estimate footing and support review needs",
      url: "https://ldndecks.com/tools/deck-footing-depth-calculator-virginia"
    },
    {
      "@type": "ListItem",
      position: 5,
      name: "Compare repair, resurfacing, and replacement paths",
      url: "https://ldndecks.com/deck-resurfacing-vs-replacement"
    },
    {
      "@type": "ListItem",
      position: 6,
      name: "Confirm permit-sensitive structural work by county",
      url: "https://ldndecks.com/deck-permit-fairfax-county-virginia"
    },
    {
      "@type": "ListItem",
      position: 7,
      name: "Request a structural repair inspection and written scope",
      url: "https://ldndecks.com/get-estimate"
    }
  ]
};

const rebuildPhotos = [
  {
    src: '/images/projects/fairfax-station-rebuild/context.jpeg',
    width: 1600,
    height: 1600,
    alt: 'Deck in Fairfax Station during partial disassembly, with sections of framing exposed.',
    caption: 'Fairfax Station. Partial disassembly, with framing exposed. Rebuild in progress.',
  },
  {
    src: '/images/projects/fairfax-station-rebuild/detail.jpeg',
    width: 1600,
    height: 1600,
    alt: 'Exposed wood with darkened, fragmented areas and visible material loss during work.',
    caption: 'Fairfax Station. Exposed wood with darkened, fragmented areas during the rebuild.',
  },
  {
    src: '/images/projects/fairfax-station-rebuild/progress-above.jpeg',
    width: 5120,
    height: 5120,
    alt: 'View from above of exposed framing beside the house and outdoor kitchen. Rebuild in progress.',
    caption: 'Fairfax Station. Exposed framing beside the house. Rebuild in progress.',
  },
  {
    src: '/images/projects/fairfax-station-rebuild/progress-below.jpeg',
    width: 5120,
    height: 5120,
    alt: 'View beneath the exposed wood framing during the ongoing rebuild.',
    caption: 'Fairfax Station. View beneath the exposed framing during the ongoing rebuild.',
  },
  {
    src: '/images/deck-post-replacement/completed.webp',
    width: 675,
    height: 1200,
    alt: 'Loudoun Decks replacement wood post with metal base on a concrete support',
    caption: 'Actual Loudoun Decks project. Completed post and base detail.',
  },
  {
    src: '/images/img05.jpeg',
    width: 1200,
    height: 1600,
    alt: 'Balcony reconstruction in Chantilly, November 2024.',
    caption: 'Balcony reconstruction, Chantilly, November 2024.',
  },
];

function buildRepairPageGraph() {
  const triage = { ...structuralRepairTriageSchema };
  delete triage['@context'];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        dateModified: PAGE_UPDATED,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '[data-speakable]'],
        },
      },
      {
        '@type': 'Article',
        '@id': `${PAGE_URL}#article`,
        headline: 'Deck Repair in Northern Virginia',
        description: 'Inspection-first deck repair guide for deciding when an unsafe or aging deck needs targeted structural repair, resurfacing, or full replacement.',
        url: PAGE_URL,
        image: {
          '@type': 'ImageObject',
          url: 'https://ldndecks.com/social/deck-repair-social.png',
          width: 1600,
          height: 1067,
        },
        author: [
          {
            '@type': 'Person',
            '@id': FOUNDER_ID,
            name: 'Nicolae Zugrav',
            alternateName: 'Nick',
            jobTitle: BUSINESS.founder.jobTitle,
            url: 'https://ldndecks.com/team',
          },
          {
            '@type': 'Organization',
            '@id': ORG_ID,
          },
        ],
        publisher: {
          '@type': 'Organization',
          '@id': ORG_ID,
          name: 'Loudoun Decks',
          logo: {
            '@type': 'ImageObject',
            url: 'https://ldndecks.com/ldndecks-logo.webp',
          },
        },
        datePublished: '2026-06-02',
        dateModified: PAGE_UPDATED,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': PAGE_URL,
        },
        about: {
          '@type': 'Thing',
          name: 'Deck Building in Northern Virginia',
        },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: [
            '[data-speakable]',
            '#deck-repair-answer',
            '#deck-repair-triage',
            '#deck-repair-structural-guides',
            '#deck-repair-decision-resources',
          ],
        },
        isAccessibleForFree: true,
        inLanguage: 'en-US',
      },
      {
        '@type': 'Service',
        '@id': `${PAGE_URL}#service`,
        name: 'Deck Repair & Structural Maintenance',
        serviceType: 'Deck Repair & Structural Maintenance',
        description: 'Inspection-first structural deck repair in Northern Virginia for rotted posts, sinking decks, unsafe railings, ledger issues, and failed-inspection items.',
        url: PAGE_URL,
        category: 'Deck Repair',
        provider: { '@id': ORG_ID },
        areaServed: BUSINESS.areaServed.map((name) => ({
          '@type': 'AdministrativeArea',
          name,
        })),
        isRelatedTo: [
          'https://ldndecks.com/services/deck-inspection',
          'https://ldndecks.com/services/deck-replacement',
          'https://ldndecks.com/services/deck-resurfacing',
        ].map((svcUrl) => ({
          '@type': 'Service',
          '@id': `${svcUrl}#service`,
        })),
      },
      triage,
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        mainEntity: repairFAQs.map((item, index) => ({
          '@type': 'Question',
          '@id': `${PAGE_URL}#faq-${index + 1}`,
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };
}

const expansionSections = [
  {
    title: "Structural Integrity: Beyond Just Surface Aesthetics",
    paragraphs: [
      "Many Northern Virginia homeowners focus on the 'surface' of their deck, but the real danger often lies beneath. In humid climates like Ashburn, Leesburg, and Herndon, moisture trapped against wood structural members leads to 'dry rot'—a fungus that eats away at the load-bearing capacity of your deck. A deck that looks beautiful on top can be a safety hazard underneath if the 6x6 posts or ledger boards are compromised.",
      "Loudoun Decks serves Loudoun, Fairfax, and Prince William counties with inspection-first structural repair planning. Our repair process looks beyond a quick surface fix and focuses on the specific load-path issue found during inspection. Whether the scope is a single rotted post or a larger joist-system correction, safety and local code requirements guide the recommendation.",
      "If you've noticed your deck is sinking, pulling away from the house, or feels 'bouncy' during social gatherings, it's time for a professional structural assessment. We provide written repair scopes after inspection so homeowners can compare repair, resurfacing, and replacement options."
    ]
  },
  {
    title: "Fixing Failed Inspections in Fairfax and Loudoun Counties",
    paragraphs: [
      "One of the most stressful situations a homeowner can face is a failed county building inspection. Whether it was a DIY project or a previous contractor's mistake, a red tag can stall your property sale or prevent you from using your outdoor space. Northern Virginia counties pay close attention to railing height, stair rise and run, and ledger board attachment.",
      "We review inspection reports from Fairfax, Loudoun, and Prince William counties and prepare targeted repairs intended to address the listed issues. From fascia-mounted railing conversions to lateral load connector installations, the goal is a clear repair scope that supports the next inspection step."
    ]
  }
];

export default function DeckRepairPage() {
  return (
    <main>
      <JsonLd data={buildRepairPageGraph()} />
      <ServicesHeader
        subtext="Structural Integrity Specialist"
        title="Deck Repair & Structural Maintenance"
        description="Do not let rot, loose railings, or failing stairs go unreviewed. We inspect structural repair issues, post replacements, and code-sensitive corrections for Northern Virginia homeowners."
      />

      <section data-speakable style={{ background: '#fff8f1', borderLeft: '4px solid var(--color-primary)', padding: '1.25rem 1.5rem', maxWidth: 900, margin: '1.5rem auto', borderRadius: 8 }}>
        <p style={{ margin: 0, lineHeight: 1.7 }}>
          Loudoun Decks inspects rot, railings, and ledgers first. Loudoun Decks 2026 quoted prices: Trex deck resurfacing was $9,020–$12,678 in a recent Chantilly quote. The written estimate is the project price. Minimum project size: $2,400.{' '}
          <Link href="/deck-repair-loudoun-county" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>Deck Repair in Loudoun County</Link>
          {', '}
          <Link href="/deck-repair/woodbridge" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>deck repair in Woodbridge</Link>
          {', or '}
          <Link href="/get-estimate" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>get a written estimate</Link>.
        </p>
      </section>

      <div id="deck-repair-answer" data-speakable="deck-repair-answer">
        <GeoAnswerBlock
          question="When is deck repair enough, and when does repair become replacement?"
          answer="Deck repair may be enough when an assessment confirms isolated damage and an otherwise suitable structure. Widespread decay, movement, failing footings or inadequate connections may require replacement or substantial rebuilding. Replacing surface boards does not resolve a structural problem. Ask for a written assessment that distinguishes reusable framing, required repairs and concealed conditions."
          facts={[
            'Repair path: isolated structural or safety issue',
            'Replacement path: system-wide load-path or framing failure',
            'Ask for damage photos, scope, exclusions and written change-order terms.',
          ]}
          links={[
            { href: '/blog/deck-repair-or-rebuild-fairfax-station', label: 'See what changed the repair plan on a Fairfax Station deck' },
            { href: '/deck-resurfacing-vs-replacement', label: 'Resurface vs replace' },
            { href: '/services/deck-replacement', label: 'Deck replacement' },
            { href: '/deck-safety-inspection-checklist', label: 'Deck safety checklist' },
          ]}
        />
      </div>

      <section style={{ padding: '2.5rem 1.5rem', background: '#fff' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1rem' }}>
            {repairGeoAnswers.map((item) => (
              <section key={item.id} id={item.id} data-speakable={item.id} style={{ border: '1px solid #e2e8f0', borderRadius: 8, padding: '1rem', background: '#fbfdff' }}>
                <h2 style={{ fontSize: '1.08rem', fontWeight: 800, marginBottom: '0.55rem' }}>{item.q}</h2>
                <p style={{ margin: 0, lineHeight: 1.65, color: '#334155' }}>{item.a}</p>
              </section>
            ))}
          </div>
        </div>
      </section>

      <div id="deck-repair-triage" data-speakable="deck-repair-triage">
        <DecisionSupportSection
          eyebrow="Repair triage"
          title="When deck repair is smart, and when it is not"
          intro="This page is for inspection-first structural repair, not cosmetic patching over a failing frame. The goal is to help Northern Virginia homeowners avoid paying for the wrong scope before a contractor has checked the load path."
          columns={repairDecisionColumns}
          links={[
            { href: '/deck-footing-code-northern-virginia', label: 'Check footing code basics' },
            { href: '/tools/deck-load-calculator-virginia', label: 'Check deck load planning' },
            { href: '/tools/deck-beam-span-calculator-virginia', label: 'Review beam span planning' },
            { href: '/get-estimate', label: 'Request an inspection-first scope' },
          ]}
        />
      </div>

      <ServiceMain
        subtitle="Safety First"
        title="Expert Structural Deck Repair Contractor"
        description="From rotted support posts to failed county inspections, we provide the technical expertise needed to restore your deck's safety and integrity."
        listItems={[
          "Replacement of rotted 6x6 support posts",
          "Correction of sinking or uneven decks",
          "Remediation for failed building inspections",
          "Ledger board and joist reinforcement",
          "Railing and stair structural repairs",
          "Rot prevention and wood sealing",
          "Inspection-first written repair scope"
        ]}
        image1="/images/img04.jpeg"
        image2="/images/img53.jpeg"
      />

      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '24px', lineHeight: 1.7 }}>
        <h2>Planning a deck post replacement?</h2>
        <p>See real project photographs, short videos and our pricing for one to five eligible post locations. Assessment and a written scope confirm the work your deck needs.</p>
        <Link href="/services/deck-post-replacement" style={{ textDecoration: 'underline', fontWeight: 600 }}>View deck post replacement pricing and project work →</Link>
      </section>
      <ServiceContentExpansion sections={expansionSections} />

      <section id="deck-repair-structural-guides" data-speakable="deck-repair-structural-guides" style={{ maxWidth: 980, margin: '0 auto', padding: '20px 20px 60px', lineHeight: 1.75 }}>
        <h2 style={{ fontSize: '30px', fontWeight: 700, marginBottom: '16px', color: '#222' }}>Structural Guides Before You Repair</h2>
        <p style={{ fontSize: '18px', color: '#444', marginBottom: '14px' }}>
          The fastest way to separate a small repair from a true structural risk is to inspect the stair system and the deck-to-house connection. Review our{' '}
          <Link href="/tools/deck-stair-calculator" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>Virginia deck stair calculator</Link>
          {' '}to model rise, run and step count, compare it with the{' '}
          <Link href="/education/deck-stair-construction-diagram" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>deck stair construction diagram</Link>
          {' '}for stringers, treads, risers and landing support, use the{' '}
          <Link href="/education/deck-stair-safety-inspection-checklist" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>deck stair safety checklist</Link>
          {' '}to spot red flags, review{' '}
          <Link href="/education/common-deck-stair-inspection-failures-virginia" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>common stair inspection failures</Link>
          {', then compare the house attachment against our '}
          <Link href="/education/ledger-board-flashing-deck-attachment-virginia" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>ledger board flashing guide</Link>.
        </p>
        <p style={{ fontSize: '18px', color: '#444' }}>
          If either area is loose, rotted, over-notched, under-supported or missing proper exterior hardware, the safer path may be structural repair or replacement instead of surface-only work. When posts, piers or settlement are part of the concern, use the{' '}
          <Link href="/tools/deck-footing-depth-calculator-virginia" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>Deck Footing Depth Calculator Virginia</Link>
          {' '}to review footing depth, diameter and frost-depth planning before the repair conversation.
        </p>
      </section>

      <ServiceInclusions
        title="Our Structural Repair Capabilities"
        description="We focus on the critical load-bearing components that keep your deck safe for your family and guests."
        items={repairInclusions}
      />

      <ProcessSteps />

      <section id="repair-vs-rebuild" style={{ maxWidth: 1100, margin: '0 auto', padding: '24px 24px 8px', lineHeight: 1.7 }}>
        <h2 style={{ fontSize: '30px', fontWeight: 800, marginBottom: '12px' }}>Repair vs rebuild: when we recommend a rebuild</h2>
        <p>
          Deck repair may be enough when an assessment confirms isolated damage and an otherwise suitable structure. Widespread decay, movement, failing footings or inadequate connections may require replacement or substantial rebuilding. Replacing surface boards does not resolve a structural problem.
        </p>
        <p>
          Repair should turn into replacement when structural problems are widespread, repeated, or tied to the deck main load path. Serious ledger issues, failing footings, extensive rot, unstable stairs, leaning rail posts, or major framing movement usually point toward replacement or substantial rebuilding rather than cosmetic repair. That includes multiple joists, beams, posts, stairs, or the ledger connection showing rot, movement, or unsafe fastening, a deck pulling away from the house, shifting footings, or a frame that cannot safely support new composite boards.
        </p>
        <p>
          If the frame is not sound, replacement is safer than covering old problems with new boards. On a Fairfax Station project, the original scope was a repair. Once the team began the work, they found deterioration and rot extensive enough that, in their judgment, continuing with repairs no longer made sense. The scope changed to a full rebuild, which is still underway. That describes the team&apos;s assessment of that project. It is not a formal structural safety determination, and it is not a claim that rebuilding cost less. Read the{' '}
          <Link href="/blog/deck-repair-or-rebuild-fairfax-station" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>Fairfax Station repair-to-rebuild project</Link>
          {' '}and compare a full{' '}
          <Link href="/services/deck-replacement" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>deck replacement</Link>
          {' '}when the load path is no longer a repair.
        </p>
        <p>
          A deteriorated post can still be a repair when the rest of the frame is suitable. The post photograph is from a Loudoun Decks post-replacement project. The balcony photograph is the Chantilly balcony reconstruction from November 2024. See{' '}
          <Link href="/services/deck-post-replacement" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>deck post replacement</Link>
          {' '}for that scope.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '16px', marginTop: '18px' }}>
          {rebuildPhotos.map((photo) => (
            <figure key={photo.src} style={{ margin: 0 }}>
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 700px) 100vw, 320px"
                style={{ width: '100%', height: 'auto', borderRadius: 8 }}
              />
              <figcaption style={{ fontSize: '0.92rem', color: '#444', marginTop: '8px' }}>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <ServicesFAQ
        canonicalUrl="https://ldndecks.com/services/deck-repair"
        title="Deck Repair & Safety FAQs"
        faqs={repairFAQs}
        withSchema={false}
      />

      <ServiceAreasGrid />

      <ServicesCallToAction />

      <section id="deck-repair-decision-resources" data-speakable="deck-repair-decision-resources" style={{ padding: '2rem 1.5rem', maxWidth: 900, margin: '0 auto' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Repair Decision Resources</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {[
            ['/education/deck-stair-code-rise-run-virginia', 'Virginia Deck Stair Code Guide'],
            ['/education/ledger-board-flashing-deck-attachment-virginia', 'Ledger Board Flashing Guide'],
            ['/deck-footing-code-northern-virginia', 'Deck Footing Code in Northern Virginia'],
            ['/deck-resurfacing-vs-replacement', 'Resurfacing vs Full Replacement'],
            ['/services/deck-inspection', 'Professional Deck Inspection Service'],
            ['/deck-repair-loudoun-county', 'Deck Repair in Loudoun County'],
            ['/services/deck-replacement', 'Full Deck Replacement'],
            ['/services/deck-resurfacing', 'Deck Resurfacing'],
            ['/deck-cost-calculator', 'Free Deck Cost Calculator'],
            ['/deck-permit-fairfax-county-virginia', 'Fairfax County Deck Permit Guide'],
            ['/deck-permit-loudoun-county-virginia', 'Loudoun County Deck Permit Guide'],
            ['/reviews', 'Customer Reviews'],
            ['/bbb-accredited-deck-builder-virginia', 'BBB Accredited Deck Builder'],
            ['/get-estimate', 'Request a Structural Repair Estimate'],
          ].map(([href, text]) => (
            <li key={href} style={{ marginBottom: '0.5rem' }}>
              <Link href={href} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{text} →</Link>
            </li>
          ))}
        </ul>
      </section>

      <RelatedGuides currentPath="/services/deck-repair" category="ai-retrieval" />
      <NamedAuthor context="Northern Virginia" lastUpdated={PAGE_UPDATED} />

      <ContactHome />
    </main>
  );
}
