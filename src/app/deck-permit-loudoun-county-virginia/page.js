import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import ArticleSchema from '@/components/ArticleSchema';
import SimpleCTA from '@/components/SimpleCTA';
import ContactHome from '@/components/ContactHome';
import RelatedGuides from '@/components/RelatedGuides';
import { buildMetadata } from '@/lib/seo';
import WebPageSchema from '@/components/WebPageSchema';
import NamedAuthor from '@/components/NamedAuthor';
import CallLink from '@/components/CallLink';
import GeoAnswerBlock from '@/components/GeoAnswerBlock';

export const metadata = buildMetadata({
  path: '/deck-permit-loudoun-county-virginia',
  title: 'Loudoun County Deck Permit Guide (2026) | Loudoun Decks',
  description: 'Loudoun County deck permit guide for 2026: building and zoning permits, setbacks, HOA review, inspections, and how to confirm current county requirements.',
  image: '/social/deck-permit-loudoun-county-social.png',
});

const permitFaqs = [
  {
    q: "How much does a deck permit cost in Loudoun County?",
    a: "Loudoun County publishes current deck permit fees on its official deck page. Fees can differ by project and jurisdiction, including whether county plan specifications are used, so verify the current amount on the official Loudoun County building permits page before budgeting or filing.",
  },
  {
    q: "Do all decks need a permit in Loudoun County?",
    a: "Loudoun County states that all decks require both a building permit and a zoning permit. Requirements can differ inside incorporated towns, so confirm the reviewing jurisdiction and current instructions before submitting plans.",
  },
  {
    q: "How deep do deck footings need to be in Loudoun County?",
    a: "Deck footings must be a minimum of 24 inches deep to reach below the frost line and prevent seasonal shifting or frost heave.",
  },
  {
    q: "Do I need 2x8 or 2x10 joists for my deck?",
    a: "It depends on the span. 2x8s typically support up to 10 feet, while 2x10s safely cover 12 to 14 feet. We recommend 12-inch spacing for heavy composite decking like Trex.",
  },
  {
    q: "Can I attach a deck ledger to brick veneer?",
    a: "No. Virginia building code prohibits attaching a ledger board directly to brick veneer or stone siding. It must be attached to the structural rim joist of the house.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://ldndecks.com/deck-permit-loudoun-county-virginia#faq",
  url: "https://ldndecks.com/deck-permit-loudoun-county-virginia",
  mainEntity: permitFaqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: {
      "@type": "Answer",
      text: a,
    },
  })),
};

const S = {
  h2: { fontSize: '2.2rem', fontWeight: 800, marginBottom: '1.5rem', color: 'var(--color-dark)', borderLeft: '5px solid var(--color-primary)', paddingLeft: '1rem' },
  h3: { fontSize: '1.6rem', fontWeight: 700, margin: '2.5rem 0 1.25rem', color: 'var(--color-primary)' },
  p: { marginBottom: '1.25rem', lineHeight: 1.8, color: '#333', fontSize: '1.05rem' },
  list: { paddingLeft: '1.5rem', marginBottom: '2rem' },
  listItem: { marginBottom: '0.75rem', lineHeight: 1.7 },
  th: { padding: '1.2rem', textAlign: 'left', borderBottom: '3px solid var(--color-primary)', background: '#fcfcfc', fontWeight: 800, fontSize: '0.9rem', textTransform: 'uppercase' },
  td: { padding: '1.2rem', borderBottom: '1px solid #eee', fontSize: '0.95rem' },
  callout: { background: '#f0f7ff', borderLeft: '4px solid #0070f3', padding: '1.5rem', borderRadius: '0 8px 8px 0', margin: '2rem 0' },
};

