import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ServicesHeader from '@/components/ServicesHeader';
import ServiceMain from '@/components/ServiceMain';
import ServiceInclusions from '@/components/ServiceInclusions';
import ServiceContentExpansion from '@/components/ServiceContentExpansion';
import ServiceAreasGrid from '@/components/ServiceAreasGrid';
import ContactHome from '@/components/ContactHome';
import RelatedGuides from '@/components/RelatedGuides';
import SimpleCTA from '@/components/SimpleCTA';
import JsonLd from '@/components/JsonLd';
import ServiceSchema from '@/components/ServiceSchema';
import { buildMetadata } from '@/lib/seo';
import WebPageSchema from '@/components/WebPageSchema';

import NamedAuthor from '@/components/NamedAuthor';
import PlanningUpdate from '@/components/PlanningUpdate';
import QuotedPricesBlock from '@/components/QuotedPricesBlock';
import AnswerBlock from '@/components/AnswerBlock';
import { QUOTE_SOURCE, RESURFACE_QUOTED } from '@/lib/quotedPrices';

const PAGE_DESCRIPTION =
  'Deck resurfacing in Northern Virginia. Loudoun Decks 2026 quoted prices: Trex deck resurfacing $9,020–$12,678. External benchmarks are labeled below.';

const CONTENT_UPDATED = '2026-12-21';

// Same URLs as the composite resurfacing and old-deck demolition rows in src/lib/externalPlanningRanges.js.
const LATEST_COST_RESURFACING_URL =
  'https://latestcost.com/composite-decking-cost-comparison-material-size-installation/';
const ANGI_DEMOLITION_URL =
  'https://www.angi.com/articles/how-much-does-composite-decking-cost.htm';

const inlineLinkStyle = { color: 'var(--color-primary)', fontWeight: 600 };

const INLINE_LINKS = [
  {
    label: 'LatestCost, updated September 25, 2026',
    href: LATEST_COST_RESURFACING_URL,
    external: true,
  },
  {
    label: 'Angi, updated September 29, 2026',
    href: ANGI_DEMOLITION_URL,
    external: true,
  },
  {
    label: 'resurfacing versus replacement',
    href: '/deck-resurfacing-vs-replacement',
    external: false,
  },
];

function renderLinkedText(text) {
  const matches = INLINE_LINKS
    .map((link) => ({ link, index: text.indexOf(link.label) }))
    .filter((match) => match.index >= 0)
    .sort((a, b) => a.index - b.index);

  const parts = [];
  let cursor = 0;
  matches.forEach(({ link, index }) => {
    if (index < cursor) return;
    if (index > cursor) parts.push(text.slice(cursor, index));
    parts.push(
      link.external ? (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          style={inlineLinkStyle}
        >
          {link.label}
        </a>
      ) : (
        <Link key={link.href} href={link.href} style={inlineLinkStyle}>
          {link.label}
        </Link>
      )
    );
    cursor = index + link.label.length;
  });
  if (cursor < text.length) parts.push(text.slice(cursor));
  return parts;
}

const DIRECT_ANSWER =
  `Deck resurfacing replaces the decking boards and railings on a structurally sound frame, and it makes sense only after the posts, beams, joists, ledger, and footings pass inspection. ${QUOTE_SOURCE} ${RESURFACE_QUOTED} External benchmarks put resurfacing at about $15–$45 per square foot (LatestCost, updated September 25, 2026); these are external benchmarks, not Loudoun Decks prices. See the resurfacing versus replacement comparison before choosing a scope.`;

export const metadata = buildMetadata({
  path: "/services/deck-resurfacing",
  title: 'Trex & TimberTech Deck Resurfacing | Loudoun Decks',
  description: PAGE_DESCRIPTION,
  image: "/social/deck-resurfacing-service-social.png",
});

const PAGE_CONTEXT = {
  pageType: 'paid_search_landing_page',
  service: 'deck_resurfacing',
  intent: 'deck_resurfacing',
  county: 'Northern Virginia',
};

