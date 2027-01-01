import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import LocalBusinessSchema from '@/components/LocalBusinessSchema';
import SimpleCTA from '@/components/SimpleCTA';
import ContactHome from '@/components/ContactHome';
import RelatedGuides from '@/components/RelatedGuides';
import NamedAuthor from '@/components/NamedAuthor';
import CallLink from '@/components/CallLink';
import { buildMetadata } from '@/lib/seo';
import WebPageSchema from '@/components/WebPageSchema';
import PlanningUpdate from '@/components/PlanningUpdate';
import GeoAnswerBlock from '@/components/GeoAnswerBlock';
import CityLeadFormSection from '@/components/CityLeadFormSection';
import PremiumCityLeadQualifier from '@/components/PremiumCityLeadQualifier';
import CountyHubLinks from '@/components/CountyHubLinks';

const PAGE_TITLE = 'Deck Builders in Fairfax, VA | Loudoun Decks';
const PAGE_DESCRIPTION = 'Fairfax VA deck builders for the City of Fairfax and Fairfax County. Quoted open decks $61–$102 per sq ft. Written estimate. Call (571) 655-7207.';
const PAGE_UPDATED = '2026-11-25';

// buildMetadata trims descriptions to 155 characters. The published title and
// description stay the full approved strings.
const metadataBase = buildMetadata({
  path: '/deck-builder-fairfax-va',
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  image: '/social/deck-builder-fairfax-va-social.png',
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

const PATH = '/deck-builder-fairfax-va';

const fairfaxFAQs = [
  {
    q: "Do you build decks in Mosby Woods or Country Club Hills?",
    a: "Yes. Mosby Woods and Country Club Hills are two of the more frequent City of Fairfax neighborhoods we work in. Both have active HOAs with specific deck submission requirements, and we prepare the architectural review packet, color samples and elevation drawings each board expects."
  },
  {
    q: "City of Fairfax or Fairfax County permit for my deck?",
    a: "It depends on your exact address. The City of Fairfax is an independent jurisdiction and runs its own building department; Fairfax County runs a separate, larger department. The 22030, 22031 and 22032 zip codes overlap both jurisdictions. We verify which one covers your parcel before we draw plans."
  },
  {
    q: "How long does the Fairfax County deck permit process take?",
    a: "Review times vary; confirm current timelines with Fairfax County or the City of Fairfax. Residential deck plan review asks for structural drawings, ledger attachment specifications, and setback calculations up front."
  },
  {
    q: "What's the typical cost for a composite deck in Fairfax?",
    a: "Loudoun Decks 2026 quoted prices for a new open deck are $61–$102 per sq ft, with most jobs around $64–$68. Size, demolition, stairs, railings, access, and permits change the total. The written estimate is the project price. External benchmarks list $35–$80 per sq ft for a simple, low-height composite deck (RemodelCalculators, reviewed October 11, 2026); that figure is not a Loudoun Decks price."
  },
  {
    q: "Do you replace old wood decks in Fairfax's 1950s-70s neighborhoods?",
    a: "Yes, this is a large share of our Fairfax workload. Mantua, Mosby Woods, Country Club Hills and the older Fairfax Station sections often still have original or first-replacement pressure-treated decks now 20 to 30 years old. We assess the framing, ledger and footings before recommending a resurface or full structural replacement."
  },
  {
    q: "Can you handle the structural drawings Fairfax County requires?",
    a: "Yes. Fairfax County is one of the more demanding deck-permit jurisdictions in Northern Virginia. A project may require engineered or sealed drawings depending on the design. We prepare ledger attachment details with bolt patterns, footing schedules tied to site conditions, and full setback analysis so reviewer questions can be resolved with fewer delays."
  }
];

const fairfaxFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `https://ldndecks.com${PATH}#faq`,
  url: `https://ldndecks.com${PATH}`,
  "mainEntity": fairfaxFAQs.map(({ q, a }) => ({
    "@type": "Question",
    "name": q,
    "acceptedAnswer": { "@type": "Answer", "text": a }
  }))
};

const COST_GUIDE_PATH = '/composite-deck-cost-northern-virginia';

const fairfaxServices = [
  { title: 'New Composite Decks', range: 'Priced by written estimate', link: '/services/new-decks' },
  { title: 'Deck Resurfacing', range: 'Priced by written estimate', link: '/services/deck-resurfacing' },
  { title: 'Screened Porches', range: 'Priced by written estimate', link: '/services/porches' },
  { title: 'Pergolas & Gazebos', range: 'Priced by written estimate', link: '/services/gazebo-pergola' },
  { title: 'Paver Patios', range: 'Priced by written estimate', link: '/services/patios' },
  { title: 'Privacy Fencing', range: 'Priced by written estimate', link: '/services/fence' },
];

function FaqAnswer({ text }) {
  const parts = text.split(COST_GUIDE_PATH);
  if (parts.length === 1) return text;
  return parts.map((part, index) => (
    <React.Fragment key={index}>
      {part}
      {index < parts.length - 1 ? (
        <Link href={COST_GUIDE_PATH} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{COST_GUIDE_PATH}</Link>
      ) : null}
    </React.Fragment>
  ));
}

const fairfaxNeighborhoods = [
  { name: 'Old Town Fairfax', desc: 'Walkable historic core inside the City of Fairfax. Smaller lots and tighter setbacks favor compact 250 to 350 sqft single-level builds, often paired with a screened porch enclosure.' },
  { name: 'Mosby Woods', desc: 'Established mid-century neighborhood with an active HOA and a clear architectural review process. A high concentration of original wood decks here are now 30 plus years old and ready for full replacement.' },
  { name: 'Country Club Hills', desc: 'Mature single-family neighborhood adjacent to Army Navy Country Club. Larger lots and higher-end home values support multi-level Trex Transcend and TimberTech AZEK builds with integrated lighting.' },
  { name: 'Fair Lakes', desc: 'Newer Fairfax County community west of Fairfax City with consistent architectural standards. Composite decks dominate; we see frequent walkout designs off the kitchen onto graded rear yards.' },
  { name: 'Mantua', desc: '1960s and 70s neighborhood inside the Beltway with mature lots, heavy tree cover and a high replacement rate on aging pressure-treated decks. Lighter Trex tones perform best under partial shade here.' },
  { name: 'Fairfax Station & Fairlee', desc: 'Wooded south Fairfax County neighborhoods with larger lots and walkout basement grades. Multi-level decks and deck-plus-screened-porch combinations are the typical request profile.' },
];

export default function FairfaxDeckBuilderPage() {
  return (
    <main>
      <JsonLd data={fairfaxFaqSchema} />
      <LocalBusinessSchema city="Fairfax" url="https://ldndecks.com/deck-builder-fairfax-va" />
      <WebPageSchema dateModified={PAGE_UPDATED} url={`https://ldndecks.com${PATH}`} name={PAGE_TITLE} description={PAGE_DESCRIPTION} speakable />

      <section style={{ background: 'var(--color-dark)', color: '#fff', padding: '4rem 0' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>Deck Builder & Contractor in Fairfax, VA</h1>
          <p style={{ color: '#ccc', fontSize: '1.1rem' }}>Virginia Class A licensed deck builder and contractor serving the City of Fairfax, Fair Lakes, Mantua and Fairfax Station. New composite decks, deck repair, screened porches, and permit planning support.</p>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <CallLink style={{ background: 'var(--color-primary)', color: '#fff', padding: '0.75rem 2rem', fontWeight: 600, borderRadius: 6, textDecoration: 'none' }}>Call (571) 655-7207</CallLink>
            <Link href="/get-estimate" style={{ border: '2px solid #fff', color: '#fff', padding: '0.75rem 2rem', fontWeight: 600, borderRadius: 6, textDecoration: 'none' }}>Get a Fairfax written estimate</Link>
          </div>
        </div>
      </section>
      <section aria-labelledby="fairfax-county-cities" style={{ background: '#fff', padding: '2.5rem 1.5rem 0' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h2 id="fairfax-county-cities" style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '0.75rem' }}>Fairfax County deck builder pages</h2>
          <p style={{ lineHeight: 1.7, marginBottom: '1rem' }}>
            This is the Fairfax County deck builder page. City pages for the rest of the county are listed here, along with the county hub and the screened porch page.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
            {[
              ['/deck-builder-centreville-va', 'Centreville'],
              ['/deck-builder-oakton-va', 'Oakton'],
              ['/deck-builder-springfield-va', 'Springfield'],
              ['/deck-builder-burke-va', 'Burke'],
              ['/deck-builder-falls-church-va', 'Falls Church'],
              ['/deck-builder-vienna-va', 'Vienna'],
              ['/deck-builder-herndon-va', 'Herndon'],
            ].map(([href, label]) => (
              <Link key={href} href={href} style={{ padding: '0.45rem 0.85rem', border: '1px solid #e5e5e5', borderRadius: 20, fontSize: '0.95rem', textDecoration: 'none', color: 'var(--color-dark)', fontWeight: 600 }}>{label}</Link>
            ))}
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li style={{ marginBottom: '0.45rem' }}><Link href="/near-you/fairfax-county" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>Fairfax County deck builder hub</Link></li>
            <li><Link href="/screened-porch-contractor-fairfax-county" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>Screened porch contractor in Fairfax County</Link></li>
          </ul>
        </div>
      </section>
      <CityLeadFormSection
        city="Fairfax"
        county="Fairfax County / City of Fairfax"
        service="deck replacement or composite deck"
        formLocation="local_city_fairfax_deck_builder"
      />

      <article style={{ padding: '3rem 0' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>

          <div style={{ borderLeft: '4px solid var(--color-primary)', background: '#fff8f1', padding: '1.25rem 1.5rem', borderRadius: 6, marginBottom: '2rem' }}>
            <strong style={{ display: 'block', marginBottom: '0.5rem', fontSize: '1.05rem' }}>Quick Answer</strong>
            <p style={{ margin: 0, lineHeight: 1.65 }} data-speakable>Loudoun Decks 2026 quoted prices: a new open deck is $61–$102 per sq ft, and most jobs fall around $64–$68 per sq ft. The written estimate is the project price. External benchmarks list $35–$80 per sq ft installed for a simple, low-height composite deck with standard railing (RemodelCalculators, reviewed October 11, 2026); that is not a Loudoun Decks price. We verify whether your address is City of Fairfax or Fairfax County before drawings.</p>
          </div>

          <NamedAuthor context="Fairfax County and the City of Fairfax" lastUpdated={PAGE_UPDATED} />

          <PlanningUpdate
            market="Fairfax decks in 2026"
            notes={[
              "Fairfax projects should verify City of Fairfax vs Fairfax County jurisdiction before drawings are finalized.",
              "Older Mosby Woods, Mantua, and Fairfax Station decks often need a framing, footing, and ledger review before deciding between resurfacing and replacement.",
              "Permit packets should include clear ledger, footing, railing, and stair details because Fairfax County remains one of the more documentation-heavy NoVA jurisdictions."
            ]}
            links={[
              { href: "/deck-permit-fairfax-county-virginia", label: "Fairfax permit guide" },
              { href: "/deck-safety-inspection-checklist", label: "Safety inspection checklist" },
              { href: "/deck-resurfacing-vs-replacement", label: "Resurface vs replace" }
            ]}
          />

          <GeoAnswerBlock
            question="What should Fairfax homeowners check before replacing a deck?"
            answer="Fairfax homeowners should confirm whether the property is controlled by Fairfax County or the City of Fairfax, then inspect the deck framing, ledger flashing, posts, stairs, railings, and footings before choosing resurfacing or full replacement. Loudoun Decks uses that review to plan composite materials, permit drawings, HOA packets, and a written estimate for Fairfax, Mantua, Mosby Woods, Fair Lakes, and nearby neighborhoods."
            facts={[
              'Primary buyer intent: aging deck replacement, permit-safe composite upgrades, and structural risk reduction.',
              'Conversion path: safety inspection, Fairfax permit guide, and written estimate.'
            ]}
            links={[
              { href: '/deck-permit-fairfax-county-virginia', label: 'Fairfax permit guide' },
              { href: '/deck-safety-inspection-checklist', label: 'Safety checklist' },
              { href: '/get-estimate', label: 'Get a Fairfax estimate' }
            ]}
          />
          <PremiumCityLeadQualifier
            city="Fairfax"
            county="Fairfax County, City of Fairfax, and Fairfax Station"
            intro="Fairfax and Fairfax Station estimates should separate city vs county jurisdiction, old-deck structural risk, wooded-lot access, HOA requirements, and whether the homeowner needs resurfacing, full replacement, screened porch, or a larger composite outdoor living plan."
            projectTypes={[
              'Aging deck replacement in Mosby Woods, Mantua, and Country Club Hills',
              'Fairfax Station and Fairlee multi-level decks on wooded or sloped lots',
              'Composite resurfacing only after frame, ledger, posts, and footings pass review',
              'Deck plus screened porch combinations for higher-value rear-yard projects',
            ]}
            planningSignals={[
              'Exact jurisdiction: City of Fairfax, Fairfax County, or Fairfax Station area',
              'Photos showing current deck age, framing concerns, stairs, posts, and ledger area',
              'HOA or architectural review packet requirements',
              'Preferred scope: repair, resurfacing, replacement, screened porch, or full outdoor living',
            ]}
            links={[
              { href: '/get-estimate', label: 'Request Fairfax estimate', primary: true },
              { href: '/deck-permit-fairfax-county-virginia', label: 'Fairfax permit guide' },
              { href: '/deck-safety-inspection-checklist', label: 'Safety checklist' },
            ]}
          />

          <div style={{ position: 'relative', width: '100%', height: '400px', borderRadius: '12px', overflow: 'hidden', marginBottom: '2.5rem' }}>
            <Image
              src="/images/img37.jpeg"
              alt="Custom Trex composite deck built by Loudoun Decks in Fairfax, Virginia"
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 900px) 100vw, 900px"
            />
          </div>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.25rem' }}>What to Look For in a Deck Contractor in Fairfax, VA</h2>
          <p style={{ marginBottom: '1rem', lineHeight: 1.7 }}>A deck contractor working in Fairfax, VA needs three credentials before anything else: a current Virginia Class A contractor license (verifiable at <em>dpor.virginia.gov</em>), full liability and workers&apos; comp insurance, and a process for confirming whether a project belongs with the City of Fairfax Building Department or Fairfax County&apos;s Building Development Division. The two jurisdictions overlap geographically — the 22030, 22031 and 22032 zip codes straddle both — and a contractor who only understands one can file at the wrong desk. We verify jurisdiction before permit work begins. Homeowners can verify any contractor&apos;s manufacturer program status on the manufacturer&apos;s locator.</p>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.25rem' }}>Custom Deck Builder Serving Fairfax Homeowners</h2>
          <p style={{ marginBottom: '1rem', lineHeight: 1.7 }}>Fairfax is two markets stitched together. The City of Fairfax is an independent jurisdiction with its own building department, its own zoning, and its own architectural reviews around Old Town. Fairfax County wraps around the city and runs one of the more rigorous deck-permitting processes in Northern Virginia. Build a deck on the wrong side of Chain Bridge Road and you've filed with the wrong department. The first thing we do on any Fairfax project is verify which jurisdiction your parcel actually sits in.</p>
          <p style={{ marginBottom: '2rem', lineHeight: 1.7 }}>The other defining feature of the Fairfax market is age. Mantua, Mosby Woods, Country Club Hills and large parts of Fairfax Station were built in the 1950s through 70s, which means a meaningful share of our work here is full structural deck replacement on properties where the original pressure-treated deck is now 25 to 30 years past its design life. These projects need real engineering, not improvisation, and our scope includes the structural drawings, ledger details and footing schedules Fairfax County's reviewers expect.</p>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.25rem' }}>Trex and TimberTech Composite Decks in Fairfax</h2>
          <p style={{ marginBottom: '1rem', lineHeight: 1.7 }}>Composite is a strong fit for the Fairfax climate. The freeze-thaw cycles between January and March, the August humidity, and the heavy tree-pollen load through April all work against pressure-treated wood over time. Fairfax homeowners often compare Trex Transcend in Spiced Rum and Lava Rock for deeper grain, and Trex Enhance Naturals in Foggy Wharf or Toasted Sand for tree-canopy lots where lighter colors hide leaf staining and stay cooler underfoot.</p>
          <p style={{ marginBottom: '2rem', lineHeight: 1.7 }}>For Country Club Hills and Fairfax Station projects where homeowners want the absolute top of the market, we install TimberTech AZEK Vintage. The PVC core is highly moisture resistant, the grain has one of the strongest wood-look profiles in the category, and manufacturer warranty terms are documented before material selection. Every Trex and TimberTech deck we build in Fairfax ships with hidden fasteners on every board, butyl-tape ledger flashing, and stainless connectors at every load-critical joint. That's the install standard, not an upcharge.</p>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.25rem' }}>Deck Repair, Replacement and Resurfacing in Fairfax, VA</h2>
          <p style={{ marginBottom: '1rem', lineHeight: 1.7 }}>Deck repair in Fairfax, VA ranges from replacing individual boards and tightening loose ledger bolts to full structural rebuilds on aging pressure-treated decks. If a board is soft, a post has visible rot, or the deck feels bouncy underfoot, we start with a structural assessment before recommending repair vs. replacement. Partial repairs on structurally sound decks are priced by written estimate, and full structural replacements are priced by written estimate. We give you the inspection photos so you can see exactly what needs attention before signing anything.</p>
          <p style={{ marginBottom: '1rem', lineHeight: 1.7 }}>The single most common call we get in Fairfax is some version of "my deck is 25 years old and the boards are splintering." That conversation almost always leads to a structural inspection, because at the 20-plus year mark the surface boards are usually telling you the framing has problems too. Bolted ledgers from the 90s frequently lack proper flashing and have water-damaged the rim joist behind them. Footings that met code in 1998 often don't meet current Fairfax County depth requirements.</p>
          <p style={{ marginBottom: '2rem', lineHeight: 1.7 }}>If the framing is sound, footings are intact and the ledger detail is safe, we resurface, and that work is priced by written estimate. If the framing is past it, we tear down and rebuild from new footings. Full structural replacement on a typical Fairfax project is priced by written estimate depending on size, board selection, and railing system. We send photos and a written structural assessment with every quote so you can see what we saw.</p>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.25rem' }}>Outdoor Living Services in Fairfax</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '1rem', marginBottom: '2rem' }}>
            {fairfaxServices.map((item) => (
              <Link key={item.title} href={item.link} style={{ display: 'block', background: '#f9f9f9', borderRadius: 8, padding: '1.1rem', textDecoration: 'none', color: 'inherit', border: '1px solid #ececec' }}>
                <h3 style={{ fontWeight: 600, marginBottom: '0.35rem', fontSize: '1rem' }}>{item.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-primary)', fontWeight: 600, margin: 0 }}>{item.range}</p>
              </Link>
            ))}
          </div>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.25rem' }}>Neighborhoods We Serve in Fairfax</h2>
          <div style={{ marginBottom: '2.5rem' }}>
            {fairfaxNeighborhoods.map((n) => (
              <div key={n.name} style={{ marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid #ececec' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.35rem' }}>{n.name}</h3>
                <p style={{ margin: 0, lineHeight: 1.65, color: '#444' }}>{n.desc}</p>
              </div>
            ))}
          </div>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.25rem' }}>Why Homeowners in Fairfax Choose Loudoun Decks</h2>
          <ul style={{ paddingLeft: '1.25rem', marginBottom: '2rem' }}>
            <li style={{ marginBottom: '0.6rem', lineHeight: 1.7 }}><strong>Two-jurisdiction planning.</strong> City of Fairfax and Fairfax County are entirely separate building departments with different timelines and review standards. We verify which office controls your parcel before plans are submitted.</li>
            <li style={{ marginBottom: '0.6rem', lineHeight: 1.7 }}><strong>Engineered structural drawings.</strong> Fairfax County may require engineered or sealed drawings depending on the design, including ledger details, bolt schedules, and footing depths. We package those details up front so reviewer comments are easier to resolve.</li>
            <li style={{ marginBottom: '0.6rem', lineHeight: 1.7 }}><strong>Replacement specialists.</strong> We replace decks on aging mid-century homes in Fairfax. We've seen what fails and we know how to rebuild it correctly.</li>
            <li style={{ marginBottom: '0.6rem', lineHeight: 1.7 }}><strong>Trex and TimberTech product planning.</strong> Full Trex catalog plus TimberTech AZEK Vintage and Pro lines available on every Fairfax quote.</li>
            <li style={{ marginBottom: '0.6rem', lineHeight: 1.7 }}><strong>Honest scoping.</strong> If your existing deck can be safely resurfaced, we'll tell you. If it can't, you'll get the photo evidence to understand why.</li>
          </ul>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.25rem' }}>Permits, HOA and Planning Support in Fairfax</h2>
          <p style={{ marginBottom: '1rem', lineHeight: 1.7 }}>Fairfax County's Building Development Division is the most documentation-heavy deck-permit jurisdiction in our service area. Review times vary; confirm current timelines with Fairfax County. The county may require engineered or sealed drawings depending on the design, along with ledger attachment specifications with bolt patterns, footing depth schedules tied to soils, beam and joist span tables, and a full setback analysis. We prepare the submission details so the first review has the information it needs and revision comments can be answered without guesswork.</p>
          <p style={{ marginBottom: '2rem', lineHeight: 1.7 }}>The City of Fairfax runs its own building department, separate from the county. Review times vary; confirm current timelines with the City of Fairfax. HOA approvals run in parallel; Mosby Woods, Country Club Hills, Mantua and Fair Lakes each maintain published architectural standards we pre-screen designs against before submission. <Link href="/deck-permit-fairfax-county-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Read our full Fairfax County deck permit guide</Link>.</p>
          <p style={{ marginBottom: '2rem', lineHeight: 1.7 }}>For Fairfax homeowners comparing HOA-controlled projects, the countywide <Link href="/hoa-deck-rules-northern-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Northern Virginia HOA deck rules guide</Link> explains the approval packet, while the <Link href="/sully-station-hoa-deck-rules" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Sully Station</Link> and <Link href="/virginia-run-hoa-deck-rules" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Virginia Run</Link> guides show how detailed Fairfax County ARC submissions connect to permit drawings, structural details, and inspection planning.</p>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.25rem' }}>Common Deck Planning Scopes Near Fairfax</h2>
          <p style={{ marginBottom: '2.5rem', lineHeight: 1.7 }}>Typical Fairfax projects we help with include 380 to 500 sqft Trex Transcend builds for Mosby Woods and Mantua homeowners replacing original 1990s pressure-treated decks, multi-level walkout deck designs for Fairfax Station and Fairlee homes built into sloped wooded lots with walkout basement grades, and deck-plus-screened-porch combinations for Country Club Hills families wanting bug-free outdoor living from April through October. In Old Town and Fairfax Heights we've also handled smaller compact replacements on tighter setbacks where the new structure has to thread carefully between rear-yard property lines and existing tree protection zones.</p>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.25rem' }}>Fairfax Deck Builder FAQs</h2>
          {fairfaxFAQs.map((faq, i) => (
            <details key={i} style={{ border: '1px solid #e5e5e5', borderRadius: 8, padding: '1.1rem 1.25rem', marginBottom: '0.75rem' }}>
              <summary style={{ fontWeight: 600, cursor: 'pointer', fontSize: '1.02rem' }}>{faq.q}</summary>
              <p style={{ marginTop: '0.85rem', lineHeight: 1.7, color: '#444', marginBottom: 0 }}><FaqAnswer text={faq.a} /></p>
            </details>
          ))}

        </div>
      </article>
      <section style={{ padding: '2rem 1.5rem', maxWidth: 900, margin: '0 auto' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Related Guides</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
            <li key="/reviews" style={{ marginBottom: '0.5rem' }}><Link href="/reviews" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Loudoun Decks Reviews (Google reviews) →</Link></li>
            <li key="/bbb" style={{ marginBottom: '0.5rem' }}><Link href="/bbb-accredited-deck-builder-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>BBB Accredited Deck Builder →</Link></li>
            <li key="/before-after" style={{ marginBottom: '0.5rem' }}><Link href="/before-and-after" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Before & After Deck Projects →</Link></li>
            <li key="/deck-cost-calculator" style={{ marginBottom: '0.5rem' }}><Link href="/deck-cost-calculator" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Free Deck Cost Calculator →</Link></li>
            <li key="/deck-permit-fairfax" style={{ marginBottom: '0.5rem' }}><Link href="/deck-permit-fairfax-county-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Fairfax County Deck Permit Guide →</Link></li>
            <li key="/fairfax-hoa-rules" style={{ marginBottom: '0.5rem' }}><Link href="/hoa-deck-rules-northern-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Northern Virginia HOA Deck Rules →</Link></li>
            <li key="/deck-builder-fairfax-station-va" style={{ marginBottom: '0.5rem' }}><Link href="/deck-builder-fairfax-station-va" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Fairfax Station Premium Deck Builder Guide →</Link></li>
            <li key="/deck-payment-estimator" style={{ marginBottom: '0.5rem' }}><Link href="/deck-payment-estimator" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Deck Payment Estimator →</Link></li>
            <li key="/services/deck-repair" style={{ marginBottom: '0.5rem' }}><Link href="/services/deck-repair" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Deck Repair Service in Northern Virginia →</Link></li>
            <li key="/services/deck-replacement" style={{ marginBottom: '0.5rem' }}><Link href="/services/deck-replacement" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Deck Replacement in Northern Virginia →</Link></li>
            <li key={COST_GUIDE_PATH} style={{ marginBottom: '0.5rem' }}><Link href={COST_GUIDE_PATH} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>How Much Does a Deck Cost in Northern Virginia? →</Link></li>
            <li key="/deck-builder-northern-virginia" style={{ marginBottom: '0.5rem' }}><Link href="/deck-builder-northern-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Northern Virginia Deck Builder Guide →</Link></li>
            <li key="/get-estimate" style={{ marginBottom: '0.5rem' }}><Link href="/get-estimate" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Request a Written Fairfax Estimate →</Link></li>
        </ul>
      </section>


      <SimpleCTA title="Build Your Fairfax Deck With a Composite Deck Team" buttonText="Get a Fairfax written estimate" link="/get-estimate" />
      <RelatedGuides currentPath="/deck-builder-fairfax-va" />
      <CountyHubLinks countySlug="fairfax-county" />
      <ContactHome />
    </main>
  );
}
