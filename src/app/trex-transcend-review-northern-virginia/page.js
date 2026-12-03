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

export const metadata = buildMetadata({
  path: '/trex-transcend-review-northern-virginia',
  title: 'Trex Transcend Review 2026 | Is It Worth It for NoVA Homes?',
  description: 'Honest Trex Transcend review for Northern Virginia homes: durability, fade, heat, cost vs Lineage and TimberTech, and installer planning notes.',
  image: '/social/trex-transcend-review-northern-virginia-social.png',
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "Is Trex Transcend worth the extra cost over Enhance?", acceptedAnswer: { "@type": "Answer", text: "For most homeowners, yes. Transcend's deeper wood grain, thicker shell, and richer color palette justify the 25-35% premium over Enhance. If budget is tight, Enhance Naturals is a strong alternative same warranty, slightly less visual depth." } },
    { "@type": "Question", name: "Does Trex Transcend fade?", acceptedAnswer: { "@type": "Answer", text: "All composite decking experiences minor initial color settling in the first 60-90 days as the UV stabilizers activate. After that, Transcend holds its color exceptionally well. After 5+ years on our earliest Northern Virginia installs, fade is minimal and even not patchy." } },
    { "@type": "Question", name: "How hot does Trex Transcend get in the sun?", acceptedAnswer: { "@type": "Answer", text: "Darker Transcend colors (Lava Rock, Spiced Rum) can reach 130-150°F in direct Virginia summer sun. Lighter colors (Island Mist, Rope Swing) stay 15-20 degrees cooler. For pool decks and barefoot areas, we recommend lighter colors or TimberTech AZEK which runs slightly cooler." } },
    { "@type": "Question", name: "How long does Trex Transcend last?", acceptedAnswer: { "@type": "Answer", text: "Trex warranties Transcend for 25 years against structural damage, fade, and stain. Real-world lifespan is 30-40+ years with basic maintenance (occasional soap and water wash). Our earliest Transcend installs in Loudoun County (2019) still look excellent." } },
    { "@type": "Question", name: "What is the difference between Trex Transcend and Lineage?", acceptedAnswer: { "@type": "Answer", text: "Lineage is Trex's newest premium line with a more realistic wood grain pattern and a 50-year warranty (vs 25 for Transcend). Lineage sits above Transcend in the collection. Both use the same shell technology. Lineage is worth it if you want the absolute most realistic wood look in composite." } },
    { "@type": "Question", name: "How much does a Trex Transcend deck cost in Northern Virginia?", acceptedAnswer: { "@type": "Answer", text: "A Trex Transcend deck depends on the color, the deck size, the railing, the stairs, and site access. A 300 square foot deck and a 500 square foot deck are different scopes. Open decks in recent quotes were about $61–$102 per square foot. Your price comes from a written estimate after a site visit." } },
  ],
};