const expansionSections = [
  {
    title: "Why Resurface with the TimberTech Vintage Collection",
    paragraphs: [
      "The TimberTech Vintage Collection is the gold standard of composite decking in the industry. While many homeowners are familiar with standard composite boards, Vintage stands apart by utilizing an Advanced PVC material core that contains zero wood fibers. This makes it a superior option compared to traditional [new deck construction](/services/new-decks) materials.",
      "This fully synthetic composition is designed to resist the moisture, swelling, mold, and rot pressures that slowly degrade traditional wood-composite blends in Northern Virginia's humid climate. Its proprietary capping technology is built for long-term fade and stain resistance when installed and maintained according to manufacturer guidance."
    ],
    listItems: [
      { label: "Unmatched Aesthetics", text: "Wire-brushed texture that perfectly mimics the intricate grain patterns of premium hardwood." },
      { label: "Advanced PVC Core", text: "Zero organic material means zero food source for mold, mildew, or termites." },
      { label: "Barefoot Friendly", text: "Lighter TimberTech colors are designed to stay cooler than darker boards in direct sun — check the manufacturer's heat data for the chosen color." },
      { label: "Fade Resistance", text: "Manufacturer fade and stain warranty terms are reviewed against the selected TimberTech or AZEK product line." },
      { label: "Eco-Conscious", text: "Composite boards made with recycled content — see TimberTech's product documentation for exact percentages." }
    ]
  },
  {
    title: "Popular TimberTech Vintage Color Options",
    paragraphs: [
      "The Vintage Collection offers a curated palette of elegant, complex colors that feature highlights and lowlights designed to emulate natural aged wood. During our on-site consultation, we provide physical samples so you can see how the light interacts with the boards against your home's exterior."
    ],
    listItems: [
      { label: "Coastline", text: "A highly sought-after cool, weathered gray. Perfect for modern and coastal-inspired architectural styles." },
      { label: "English Walnut", text: "A rich, saturated brown with deep, realistic graining. Ideal for traditional brick homes in Loudoun." },
      { label: "Weathered Teak", text: "A warm, golden-brown hue that invokes the feel of a classic luxury yacht deck." },
      { label: "Dark Hickory", text: "A striking, deeply colored board bringing a sophisticated contrast to lighter home sidings." }
    ]
  },
  {
    title: "The Financial & Lifestyle Benefits of Resurfacing",
    paragraphs: [
      "If your deck's substructure (the posts, beams, and joists) is still structurally sound, a full tear-down is financially wasteful. Deck resurfacing is the ultimate high-ROI upgrade."
    ],
    listItems: [
      { label: "Cost-Effective", text: "Save thousands by reusing your existing pressure-treated structural frame rather than paying for outright demolition and rebuilding." },
      { label: "Faster Turnaround", text: "Resurfacing projects are typically completed in half the time of full new builds, minimizing disruption to your yard." },
      { label: "Zero Maintenance", text: "Reclaim your weekends. Never spend another summer power washing, sanding, or staining splintered wood again." },
      { label: "Safety First", text: "Eliminate the hazard of splinters, loose nails, and slippery moss buildup. TimberTech provides a safe, highly slip-resistant surface for children and pets." }
    ]
  }
];

const resurfacingProcess = [
  { title: "Step 1: Structural Integrity Inspection", desc: "Before we ever lay a new board, we rigorously inspect your existing ledger board, joists, and concrete footings. If the sub-structure is rotting, we cannot resurface it. Safety is always our primary directive." },
  { title: "Step 2: Permit Acquisition", desc: "If modifications to the railing system or structural reinforcements are needed, we handle all Loudoun County building permits required to ensure total code compliance." },
  { title: "Step 3: Strategic Demolition", desc: "We carefully remove and haul away your old, warped surface boards and railing systems without damaging the foundational joist structure beneath." },
  { title: "Step 4: Joist Protection & Reinforcement", desc: "We apply heavy-duty butyl joist tape over the top of your existing wood framing. This crucial barrier prevents future water intrusion and dramatically extends the life of your wood." },
  { title: "Step 5: Surface & Railing Installation", desc: "We install your new TimberTech Vintage boards using hidden fastening systems for a clean, screw-free surface. We then install upgraded railings (such as Trex Signature Aluminum or glass panels)." },
  { title: "Step 6: Lighting Integration & Clean-Up", desc: "Low-voltage LED lighting is wired into the stairs and posts. A final safety inspection is conducted, and your yard is left spotless." }
];