export default function LoudounPermitPage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <WebPageSchema dateModified="2026-10-18" url="https://ldndecks.com/deck-permit-loudoun-county-virginia" name="Loudoun County Deck Permit Guide (2026) | Loudoun Decks" description="Loudoun County deck permit guide for 2026: building and zoning permits, setbacks, HOA review, inspections, and how to confirm current county requirements." speakable />
      <ArticleSchema
        title="Virginia Deck Building Code: 2026 Loudoun Permit Guide"
        description="Granular technical guide for 2026 Loudoun County deck permits. Footing depths, joist spans, ledger flashing, and LandMARC portal walkthrough."
        path="/deck-permit-loudoun-county-virginia"
        image="/images/blog-permit-guide.png"
        datePublished="2026-04-21"
        dateModified="2026-10-18"
      />

      {/* Hero Section */}
      <section style={{ background: 'linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.75)), url(/images/blog-permit-guide.png)', backgroundSize: 'cover', backgroundPosition: 'center', color: '#fff', padding: '8rem 0' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 1.5rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 900, marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '-1px' }}>2026 Loudoun Permit Guide</h1>
          <p style={{ color: '#fff', fontSize: '1.4rem', maxWidth: '800px', margin: '0 auto', fontWeight: 300, opacity: 0.9 }}>Technical compliance for Virginia residential deck construction. From LandMARC portals to structural load paths.</p>
        </div>
      </section>

      {/* Quick Answer */}
      <section data-speakable="true" style={{ background: '#fff3e0', borderLeft: '4px solid var(--color-primary)', padding: '1.5rem 0' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>
          <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Quick Answer:</p>
          <p><strong>Loudoun County states that all decks require a building permit and a zoning permit.</strong> Its current deck page publishes the fee schedule for a typical deck and for projects that use county plan specifications. Fees, intake, and review timing can change by project and jurisdiction, so verify the current details on the <Link href="https://www.loudoun.gov/1166/Decks" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>official Loudoun County deck page</Link> and <Link href="https://www.loudoun.gov/6084/Residential-Permits-Processing-Dashboard" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>residential permit dashboard</Link>. <CallLink style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Call (571) 655-7207</CallLink> to discuss permit coordination for your scope.</p>
        </div>
      </section>

      <GeoAnswerBlock
        question="Do decks in Loudoun County need permits and HOA approval?"
        answer="Loudoun County states that all decks require building and zoning permits. Many community projects also require separate HOA architectural approval. County review covers zoning and building requirements; an HOA may separately review appearance, materials, colors, railings, screening, and neighborhood design rules. Confirm the reviewing jurisdiction and current county instructions before filing."
        facts={[
          'Permit surface: Loudoun County LandMARC',
          'HOA surface: community architectural review or ARC/DRB process',
          'Source checked: official Loudoun County deck guidance, July 19, 2026',
        ]}
        links={[
          { href: 'https://www.loudoun.gov/1166/Decks', label: 'Official Loudoun County deck guidance' },
          { href: 'https://www.loudoun.gov/6084/Residential-Permits-Processing-Dashboard', label: 'Official permit dashboard' },
          { href: '/hoa-deck-rules-northern-virginia', label: 'HOA deck rules' },
          { href: '/deck-permit-fairfax-county-virginia', label: 'Fairfax permit guide' },
          { href: '/lead-magnets/nova-deck-permit-checklist-2026', label: 'Permit checklist' },
        ]}
      />

      <article style={{ padding: '5rem 0', background: '#fff' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>

          <ul style={S.list}>
            <li style={S.listItem}><strong>Project Essentials:</strong> Loudoun County states that all decks require zoning and building permits; HOA review is a separate community requirement when applicable.</li>
            <li style={S.listItem}>The new digital <strong>LandMARC system</strong> demands specific PDF plan formats.</li>
            <li style={S.listItem}>Permit records and approved plans help document the project for inspections, future alterations, and property transactions.</li>
            <li style={S.listItem}>We prepare projects around current code requirements and coordinate reviewer comments when they arise.</li>
          </ul>

          {/* ===== SECTION 1: Exemptions ===== */}
          <h2 style={S.h2}>Do all decks need permits in Loudoun County?</h2>
          <p style={S.p}>Yes. Loudoun County&apos;s current deck guidance states that <strong>all decks require a building permit and a zoning permit</strong>. Projects inside incorporated towns may follow a different reviewing path, and HOA approval does not replace county permits. Confirm the jurisdiction and current filing instructions on the <Link href="https://www.loudoun.gov/1166/Decks" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>official county deck page</Link> before construction. For a homeowner overview, read <Link href="/blog/do-i-need-a-permit-for-a-deck-loudoun" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>do I need a building permit for a deck in Virginia?</Link></p>

          <div style={S.callout}>
            <p style={{ margin: 0, fontWeight: 600 }}>Important Note:</p>
            <p style={{ margin: '0.5rem 0 0' }}>Do not use general Virginia exemption summaries to override Loudoun County&apos;s published deck instructions. Confirm both building and zoning requirements with the authority that will review the property.</p>
          </div>

          <ul style={S.list}>
            <li style={S.listItem}>Starting work before the required approvals can lead to corrections, delays, or enforcement action; confirm the current process with the county before construction.</li>
            <li style={S.listItem}>Keep approved plans, permit records, and inspection results with the property&apos;s project documents.</li>
            <li style={S.listItem}>If an older deck needs structural corrections before review, compare the scope with our <Link href="/services/deck-repair" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>deck repair service</Link> and <Link href="/services/deck-replacement" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>deck replacement service</Link>.</li>
          </ul>

          {/* ===== SECTION 2: LandMARC Portal ===== */}
          <h2 style={S.h2}>How do I complete a LandMARC deck permit application?</h2>
          <p style={S.p}>The LandMARC deck permit application requires homeowners to digitally upload PDF architectural plans, a plat map showing Loudoun County setback requirements, and specific structural details directly to the county portal. The Loudoun County permit dashboard tracks progress; missing approvals or incomplete documents can delay review and trigger correction requests.</p>

          <div style={{ position: 'relative', width: '100%', height: '400px', borderRadius: '16px', overflow: 'hidden', margin: '3rem 0', boxShadow: '0 15px 35px rgba(0,0,0,0.1)' }}>
            <Image
              src="/images/permit-portal.png"
              alt="Loudoun County LandMARC digital permit portal interface"
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 900px) 100vw, 900px"
            />
          </div>

          <p style={S.p}>While many recommend DIY permitting to save money, there is a strong case for professional management when facing multi-departmental reviews. Handling <Link href="/hoa-deck-rules-northern-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Loudoun County HOA Deck Rules</Link> alone often results in mismatched specifications between the architectural review board and county engineers.</p>

          <h3 style={S.h3}>The 5-Step Approval Process:</h3>
          <ol style={S.list}>
            <li id="how-to-step-1" style={S.listItem}><strong>Obtain zoning clearance:</strong> Mark exact setbacks on your certified property plat.</li>
            <li id="how-to-step-2" style={S.listItem}><strong>Secure written HOA approval:</strong> Use material samples and preliminary renderings.</li>
            <li id="how-to-step-3" style={S.listItem}><strong>Upload engineered drawings:</strong> Include load paths, footing layout, joist span and spacing, beam and post spacing, stair geometry, ledger attachment, flashing, and other structural details. For early footing planning, use the <Link href="/tools/deck-footing-depth-calculator-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Deck Footing Depth Calculator Virginia</Link>; for framing assumptions, use the <Link href="/tools/deck-joist-span-calculator-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Deck Joist Span Calculator Virginia</Link> and <Link href="/tools/deck-beam-span-calculator-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Deck Beam Span Calculator Virginia</Link>; if you want to understand the house connection before permit review, read our <Link href="/education/ledger-board-flashing-deck-attachment-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>ledger board flashing guide</Link>; for stair dimensions, use the <Link href="/tools/deck-stair-calculator" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Virginia deck stair calculator</Link> and the <Link href="/education/deck-stair-code-rise-run-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Virginia deck stair code guide</Link>.</li>
            <li id="how-to-step-4" style={S.listItem}><strong>Confirm and pay current fees:</strong> Use the county&apos;s published deck guidance for the applicable project type and jurisdiction.</li>
            <li id="how-to-step-5" style={S.listItem}><strong>Monitor dashboard:</strong> Address reviewer comments or required corrections immediately.</li>
          </ol>

          {/* ===== SECTION 3: Footings ===== */}
          <h2 style={S.h2}>How deep do deck footings need to be in Virginia?</h2>
          <p style={S.p}>Deck footings in Virginia must reach suitable bearing soil and be protected from frost. Loudoun County&apos;s typical deck guidance uses a <strong>24-inch minimum footing depth</strong>, but hole diameter and final depth increase based on load, soil bearing capacity, slope, height and field conditions. Use the <Link href="/tools/deck-footing-depth-calculator-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Deck Footing Depth Calculator Virginia</Link> for early planning, then confirm the actual detail through permit review and footing inspection.</p>

          <div style={{ overflowX: 'auto', marginBottom: '3rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={S.th}>Tributary Load Area</th>
                  <th style={S.th}>Soil Bearing Capacity</th>
                  <th style={S.th}>Required Footing Diameter</th>
                  <th style={S.th}>Minimum Depth</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={S.td}>20 sq. ft.</td>
                  <td style={S.td}>1,500 psf</td>
                  <td style={S.td}>16 inches</td>
                  <td style={S.td}>24 inches</td>
                </tr>
                <tr style={{ background: '#f9f9f9' }}>
                  <td style={S.td}>40 sq. ft.</td>
                  <td style={S.td}>1,500 psf</td>
                  <td style={S.td}>20 inches</td>
                  <td style={S.td}>24 inches</td>
                </tr>
                <tr>
                  <td style={S.td}>60 sq. ft.</td>
                  <td style={S.td}>1,500 psf</td>
                  <td style={S.td}>24 inches</td>
                  <td style={S.td}>24 inches</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* ===== SECTION 4: Joist Spans ===== */}
          <h2 style={S.h2}>Do I need 2x8 or 2x10 joists for my deck?</h2>
          <p style={S.p}>The choice between 2x8 and 2x10 joists depends on your clear span; 2x8s typically support spans up to 10 feet, while 2x10s safely cover 12 to 14 feet. We specify premium framing for heavy composite decking like Trex and TimberTech, which often require <strong>12-inch on-center spacing</strong> rather than the standard 16-inch spacing to prevent structural deflection. For a plain-English span breakdown, use the <Link href="/tools/deck-joist-span-calculator-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Deck Joist Span Calculator Virginia</Link> and then read <Link href="/blog/2x8-vs-2x10-deck-joists" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>2x8 vs 2x10 deck joists</Link>.</p>
          <p style={S.p}>Stairs are reviewed as part of the full structural system, especially on elevated decks. Our <Link href="/tools/deck-stair-calculator" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Virginia deck stair calculator</Link> helps homeowners model rise, run, step count and stair angle, while the <Link href="/education/deck-stair-construction-diagram" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>deck stair construction diagram</Link> shows how treads, risers, stringers, hangers, and landings fit together before the framing inspection. The <Link href="/education/deck-stair-code-rise-run-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>stair code guide</Link> covers rise, run, handrail, guard, and landing requirements. Homeowners preparing for final inspection can also use the <Link href="/education/deck-stair-safety-inspection-checklist" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>deck stair safety checklist</Link> and review <Link href="/education/common-deck-stair-inspection-failures-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>common stair inspection failures</Link> before corrections become expensive.</p>

          <div style={{ overflowX: 'auto', marginBottom: '3rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={S.th}>Joist Size (Southern Pine)</th>
                  <th style={S.th}>Spacing (On-Center)</th>
                  <th style={S.th}>Maximum Allowable Span</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={S.td}>2x8</td>
                  <td style={S.td}>16 inches</td>
                  <td style={S.td}>10 feet, 6 inches</td>
                </tr>
                <tr style={{ background: '#f9f9f9' }}>
                  <td style={S.td}>2x8</td>
                  <td style={S.td}>12 inches</td>
                  <td style={S.td}>11 feet, 4 inches</td>
                </tr>
                <tr>
                  <td style={S.td}>2x10</td>
                  <td style={S.td}>16 inches</td>
                  <td style={S.td}>13 feet, 4 inches</td>
                </tr>
                <tr style={{ background: '#f9f9f9' }}>
                  <td style={S.td}>2x10</td>
                  <td style={S.td}>12 inches</td>
                  <td style={S.td}>14 feet, 6 inches</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ position: 'relative', width: '100%', height: '400px', borderRadius: '16px', overflow: 'hidden', margin: '3rem 0' }}>
            <Image
              src="/images/deck-inspection.png"
              alt="Professional Loudoun County building inspector checking deck joists and structural hangers"
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 900px) 100vw, 900px"
            />
          </div>

          {/* ===== SECTION 5: Ledger & Safety ===== */}
          <h2 style={S.h2}>Structural Ledger & Moisture Management</h2>
          <p style={S.p}>The biggest pitfall with ledger installation is improper moisture management. As of 2026, stringent flashing rules mandate continuous layers to prevent water intrusion and dry rot. <strong>You cannot attach a ledger board directly to brick veneer or stone siding.</strong></p>
          
          <ul style={S.list}>
            <li style={S.listItem}>Install Z-flashing behind the exterior weather barrier.</li>
            <li style={S.listItem}>Stagger 1/2-inch hot-dipped galvanized bolts according to joist span length.</li>
            <li style={S.listItem}>Ensure solid wood blocking inside the house structure.</li>
            <li style={S.listItem}>Never use standard wood screws for structural ledger attachment.</li>
          </ul>

          <h2 style={S.h2}>Stair and Railing Height Codes</h2>
          <p style={S.p}>Virginia code requires guardrails to be at least <strong>36 inches high</strong> for platforms over 30 inches above grade. Stairs require an <strong>8 1/4-inch maximum riser</strong> and <strong>9-inch minimum tread</strong>. Ensuring code compliance prevents falls and guarantees that rails can withstand a 200-pound concentrated load.</p>

          <h2 style={{ ...S.h2, marginTop: '3rem' }}>Loudoun Deck Permit FAQs</h2>
          {permitFaqs.map((faq) => (
            <details key={faq.q} style={{ border: '1px solid #e5e5e5', borderRadius: 8, padding: '1.25rem', marginBottom: '0.75rem' }}>
              <summary style={{ fontWeight: 700, cursor: 'pointer', fontSize: '1.05rem' }}>{faq.q}</summary>
              <p style={{ margin: '1rem 0 0', lineHeight: 1.7, color: '#555' }}>
                {faq.a.includes('official Loudoun County building permits page') ? (
                  <>
                    Loudoun County publishes current deck permit fees on its official deck page. Fees can differ by project and jurisdiction, including whether county plan specifications are used, so verify the current amount on the{' '}
                    <a href="https://www.loudoun.gov/buildingpermits" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>official Loudoun County building permits page</a>
                    {' '}before budgeting or filing.
                  </>
                ) : faq.a}
              </p>
            </details>
          ))}

          <div style={{ background: 'var(--color-dark)', color: '#fff', borderRadius: '16px', padding: '3.5rem', textAlign: 'center', marginTop: '4rem' }}>
            <h3 style={{ color: '#fff', fontSize: '2rem', marginTop: 0, marginBottom: '1rem' }}>We Build for Permit Approval</h3>
            <p style={{ color: '#ccc', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto 2.5rem' }}>Navigating LandMARC and Virginia USBC shouldn&apos;t be your full-time job. We prepare the drawings, submit the package, coordinate inspections, and explain any reviewer comments before they become change-order surprises.</p>
            <Link href="/get-estimate" style={{ background: 'var(--color-primary)', color: '#fff', padding: '1.25rem 3rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 800, display: 'inline-block', fontSize: '1.1rem', transition: 'transform 0.2s' }}>Request Your Technical Consultation</Link>
          </div>

        </div>
      </article>

      <section style={{ padding: '2rem 1.5rem', maxWidth: 900, margin: '2rem auto 0', background: '#fff7f1', border: '1px solid #f3d3bd', borderRadius: 12 }}>
        <p style={{ margin: 0, color: '#7a3210', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, fontSize: 12 }}>Free download</p>
        <h2 style={{ margin: '6px 0 6px', fontSize: '1.4rem' }}>2026 NoVA Deck Permit Checklist</h2>
        <p style={{ margin: '0 0 12px', color: '#333' }}>The full 6-stage printable checklist that walks you through pre-design, contractor verification, site plan, HOA review, inspections, and final closeout across Loudoun, Fairfax, PWC, and Arlington.</p>
        <Link href="/lead-magnets/nova-deck-permit-checklist-2026" style={{ color: '#d14817', fontWeight: 700, textDecoration: 'underline' }}>Open the printable checklist →</Link>
      </section>

      <section style={{ padding: '2rem 1.5rem', maxWidth: 900, margin: '0 auto' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Related Loudoun &amp; Permit Cost Guides</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/deck-permit-hoa-cost-loudoun-county" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Loudoun Permit + HOA Cost Planning Guide →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/hoa-deck-rules-northern-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Northern Virginia HOA Deck Rules →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/ashburn-composite-deck-cost-financing" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Ashburn Composite Deck Cost &amp; Financing →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/deck-payment-estimator" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Deck Payment Estimator →</Link></li>
        </ul>
      </section>

      <section style={{ padding: '1.5rem', maxWidth: 900, margin: '0 auto 2rem', background: '#f7fbff', border: '1px solid #d8e8f7', borderRadius: 12 }}>
        <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.35rem' }}>What your estimate clarifies</h2>
        <p style={{ margin: 0, color: '#333', lineHeight: 1.7 }}>
          Our written estimate identifies the permit assumptions, drawing requirements, inspection coordination, and HOA/ARC support included in the proposed scope. Confirm current county fees and any separate HOA charges before signing.
        </p>
      </section>

      <SimpleCTA title="Ready for a Code-Compliant Deck?" buttonText="Get Free Estimate" link="/get-estimate" />
      <RelatedGuides currentPath="/deck-permit-loudoun-county-virginia" />
      <NamedAuthor context="Loudoun County" lastUpdated="2026-10-18" />

      <ContactHome />
    </>
  );
}
