import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ServicesHeader from '@/components/ServicesHeader';
import ServiceMain from '@/components/ServiceMain';
import ServiceInclusions from '@/components/ServiceInclusions';
import ServiceContentExpansion from '@/components/ServiceContentExpansion';
import ServicesFAQ from '@/components/ServicesFAQ';
import ContactHome from '@/components/ContactHome';
import RelatedGuides from '@/components/RelatedGuides';
import ServiceAreasGrid from '@/components/ServiceAreasGrid';
import SimpleCTA from '@/components/SimpleCTA';
import JsonLd from '@/components/JsonLd';
import { buildMetadata } from '@/lib/seo';
import NamedAuthor from '@/components/NamedAuthor';
import GeoAnswerBlock from '@/components/GeoAnswerBlock';
import { BUSINESS, ORG_ID, WEBSITE_ID } from '@/lib/business';

const PAGE_PATH = "/covered-deck-builder-northern-virginia";
const PAGE_URL = "https://ldndecks.com/covered-deck-builder-northern-virginia";
const PAGE_TITLE = "Covered Deck & Porch Builder in Northern Virginia";
const PAGE_DESCRIPTION = "We build covered porches and covered decks in Northern Virginia. Compare a covered porch, covered deck, and screened porch before you request an estimate.";

export const metadata = buildMetadata({
  path: PAGE_PATH,
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  image: "/social/covered-deck-builder-northern-virginia-social.png",
});

const inclusions = [
  { title: "Structural Roofline Integration", desc: "We engineer covered-deck rooflines to tie directly into your home's existing structure, creating a seamless architectural extension instead of an afterthought addition." },
  { title: "Premium Finish Materials", desc: "Tongue-and-groove cedar ceilings, exposed timber beams, pressure-treated columns, or low-maintenance composite decking floors — selected to match your home's aesthetic." },
  { title: "Electrical & Comfort Systems", desc: "Ceiling fans for humid Northern Virginia summers, recessed LED lighting on dimmers, GFCI outlets for outdoor appliances, and optional infrared heaters for fall evenings." },
  { title: "Permit Planning Support", desc: "We handle engineering drawings, building permit applications, and inspection coordination with Loudoun, Fairfax, or Prince William County on your behalf." }
];

const expansionSections = [
  {
    title: "What a Covered Deck Is — and Why Northern Virginia Homeowners Want One",
    paragraphs: [
      "A covered deck is a roofed outdoor living space that stays open on the sides. A covered porch uses that same open-sided roof when the space reads as part of the house. Unlike a screened porch, both keep full airflow and an open connection to the yard. Unlike an uncovered deck, they give you shade and weather protection on more days across Northern Virginia.",
      "Covered decks are especially valuable for homeowners who want to combine dining, lounging, grilling, or an outdoor kitchen in one premium space. Because the structure stays open to the air, it works well for gas grills, smokers, pizza ovens, and fire features that would not belong inside a screened enclosure.",
      "In neighborhoods across Loudoun County, Fairfax County, and Prince William County, covered outdoor living spaces are among the most desirable upgrades for resale, entertaining, and year-round use. They read as a major architectural improvement, not a small accessory."
    ]
  },
  {
    title: "Design Considerations: Rooflines, Materials, and How the Space Gets Used",
    paragraphs: [
      "The most important design decision on a covered deck is the roofline. A colonial or craftsman home in Ashburn or Herndon often looks best with a gable or hip roof. A more modern home may call for a cleaner shed roof with a lower profile. We review your exterior lines, deck footprint, and drainage constraints before recommending the right structural approach.",
      "Material choice matters just as much. Posts can range from pressure-treated structural columns to smoother PVC-wrapped or fiber cement finishes. Ceilings can be cedar, beadboard PVC, or cleaner contemporary panel systems. Flooring is usually composite decking for lower maintenance, but wood or pavers may fit certain designs better depending on whether the structure is attached or freestanding.",
      "Structural capacity has to be calculated before the first post goes in. Every covered deck we build is engineered for roof load, furniture load, and Virginia weather loads so the finished space feels permanent, safe, and code-ready."
    ],
    listItems: [
      { label: "Gable Roof", text: "Classic peaked ridge. Maximum height and drama. Works on most home styles." },
      { label: "Hip Roof", text: "All four sides slope down. Elegant, traditional, and strong in wind." },
      { label: "Shed Roof", text: "Single-slope profile. Cleaner look, lower profile, and often faster to build." },
      { label: "Vaulted / Cathedral", text: "High-end volume and visual impact. Requires more structural engineering." }
    ]
  },
  {
    title: "Process, Permitting, and Realistic Budget Expectations",
    paragraphs: [
      "Every attached covered deck or open-air porch in Northern Virginia requires a building permit because the roof structure changes the load path of your home. We prepare the structural drawings, site information, and permit package, then coordinate directly with the county during review.",
      "Once permits are approved, a typical attached covered deck often takes 2 to 4 weeks of construction depending on roof complexity, electrical, stairs, and finish scope. Freestanding pavilions or simpler detached structures can move faster.",
      "Most custom covered deck projects in Northern Virginia start around a written estimate, and larger premium outdoor living builds can climb from there depending on size, framing complexity, ceiling treatment, lighting, rails, and tie-in work. We provide itemized estimates during the on-site consultation so homeowners can see where the dollars are actually going."
    ]
  },
  {
    title: "Best Pairings: Covered Decks, Screened Porches, Fire Features, and Multi-Zone Outdoor Living",
    paragraphs: [
      "A covered deck is often one zone in a larger outdoor-living plan. Many Northern Virginia homeowners pair it with adjacent [custom deck construction](/services/new-decks), creating a layout with one shaded entertaining area and one open-sun lounging area.",
      "Covered decks also pair well with [custom fire pits](/services/fire-pits), under-deck patio drainage systems, and premium railing or lighting packages. The result is a more complete backyard environment instead of a single isolated feature.",
      "If insect protection is a higher priority than open-air cooking and ventilation, we may recommend a [screened porch](/screened-porch-builder-northern-virginia) instead. We can also help design hybrid spaces with both screened and fully open sections."
    ]
  }
];