const resurfacingFAQs = [
  { question: "How do I know if my deck is a candidate for resurfacing?", answer: "A deck is a candidate for resurfacing when the frame is sound, free of deep rot, properly attached, and meeting current code at inspection. During the evaluation, we structurally probe the posts, beams, joists, ledger, and footings. If the frame is not sound, is not properly attached, or does not meet current code, replacement is recommended." },
  { question: "How much does deck resurfacing cost compared to building a new deck?", answer: `Resurfacing reuses a sound frame, so you pay for new decking, fasteners and trim rather than a new structure. ${QUOTE_SOURCE} ${RESURFACE_QUOTED} External benchmarks put deck resurfacing at about $15–$45 per square foot (LatestCost, updated September 25, 2026), while removing an old deck is a separate line item of about $5–$15 per square foot (Angi, updated September 29, 2026). These external benchmarks are not Loudoun Decks prices; the written estimate after the frame inspection is the only project price.` },
  { question: "Do I need a building permit to resurface my deck in Virginia?", answer: "If you are strictly replacing the surface decking boards (the 'skin') on a one-for-one basis, many jurisdictions consider it a repair that does not require a permit. However, if the project involves altering the structural framing, changing the stairs, or installing a new railing system, a permit is almost always required. We navigate this entirely for you." },
  { question: "Can I change the layout or size of my deck during resurfacing?", answer: "Usually, yes. While the main body of the deck remains the same, we can often frame out extensions, widen stairs, or add specialized bumps-outs for a grill station while utilizing the main existing structure." },
  { question: "What is the average cost to resurface a deck?", answer: "There isn't one average that fits every deck. The cost depends on the deck's size, the condition of the existing frame, the decking and railing you choose, the number of stairs, and whether permit or HOA paperwork is needed. Resurfacing only makes sense when the posts, beams, joists, ledger and footings pass inspection; if the frame needs repair or replacement, the scope changes. We inspect the frame first and give you a written estimate for your deck. Request a written estimate or call (571) 655-7207." },
  { question: "How much does it cost to redo a 20x20 deck?", answer: "A 20x20 deck is 400 square feet, but size alone doesn't set the price. The answer also depends on whether the existing frame is sound enough to keep (resurfacing) or needs to be rebuilt (replacement), plus the decking and railing material, stairs, railings, access, and permit or HOA requirements. Loudoun Decks prices each project in a written estimate after a frame inspection. Send us your deck's size and a few photos, and we'll prepare a written estimate for your 20x20 deck." },
  { question: "Do you need a permit to replace a deck in Virginia?", answer: "Often, yes, but it depends on your county and the scope. Loudoun Decks' Northern Virginia permitting guide says new decks commonly require a building permit, and replacing an existing deck can require one as well, particularly when the structural framing, footings, size, height, stairs, or railings are changing. Requirements vary by jurisdiction, property and scope, so confirm the current rules for your address." }
];

const faqSchemaData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": resurfacingFAQs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
  }))
};

const whyLdnDecks = [
  { title: "TimberTech Specialists", desc: "We have extensive, specialized experience handling and installing Advanced PVC composite materials with hidden fastening systems." },
  { title: "Structural Rigor", desc: "We never 'slap lipstick on a pig'. If your frame is unsafe, we will not resurface it. We prioritize the long-term safety of your family." },
  { title: "Turnkey Project Management", desc: "From lumber disposal to final LED light wiring, we manage the entire ecosystem of your backyard remodel." },
  { title: "Local Market Knowledge", desc: "Deep understanding of HOA architectural review board guidelines across Ashburn, Leesburg, and Fairfax." },
  { title: "Dedicated Support", desc: "We provide direct, communicative project management from day one until the final walkthrough." }
];

const authorityLinks = [
  { text: "Loudoun County Building Permits", url: "https://www.loudoun.gov/DocumentCenter/View/1183/Typical-Residential-Deck-Detail" },
  { text: "Fairfax County Deck Requirements", url: "https://www.fairfaxcounty.gov/landdevelopment/typical-deck-details" },
  { text: "TimberTech Official Site", url: "https://www.timbertech.com/" }
];

