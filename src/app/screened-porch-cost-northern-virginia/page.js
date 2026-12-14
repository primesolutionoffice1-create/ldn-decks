import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import SimpleCTA from '@/components/SimpleCTA';
import ContactHome from '@/components/ContactHome';
import RelatedGuides from '@/components/RelatedGuides';
import TrustBanner from '@/components/TrustBanner';
import NamedAuthor from '@/components/NamedAuthor';
import { buildMetadata } from '@/lib/seo';
import { FOUNDER_ID, ORG_ID, WEBSITE_ID } from '@/lib/business';
import { PLANNING_DISCLAIMER, SCREENED_PORCH_ANGI_URL, SCREENED_PORCH_HOMEADVISOR_URL } from '@/lib/externalPlanningRanges';
import QuotedPricesBlock from '@/components/QuotedPricesBlock';

const PAGE_PATH = '/screened-porch-cost-northern-virginia';
const PAGE_URL = `https://ldndecks.com${PAGE_PATH}`;
const PAGE_TITLE = '2026 Screened Porch Cost NoVA | Pricing Scenarios';
const DATE_PUBLISHED = '2026-10-31';
const DATE_MODIFIED = '2026-12-03';
const DATE_MODIFIED_LABEL = 'December 3, 2026';
const PORCH_PRICE_BLOCK =
  'A roofed or screened porch with an attached open deck was $77,000–$112,500 in recent written quotes.';
const description = `${PORCH_PRICE_BLOCK} A written estimate is the only project price.`;
const directAnswer = `${PORCH_PRICE_BLOCK} Screening an existing deck or porch is priced in a written estimate after a site visit.`;
const costByType = [
  ['A new roofed or screened porch with an attached open deck', '$77,000–$112,500 (recent written quotes)'],
  ['Screening an existing deck or porch', 'Priced in a written estimate after a site visit'],
];

export const metadata = buildMetadata({
  path: PAGE_PATH,
  title: PAGE_TITLE,
  description,
  image: '/social/screened-porch-cost-northern-virginia-social.png',
});

const faqs = [
  { q: 'How much does a screened porch cost in Northern Virginia?', a: directAnswer },
  { q: 'Is a screened porch worth it?', a: 'Resale recovery is not a fixed percentage. The 2025 Cost vs Value report does not include a screened porch category, so this page does not publish an ROI figure. Loudoun Decks prices each porch in a written estimate.' },
  { q: 'Can you add screens to an existing deck?', a: 'Often yes, if the framing can carry the added roof. The $77,000–$112,500 range is for a new roofed or screened porch built with an attached open deck, from recent written quotes. It is not the price for screening an existing deck or porch. Screening an existing deck or porch is priced in a written estimate after a site visit.' },
  { q: 'What are EZE-Breeze windows?', a: 'Vinyl panels that convert a screened porch into a 3-season room. Slide up for airflow, close for wind and rain protection. EZE-Breeze was part of some roofed porch quotes inside the $77,000–$112,500 porch-and-deck set from recent written quotes. That is not a separate price and not a guarantee. The written estimate after a site visit is the only project price.' },
  { q: 'What changes a screened porch estimate the most?', a: 'Footprint and roof shape move the written estimate more than any single finish. A shed roof off the existing eave is a smaller roof scope than a gable or hip roof. The screening system, floor finish, ceiling, and electrical rough-in are separate lines in the same estimate. This page does not publish a price for each line.' },
  { q: 'How long does a screened porch take?', a: 'The schedule depends on HOA review, county plan review, material lead times, and the construction scope. The written estimate states the schedule for that property.' },
];

const faqEntities = faqs.map(({ q, a }) => ({
  '@type': 'Question',
  name: q,
  acceptedAnswer: { '@type': 'Answer', text: a },
}));

const pageGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: PAGE_TITLE,
      description,
      isPartOf: { '@id': WEBSITE_ID },
      publisher: { '@id': ORG_ID },
      datePublished: DATE_PUBLISHED,
      dateModified: DATE_MODIFIED,
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '[data-speakable]'],
      },
    },
    {
      '@type': 'Article',
      '@id': `${PAGE_URL}#article`,
      headline: 'How Much Does a Screened Porch Cost in Northern Virginia?',
      description,
      url: PAGE_URL,
      image: 'https://ldndecks.com/social/screened-porch-cost-northern-virginia-social.png',
      datePublished: DATE_PUBLISHED,
      dateModified: DATE_MODIFIED,
      author: { '@id': FOUNDER_ID },
      publisher: { '@id': ORG_ID },
      mainEntityOfPage: { '@id': `${PAGE_URL}#webpage` },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['[data-speakable]'],
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      url: PAGE_URL,
      mainEntity: faqEntities,
    },
  ],
};