const faqs = [
  { q: "Do you build covered porches in Northern Virginia?", a: "We build covered porches for homeowners in Loudoun County, Fairfax County, and Prince William County. A covered porch is a roofed space that stays open on the sides, so you get shade and rain cover without screen walls. We also build covered decks and screened porches. The written estimate after a site visit is the price for your house." },
  { q: "What is the difference between a covered porch, a covered deck, and a screened porch?", a: "A covered porch and a covered deck both have a roof and open sides. In Northern Virginia, homeowners usually say covered porch when the roofed space reads as part of the house, and covered deck when it is a backyard platform for dining, grilling, and time in the yard. A screened porch adds screen walls. Screens help with insects and change how air moves through the space. They do not heat the room." },
  { q: "How much does a porch with an attached deck cost in Northern Virginia?", a: "A porch with an attached deck is priced in a written estimate after a site visit. Size, roof design, and the deck that goes with the porch change the scope. The screened porch cost page explains what that estimate should cover. The written estimate is the only project price." },
  { q: "Can you add a roof to an existing deck to make a covered porch?", a: "Sometimes. We look at the framing, footings, and house attachment before we recommend a roof. The existing structure has to carry the roof load. In Loudoun, Fairfax, and Prince William counties, a new roof on a deck or porch generally needs a building permit. We do not treat an older deck as roof-ready until we see it on site." },
  { q: "What is the difference between a covered deck and a screened porch?", a: "A covered deck has a roof but remains open on the sides, which preserves airflow and supports outdoor kitchens, grills, and fire features more naturally. A screened porch has a roof and screen walls, which adds bug protection but changes ventilation and how the space is used." },
  { q: "How much does a covered deck cost in Northern Virginia?", a: "Most custom covered deck projects in Northern Virginia start around a written estimate and increase based on roof design, decking material, electrical scope, railing package, stairs, and site complexity. Premium outdoor living projects with kitchens or high-end finishes cost more." },
  { q: "Do I need a permit for a covered deck in Loudoun County or Fairfax County?", a: "Yes. Any roofed structure attached to the home generally requires a building permit in Northern Virginia jurisdictions. We handle the permit package, structural coordination, and inspection scheduling." },
  { q: "Can you build a roof over an existing deck?", a: "In many cases, yes, but only if the existing deck framing, footings, and attachment details can safely support the added roof load. We evaluate the structure before recommending a covered-deck conversion." },
  { q: "Are covered decks good for outdoor kitchens?", a: "Yes. Covered decks work especially well for outdoor kitchens, grills, smokers, and pizza ovens because they provide weather protection while keeping the space open to the air." },
  { q: "How long does covered-deck construction take?", a: "After permit approval, many covered-deck builds take about 2 to 4 weeks of active construction. More complex designs, detached pavilions, vaulted ceilings, and integrated utilities can extend the schedule." }
];

