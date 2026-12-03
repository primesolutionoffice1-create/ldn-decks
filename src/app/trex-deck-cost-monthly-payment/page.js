import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import ArticleSchema from '@/components/ArticleSchema';
import WebPageSchema from '@/components/WebPageSchema';
import SimpleCTA from '@/components/SimpleCTA';
import TrustBanner from '@/components/TrustBanner';
import ContactHome from '@/components/ContactHome';
import RelatedGuides from '@/components/RelatedGuides';
import EnhancifyPaymentCalculator from '@/components/EnhancifyPaymentCalculator';
import NamedAuthor from '@/components/NamedAuthor';
import AboveFoldCTA from '@/components/AboveFoldCTA';
import GeoAnswerBlock from '@/components/GeoAnswerBlock';
import { buildMetadata } from '@/lib/seo';
import { PARTNER_SENTENCE } from '@/lib/partnerBrands';
import { OPEN_DECK_RANGE, QUOTE_LABEL } from '@/lib/quotedPrices';

export const metadata = buildMetadata({
  path: '/trex-deck-cost-monthly-payment',
  title: 'Trex Deck Cost vs Monthly Payment: 2026 Budget Guide',
  description: `${QUOTE_LABEL}: a new open deck was about $61–$102 per sq ft in recent quotes. This page does not publish an example APR, a warranty term, or a monthly payment.`,
  image: '/social/trex-deck-cost-monthly-payment-social.png',
});

const PATH = '/trex-deck-cost-monthly-payment';