const S = { h2: { fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.5rem' }, h3: { fontSize: '1.2rem', fontWeight: 600, margin: '1.5rem 0 0.5rem' }, p: { marginBottom: '1rem', lineHeight: 1.7 }, th: { padding: '0.75rem', textAlign: 'left', borderBottom: '2px solid #ddd' }, td: { padding: '0.75rem', borderBottom: '1px solid #eee' } };

export default function ScreenedPorchCostPage() {
  return (
    <>
      <JsonLd data={pageGraph} />

      <section style={{ background: 'var(--color-dark)', color: '#fff', padding: '4rem 0' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>How Much Does a Screened Porch Cost in Northern Virginia?</h1>
          <p style={{ color: '#ccc', fontSize: '1.1rem' }}>Loudoun Decks 2026 quoted prices for a roofed or screened porch with an attached open deck. External benchmarks are labeled below.</p>
        </div>
      </section>
      <TrustBanner />

      <section style={{ background: '#fff3e0', borderLeft: '4px solid var(--color-primary)', padding: '1.5rem 0' }} data-speakable="true">
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>
          <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Quick Answer:</p>
          <p data-speakable>{directAnswer}</p>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, margin: '1rem 0 0.75rem' }}>Cost by project type</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95rem', background: '#fff' }}>
              <thead>
                <tr>
                  {['Project type', 'Cost'].map((heading) => <th key={heading} style={S.th}>{heading}</th>)}
                </tr>
              </thead>
              <tbody>
                {costByType.map(([type, cost]) => (
                  <tr key={type}>
                    <th style={{ ...S.td, fontWeight: 600 }}>{type}</th>
                    <td style={S.td}>{cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 900, margin: '0 auto', padding: '1.5rem 1.5rem 0' }}>
        <NamedAuthor context="Loudoun, Fairfax, and Prince William counties" lastUpdated={DATE_MODIFIED_LABEL} />
      </section>

      <article style={{ padding: '4rem 0' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>

          <div style={{ position: 'relative', width: '100%', height: '400px', borderRadius: '12px', overflow: 'hidden', marginBottom: '2rem' }}>
            <Image
              src="/images/img23.jpeg"
              alt="Custom screened-in porch with EZE-Breeze windows in Northern Virginia"
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 900px) 100vw, 900px"
              quality={70}
              priority
            />
          </div>

          <QuotedPricesBlock paragraphs={[PORCH_PRICE_BLOCK]} />
          <h2 style={S.h2}>External benchmarks</h2>
          <p style={S.p}>{PLANNING_DISCLAIMER}</p>
          <p style={S.p}>National 2026 screened-porch guides are linked in the table. This page does not repeat those national figures. They are not a Loudoun Decks price.</p>
          <div style={{ overflowX: 'auto', marginBottom: '2rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
              <caption style={{ textAlign: 'left', padding: '0 0 0.75rem', fontWeight: 600 }}>External benchmarks, not a Loudoun Decks price</caption>
              <thead>
                <tr style={{ background: '#f5f5f5' }}>
                  {['Scenario', 'Assumptions', 'National 2026 data', 'Source and year'].map((h) => <th key={h} style={S.th}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th style={S.td}>New screened porch</th>
                  <td style={S.td}>Built from scratch. Northern Virginia labor, permits, HOA review, and roof tie-ins are a different scope from a national guide.</td>
                  <td style={S.td}>Published on the linked national guides. This page does not repeat that range.</td>
                  <td style={S.td}>
                    <a href={SCREENED_PORCH_ANGI_URL} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Angi, updated August 3, 2026</a>
                    {' · '}
                    <a href={SCREENED_PORCH_HOMEADVISOR_URL} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>HomeAdvisor, Build a Porch, 2026</a>
                  </td>
                </tr>
                <tr style={{ background: '#fafafa' }}>
                  <th style={S.td}>Screen an existing covered porch</th>
                  <td style={S.td}>A covered porch is already in place. A new roof, new footings, and a new structure are a different scope.</td>
                  <td style={S.td}>Published on the linked national guides. This page does not repeat that range.</td>
                  <td style={S.td}>
                    <a href={SCREENED_PORCH_ANGI_URL} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Angi, updated August 3, 2026</a>
                    {' · '}
                    <a href={SCREENED_PORCH_HOMEADVISOR_URL} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>HomeAdvisor, 2026</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={S.p}>Loudoun County says its Typical Deck detail cannot be used for a screened porch, which needs a full plan set, so this page does not publish a flat Loudoun screened-porch permit fee. Fairfax County requires a permit for screen porches and calculates the fee in PLUS. The published minimum base fee is $141.75 plus levy and surcharge (<a href="https://www.fairfaxcounty.gov/landdevelopment/sites/landdevelopment/files/assets/documents/fee-schedule.pdf" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>2026 fee schedule</a>). That minimum is not a porch total. See <a href="https://www.loudoun.gov/1166/Decks" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Loudoun County Decks</a> (accessed October 18, 2026) and <a href="https://www.fairfaxcounty.gov/landdevelopment/when-permit-required" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Fairfax County permit rules</a>.</p>

          <h2 style={S.h2}>Scope examples, not prices</h2>
          <p style={S.p}>These descriptions organize a written estimate. They are not priced tiers, and they are not a screen-only price.</p>
          <h3 style={S.h3}>Basic, about 150 to 200 square feet</h3>
          <ul style={{ margin: '0 0 1rem 1.25rem', lineHeight: 1.7 }}>
            <li>Concrete footings below the frost depth the county requires</li>
            <li>Pressure-treated framing and a pressure-treated floor</li>
            <li>Simple gable or shed roof with architectural shingles matched to the home</li>
            <li>Standard aluminum-frame fiberglass screening</li>
            <li>Painted trim and fascia, with an open-rafter ceiling, a ceiling fan, and one outlet</li>
          </ul>
          <h3 style={S.h3}>Mid-range, about 200 to 300 square feet</h3>
          <ul style={{ margin: '0 0 1rem 1.25rem', lineHeight: 1.7 }}>
            <li>Tongue-and-groove pine or cedar ceiling</li>
            <li>Recessed lighting, a ceiling fan rough-in, and more than one outlet</li>
            <li>EZE-Breeze or a heavier aluminum screen frame</li>
            <li>Composite or cedar porch floor and an upgraded railing</li>
            <li>Painted or stained interior trim matched to the home</li>
          </ul>
          <h3 style={S.h3}>Premium</h3>
          <ul style={{ margin: '0 0 1rem 1.25rem', lineHeight: 1.7 }}>
            <li>Gable or hip roof, including a standing-seam metal option</li>
            <li>Finished ceiling, recessed lighting, more than one fan, and speaker rough-in</li>
            <li>EZE-Breeze or motorized retractable screen panels</li>
            <li>Tile, mahogany, or AZEK-style flooring</li>
            <li>Built-in seating or storage, a fireplace or heater allowance, a TV mount with hidden wiring, and custom trim</li>
          </ul>
          <h2 style={S.h2}>What changes the written estimate</h2>
          <p style={S.p}>Footprint is the first scope question, because every added square foot adds framing, roofing, and finish. Roof shape is next: a shed roof off the house eave is a smaller roof than a gable that opens the ceiling, and a hip roof with standing-seam metal is a larger roof scope. Standard aluminum screening is a smaller enclosure scope than EZE-Breeze panels or a motorized screen. A pressure-treated floor is a smaller floor scope than composite or tile. The difference for each of those choices is in the written estimate, not a published add-on price.</p>
          <h2 style={S.h2}>Planning notes by community</h2>
          <p style={S.p}>HOA architectural review applies in many planned communities, including Broadlands and Brambleton. Reston Association uses its own design review. Those reviews are separate from the county building permit. The written estimate can include permit preparation and the HOA submission. HOA fees vary by community and are not published here.</p>

          <h2 style={{ ...S.h2, marginTop: '2.5rem' }}>Screened porch vs open deck</h2>
          <div style={{ overflowX: 'auto', marginBottom: '2rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
              <thead><tr style={{ background: '#f5f5f5' }}>{['Feature', 'Open deck', 'Screened porch'].map((h) => <th key={h} style={S.th}>{h}</th>)}</tr></thead>
              <tbody>
                {[
                  ['Bug protection', 'None', 'Mesh screening'],
                  ['Rain', 'Open to rain unless a roof is added', 'A roof is part of a screened porch'],
                  ['Best fit', 'Grilling and open air', 'Dining with insect protection'],
                ].map((row, i) => (
                  <tr key={row[0]} style={{ background: i % 2 ? '#fafafa' : '#fff' }}>
                    {row.map((cell, j) => <td key={j} style={{ ...S.td, fontWeight: j === 0 ? 600 : 400 }}>{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={S.p}>An open deck and a screened section can be planned together. This page does not publish a savings percentage for combining them. For an open composite deck, see <Link href="/composite-deck-cost-northern-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>composite deck cost in Northern Virginia</Link>. Price the combined scope in a written estimate.</p>

          <h2 style={{ ...S.h2, marginTop: '2.5rem' }}>Scope examples for a written estimate</h2>
          <p style={S.p}>
            These examples describe scope. They are not the quoted projects in the Loudoun Decks 2026 quoted prices block. Confirm site access, structural support, electrical scope, county permits, HOA review, and materials in the written estimate.
          </p>
          {[
            { desc: '180 sq ft screened porch scope', detail: 'Composite floor, EZE-Breeze-style window package, beadboard-style ceiling finish, two ceiling fans, and permit coordination.' },
            { desc: '280 sq ft porch plus open deck scope', detail: 'Trex Transcend-level flooring, retractable screen package, finished ceiling, electric heater allowance, TV blocking and wiring allowance, and an attached open deck zone.' },
            { desc: '350 sq ft premium porch scope', detail: 'Premium PVC or capped-composite floor, larger screen or window openings, fireplace or heater allowance, upgraded lighting, stained ceiling finish, and custom trim.' },
          ].map((item) => (
            <div key={item.desc} style={{ background: '#f9f9f9', borderRadius: 8, padding: '1.5rem', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>{item.desc}</h3>
              <p style={{ lineHeight: 1.7 }}>{item.detail}</p>
            </div>
          ))}

          <h2 style={{ ...S.h2, marginTop: '2.5rem' }}>Frequently Asked Questions</h2>
          {faqs.map((faq) => (
            <details key={faq.q} style={{ border: '1px solid #e5e5e5', borderRadius: 8, padding: '1.25rem', marginBottom: '0.75rem' }}>
              <summary style={{ fontWeight: 600, cursor: 'pointer', fontSize: '1.05rem' }}>{faq.q}</summary>
              <p style={{ marginTop: '1rem', lineHeight: 1.7, color: '#555' }}>{faq.a}</p>
            </details>
          ))}

          <h2 style={{ ...S.h2, marginTop: '2.5rem' }}>Related Guides</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {[
              ['/blog/screened-porch-vs-three-season-room-northern-virginia', 'screened porch vs. three-season room in Northern Virginia'],
              ['/screened-porch-builder-northern-virginia', 'screened porch builder in Northern Virginia'],
              ['/services/porches', 'porch services in Northern Virginia'],
              ['/covered-deck-cost-northern-virginia', 'Covered Deck Cost & Payment Planning Guide'],
              ['/composite-deck-cost-northern-virginia', 'composite deck cost in Northern Virginia'],
              ['/composite-deck-vs-wood-deck-virginia', 'Composite vs Wood Deck'],
              ['/deck-cost-calculator', 'NoVA Deck Cost Calculator'],
              ['/deck-financing', 'Financing in Northern Virginia'],
              ['/how-tariffs-affect-deck-prices-2026', '2026 Tariff Impact on Deck Prices'],
              ['/does-a-deck-add-value-to-your-home', 'Does a Deck Add Value?'],
            ].map(([href, text]) => (
              <li key={href} style={{ marginBottom: '0.5rem' }}><Link href={href} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{text} →</Link></li>
            ))}
          </ul>
        </div>
      </article>

      <SimpleCTA title="Get Your Screened Porch Quote" buttonText="Get Free Estimate" link="/get-estimate" />
      
      <section style={{ padding: '2rem 1.5rem', maxWidth: 900, margin: '0 auto' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Related Resources</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/services/new-decks" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Custom Deck Building Services →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/reviews" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Customer Reviews (Google reviews) →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/about" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>About Loudoun Decks →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/get-estimate" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Get a Free Estimate →</Link></li>
        </ul>
      </section>
      <RelatedGuides currentPath="/screened-porch-cost-northern-virginia" />
      <ContactHome />
    </>
  );
}