const relatedServiceUrls = [
  'https://ldndecks.com/services/porches/open-porch',
  'https://ldndecks.com/screened-porch-builder-northern-virginia',
  'https://ldndecks.com/services/porches',
  'https://ldndecks.com/services/new-decks',
];

const pageGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      dateModified: '2026-12-03',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '[data-speakable]'],
      },
    },
    {
      '@type': 'Service',
      '@id': `${PAGE_URL}#service`,
      name: 'Covered Deck and Covered Porch Construction',
      serviceType: 'Covered Deck and Covered Porch Construction',
      description: 'We build covered porches and covered decks in Northern Virginia. Roofed open-air structures with structural planning and county permit review.',
      url: PAGE_URL,
      category: 'Outdoor Living',
      provider: { '@id': ORG_ID },
      areaServed: BUSINESS.areaServed.map((name) => ({ '@type': 'AdministrativeArea', name })),
      isRelatedTo: relatedServiceUrls.map((svcUrl) => ({
        '@type': 'Service',
        '@id': `${svcUrl}#service`,
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      url: PAGE_URL,
      isPartOf: { '@id': `${PAGE_URL}#webpage` },
      mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
};

const coveredPorchPhotos = [
  {
    src: '/images/projects/covered-porch/covered-porch-01.webp',
    width: 1182,
    height: 500,
    alt: 'Covered porch with a white beadboard ceiling, a ceiling fan, white posts and rail, and composite decking.',
  },
  {
    src: '/images/projects/covered-porch/covered-porch-02.webp',
    width: 1182,
    height: 525,
    alt: 'Covered porch with a beadboard ceiling, a ceiling fan, white rail, and composite deck boards.',
  },
  {
    src: '/images/projects/covered-porch/covered-porch-03.webp',
    width: 665,
    height: 1082,
    alt: 'Covered porch looking toward the yard, with a beadboard ceiling, white rail, and composite decking.',
  },
  {
    src: '/images/projects/covered-porch/covered-porch-04.webp',
    width: 665,
    height: 1182,
    alt: 'Covered porch corner with a door, a beadboard ceiling, white rail, and composite decking.',
  },
];

export default function CoveredDeckPage() {
  return (
    <main>
      <JsonLd data={pageGraph} />
      <ServicesHeader
        subtext="Covered Deck Builder Northern Virginia"
        title="Covered Deck and Covered Porch Builder in Northern Virginia"
        description="We build covered porches. We also build covered decks and pavilion-style outdoor rooms for homeowners in Loudoun, Fairfax, and Prince William counties."
      >
        <p style={{ margin: '0.85rem auto 0', maxWidth: 720, fontSize: '1.08rem', lineHeight: 1.6 }}>
          We build covered porches.
        </p>
      </ServicesHeader>

      <GeoAnswerBlock
        question="What is a covered porch, and how is it different from a covered deck or screened porch?"
        answer="We build covered porches. A covered porch is a roofed space that stays open on the sides and reads as part of the house. A covered deck is an open-sided roofed platform in the backyard, often used for dining and grilling. A screened porch adds screen walls for insects and changes the airflow. Roofed projects in Northern Virginia need structural planning and a county permit review."
        facts={[
          'We build covered porches, covered decks, and screened porches',
          'Open sides: shade, rain cover, grilling, and a direct connection to the yard',
          'Screen walls: a screened porch, when insects matter more than an open grill',
        ]}
        links={[
          { href: '/services/porches/open-porch', label: 'Open covered porch' },
          { href: '/services/porches', label: 'Porch types' },
          { href: '/screened-porch-builder-northern-virginia', label: 'Screened porch builder' },
          { href: '/screened-porch-cost-northern-virginia', label: 'Screened porch cost' },
          { href: '/covered-deck-cost-northern-virginia', label: 'Covered deck cost' },
        ]}
      />

      <section style={{ padding: '2.5rem 1.5rem', background: '#fff' }} aria-labelledby="porch-vs-deck-heading">
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h2 id="porch-vs-deck-heading" style={{ fontSize: '1.7rem', fontWeight: 800, marginBottom: '0.85rem' }}>
            Covered porch vs covered deck vs screened porch
          </h2>
          <p style={{ lineHeight: 1.75, marginBottom: '1rem' }}>
            Northern Virginia homeowners use these three names for a roofed outdoor space. The difference is whether the sides stay open, and how the family uses the room.
          </p>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '1.25rem 0 0.4rem' }}>Covered porch</h3>
          <p style={{ lineHeight: 1.75, margin: 0 }}>
            A covered porch has a roof and open sides, and it usually sits against the house like an outdoor room off a door. You get shade and cover from light rain, and air still moves through. We build covered porches.
          </p>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '1.25rem 0 0.4rem' }}>Covered deck</h3>
          <p style={{ lineHeight: 1.75, margin: 0 }}>
            A covered deck has a roof and open sides on a backyard deck. Homeowners use it for meals, a grill, or an outdoor kitchen because heat and smoke can leave the space. People sometimes use covered porch and covered deck for the same open-sided roof. Placement is the practical split: a porch feels like part of the house, and a covered deck is the main platform in the yard.
          </p>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '1.25rem 0 0.4rem' }}>Screened porch</h3>
          <p style={{ lineHeight: 1.75, margin: 0 }}>
            A screened porch has a roof and screen walls. Choose it when mosquitoes and other insects matter more than cooking in the open. Screens change airflow. They do not heat the space or stop pollen.
          </p>
          <p style={{ lineHeight: 1.75, margin: '1.25rem 0 0' }}>
            In Loudoun, Fairfax, and Prince William counties, a new roof on a porch or deck is a structural project. The county reviews the roof tie-in, footings, and load path. HOA review, when a community requires it, is separate from the county permit. The written estimate after a site visit is the project price.
          </p>
          <p style={{ lineHeight: 1.75, margin: '1rem 0 0' }}>
            Read the{' '}
            <Link href="/screened-porch-cost-northern-virginia" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>screened porch cost guide</Link>
            , the{' '}
            <Link href="/services/porches/open-porch" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>open covered porch page</Link>
            ,{' '}
            <Link href="/services/porches/front-porch" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>front porches</Link>
            ,{' '}
            <Link href="/services/porches" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>all porch types</Link>
            , and the{' '}
            <Link href="/screened-porch-builder-northern-virginia" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>screened porch builder</Link>
            {' '}page. For the porch-or-deck choice, see{' '}
            <Link href="/porch-vs-deck-which-should-you-build" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>porch vs deck</Link>.
          </p>
        </div>
      </section>

      <section style={{ padding: '2.5rem 1.5rem', background: '#fff' }} aria-labelledby="covered-porch-photos-heading">
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h2 id="covered-porch-photos-heading" style={{ fontSize: '1.7rem', fontWeight: 800, marginBottom: '0.85rem' }}>
            A covered porch we built
          </h2>
          <p style={{ lineHeight: 1.75, marginBottom: '1.25rem' }}>
            These photos show a covered porch Loudoun Decks built. It has a beadboard ceiling, a ceiling fan, white posts and rail, and composite decking. The sides are open.
          </p>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {coveredPorchPhotos.slice(0, 2).map((photo, index) => (
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 900px) 900px, 100vw"
                priority={index === 0}
                loading={index === 0 ? 'eager' : 'lazy'}
                style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 8 }}
              />
            ))}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '0.75rem', alignItems: 'start' }}>
              {coveredPorchPhotos.slice(2).map((photo) => (
                <Image
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 900px) 440px, 100vw"
                  loading="lazy"
                  style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 8 }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '2.5rem 1.5rem', background: '#f7f4ef' }} aria-labelledby="purcellville-porch-heading">
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h2 id="purcellville-porch-heading" style={{ fontSize: '1.7rem', fontWeight: 800, marginBottom: '0.85rem' }}>
            A roofed porch we built in Purcellville
          </h2>
          <p style={{ lineHeight: 1.75, marginBottom: '1rem' }}>
            The documented roofed project is a screened porch in Purcellville, Virginia. It is a screened porch, with screen walls, not an open covered porch. The project pairs Trex Select decking with a roofed outdoor space, screened wall openings, and stairs to the backyard. Eze-Breeze is not installed.
          </p>
          <p style={{ lineHeight: 1.7, margin: '1rem 0 0' }}>
            <Link href="/blog/screened-porch-trex-select-purcellville-va" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>
              Read the Purcellville screened porch project
            </Link>
          </p>
        </div>
      </section>

      <section style={{ backgroundColor: '#f9f9f9', padding: '20px', borderBottom: '1px solid #eee', textAlign: 'center' }}>
        <p style={{ fontSize: '15px', color: '#555', margin: '0 auto', maxWidth: '800px' }}>
          <strong style={{ color: '#222' }}>Covered deck projects typically start at a written estimate</strong>
          {' '}— roof complexity, size, materials, and electrical integration affect final pricing.{' '}
          <strong>Free in-home estimate included.</strong>
        </p>
      </section>

      <ServiceMain
        subtitle="Open-Air Outdoor Living"
        title="Professional Covered Deck Construction in Northern Virginia"
        description="A covered deck gives you the comfort of shade and weather protection without closing off the space. We build roofed outdoor living areas with integrated structure, premium ceilings, lighting, and composite or wood deck surfaces for homeowners across Loudoun, Fairfax, and Prince William County."
        listTitle="Covered Deck Features:"
        listItems={[
          "Custom roof styles: gable, hip, shed, and vaulted",
          "Integrated ceiling fans and recessed LED lighting",
          "Outdoor kitchen and fire-feature ready layouts",
          "Architectural columns and composite or wood railings",
          "Full structural engineering and permit management"
        ]}
        image1="/images/img19.jpeg"
        image2="/images/img17.jpeg"
      />
      <ServiceContentExpansion sections={expansionSections} />
      <ServiceInclusions
        title="What Every Covered Deck Build Includes"
        description="Our end-to-end covered-deck projects are managed from engineering through final inspection."
        items={inclusions}
      />
      <ServicesFAQ title="Covered Deck and Covered Porch FAQs" faqs={faqs} withSchema={false} />

      <section style={{ padding: '40px 20px', background: '#f9f9f9', borderTop: '1px solid #eee' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: '15px', color: '#666' }}>
            Comparing porch and covered-living options?{' '}
            <Link href="/screened-porch-builder-northern-virginia" style={{ color: 'var(--site-color)', fontWeight: '600' }}>Screened Porch</Link>
            {' '}|{' '}
            <Link href="/services/porches/front-porch" style={{ color: 'var(--site-color)', fontWeight: '600' }}>Front Porch</Link>
            {' '}|{' '}
            <Link href="/services/porches" style={{ color: 'var(--site-color)', fontWeight: '600' }}>All Porch Types</Link>
          </p>
        </div>
      </section>

      <ServiceAreasGrid />

      <section style={{ padding: '2rem 1.5rem', maxWidth: 900, margin: '0 auto' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Covered Deck Pricing &amp; Planning</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/covered-deck-cost-northern-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Covered Deck Cost &amp; Payment Planning (pergola / hip / gable / screened) →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/screened-porch-cost-northern-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Screened Porch Cost Guide →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/services/porches/open-porch" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Open Covered Porch Builder →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/services/porches" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Porch Types →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/mclean-great-falls-premium-deck-budget" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>McLean &amp; Great Falls Premium Deck Budget →</Link></li>
          <li style={{ marginBottom: '0.5rem' }}><Link href="/deck-payment-estimator" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Deck Payment Estimator →</Link></li>
        </ul>
      </section>

      <SimpleCTA title="Build Your Covered Deck" buttonText="Get Free Estimate" link="/get-estimate" />
      <RelatedGuides currentPath="/covered-deck-builder-northern-virginia" />
      <NamedAuthor context="Northern Virginia" lastUpdated="2026-12-03" />

      <ContactHome />
    </main>
  );
}
