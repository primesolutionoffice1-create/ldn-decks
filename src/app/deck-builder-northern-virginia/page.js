import React from 'react';
import Link from 'next/link';
import ServicesHeader from '@/components/ServicesHeader';
import ServiceMain from '@/components/ServiceMain';
import ServiceInclusions from '@/components/ServiceInclusions';
import ServiceContentExpansion from '@/components/ServiceContentExpansion';
import ContactHome from '@/components/ContactHome';
import RelatedGuides from '@/components/RelatedGuides';
import ServiceAreasGrid from '@/components/ServiceAreasGrid';
import ServiceSchema from '@/components/ServiceSchema';
import WebPageSchema from '@/components/WebPageSchema';
import NamedAuthor from '@/components/NamedAuthor';
import SimpleCTA from '@/components/SimpleCTA';
import JsonLd from '@/components/JsonLd';
import PlanningUpdate from '@/components/PlanningUpdate';
import GeoAnswerBlock from '@/components/GeoAnswerBlock';
import { BUSINESS } from '@/lib/business';
import PaidSearchLeadForm from '@/components/PaidSearchLeadForm';
import CallLink from '@/components/CallLink';
import { buildMetadata } from '@/lib/seo';

const PAGE_TITLE = 'Northern VA Deck Builder by City | Loudoun Decks';
const PAGE_DESCRIPTION = 'Find your city: Loudoun, Fairfax, Prince William, Arlington and Stafford. Virginia Class A contractor, DPOR #2705191673. Call (571) 655-7207 or request a written estimate.';
const META_DESCRIPTION = 'Deck builder for Loudoun, Fairfax, Prince William, Arlington and Stafford. Virginia Class A, DPOR #2705191673. Call (571) 655-7207 for a written estimate.';

const metadataBase = buildMetadata({
  path: '/deck-builder-northern-virginia',
  title: PAGE_TITLE,
  description: META_DESCRIPTION,
  image: '/social/deck-builder-northern-virginia-social.png',
});

export const metadata = {
  ...metadataBase,
  title: PAGE_TITLE,
  description: META_DESCRIPTION,
  openGraph: {
    ...metadataBase.openGraph,
    title: PAGE_TITLE,
    description: META_DESCRIPTION,
  },
  twitter: {
    ...metadataBase.twitter,
    title: PAGE_TITLE,
    description: META_DESCRIPTION,
  },
};

const inclusions = [
  {
    title: 'Permit-ready planning',
    desc: 'Structural drawings, county permit coordination, footing inspections, framing inspections and final approval are handled as part of the build.',
  },
  {
    title: 'Composite and PVC expertise',
    desc: 'Trex, TimberTech and AZEK deck systems selected for Northern Virginia heat, humidity, freeze-thaw cycles and HOA standards.',
  },
  {
    title: 'Local code and HOA support',
    desc: 'Design packages account for county requirements, setbacks, railing rules, stair safety and HOA architectural review.',
  },
];