const S = {
  h2: { fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.5rem' },
  h3: { fontSize: '1.2rem', fontWeight: 600, margin: '1.5rem 0 0.5rem' },
  p: { marginBottom: '1rem', lineHeight: 1.7 },
  th: { padding: '0.75rem', textAlign: 'left', borderBottom: '2px solid #ddd' },
  td: { padding: '0.75rem', borderBottom: '1px solid #eee' },
};

export default function TrexTranscendReviewPage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <WebPageSchema dateModified="2026-10-18" url="https://ldndecks.com/trex-transcend-review-northern-virginia" name="Trex Transcend Review 2026 | Is It Worth It for NoVA Homes?" description="Honest Trex Transcend review for Northern Virginia homes: durability, fade, heat, cost vs Lineage and TimberTech, and installer planning notes." speakable />
      <ArticleSchema
        title="Trex Transcend Review 2026: Is It Worth the Investment for Virginia Homes?"
        description="Honest Trex Transcend review for Northern Virginia homes, including durability, fade, heat, installed cost, and brand-comparison planning notes."
        path="/trex-transcend-review-northern-virginia"
        image="/social/trex-transcend-review-northern-virginia-social.png"
        datePublished="2026-04-21"
        dateModified="2026-10-18"
      />

      {/* Hero */}
      <section style={{ background: 'var(--color-dark)', color: '#fff', padding: '4rem 0' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>Trex Transcend Review: Is It Worth It for Virginia Homes?</h1>
          <p style={{ color: '#ccc', fontSize: '1.1rem' }}>An installer-focused assessment for Northern Virginia homeowners comparing Trex Transcend, Lineage, TimberTech, and AZEK</p>
        </div>
      </section>

      {/* Quick Verdict */}
      <section data-speakable="true" style={{ background: '#fff3e0', borderLeft: '4px solid var(--color-primary)', padding: '1.5rem 0' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>
          <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Quick Verdict</p>
          <p>Trex Transcend is a strong premium composite choice for Northern Virginia homes. It delivers near-hardwood aesthetics, solid capped-composite performance, and a 25-year limited residential warranty at a lower installed price than many ultra-premium PVC options. The key tradeoff: dark colors can get hot in direct summer sun.</p>
        </div>
      </section>

      <article style={{ padding: '4rem 0' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>

          {/* Hero Image */}
          <div style={{ position: 'relative', width: '100%', height: '400px', borderRadius: '12px', overflow: 'hidden', marginBottom: '2rem' }}>
            <Image
              src="/images/img36.jpeg"
              alt="Trex Transcend composite deck in Havana Gold installed by Loudoun Decks in Northern Virginia"
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 900px) 100vw, 900px"
              quality={70}
              priority
            />
          </div>

          {/* ===== Why We're Qualified ===== */}
          <p style={S.p}>Most Trex Transcend reviews are written from a product-shopping angle, not an installation-planning angle. This review focuses on how the board behaves in Northern Virginia conditions: direct summer sun, shaded yards, HOA design review, railing choices, framing details, and long-term maintenance expectations.</p>
          <p style={S.p}>Because Trex, TimberTech, AZEK, and Fiberon solve different design problems, the right recommendation depends on the yard, sun exposure, budget, railing system, and homeowner priorities.</p>

          {/* ===== Scorecard ===== */}
          <h2 style={S.h2}>Trex Transcend Scorecard</h2>
          <div style={{ overflowX: 'auto', marginBottom: '2rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ background: '#f5f5f5' }}>
                  {['Category', 'Score', 'Notes'].map(h => <th key={h} style={S.th}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Aesthetics / Wood Grain', '4.5/5', 'Deep, multi-tonal grain. Best in the Trex lineup. Lineage is slightly more realistic.'],
                  ['Durability', '5/5', 'Strong capped-composite performance when installed to manufacturer specifications and maintained as directed.'],
                  ['Fade Resistance', '4.5/5', 'Minor initial settling (60-90 days). After that, color holds beautifully over 5+ years.'],
                  ['Stain Resistance', '5/5', 'Wine, grease, ketchup, sunscreen everything washes off with soap and water.'],
                  ['Scratch Resistance', '4/5', 'Light scratches from dragged furniture are possible. They blend into the grain over time.'],
                  ['Heat Performance', '3.5/5', 'Dark colors get hot in direct Virginia sun. Lighter colors are noticeably cooler.'],
                  ['Value for Money', '5/5', 'Strong premium-composite value compared with many ultra-premium PVC configurations.'],
                  ['Warranty', '4.5/5', '25-year fade & stain. Lifetime structural. Good but Lineage/AZEK offer 50-year.'],
                  ['Overall', '4.8/5', 'A strong fit for many Northern Virginia homeowners comparing premium composite options.'],
                ].map((row, i) => {
                  const isOverall = i === 8;
                  return (
                    <tr key={i} style={{ background: isOverall ? '#f0f0f0' : (i % 2 ? '#fafafa' : '#fff') }}>
                      <td style={{ ...S.td, fontWeight: 600 }}>{row[0]}</td>
                      <td style={{ ...S.td, fontWeight: isOverall ? 700 : 600, color: 'var(--color-primary)' }}>{row[1]}</td>
                      <td style={S.td}>{row[2]}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* ===== What We Like ===== */}
          <h2 style={S.h2}>What We Like About Trex Transcend</h2>

          <h3 style={S.h3}>1. The Wood Grain Is Genuinely Convincing</h3>
          <p style={S.p}>Transcend boards feature a deep, multi-tonal grain pattern that photographs beautifully and looks natural at normal viewing distance. The Havana Gold and Spiced Rum colors, in particular, have a warmth that pairs perfectly with the red brick and stone colonial architecture that dominates Loudoun and Fairfax counties. Compared to the earlier Trex Select (now discontinued) or even the current Enhance line, Transcend is a significant step up in realism.</p>

          <h3 style={S.h3}>2. The Shell Protection Actually Works</h3>
          <p style={S.p}>Trex&apos;s three-sided shell technology wraps the board&apos;s top and sides in a protective polymer cap. In Northern Virginia, the practical value is resistance to surface staining, splintering, and routine moisture exposure when the deck is detailed and ventilated correctly. Virginia&apos;s freeze-thaw cycles, summer humidity, and UV exposure make correct spacing, drainage, and cleaning habits important.</p>

          <h3 style={S.h3}>3. The Color Palette Is Designed for Mid-Atlantic Architecture</h3>
          <p style={S.p}>Transcend offers multiple colors across its sub-collections. These options are commonly compared by Northern Virginia homeowners:</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
            {[
              { color: 'Havana Gold', desc: 'Warm medium brown. Complements brick, stone, and painted siding equally well.' },
              { color: 'Spiced Rum', desc: 'Rich reddish-brown. Often pairs well with traditional homes in McLean, Great Falls, and Vienna.' },
              { color: 'Island Mist', desc: 'Cool medium gray. Clean, contemporary look. Typically feels cooler in direct sun than darker browns.' },
              { color: 'Lava Rock', desc: 'Deep charcoal brown. Dramatic and modern. Best evaluated carefully for shaded or partially covered decks.' },
            ].map((c) => (
              <div key={c.color} style={{ background: '#f9f9f9', borderRadius: 8, padding: '1.25rem' }}>
                <h4 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{c.color}</h4>
                <p style={{ fontSize: '0.9rem', color: '#555', lineHeight: 1.5, margin: 0 }}>{c.desc}</p>
              </div>
            ))}
          </div>

          <h3 style={S.h3}>4. Installation Is Consistent and Predictable</h3>
          <p style={S.p}>From a contractor&apos;s perspective, Transcend boards are dimensionally stable, cut cleanly with standard carbide-tipped blades, and the hidden fastener system (Trex Hideaway) seats reliably. Board-to-board color consistency is excellent within a lot. We rarely encounter warped or defective boards Trex&apos;s quality control is among the best in the industry.</p>

          <h3 style={S.h3}>5. The Price-to-Performance Ratio Is Unmatched</h3>
          <p style={S.p}>In Northern Virginia, Transcend is the premium composite line homeowners compare with TimberTech AZEK and Trex Lineage. The installed price depends on the deck size, the color, the railing, the stairs, and site access. See the <Link href="/composite-deck-cost-northern-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>composite deck cost guide</Link>. Your price comes from a written estimate after a site visit.</p>

          {/* ===== What We Don't Like ===== */}
          <h2 style={{ ...S.h2, marginTop: '2.5rem' }}>What We Don&apos;t Like About Trex Transcend</h2>

          <h3 style={S.h3}>1. Dark Colors Get Hot Really Hot</h3>
          <p style={S.p}>This is the single most common complaint we hear from homeowners after installation. In direct Virginia summer sun (June–August), dark Transcend colors like Lava Rock and Spiced Rum can reach <strong>130–150&deg;F</strong> surface temperature. That&apos;s too hot for bare feet. Lighter colors (Island Mist, Rope Swing) are noticeably cooler typically 15–20 degrees lower.</p>
          <p style={S.p}><strong>Our recommendation:</strong> If your deck gets full afternoon sun and your family goes barefoot, choose Island Mist or Rope Swing. For pool decks, consider <Link href="/trex-vs-timbertech-vs-azek" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>TimberTech AZEK</Link> which runs slightly cooler due to its full PVC construction.</p>

          <h3 style={S.h3}>2. Light Scratches From Furniture</h3>
          <p style={S.p}>Dragging heavy metal furniture across Transcend can leave light scuff marks on the shell surface. These are cosmetic only they don&apos;t penetrate the protective cap and they tend to blend into the grain pattern over a few months of UV exposure. But it&apos;s worth knowing upfront. Use furniture pads on chair and table legs.</p>

          <h3 style={S.h3}>3. The 25-Year Warranty Is Good, Not Great</h3>
          <p style={S.p}>Trex Transcend carries a 25-year fade and stain warranty plus a lifetime limited structural warranty. This is solid but Trex Lineage and TimberTech AZEK now offer 50-year warranties. If you plan to stay in your home for 25+ years or want maximum future-proofing, the 50-year warranty products are worth the 10–15% premium.</p>

          <h3 style={S.h3}>4. It&apos;s Not Immune to Mold ON the Surface</h3>
          <p style={S.p}>Trex&apos;s shell prevents mold from growing <em>inside</em> the board, but organic matter (pollen, leaf debris, dirt) that sits on the surface can develop surface mold in Virginia&apos;s humid climate. This is easily solved with a biannual soap-and-water scrub. It&apos;s not a product defect it happens on every composite brand but homeowners who expect literally zero maintenance may be disappointed.</p>

          {/* ===== Transcend vs Alternatives ===== */}
          <h2 style={{ ...S.h2, marginTop: '2.5rem' }}>Transcend vs the Competition</h2>
          <div style={{ overflowX: 'auto', marginBottom: '2rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ background: '#f5f5f5' }}>
                  {['Feature', 'Trex Transcend', 'Trex Enhance', 'Trex Lineage', 'TimberTech AZEK'].map(h => <th key={h} style={S.th}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Cost/sqft (installed)', 'Not published', 'See the written estimate', 'In that estimate', 'Same estimate'],
                  ['Wood grain realism', 'Very good', 'Good', 'Best in class', 'Very good'],
                  ['Warranty', '25 yr fade/stain', '25 yr fade/stain', '50 yr fade/stain', '50 yr fade/stain'],
                  ['Core material', 'Wood-plastic composite', 'Wood-plastic composite', 'Wood-plastic composite', 'Full PVC (no wood)'],
                  ['Heat in sun', 'Moderate-hot', 'Moderate-hot', 'Moderate-hot', 'Slightly cooler'],
                  ['Moisture resistance', 'Excellent (capped)', 'Excellent (capped)', 'Excellent (capped)', 'Superior (no wood core)'],
                  ['Best for', 'Most homeowners', 'Budget-conscious', 'Ultra-premium look', 'Pool/waterfront'],
                  ['Our rating', '4.8/5', '4.3/5', '4.9/5', '4.7/5'],
                ].map((row, i) => (
                  <tr key={i} style={{ background: i % 2 ? '#fafafa' : '#fff' }}>
                    {row.map((cell, j) => (
                      <td key={j} style={{ ...S.td, fontWeight: j === 0 || j === 1 ? 600 : 400, color: j === 1 ? 'var(--color-primary)' : 'inherit' }}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={S.p}>For the full brand-by-brand breakdown, read our <Link href="/trex-vs-timbertech-vs-azek" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Trex vs TimberTech vs AZEK comparison</Link>.</p>

          {/* ===== Who Should Buy It ===== */}
          <h2 style={{ ...S.h2, marginTop: '2.5rem' }}>Who Should Choose Trex Transcend?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 8, padding: '1.25rem' }}>
              <h3 style={{ fontWeight: 600, marginBottom: '0.75rem', color: '#166534' }}>Transcend Is Right for You If:</h3>
              <ul style={{ paddingLeft: '1.2rem', lineHeight: 1.8 }}>
                <li>You want premium aesthetics without ultra-premium pricing</li>
                <li>Your home has traditional Virginia architecture (brick, stone, colonial)</li>
                <li>You plan to stay in your home 10–25 years</li>
                <li>You want a proven product with 5+ years of Virginia climate data</li>
                <li>Zero-maintenance is a priority</li>
              
            <li key="/reviews" style={{ marginBottom: '0.5rem' }}><Link href="/reviews" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Loudoun Decks Reviews (Google reviews) →</Link></li>
            <li key="/deck-cost-calculator" style={{ marginBottom: '0.5rem' }}><Link href="/deck-cost-calculator" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Free Deck Cost Calculator →</Link></li>
          </ul>
            </div>
            <div style={{ background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 8, padding: '1.25rem' }}>
              <h3 style={{ fontWeight: 600, marginBottom: '0.75rem', color: '#9a3412' }}>Consider Alternatives If:</h3>
              <ul style={{ paddingLeft: '1.2rem', lineHeight: 1.8 }}>
                <li>Your deck borders a pool (consider AZEK for chlorine resistance)</li>
                <li>You want maximum barefoot comfort in full sun (choose lighter colors or AZEK)</li>
                <li>Budget depends on the material line, the size, the railing, the stairs, permits, and site access (Trex Enhance is better value at smaller sizes). Your price comes from a written estimate after a site visit.</li>
                <li>You want the absolute most realistic wood look (Lineage)</li>
                <li>50-year warranty is important to you (Lineage or AZEK)</li>
              </ul>
            </div>
          </div>

          {/* ===== Real Projects ===== */}
          <h2 style={{ ...S.h2, marginTop: '2.5rem' }}>Trex Transcend on Real Northern Virginia Projects</h2>
          {[
            { price: 'depends on size, material line, railing, height, stairs, permits, and access', color: 'Havana Gold', location: 'Ashburn', size: '350 sqft', detail: 'Single-level deck with picture-frame border and Trex Signature railings. Brambleton HOA approved. After 2 years: zero fade, zero staining, zero maintenance beyond seasonal washing.' },
            { price: 'depends on size, material line, railing, height, stairs, permits, and access', color: 'Spiced Rum', location: 'Leesburg', size: '480 sqft (two-level)', detail: 'Multi-level deck with cascading stairs and integrated LED lighting. The warm Spiced Rum tone complements the home\'s stone facade perfectly. Homeowner reports using the deck daily from April through October.' },
            { price: 'depends on size, material line, railing, height, stairs, permits, and access', color: 'Island Mist', location: 'Reston', size: '400 sqft', detail: 'Modern deck with cable railings. Client chose Island Mist specifically for heat management their deck gets full afternoon sun. After 18 months: significantly cooler than their neighbor\'s dark composite and still looks brand new.' },
          ].map((p, i) => (
            <div key={i} style={{ background: '#f9f9f9', borderRadius: 8, padding: '1.5rem', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>{p.price} {p.color}, {p.location} ({p.size})</h3>
              <p style={{ lineHeight: 1.7, margin: 0 }}>{p.detail}</p>
            </div>
          ))}
          <p style={S.p}>See more projects on our <Link href="/before-and-after" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Before &amp; After page</Link>.</p>

          {/* ===== Cost Section ===== */}
          <h2 style={{ ...S.h2, marginTop: '2.5rem' }}>How Much Does a Trex Transcend Deck Cost in Northern Virginia?</h2>
          <div style={{ overflowX: 'auto', marginBottom: '2rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ background: '#f5f5f5' }}>
                  {['Deck Size', 'Transcend Only', 'Full Project (with railing, stairs, permits)'].map(h => <th key={h} style={S.th}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  ['200 sqft', 'Not published', 'See the written estimate'],
                  ['300 sqft', 'Not published', 'See the written estimate'],
                  ['400 sqft', 'Not published', 'See the written estimate'],
                  ['500 sqft', 'Not published', 'See the written estimate'],
                  ['600+ sqft (multi-level)', 'Not published', 'See the written estimate'],
                ].map((row, i) => (
                  <tr key={i} style={{ background: i % 2 ? '#fafafa' : '#fff' }}>
                    {row.map((cell, j) => <td key={j} style={{ ...S.td, fontWeight: j === 0 ? 600 : 400, color: j === 2 ? 'var(--color-primary)' : 'inherit' }}>{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={S.p}>For a detailed breakdown including all add-ons and county-specific costs, see our <Link href="/composite-deck-cost-northern-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>complete composite deck cost guide</Link>.</p>

          {/* ===== FAQs ===== */}
          <h2 style={{ ...S.h2, marginTop: '2.5rem' }}>Frequently Asked Questions</h2>
          {[
            { q: "Is Trex Transcend worth the extra cost over Enhance?", a: "For most homeowners, yes. Transcend's deeper wood grain, thicker shell, and richer color palette justify the 25-35% premium. If budget is tight, Enhance Naturals is a strong alternative." },
            { q: "Does Trex Transcend fade?", a: "Minor initial color settling in the first 60-90 days. After that, it holds its color beautifully. Our earliest installs (2019) show minimal, even fade." },
            { q: "How hot does Trex Transcend get in the sun?", a: "Dark colors reach 130-150°F in direct Virginia summer sun. Lighter colors (Island Mist, Rope Swing) stay 15-20 degrees cooler. For pool decks, consider AZEK." },
            { q: "How long does Trex Transcend last?", a: "25-year warranty. Real-world lifespan is 30-40+ years. Our earliest Northern Virginia installs (2019) still look excellent." },
            { q: "What's the difference between Transcend and Lineage?", a: "Lineage has a more realistic wood grain and a 50-year warranty. The written estimate shows the difference. Both use the same shell technology." },
            { q: "How much does a Trex Transcend deck cost?", a: "The price depends on the color, the deck size, the railing, the stairs, and site access. A 300 square foot deck and a 500 square foot deck are different scopes. Your price comes from a written estimate after a site visit." },
          ].map((faq, i) => (
            <details key={i} style={{ border: '1px solid #e5e5e5', borderRadius: 8, padding: '1.25rem', marginBottom: '0.75rem' }}>
              <summary style={{ fontWeight: 600, cursor: 'pointer', fontSize: '1.05rem' }}>{faq.q}</summary>
              <p style={{ marginTop: '1rem', lineHeight: 1.7, color: '#555' }}>{faq.a}</p>
            </details>
          ))}

          {/* ===== Related ===== */}
          <h2 style={{ ...S.h2, marginTop: '2.5rem' }}>Related Guides</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {[
              ['/trex-vs-timbertech-vs-azek', 'Trex vs TimberTech vs AZEK Full Comparison'],
              ['/composite-deck-cost-northern-virginia', 'Composite Deck Cost in Northern Virginia (2026)'],
              ['/trex-decks', 'Our Trex Decking Services'],
              ['/composite-deck-vs-wood-deck-virginia', 'Composite vs Wood 15-Year Cost Analysis'],
              ['/how-long-does-a-composite-deck-last', 'How Long Does a Composite Deck Last?'],
              ['/before-and-after', 'Before & After Deck Transformations'],
            ].map(([href, text]) => (
              <li key={href} style={{ marginBottom: '0.5rem' }}>
                <Link href={href} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{text} &rarr;</Link>
              </li>
            ))}
          </ul>

        </div>
      </article>

      <SimpleCTA title="Build Your Trex Transcend Deck" buttonText="Get Free Estimate" link="/get-estimate" />
      <RelatedGuides currentPath="/trex-transcend-review-northern-virginia" />
      <NamedAuthor context="Northern Virginia" lastUpdated="2026-10-18" />

      <ContactHome />
    </>
  );
}