const faqs = [
  {
    q: 'How much does a Trex deck cost in Northern Virginia?',
    a: 'A Trex deck price depends on the tier, the deck size, the railing, the stairs, and site access. Enhance, Transcend, and Signature are different lines, so the same 350 square foot footprint does not land on the same price. Open decks in recent quotes were about $61–$102 per square foot. Your price comes from a written estimate after a site visit.',
  },
  {
    q: 'What is the monthly payment on a Trex deck?',
    a: 'This page does not publish an example APR or a monthly payment. The lender sets the rate and the term from the written estimate.',
  },
  {
    q: 'Which Trex tier gives the best long-term value?',
    a: 'For most homeowners staying in the home 10+ years, Trex Transcend is the sweet spot because it pairs premium capped-composite performance with strong long-term warranty coverage and a price that lands below the highest-end Signature line. Signature is the long-term winner if you want the newest luxury board profile and a 50-year limited residential fade and stain warranty.',
  },
  {
    q: 'Does Trex come with a warranty?',
    a: 'Yes. Trex warranties vary by product line. Enhance carries 25-year limited residential and fade and stain coverage, Select carries 35-year coverage, and Transcend, Transcend Lineage, and Signature decking carry 50-year limited residential fade and stain coverage according to current Trex warranty information. Loudoun Decks provides written workmanship warranty terms with the project agreement.',
  },
  {
    q: 'Is Trex better than wood for Northern Virginia humidity?',
    a: 'Yes for many low-maintenance projects. Northern Virginia humid summers and freeze-thaw winters cause pressure-treated wood to cup, split, and rot faster than many homeowners expect. Trex composite boards remove the annual staining and sealing cycle and reduce common surface-maintenance issues compared with exposed wood.',
  },
  {
    q: 'How long does a Trex deck installation take?',
    a: 'On-site build for a 300–500 sqft Trex deck is 1–2 weeks. Permit review in NoVA usually adds 1–4 weeks; HOA approval adds 2–6 weeks. Total project timeline from contract to finished deck is 4–8 weeks for most projects.',
  },
  {
    q: 'Can I finance just the Trex upgrade and pay cash for the frame?',
    a: 'Yes. Many Northern Virginia homeowners cash-pay for the framing portion (which is mostly labor and pressure-treated lumber) and finance only the composite material and railings. This lowers the loan principal and the monthly payment. Pre-qualification is the same soft credit pull regardless of project amount.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `https://ldndecks.com${PATH}#faq`,
  url: `https://ldndecks.com${PATH}`,
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

const S = {
  h2: { fontSize: '1.85rem', fontWeight: 800, marginBottom: '1.1rem', marginTop: '2.5rem', lineHeight: 1.2 },
  h3: { fontSize: '1.2rem', fontWeight: 700, margin: '1.5rem 0 0.6rem' },
  p: { marginBottom: '1rem', lineHeight: 1.75, fontSize: '1rem' },
  th: { padding: '0.85rem', textAlign: 'left', borderBottom: '2px solid #ddd', fontSize: '0.92rem', background: '#f5f5f5' },
  td: { padding: '0.85rem', borderBottom: '1px solid #eee', fontSize: '0.92rem' },
  container: { maxWidth: 960, margin: '0 auto', padding: '0 1.5rem' },
};

const tiers = [
  {
    name: 'Trex Enhance',
    sub: 'Naturals & Basics — budget tier',
    range: 'Depends on size, material, and access',
    warranty: 'See the manufacturer warranty. This page does not state a term.',
    project350: 'Depends on the material line and the railing',
    project500: 'Depends on the material line and the railing',
    monthly: 'Set by the lender',
  },
  {
    name: 'Trex Transcend',
    sub: 'Premium composite tier — deeper grain and stronger warranty coverage',
    range: 'Depends on size, material, and access',
    warranty: 'See the manufacturer warranty. This page does not state a term.',
    project350: 'Depends on the material line and the railing',
    project500: 'Depends on the material line and the railing',
    monthly: 'Set by the lender',
  },
  {
    name: 'Trex Signature',
    sub: 'Luxury composite tier — newest high-end board profile',
    range: 'Depends on size, material, and access',
    warranty: 'See the manufacturer warranty. This page does not state a term.',
    project350: 'Depends on the material line and the railing',
    project500: 'Depends on the material line and the railing',
    monthly: 'Set by the lender',
  },
];

export default function TrexDeckCostMonthlyPaymentPage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <ArticleSchema
        title="Trex Deck Cost vs Monthly Payment: 2026 Budget Guide"
        description="Trex decks in Northern Virginia depend on the material line, the size, and site access. This page does not publish an example APR, a warranty term, or a monthly payment."
        path={PATH}
        image="/showcase/img11.jpeg"
        datePublished="2026-05-27"
        dateModified="2026-11-01"
      />
      <WebPageSchema dateModified="2026-11-01" url={`https://ldndecks.com${PATH}`} name="Trex Deck Cost vs Monthly Payment: 2026 Budget Guide" description={`${QUOTE_LABEL}: a new open deck was about $61–$102 per sq ft in recent quotes. This page does not publish an example APR, a warranty term, or a monthly payment.`} speakable />

      <section style={{ background: 'var(--color-dark)', color: '#fff', padding: '4rem 0' }}>
        <div style={S.container}>
          <p style={{ color: 'var(--color-primary)', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            Trex Decks &middot; Financing
          </p>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.15 }}>
            Trex Deck Cost vs Monthly Payment: What Northern Virginia Homeowners Should Budget
          </h1>
          <p style={{ color: '#ccc', fontSize: '1.1rem', lineHeight: 1.6 }}>
            {QUOTE_LABEL}: {OPEN_DECK_RANGE} {PARTNER_SENTENCE} This page does not publish an example APR or a monthly payment. Last reviewed November 1, 2026.
          </p>
        </div>
      </section>

      <TrustBanner />

      <AboveFoldCTA
        headline="See the monthly payment on your real Trex project amount with the deck payment estimator."
        estimateHref="/deck-payment-estimator"
        estimateLabel="Compare Payment Options"
      />

      <section style={{ background: '#fff3e0', borderLeft: '4px solid var(--color-primary)', padding: '1.5rem 0' }} className="quick-answer">
        <div style={S.container}>
          <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Quick Answer:</p>
          <p data-speakable>
            {QUOTE_LABEL}: {OPEN_DECK_RANGE} Those are quoted prices, not a total for one Trex collection, an example APR, or a monthly payment.
            Run the written estimate through the{' '}
            <Link href="/deck-payment-estimator" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>
              deck payment estimator
            </Link>{' '}
            for a planning monthly estimate.
          </p>
        </div>
      </section>

      <GeoAnswerBlock
        question="How much does a Trex deck cost per month in Northern Virginia?"
        answer={`${QUOTE_LABEL}: ${OPEN_DECK_RANGE} Those are quoted prices, not a total for one Trex collection, an example APR, or a monthly payment. The written estimate names the collection and includes railing, stairs, lighting, frame work, permits, and HOA scope when those items apply. The lender sets the rate and the term.`}
        facts={[
          PARTNER_SENTENCE,
          `${QUOTE_LABEL}: ${OPEN_DECK_RANGE}`,
          'The recent quote set is not split by Trex collection. The written estimate names the collection.',
        ]}
        links={[
          { href: '/deck-payment-estimator', label: 'Deck payment estimator' },
          { href: '/trex-decks', label: 'Trex deck planning' },
          { href: '/trex-vs-timbertech-vs-azek', label: 'Compare Trex, TimberTech, AZEK' },
          { href: '/get-estimate', label: 'Get a written estimate' },
        ]}
      />

      <section style={{ background: '#fafafa', padding: '3rem 0', borderBottom: '1px solid #eee' }}>
        <div style={{ ...S.container, maxWidth: 920 }}>
          <h2 style={{ ...S.h2, marginTop: 0, textAlign: 'center', marginBottom: '0.5rem' }}>
            Estimate Your Trex Deck Monthly Payment
          </h2>
          <p style={{ textAlign: 'center', color: '#666', maxWidth: 640, margin: '0 auto 2rem', fontSize: '1rem', lineHeight: 1.6 }}>
            Enter your Trex project amount, term, and rate to see an estimated monthly payment. For illustration only —
            actual rate and term depend on the lender and your credit profile.
          </p>
          <div style={{ background: '#fff', borderRadius: 14, padding: '2rem 1.5rem', border: '1px solid #e5e5e5', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
            <EnhancifyPaymentCalculator />
          </div>
        </div>
      </section>

      <article style={{ padding: '3.5rem 0' }}>
        <div style={S.container}>
          <div style={{ position: 'relative', width: '100%', height: '380px', borderRadius: '12px', overflow: 'hidden', marginBottom: '2rem' }}>
            <Image
              src="/showcase/img11.jpeg"
              alt="Trex composite deck project in Northern Virginia"
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 960px) 100vw, 960px"
              quality={70}
              priority
            />
          </div>

          <h2 style={{ ...S.h2, marginTop: 0 }}>Trex Cost by Tier — Northern Virginia (2026)</h2>
          <p style={S.p}>
            Trex sells more than one residential collection. {QUOTE_LABEL}: {OPEN_DECK_RANGE} That range is not split by collection. This page does not publish a warranty term or a monthly payment for any collection. The written estimate names the collection and the scope.
          </p>

          {tiers.map((t, i) => (
            <div key={t.name} style={{ background: i === 1 ? '#fff8f1' : '#f9f9f9', border: `1px solid ${i === 1 ? '#f4d2bd' : '#e5e5e5'}`, borderRadius: 12, padding: '1.5rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <h3 style={{ ...S.h3, margin: 0 }}>{t.name}</h3>
                <span style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{t.range}</span>
              </div>
              <p style={{ ...S.p, color: '#666', fontSize: '0.95rem', marginBottom: '0.75rem' }}>{t.sub}</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '0.5rem 1rem', fontSize: '0.9rem' }}>
                <div><strong>350 sqft project:</strong> {t.project350}</div>
                <div><strong>500 sqft project:</strong> {t.project500}</div>
                <div><strong>Warranty:</strong> {t.warranty}</div>
                <div><strong>Monthly (10y):</strong> {t.monthly}</div>
              </div>
            </div>
          ))}

          <h2 style={S.h2}>Monthly payment</h2>
          <p style={S.p}>
            This page does not publish sample project amounts or monthly payments. Enter the written estimate in the deck payment estimator. The lender sets the rate and the term.
          </p>
          <div style={{ background: '#fff8f1', border: '1px solid #f4d2bd', borderRadius: 8, padding: '1rem 1.25rem', marginBottom: '1.25rem' }}>
            <p data-speakable style={{ margin: 0, fontWeight: 600 }}>
              This page does not publish an example APR, a monthly payment, or an interest total. The lender sets the rate and the term from the written estimate.
            </p>
          </div>
          <p style={{ ...S.p, fontSize: '0.85rem', color: '#777', fontStyle: 'italic' }}>
            The lender sets the APR and the term. This page does not publish an example.
          </p>

          <h2 style={S.h2}>How Trex Compares to Other Composite Brands</h2>
          <p style={S.p}>
            Trex is one of three premium composite brands we install regularly in Northern Virginia. TimberTech (AZEK
            Vintage) and Fiberon are the others. Trex Transcend and TimberTech PRO are usually close to each other. The gap depends on the line and the size of
            each other. For a side-by-side brand comparison, see{' '}
            <Link href="/trex-vs-timbertech-vs-azek" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
              Trex vs TimberTech vs AZEK
            </Link>{' '}
            and the{' '}
            <Link href="/timbertech-decks" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
              TimberTech & AZEK deck guide
            </Link>.
          </p>

          <h2 style={S.h2}>What Drives the Trex Project Amount</h2>
          <ul style={{ paddingLeft: '1.25rem', marginBottom: '1.5rem', lineHeight: 1.85 }}>
            <li><strong>Tier:</strong> Enhance vs Transcend vs Signature composite decking — biggest single driver</li>
            <li><strong>Size:</strong> Per-square-foot cost is roughly linear up to ~500 sqft</li>
            <li><strong>Railings:</strong> Trex Select composite, Signature aluminum, and cable change the price with the system and the length of the run.</li>
            <li><strong>Stairs:</strong> Each flight changes the price with the width and the rise.</li>
            <li><strong>Lighting:</strong> Post caps, stair risers, and recessed lights change the price with the fixture count.</li>
            <li><strong>Frame condition:</strong> A sound frame that can be reused is a different scope than new footings and new framing.</li>
            <li><strong>Picture-frame border:</strong> The border changes the price with its length and the board line.</li>
            <li><strong>Permits and HOA:</strong> County review and the association process change the schedule and the price. Your price comes from a written estimate after a site visit.</li>
          </ul>

          <h2 style={S.h2}>Trex Deck Financing in Northern Virginia</h2>
          <p style={S.p}>
            We work with Enhancify for soft-pull pre-qualification — multiple lender offers in roughly 60 seconds with
            no credit score impact. Many Northern Virginia homeowners use unsecured financing to start the project
            quickly (project starts in days, not weeks like a HELOC), then refinance to a home-equity product later if
            the math favors it. Full process on the{' '}
            <Link href="/deck-financing" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
              deck financing page
            </Link>.
          </p>

          <h2 style={S.h2}>FAQ</h2>
          {faqs.map((faq, i) => (
            <details key={i} style={{ border: '1px solid #e5e5e5', borderRadius: 10, padding: '1.25rem', marginBottom: '0.75rem', background: '#fff' }}>
              <summary style={{ fontWeight: 700, cursor: 'pointer', fontSize: '1rem' }}>{faq.q}</summary>
              <p style={{ marginTop: '1rem', lineHeight: 1.75, color: '#555', fontSize: '0.95rem' }}>{faq.a}</p>
            </details>
          ))}

          <div style={{ background: 'var(--color-dark)', borderRadius: 14, padding: '2.5rem 2rem', textAlign: 'center', margin: '3rem 0 1rem' }}>
            <h2 style={{ fontSize: '1.7rem', fontWeight: 800, color: '#fff', marginTop: 0, marginBottom: '0.75rem' }}>
              Compare Trex Payment Options
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', maxWidth: 560, margin: '0 auto 1.75rem', fontSize: '1.02rem', lineHeight: 1.6 }}>
              Plug your Trex project amount into the deck payment estimator and see monthly options across 10 and 15-year terms.
            </p>
            <Link
              href="/deck-payment-estimator"
              style={{ display: 'inline-block', background: 'var(--color-primary)', color: '#fff', padding: '1rem 2rem', borderRadius: 10, fontWeight: 700, textDecoration: 'none', fontSize: '1.02rem' }}
            >
              Open the Deck Payment Estimator →
            </Link>
          </div>

          <h2 style={S.h2}>Related</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {[
              ['/trex-decks', 'Trex Composite Decks — Service Overview'],
              ['/deck-payment-estimator', 'Deck Payment Estimator'],
              ['/composite-deck-cost-northern-virginia', 'composite deck cost in Northern Virginia'],
              ['/trex-vs-timbertech-vs-azek', 'Trex vs TimberTech vs AZEK'],
              ['/composite-deck-vs-wood-deck-virginia', 'Composite vs Wood Deck'],
              ['/deck-financing', 'Deck Financing in Northern Virginia'],
              ['/credit-score-deck-financing', 'Credit Score Required for Deck Financing'],
              ['/best-time-to-finance-build-deck-northern-virginia', 'Best Time to Finance &amp; Build'],
              ['/monthly-payment-composite-deck-northern-virginia', 'Monthly Payment on a Composite Deck'],
              ['/before-and-after', 'Before & After Deck Transformations'],
            ].map(([href, text]) => (
              <li key={href} style={{ marginBottom: '0.5rem' }}>
                <Link href={href} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{text} →</Link>
              </li>
            ))}
          </ul>
        </div>
      </article>

      <SimpleCTA
        title="Plan Your Trex Deck Monthly Payment"
        buttonText="Get Free Written Estimate"
        link="/get-estimate"
      />
      <NamedAuthor context="Northern Virginia" lastUpdated="2026-11-01" />
      <RelatedGuides currentPath={PATH} />
      <ContactHome />
    </>
  );
}