const serviceFAQs = [
  {
    q: 'What areas do you serve as a Northern Virginia deck builder?',
    a: 'Loudoun Decks serves homeowners across Loudoun County, Fairfax County, Prince William County, Arlington County and Stafford County, including Ashburn, Leesburg, Reston, McLean, Vienna, Fairfax, Centreville, Manassas and Woodbridge.',
  },
  {
    q: 'Do you handle deck permits and HOA approvals?',
    a: 'Yes. We prepare the permit-ready scope, coordinate county inspections and help assemble HOA architectural packages with the drawings, materials, colors and project details needed for review.',
  },
  {
    q: 'What types of decks do you build?',
    a: 'We build custom composite decks, PVC decks, wood decks, multi-level decks, second-story decks, pool decks, deck replacements and full outdoor living projects with railings, stairs, lighting and under-deck options.',
  },
  {
    q: 'How much does a custom deck cost in Northern Virginia?',
    a: 'Project cost depends on size, elevation, materials, railing, stairs, lighting, demolition and site conditions. Most professional composite deck projects in Northern Virginia fall into a mid-to-premium investment range, and we provide a written estimate after reviewing the property and scope.',
  },
  {
    q: 'Why choose a local deck builder instead of a general contractor?',
    a: 'Decks are structural exterior systems. A local deck specialist knows the county permit process, frost-depth footing expectations, ledger attachment details, HOA rules, composite manufacturer requirements and the design patterns that work in Northern Virginia yards.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': 'https://ldndecks.com/deck-builder-northern-virginia#faq',
  mainEntity: serviceFAQs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

const expansionSections = [
  {
    title: 'A Northern Virginia deck builder focused on the full system',
    paragraphs: [
      'A great deck is not just boards and railings. It is a permitted structure that has to work with your house, grade, drainage, HOA rules, material warranties and the way your family uses the yard. Loudoun Decks builds custom decks across Northern Virginia with the planning discipline those details require.',
      'Our work covers new deck construction, [composite decks](/composite-decks), [wood decks](/wood-decks), [deck replacement](/services/deck-replacement), resurfacing, railings, stairs, lighting, screened porches and connected outdoor living spaces. The goal is simple: a deck that looks intentional on day one and still feels solid years later.',
    ],
  },
  {
    title: 'Local counties, local constraints',
    paragraphs: [
      'Northern Virginia deck projects often move through more than one approval layer. A homeowner may need county permit approval, HOA architectural approval, utility awareness, site access planning and inspection scheduling before the first board is installed. That process is different in Loudoun, Fairfax, Prince William, Arlington and Stafford.',
      'We plan around those local constraints from the first conversation. For deeper planning, start with the [Northern Virginia deck building guide](/northern-virginia-deck-building-guide), check basic footing depth assumptions with the [Deck Footing Depth Calculator Virginia](/tools/deck-footing-depth-calculator-virginia), then compare county-specific permit notes for [Loudoun County](/deck-permit-loudoun-county-virginia), [Fairfax County](/deck-permit-fairfax-county-virginia) and [Prince William County](/deck-permit-prince-william-county-virginia).',
    ],
    listItems: [
      { label: 'Loudoun County', text: 'Ashburn, Leesburg, Sterling, Brambleton, South Riding, Purcellville and nearby communities.' },
      { label: 'Fairfax County', text: 'Reston, Herndon, Vienna, McLean, Fairfax, Oakton, Chantilly, Burke and Falls Church.' },
      { label: 'Prince William County', text: 'Manassas, Gainesville, Haymarket, Bristow and Woodbridge.' },
      { label: 'Northern Virginia homes', text: 'Colonials, townhomes, estate homes, walkout basements, sloped lots and HOA-governed communities.' },
    ],
  },
  {
    title: 'Materials chosen for Virginia weather',
    paragraphs: [
      'Northern Virginia decks deal with humidity, fast temperature swings, pollen, leaf debris, heavy summer sun and winter freeze-thaw cycles. That is why material selection matters. Composite and PVC decking reduce maintenance, resist staining and hold up better than basic pressure-treated boards when the homeowner wants a low-maintenance outdoor space.',
      'For homeowners comparing materials, we connect the deck design to real performance questions: Trex vs TimberTech, PVC vs composite, wood vs composite, railing durability, stair safety and long-term maintenance. See our [Trex vs TimberTech vs AZEK comparison](/trex-vs-timbertech-vs-azek) and [composite vs wood deck guide](/composite-deck-vs-wood-deck-virginia).',
    ],
  },
  {
    title: 'What a Northern Virginia deck project costs',
    paragraphs: [
      'Deck pricing in Northern Virginia varies by size, materials, elevation and site conditions. Most homeowners are priced in a written estimate for a professionally built composite deck. A straightforward 300 sq ft Trex Enhance deck starts around a written estimate, a mid-range 400–500 sq ft Trex Transcend build lands in the a written estimate range, and larger multi-level projects or outdoor living packages with screened porches, pergolas and lighting can reach a written estimate.',
      'We publish transparent [cost data for Northern Virginia decks](/composite-deck-cost-northern-virginia), a [composite deck cost breakdown](/composite-deck-cost-northern-virginia) and a [monthly payment estimator](/deck-payment-estimator) so you can plan before the first conversation. Every written estimate from Loudoun Decks includes materials, labor, permits, inspections and cleanup — no surprise line items.',
    ],
  },
  {
    title: 'Screened porches, outdoor kitchens and full outdoor living',
    paragraphs: [
      'Many Northern Virginia homeowners start with a deck and expand into a connected outdoor living space. A [screened porch](/screened-porch-builder-northern-virginia) turns a three-season deck into a year-round room, free from Loudoun and Fairfax County insects and pollen. [Covered decks](/covered-deck-builder-northern-virginia), [louvered pergolas](/louvered-pergola-northern-virginia) and [outdoor kitchens](/outdoor-kitchen-builder-northern-virginia) are the most common additions we design alongside new deck builds.',
      'For homeowners focused on composite materials specifically, our [composite deck builder in Loudoun County](/composite-deck-builder-loudoun) page covers material selection, HOA handling and planning price ranges in the communities where we build most often.',
    ],
  },
];

const CITY_DIRECTORY = [
  {
    county: 'Loudoun County',
    cities: [
      ['/deck-builder-aldie-va', 'Aldie'],
      ['/deck-builder-ashburn-va', 'Ashburn'],
      ['/deck-builder-brambleton-va', 'Brambleton'],
      ['/deck-builder-broadlands-va', 'Broadlands'],
      ['/deck-builder-cascades-va', 'Cascades'],
      ['/deck-builder-lansdowne-va', 'Lansdowne'],
      ['/deck-builder-leesburg-va', 'Leesburg'],
      ['/deck-builder-one-loudoun-va', 'One Loudoun'],
      ['/deck-builder-purcellville-va', 'Purcellville'],
      ['/deck-builder-south-riding-va', 'South Riding'],
      ['/deck-builder-sterling-va', 'Sterling'],
    ],
  },
  {
    county: 'Fairfax County',
    cities: [
      ['/deck-builder-alexandria-va', 'Alexandria'],
      ['/deck-builder-annandale-va', 'Annandale'],
      ['/deck-builder-burke-va', 'Burke'],
      ['/deck-builder-centreville-va', 'Centreville'],
      ['/deck-builder-chantilly-va', 'Chantilly'],
      ['/deck-builder-clifton-va', 'Clifton'],
      ['/deck-builder-fairfax-va', 'Fairfax'],
      ['/deck-builder-fairfax-station-va', 'Fairfax Station'],
      ['/deck-builder-falls-church-va', 'Falls Church'],
      ['/deck-builder-great-falls-va', 'Great Falls'],
      ['/deck-builder-herndon-va', 'Herndon'],
      ['/deck-builder-lorton-va', 'Lorton'],
      ['/deck-builder-mclean-va', 'McLean'],
      ['/deck-builder-oakton-va', 'Oakton'],
      ['/deck-builder-reston-va', 'Reston'],
      ['/deck-builder-springfield-va', 'Springfield'],
      ['/deck-builder-tysons-va', 'Tysons'],
      ['/deck-builder-vienna-va', 'Vienna'],
    ],
  },
  {
    county: 'Prince William County',
    cities: [
      ['/deck-builder-bristow-va', 'Bristow'],
      ['/deck-builder-gainesville-va', 'Gainesville'],
      ['/deck-builder-haymarket-va', 'Haymarket'],
      ['/deck-builder-manassas-va', 'Manassas'],
      ['/deck-builder-woodbridge-va', 'Woodbridge'],
    ],
  },
  {
    county: 'Arlington County',
    cities: [
      ['/deck-builder-arlington-va', 'Arlington'],
    ],
  },
  {
    county: 'Stafford County',
    cities: [
      ['/deck-builder-stafford-va', 'Stafford'],
    ],
  },
];

function CityDirectory() {
  return (
    <section style={{ background: '#fff', padding: '3rem 0' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 1.5rem' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1rem' }}>
          Deck builder pages by county
        </h2>
        <p style={{ color: '#555', lineHeight: 1.7, maxWidth: 760, marginBottom: '1.5rem' }}>
          Alexandria, Falls Church, and the City of Fairfax are independent cities. They are grouped with Fairfax County because that is how the areas page lists them. Manassas is an independent city grouped with Prince William County on that page.
        </p>
        {CITY_DIRECTORY.map((group) => (
          <div key={group.county} style={{ marginBottom: '1.75rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.75rem' }}>{group.county}</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '0.75rem' }}>
              {group.cities.map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  style={{
                    border: '1px solid #e5e5e5',
                    borderRadius: 8,
                    padding: '0.9rem 1rem',
                    color: 'var(--color-primary)',
                    fontWeight: 700,
                    textDecoration: 'none',
                    background: '#fafafa',
                  }}
                >
                  {label} deck builder
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectProcessSection() {
  const steps = [
    ['01', 'Consultation', 'We review the project goals, rough size, material preferences, access, timing and whether the home is likely to need HOA approval.'],
    ['02', 'Site review', 'The property is checked for elevation, ledger conditions, stairs, drainage, utilities, access and county-specific constraints.'],
    ['03', 'Scope and approvals', 'The design, materials, permit path, HOA package needs, timeline and written estimate are aligned before construction starts.'],
    ['04', 'Permitted build', 'Construction moves through footing, framing and final inspection milestones with a clean closeout and homeowner handoff.'],
  ];

  return (
    <section style={{ background: '#111', color: '#fff', padding: '4rem 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1.5rem' }}>
        <h2 style={{ fontSize: '1.9rem', fontWeight: 800, marginBottom: '0.75rem' }}>
          How the Deck Build Moves
        </h2>
        <p style={{ color: '#d6d6d6', lineHeight: 1.7, maxWidth: 760, marginBottom: '2rem' }}>
          The process is designed to remove uncertainty before materials arrive: scope first, approvals second, construction third.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '1rem' }}>
          {steps.map(([number, title, desc]) => (
            <div key={number} style={{ border: '1px solid rgba(255,255,255,0.16)', borderRadius: 8, padding: '1.25rem', background: 'rgba(255,255,255,0.04)' }}>
              <p style={{ color: 'var(--color-primary)', fontSize: '0.8rem', fontWeight: 800, marginBottom: '0.75rem' }}>{number}</p>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.5rem' }}>{title}</h3>
              <p style={{ color: '#d6d6d6', lineHeight: 1.6, margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section style={{ background: '#f7f7f5', padding: '4rem 0' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>
        <h2 style={{ fontSize: '1.9rem', fontWeight: 800, marginBottom: '1.5rem' }}>
          Northern Virginia Deck Builder FAQs
        </h2>
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          {serviceFAQs.map((item) => (
            <details key={item.q} style={{ background: '#fff', border: '1px solid #e3e3df', borderRadius: 8, padding: '1rem 1.15rem' }}>
              <summary style={{ cursor: 'pointer', fontWeight: 800, color: '#111' }}>{item.q}</summary>
              <p style={{ margin: '0.85rem 0 0', color: '#555', lineHeight: 1.7 }}>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function DeckBuilderNorthernVirginiaPage() {
  const paidSearchContext = {
    city: 'Northern Virginia',
    county: 'Northern Virginia',
    service: 'Deck replacement or composite deck',
    pageType: 'paid_search_service_landing_page',
  };

  return (
    <main>
      <JsonLd data={faqSchema} />
      <WebPageSchema dateModified="2026-12-03" url="https://ldndecks.com/deck-builder-northern-virginia" name={PAGE_TITLE} description={PAGE_DESCRIPTION} speakable />
      <ServiceSchema
        url="https://ldndecks.com/deck-builder-northern-virginia"
        name="Northern Virginia deck builder directory"
        description={PAGE_DESCRIPTION}
        areaServed={[
          { '@type': 'Place', name: 'Northern Virginia' },
          { '@type': 'AdministrativeArea', name: 'Loudoun County, VA' },
          { '@type': 'AdministrativeArea', name: 'Fairfax County, VA' },
          { '@type': 'AdministrativeArea', name: 'Prince William County, VA' },
          { '@type': 'AdministrativeArea', name: 'Arlington County, VA' },
          { '@type': 'AdministrativeArea', name: 'Stafford County, VA' },
        ]}
      />
      <ServicesHeader
        subtext="City directory"
        title="Northern VA Deck Builder by City"
        description={PAGE_DESCRIPTION}
      />
      <CityDirectory />
      <section style={{ background: '#fff', padding: '2rem 1.5rem 0' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <p style={{ color: '#333', lineHeight: 1.7, fontSize: '1.05rem' }}>
            Open the city page for the property. The list above groups every city page by county. A written estimate follows a look at the house, the grade, and the county.
          </p>
          <p style={{ marginTop: '0.8rem' }}>
            <CallLink ctaLocation="deck_builder_northern_virginia_intro" pageContext={{ pageType: 'service', county: 'Northern Virginia', service: 'Deck builder' }} />
          </p>
        </div>
      </section>
      <GeoAnswerBlock
        question="Where is the Loudoun Decks page for my city?"
        answer={`This page lists the city pages for ${BUSINESS.areaServed.join(', ')}. ${BUSINESS.name} (${BUSINESS.alternateName}) is a Virginia Class A contractor, license #2705191673, based at ${BUSINESS.address.streetAddress}, ${BUSINESS.address.addressLocality}, ${BUSINESS.address.addressRegion} ${BUSINESS.address.postalCode}. Open the city page, then call or request a written estimate.`}
        facts={[
          `Phone: (571) 655-7207`,
          `License: ${BUSINESS.founder.hasCredential}`,
          'Materials discussed on the site include Trex, TimberTech, and AZEK. Confirm the current product line in the written estimate.',
        ]}
        links={[
          { href: '/get-estimate', label: 'Request a written estimate' },
          { href: '/composite-decks', label: 'Composite decks' },
          { href: '/about/certifications-and-licenses', label: 'License and certifications' },
        ]}
      />
      <ServiceMain
        subtitle="Design, permits and build"
        title="Decks Built for Northern Virginia Homes"
        description="From a simple composite replacement to a multi-level outdoor living space, we plan the structure, materials, approvals and finish details together so the finished deck fits the home and the county requirements."
        listTitle="Core deck services"
        listItems={[
          'Custom composite, PVC and wood deck construction',
          'Deck replacement, resurfacing and structural upgrades',
          'Trex, TimberTech and AZEK material guidance',
          'County permits, inspections and HOA package support',
          'Railings, stairs, lighting, privacy screens and under-deck options',
        ]}
        image1="/images/img36.jpeg"
        image2="/images/img25.jpeg"
      />
      <section style={{ background: '#fff7f2', padding: '2.5rem 1.5rem' }}>
        <div style={{ maxWidth: 980, margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '1rem' }}>
          <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
            <p style={{ margin: '0 0 0.4rem', color: '#d14817', fontSize: '0.78rem', fontWeight: 900, textTransform: 'uppercase' }}>
              For Google Search homeowners
            </p>
            <h2 style={{ margin: 0, color: '#181818', fontSize: 'clamp(1.55rem, 2.4vw, 2.15rem)', lineHeight: 1.2, fontWeight: 900 }}>
              Deck Replacement and Composite Deck Estimates Near You
            </h2>
            <p style={{ margin: '0.8rem auto 0', color: '#5c514b', lineHeight: 1.65, maxWidth: 700 }}>
              If you are comparing deck builders near you, use the short form below for a same-week estimate path. We prioritize homeowners planning deck replacement, composite deck builds, and full outdoor living projects in Northern Virginia.
            </p>
          </div>
          <PaidSearchLeadForm
            service="Deck replacement or composite deck"
            formLocation="paid_search_northern_virginia_deck_builder"
            heading="Request a same-week deck replacement estimate"
            pageContext={paidSearchContext}
          />
        </div>
      </section>
      <PlanningUpdate
        market="Northern Virginia deck projects"
        notes={[
          'County permit, HOA review, material selection and structural scope should be aligned before construction dates are treated as firm.',
          'Deck replacement and resurfacing decisions should start with a frame, ledger, post and footing inspection.',
          'Composite and PVC pricing remains sensitive to material tier, railing choice, stairs, elevation and 2026 supply conditions.',
        ]}
        links={[
          { href: '/composite-deck-cost-northern-virginia', label: 'Composite deck cost' },
          { href: '/deck-permit-loudoun-county-virginia', label: 'Loudoun permits' },
          { href: '/deck-permit-fairfax-county-virginia', label: 'Fairfax permits' },
        ]}
      />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>
        <NamedAuthor context="Northern Virginia" lastUpdated="2026-10-18" />
      </div>
      <ServiceInclusions
        title="What Homeowners Get With Loudoun Decks"
        description="A deck project should be clear before construction starts: scope, materials, permits, approvals, inspections, cost and timeline."
        items={inclusions}
      />
      <ServiceContentExpansion sections={expansionSections} />
      <ProjectProcessSection />
      <FaqSection />
      <ServiceAreasGrid />
      <section style={{ padding: '2rem 1.5rem', maxWidth: 900, margin: '0 auto' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Related Guides</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
            <li key="/reviews" style={{ marginBottom: '0.5rem' }}><Link href="/reviews" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Loudoun Decks Reviews (Google reviews) →</Link></li>
            <li key="/bbb" style={{ marginBottom: '0.5rem' }}><Link href="/bbb-accredited-deck-builder-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>BBB Accredited Deck Builder →</Link></li>
            <li key="/before-after" style={{ marginBottom: '0.5rem' }}><Link href="/before-and-after" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Before & After Deck Projects →</Link></li>
            <li key="/deck-cost-calculator" style={{ marginBottom: '0.5rem' }}><Link href="/deck-cost-calculator" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Free Deck Cost Calculator →</Link></li>
            <li key="/deck-payment-estimator" style={{ marginBottom: '0.5rem' }}><Link href="/deck-payment-estimator" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Deck Payment Estimator →</Link></li>
            <li key="/permit-loudoun" style={{ marginBottom: '0.5rem' }}><Link href="/deck-permit-loudoun-county-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Loudoun County Deck Permit Guide →</Link></li>
            <li key="/services/new-decks" style={{ marginBottom: '0.5rem' }}><Link href="/services/new-decks" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Custom Deck Building Services →</Link></li>
            <li key="/tools/deck-footing-depth-calculator-virginia" style={{ marginBottom: '0.5rem' }}><Link href="/tools/deck-footing-depth-calculator-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Deck Footing Depth Calculator Virginia →</Link></li>
            <li key="/get-estimate" style={{ marginBottom: '0.5rem' }}><Link href="/get-estimate" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Request a Written Estimate →</Link></li>
        </ul>
      </section>

      <SimpleCTA title="Ready to Build Your Northern Virginia Deck?" buttonText="Get Free Estimate" link="/get-estimate" />
      <RelatedGuides currentPath="/deck-builder-northern-virginia" />
      <ContactHome />
    </main>
  );
}