export default function DeckResurfacingPage() {
  return (
    <main>
      {/* Dynamic SEO Schemas */}
      <JsonLd data={faqSchemaData} />
      <WebPageSchema dateModified={CONTENT_UPDATED} url="https://ldndecks.com/services/deck-resurfacing" name="Trex & TimberTech Deck Resurfacing | Loudoun Decks" description={PAGE_DESCRIPTION} speakable />
      <ServiceSchema
        name="Custom Deck Resurfacing"
        description={PAGE_DESCRIPTION}
        url="https://ldndecks.com/services/deck-resurfacing"
        category="Deck Construction"
        lowPrice="15000"
        highPrice="35000"
        relatedServices={['https://ldndecks.com/services/deck-replacement', 'https://ldndecks.com/services/deck-repair', 'https://ldndecks.com/services/new-decks']}
      />

      <div id="deck-resurfacing-estimate" style={{ scrollMarginTop: '24px' }}>
        <ServicesHeader
          subtext="Priced in a written estimate after a frame inspection"
          title="Deck Resurfacing in Northern Virginia"
          description="We inspect the existing frame first, then plan new composite or PVC decking, railings, stairs, fascia, lighting, permits, and HOA scope only when the structure is sound enough to keep."
          estimateHref="#deck-resurfacing-estimate"
          showQuickForm
          quickFormService="Deck Resurfacing"
          quickFormLocation="paid_search_resurfacing_above_fold"
          quickFormHeading="Want to know whether your frame can be resurfaced? Send the basics and we will call back."
          pageContext={PAGE_CONTEXT}
        >
          <AnswerBlock
            where="Loudoun, Fairfax, and Prince William counties"
            price="Trex resurfacing was $9,020–$12,678."
          />
        </ServicesHeader>
      </div>
      <section id="deck-resurfacing-direct-answer" style={{ maxWidth: 900, margin: '0 auto', padding: '1.5rem 1.5rem 0' }}>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 0.75rem', color: '#111' }}>
          What is deck resurfacing and when does it make sense?
        </h2>
        <p data-speakable="deck-resurfacing-direct-answer" style={{ fontSize: '17px', lineHeight: 1.7, color: '#333', margin: 0 }}>
          {renderLinkedText(DIRECT_ANSWER)}
        </p>
        <p style={{ fontSize: '17px', lineHeight: 1.7, color: '#333', margin: '0.75rem 0 0' }}>
          When the frame should come out, see <Link href="/services/deck-replacement">deck replacement in Northern Virginia</Link>. If only a few support posts have deteriorated, see <Link href="/services/deck-post-replacement">deck post replacement</Link>.
        </p>
      </section>
      <section style={{ maxWidth: 900, margin: '0 auto', padding: '1.5rem 1.5rem 0' }}>
        <QuotedPricesBlock paragraphs={[RESURFACE_QUOTED]} />
        <NamedAuthor context="Loudoun, Fairfax, and Prince William counties" lastUpdated={CONTENT_UPDATED} />
      </section>

      <PlanningUpdate
        market="Northern Virginia deck resurfacing in 2026"
        notes={[
          "Resurfacing is strongest when the posts, beams, joists, ledger, and footings are already sound enough to keep.",
          "Railings, stairs, fascia, lighting, and composite/PVC board selection can change both permit scope and final cost.",
          "If the inspection finds ledger failure, post rot, shifting footings, or widespread framing decay, replacement is usually the more responsible recommendation."
        ]}
        links={[
          { href: "/deck-resurfacing-vs-replacement", label: "Resurfacing vs replacement" },
          { href: "/services/deck-replacement", label: "Deck replacement" },
          { href: "/trex-vs-timbertech-vs-azek", label: "Material comparison" }
        ]}
      />

      {/* Pricing Anchor - Conversion Filtering */}
      <section style={{ backgroundColor: '#fff5f2', padding: '24px 20px', borderBottom: '1px solid #ffdbd1' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: '16px', color: '#d14817', margin: 0, fontWeight: '500' }}>
            <strong style={{ color: '#111', fontSize: '18px' }}>Loudoun Decks 2026 quoted prices: Trex deck resurfacing $9,020–$12,678. Every project is still priced in a written estimate after a frame inspection.</strong>
            <br />
            On this page we focus on <strong style={{ color: '#111' }}>full surface conversions</strong> with composite boards, upgraded railings, fascia, stairs, and safety review. Need a few boards swapped, railings reinforced, or rot patched? See our <a href="/services/deck-repair" style={{ color: '#d14817', textDecoration: 'underline', fontWeight: 600 }}>deck repair service</a>.
          </p>
        </div>
      </section>

      <ServiceMain
        subtitle="The Smarter Upgrade Path"
        title="Give Your Existing Deck a Second Life"
        description="Loudoun Decks specializes in premium deck resurfacing across Northern Virginia. Deck resurfacing is a highly efficient remodeling process that allows you to salvage your existing pressure-treated structural frame while replacing the aging surface boards, railings, stairs, and fascia with modern, zero-maintenance composite materials."
        listItems={[
          "Keeps a sound existing frame, so demolition and new structure are not part of the project",
          "Significantly faster construction timeline with less yard disruption",
          "Instant architectural upgrade with premium aluminum railings",
          "Extend the functional lifespan of your outdoor space by decades"
        ]}
        image1="/showcase/img03.jpg"
        image2="/showcase/img05.jpeg"
      />
      <ServiceContentExpansion sections={expansionSections} />
      <section style={{ padding: '20px 20px 40px', maxWidth: '900px', margin: '0 auto', lineHeight: 1.7 }}>
        <h2 style={{ fontSize: '30px', marginBottom: '16px', fontWeight: 800 }}>Before We Resurface, We Verify the Frame</h2>
        <p style={{ fontSize: '17px', color: '#555', marginBottom: 0 }}>
          A resurfacing project only makes sense when the posts, beams, joists, ledger, and footings are still sound.
          We check whether the footing depth is adequate for Northern Virginia freeze-thaw conditions, whether the joist sizing fits the span,
          and whether the repair scope triggers a permit. Helpful background: <Link href="/tools/deck-footing-depth-calculator-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>deck footing depth in Virginia</Link>,
          {' '}<Link href="/tools/deck-beam-span-calculator-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>deck beam span planning</Link>,
          {' '}<Link href="/tools/deck-joist-span-calculator-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>deck joist span planning</Link>,
          {' '}<Link href="/blog/2x8-vs-2x10-deck-joists" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>2x8 vs 2x10 joists</Link>, and
          {' '}<Link href="/blog/do-i-need-a-permit-for-a-deck-loudoun" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Virginia deck permit requirements</Link>. When the frame needs targeted correction before resurfacing, start with our
          {' '}<Link href="/services/deck-repair" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>deck repair service</Link>.
        </p>
      </section>
      <ServiceInclusions
        title="Our Engineered Resurfacing Process"
        description="A rigorous, multi-step process ensuring total structural integrity before a single new board is fastened."
        items={resurfacingProcess}
      />
      <section style={{ padding: '60px 20px', maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: '32px', marginBottom: '15px' }}>See the Transformation</h2>
        <p style={{ marginBottom: '40px', fontSize: '18px', color: '#555' }}>Same base structure. Completely transformed aesthetic.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '20px' }}>
          <div style={{ position: 'relative', height: '400px', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
            <Image src="/showcase/img03.jpg" alt="Before deck resurfacing — old pressure-treated wood deck in Northern Virginia" fill style={{ objectFit: 'cover' }} />
          </div>
          <div style={{ position: 'relative', height: '400px', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
            <Image src="/showcase/img05.jpeg" alt="After TimberTech Vintage resurfacing" fill style={{ objectFit: 'cover' }} />
          </div>
        </div>
      </section>
      <section style={{ background: '#f9f9f9', padding: '60px 20px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '30px', textAlign: 'center' }}>Resurfacing FAQs</h2>
          {resurfacingFAQs.map((faq, index) => (
            <div key={index} style={{ marginBottom: '20px', background: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
              <h3 style={{ fontSize: '20px', marginBottom: '10px', color: '#B58E3B' }}>{faq.question}</h3>
              <p style={{ lineHeight: '1.6', color: '#444' }}>{renderLinkedText(faq.answer)}</p>
            </div>
          ))}
        </div>
      </section>
      <ServiceInclusions
        title="Local Experts You Can Trust"
        description="Why choose Loudoun Decks for your remodel?"
        items={whyLdnDecks}
      />
      <section style={{ padding: '40px 20px', backgroundColor: '#f9f9f9', borderTop: '1px solid #eee' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h3 style={{ fontSize: '24px', marginBottom: '15px' }}>Official Resources & Safety Standards</h3>
          <p style={{ marginBottom: '20px', color: '#666' }}>We build all our projects to exceed local Northern Virginia building codes and manufacturer specifications.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
            {authorityLinks.map((link, idx) => (
              <a key={idx} href={link.url} target="_blank" rel="noopener noreferrer"
                style={{ color: 'var(--site-color)', fontWeight: '600', textDecoration: 'underline', fontSize: '14px' }}>
                {link.text}
              </a>
            ))}
          </div>
        </div>
      </section>
      <ServiceAreasGrid />

      <section style={{ padding: '2rem 1.5rem', maxWidth: 900, margin: '0 auto' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Resurfacing Cost &amp; Decision Guides</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/blog/resurface-vs-replace-composite-deck-guide" style={{ color: 'var(--site-color)', fontWeight: 600 }}>Resurface vs Replace a Faded Composite Deck →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/blog/how-to-restore-faded-composite-decking" style={{ color: 'var(--site-color)', fontWeight: 600 }}>How to Restore Faded Composite Decking →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/blog/why-composite-trex-decking-fades-sun-solutions" style={{ color: 'var(--site-color)', fontWeight: 600 }}>Why Composite Decking Fades in the Sun →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/deck-resurfacing-loudoun-county" style={{ color: 'var(--site-color)', fontWeight: 600 }}>Deck Resurfacing in Loudoun County →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/deck-resurfacing-fairfax-county" style={{ color: 'var(--site-color)', fontWeight: 600 }}>Deck Resurfacing in Fairfax County →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/deck-resurfacing-prince-william-county" style={{ color: 'var(--site-color)', fontWeight: 600 }}>Deck Resurfacing in Prince William County →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/deck-resurfacing-vs-replacement" style={{ color: 'var(--site-color)', fontWeight: 600 }}>Resurfacing vs Full Replacement →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/blog/how-to-restore-faded-composite-decking" style={{ color: 'var(--site-color)', fontWeight: 600 }}>How to Restore Faded Composite Decking →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/blog/resurface-vs-replace-composite-deck-guide" style={{ color: 'var(--site-color)', fontWeight: 600 }}>When to Resurface vs Replace Composite Decking →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/resurface-or-replace-deck-financing" style={{ color: 'var(--site-color)', fontWeight: 600 }}>Resurface or Replace Before Financing? (cost math) →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/composite-deck-cost-northern-virginia" style={{ color: 'var(--site-color)', fontWeight: 600 }}>Composite Deck Cost in Northern Virginia →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/deck-cost-calculator" style={{ color: 'var(--site-color)', fontWeight: 600 }}>Free Deck Cost Calculator →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/deck-payment-estimator" style={{ color: 'var(--site-color)', fontWeight: 600 }}>Deck Payment Estimator →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/before-and-after" style={{ color: 'var(--site-color)', fontWeight: 600 }}>Before & After Resurfacing Projects →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/reviews" style={{ color: 'var(--site-color)', fontWeight: 600 }}>Customer Reviews →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/bbb-accredited-deck-builder-virginia" style={{ color: 'var(--site-color)', fontWeight: 600 }}>BBB Accredited Deck Builder →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/get-estimate" style={{ color: 'var(--site-color)', fontWeight: 600 }}>Request a Written Resurfacing Estimate →</Link></li>
        </ul>
      </section>

      <RelatedGuides currentPath="/services/deck-resurfacing" />
      <SimpleCTA title="Resurface Your Deck Today" buttonText="Get Free Estimate" link="/get-estimate" />
      <ContactHome
        formType="paid_search"
        formLocation="paid_search_resurfacing_terminal"
        service="Deck Resurfacing"
        pageContext={PAGE_CONTEXT}
      />
    </main>
  );
}
