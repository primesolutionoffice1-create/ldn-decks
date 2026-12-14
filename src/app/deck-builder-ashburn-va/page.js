import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ServicesHeader from '@/components/ServicesHeader';
import ServiceMain from '@/components/ServiceMain';
import ServiceInclusions from '@/components/ServiceInclusions';
import ServiceContentExpansion from '@/components/ServiceContentExpansion';
import ProcessSteps from '@/components/ProcessSteps';
import ServicesFAQ from '@/components/ServicesFAQ';
import ContactHome from '@/components/ContactHome';
import RelatedGuides from '@/components/RelatedGuides';
import ServiceAreasGrid from '@/components/ServiceAreasGrid';
import SimpleCTA from '@/components/SimpleCTA';
import GoogleMapEmbed from '@/components/GoogleMapEmbed';
import LocalBusinessSchema from '@/components/LocalBusinessSchema';
import WebPageSchema from '@/components/WebPageSchema';
import NamedAuthor from '@/components/NamedAuthor';
import PlanningUpdate from '@/components/PlanningUpdate';
import GeoAnswerBlock from '@/components/GeoAnswerBlock';
import CityLeadFormSection from '@/components/CityLeadFormSection';
import { getProjectCaseStudy } from '@/data/projectCaseStudies';
import { buildMetadata } from '@/lib/seo';

const ashburnProject = getProjectCaseStudy('new-composite-deck-ashburn');

export const metadata = buildMetadata({
  path: '/deck-builder-ashburn-va',
  title: 'Deck Builder in Ashburn, VA | Composite Decks | Loudoun Decks',
  description: 'Deck builder in Ashburn, VA for Trex and composite deck upgrades in Brambleton, Broadlands, Ashburn Village, and One Loudoun. Request a written estimate.',
  image: '/social/deck-builder-ashburn-va-social.png',
});

const inclusions = [
  {
    title: "Every Ashburn HOA, Already Mapped",
    desc: "Brambleton, Broadlands, Ashburn Village and Moorefield Station each run their own architectural review committee. We keep current submission packages for all of them, so your CAD drawings reach the right desk on day one."
  },
  {
    title: "Builder-Grade Deck Upgrades",
    desc: "Most Ashburn homes were handed a builder-grade pressure-treated deck in the 2000s. We replace and resurface them with Trex product-line composite  -  Transcend, Enhance and Select."
  },
  {
    title: "Engineered for Tight Loudoun Lots",
    desc: "Quarter- and third-acre Ashburn lots put your build close to the neighbors. We stage construction to limit disruption and design around shared sight lines and common-area buffers."
  }
];

const ashburnFAQs = [
  {
    q: "Do you build custom decks in Ashburn, VA?",
    a: "Yes. Loudoun Decks builds across every Ashburn community  -  Brambleton, Broadlands, Ashburn Village, Ashburn Farm, Moorefield Station and One Loudoun. Based in Centreville (13704 Winding Oak Cir). Estimate visits are scheduled by appointment."
  },
  {
    q: "What does a composite deck cost in Ashburn?",
    a: "A written estimate reflects the project’s size, materials, site conditions and selected features, such as multiple levels, pergolas or outdoor kitchens."
  },
  {
    q: "Which Ashburn HOAs have you worked with?",
    a: "Brambleton Community Association, Broadlands HOA, Ashburn Village, Ashburn Farm and Moorefield Station, plus Belmont Country Club. Each runs its own ARC with its own color and material rules  -  we prepare and submit the full package for you."
  },
  {
    q: "How long does an Ashburn deck take start to finish?",
    a: "Loudoun County permits run 2-4 weeks through the LandMARC portal; the Brambleton and Broadlands ARCs typically return in 1-2 weeks. A standard 400-600 sq ft build then takes 1-2 weeks on site  -  multi-level or screened-porch projects, 3-4 weeks."
  },
  {
    q: "Are there design considerations specific to Ashburn homes?",
    a: "Many Ashburn homes face west, so afternoon-sun control matters  -  we plan pergola shading and fan-ready wiring up front. Lots that back to common-area buffers or wooded edges are well suited to multi-level designs."
  },
  {
    q: "Can you upgrade a builder-grade Ashburn deck instead of rebuilding?",
    a: "Often, yes. A large share of Ashburn homes still have their original pressure-treated builder deck. If the framing inspects sound, resurfacing the surface boards and railings with composite keeps a sound frame instead of rebuilding it versus a full tear-down rebuild."
  },
  {
    q: "Do you build in Brambleton specifically?",
    a: "Yes — Brambleton is a major Ashburn deck market with clear architectural review expectations. The Brambleton Community Association ARC reviews material samples and renderings; review timing depends on the association calendar and the completeness of the package. Common Brambleton scopes include 400-500 sqft Trex Transcend rear decks with composite balustrade railings, screened porches added to Carriage and Estate homes, and multi-level designs on lots backing to common-area wooded buffers."
  },
  {
    q: "What about Loudoun Valley Estates, Belmont Country Club, and One Loudoun?",
    a: "Loudoun Valley Estates supports our most ambitious Ashburn builds — multi-level decks with outdoor kitchens, priced in a written estimate. Belmont Country Club is premium estate territory with projects subject to ARC review. One Loudoun is mixed-use Metro-corridor housing (townhomes + estates); compact rear decks 200-300 sqft are common in the townhome blocks, full builds 400-600 sqft on the detached estates. We carry current submission templates for all three HOAs."
  },
  {
    q: "Why is Ashburn the deck-build epicenter of Loudoun County?",
    a: "Three reasons. First: the housing stock is mostly 2000s-2010s builder construction with the original pressure-treated deck now at the end of its 15-year design life — re-deck and resurface demand is concentrated here. Second: Ashburn's median household income and home values support premium materials (Trex Transcend, TimberTech AZEK) and full outdoor-living packages. Third: HOA architectural standards are strong but predictable — once we have the ARC packet template for each community, projects clear faster than most NoVA areas."
  },
  {
    q: "What's the typical Ashburn deck project timeline once we sign?",
    a: "From signed contract: 8-12 weeks total. Loudoun County permit through the LandMARC portal: 2-4 weeks. HOA architectural review (Brambleton, Broadlands, Ashburn Village, etc.): 1-2 weeks in parallel with the permit, not after. Material delivery: 1-3 weeks. Construction: 1-3 weeks for a standard 400-500 sqft deck; 3-4 weeks for multi-level or screened-porch combinations. Most Ashburn projects break ground 4-5 weeks after contract."
  }
];

const expansionSections = [
  {
    title: "Ashburn's HOA Map  -  And How We Clear It",
    paragraphs: [
      "Almost every Ashburn home sits inside an HOA, and each major community runs its own architectural review committee with distinct rules. Brambleton's committee favors composite over wood for a consistent streetscape; Broadlands and Ashburn Village publish their own approved color lists; Moorefield Station has tighter setback expectations along its garage-loaded streets. We keep current submission packages for all of them and prepare the CAD drawings and color samples each ARC asks for.",
      "Typical Ashburn planning examples include a Trex Transcend deck in Brambleton designed around a west-facing yard with an attached pergola for afternoon shade, a screened porch concept in One Loudoun, and a cable-railing deck replacement scope in Moorefield Station  -  each requiring coordination with Loudoun County's LandMARC permit process where structural work is involved."
    ]
  },
  {
    title: "Building in the Loudoun Tech Corridor",
    paragraphs: [
      "Ashburn grew up around the data-center corridor, and its housing stock reflects that  -  largely transitional and craftsman homes built from the early 2000s onward on compact, tightly platted lots. Outdoor space is at a premium, which is exactly why Ashburn homeowners invest in decks that work harder than the builder original.",
      "Loudoun Decks is a selective, craftsmanship-first builder rather than a volume operation. We take on a limited number of full Ashburn projects each year so every build  -  from the One Loudoun and Loudoun Station neighborhoods to the established streets near Ashburn Village and the Ashburn Ice House  -  gets senior attention from design through final inspection.",
      "If you want a deck builder near you in Ashburn who knows which ARC reviews which street and how Loudoun County reads a framing plan, that local fluency is what we bring to every estimate."
    ]
  },
  {
    title: "Composite Decking for Ashburn's West-Facing Yards",
    paragraphs: [
      "Ashburn homeowners overwhelmingly choose composite, and not only for the low maintenance. Many of these yards take direct western sun, and a quality composite board with good heat performance  -  paired with smart shade design  -  makes the difference between a deck you use and one you avoid in July. As a Trex product planning and TimberTech and AZEK product planning contractor, we install the top-tier lines built for that exposure.",
      "Multi-level decks are especially popular on Ashburn lots that back to common areas or wooded buffers, where a stepped design captures more usable square footage than a single wide platform. Built-in seating, pergola covers and low-voltage lighting are standard requests, and Ashburn projects are priced in a written estimate based on size and features.",
      "Every composite deck we build carries the manufacturer's material warranty backed by our installation certification  -  a meaningful pairing on a deck you expect to own for decades."
    ],
    listItems: [
      { label: "Trex product planning", text: "Trex Transcend, Enhance and Select catalog options for Ashburn builds." },
      { label: "TimberTech and AZEK product planning", text: "TimberTech Pro and AZEK product-line planning." },
      { label: "ARC-Ready Drawings", text: "Full CAD plans and color samples prepared for every Ashburn HOA submission." },
      { label: "Loudoun County Permits", text: "We file through the LandMARC portal and coordinate footing, framing and final inspections." }
    ]
  },
  {
    title: "Outdoor Kitchens, Pergolas and Screened Porches in Ashburn",
    paragraphs: [
      "For many Ashburn homeowners the deck is the anchor of a larger outdoor build. A screened porch turns a Loudoun County backyard into three-season living space, free of the insects and pollen; we frame screen rooms that integrate structurally with a new or existing deck rather than bolting on as an afterthought.",
      "Pergolas do double duty in Ashburn  -  architectural definition plus genuine sun control for those west-facing yards. We build traditional open-rafter cedar pergolas and motorized louvered systems that adjust shade on demand.",
      "Full outdoor-living packages  -  deck, screened porch, pergola and outdoor kitchen  -  are common Ashburn and Brambleton planning scopes, with pricing provided in a written estimate."
    ]
  },
  {
    title: "Brambleton, Broadlands, Belmont, One Loudoun  -  the Communities We Know by Name",
    paragraphs: [
      "Ashburn isn't one market — it's a network of master-planned communities with distinct character, distinct ARC processes, and distinct price points. Knowing which Ashburn you live in is the first step to estimating honestly.",
      "Brambleton is the Carriage / Estate / Townhome blend on the western edge of Ashburn. The community association ARC reviews material samples plus rendering — typical approval in 14 days when our packet is complete. Common Brambleton builds: 400–550 sqft Trex Transcend rear decks with composite balustrade railings, screened porches added to Carriage homes, multi-level designs on the larger Estate lots that back to common-area wooded buffers. Brambleton clients often pair the deck with a paver patio extension or a low-voltage lighting design.",
      "Broadlands is the established Ashburn community with a strong ARC presence. Architectural standards favor warm-tone composites (Trex Transcend Spiced Rum, Havana Gold; Vintage Lantern). Multi-level builds are popular on the lots backing to Hidden Lane and the western edges where the topography supports stepped designs.",
      "Belmont Country Club is the premier estate-tier neighborhood — homes in the higher-priced range, larger lots, the most detailed ARC review in Ashburn (material samples, color specs, structural drawings, in-person committee review). Belmont projects are priced in a written estimate for full outdoor-living packages with built-in outdoor kitchens, fire features, and multi-level designs that match the home's architecture.",
      "One Loudoun is mixed-use Metro-corridor development. Townhome rear decks here are compact (200-280 sqft, priced in a written estimate); detached homes support full 400-600 sqft builds. The community emphasizes modern design vocabulary — cable or aluminum railings, dark composite tones, integrated lighting.",
      "Beyond these four anchor communities we also build regularly in Ashburn Village, Ashburn Farm, Moorefield Station, Loudoun Valley Estates, Goose Creek Village, and the smaller pocket neighborhoods. Each ARC has its own quirks; we keep current submission templates for every one."
    ]
  },
  {
    title: "Re-Deck or Resurface? The Builder-Grade Decision Tree for Ashburn Homes",
    paragraphs: [
      "Roughly 60% of Ashburn deck calls today are NOT new builds — they're replacement, resurface, or full structural rebuild of the original 2000s-era builder pressure-treated deck. The appropriate scope depends on the condition of the existing structure.",
      "If your framing (joists, beams, ledger, posts) is structurally sound on inspection, resurfacing is the right call: tear off the surface boards and railings, replace with composite (Trex Transcend or TimberTech AZEK), upgrade the railings to cable or aluminum, optionally add lighting. Typical Ashburn resurface: a written estimate for 300-500 sqft, completed in 1-2 weeks. The original framing keeps the structural depreciation curve you've already paid for.",
      "If framing shows rot at the ledger (the most common 15-year failure point on Ashburn builder decks), or if posts are settling, or if joists show structural sag, the right path is full replacement: tear-down, new footings, new framing, new surface, new railings. Typical Ashburn full replacement: a written estimate for 400-600 sqft.",
      "The diagnostic visit is free. We climb under the deck, inspect the ledger flashing, probe the joist ends, check post bases, and give you the honest call. Whether an Ashburn builder deck is resurfaced or fully replaced depends on what that inspection finds, not on a fixed percentage. For reference, in Loudoun Decks' recent written quotes in Northern Virginia (September–October 2026), a Trex deck resurfacing was $9,020–$12,678. These are quoted prices, not guarantees; the written estimate after the site visit is the only project price. See [resurfacing vs replacement](/deck-resurfacing-vs-replacement)."
    ]
  },
  {
    title: "Loudoun County Permit + Inspection — What We File on Every Ashburn Build",
    paragraphs: [
      "Every Ashburn deck needs a Loudoun County building permit filed through the LandMARC portal, plus (in almost every case) an HOA architectural review approval. We file both in parallel from the day you sign — not serially — which saves 4-6 weeks compared to builders who wait for one approval before submitting the other.",
      "The Loudoun County package: site plan with setbacks marked against your certified plat, structural drawings with ledger detail and footing schedule, deck details, and homeowner authorization. Plan review takes 2-4 weeks. Permit fees depend on the applicable jurisdiction and construction valuation. See the full county-side process in our Loudoun County deck permit guide.",
      "The HOA package: material samples, color specs, deck renderings, structural drawings, and the community-specific application form. Each Ashburn ARC has its own submission packet — Brambleton requires the Brambleton ARC form, Broadlands its own, Ashburn Village its own. We prepare each package around the current community checklist so preventable review questions are reduced.",
      "After approval, three required inspections: footing (before concrete), framing (before decking installs), final (when structure complete with railings + stairs). All coordinated through Loudoun County Building & Development. The homeowner never has to be on site for inspections — we meet the inspector and handle the walkthrough."
    ]
  }
];

export default function DeckBuilderAshburnPage() {
  return (
    <main>
      <WebPageSchema dateModified="2026-11-01" url="https://ldndecks.com/deck-builder-ashburn-va" name="Deck Builder in Ashburn, VA | Loudoun Decks" description="Custom composite deck builder in Ashburn serving Brambleton, Broadlands, Ashburn Village and One Loudoun. Trex product-line planning." speakable />
      <LocalBusinessSchema city="Ashburn" url="https://ldndecks.com/deck-builder-ashburn-va" />
      <ServicesHeader
        subtext="Ashburn, VA Deck Builder"
        title="Custom Deck Builder in Ashburn, VA"
        description="Loudoun Decks builds premium composite and wood decks across Brambleton, Broadlands, Ashburn Village and One Loudoun. Trex product-line planning. publicly documented reputation."
      />
      <ServiceMain
        subtitle="Ashburn's Trusted Choice"
        title="Deck Builder Ashburn VA  -  Premium Craftsmanship"
        description="We upgrade builder-grade Ashburn decks into outdoor spaces homeowners are proud to show off. Discuss HOA planning, material options and a written estimate with our team."
        listItems={[
          "Trex, TimberTech and AZEK material planning",
          "Brambleton, Broadlands & Ashburn Village ARC submissions handled",
          "Builder-grade deck replacement & composite resurfacing",
          "Multi-level designs for common-area-backing lots",
          "Public reviews - call (571) 655-7207"
        ]}
        image1="/images/img36.jpeg"
        image2="/images/img37.jpeg"
      />
      <CityLeadFormSection
        city="Ashburn"
        county="Loudoun County"
        service="deck replacement or composite deck"
        formLocation="local_city_ashburn_deck_builder"
      />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>
        <NamedAuthor context="Ashburn and Loudoun County" lastUpdated="2026-11-01" />
      </div>
      <PlanningUpdate
        market="Ashburn deck projects"
        notes={[
          'Brambleton, Broadlands, Ashburn Village and One Loudoun projects should start with HOA packet planning before final material selection.',
          'Many 2000s-era builder decks now need a repair-vs-resurface inspection before a homeowner chooses composite upgrades.',
          'West-facing yards benefit from shade planning, lighter board-color options and early electrical rough-in for fans or lighting.',
        ]}
        links={[
          { href: '/deck-resurfacing-vs-replacement', label: 'Resurface vs replace' },
          { href: '/deck-permit-loudoun-county-virginia', label: 'Loudoun permit guide' },
        ]}
      />
      <GeoAnswerBlock
        question="Who is a deck builder in Ashburn, VA for composite deck replacement?"
        answer="Loudoun Decks plans composite deck replacement and outdoor living projects for Ashburn homeowners in Brambleton, Broadlands, Ashburn Village, One Loudoun, Ashburn Farm, and nearby Loudoun County communities. The best first step is a framing, ledger, post-base, HOA, and permit review so the homeowner can choose between resurfacing, full replacement, Trex, TimberTech, AZEK, railing, lighting, and financing paths."
        facts={[
          'Primary buyer intent: composite deck replacement, resurfacing, HOA approval, and premium outdoor living.',
          'Conversion path: written estimate, permit planning, and material comparison.'
        ]}
        links={[
          { href: '/deck-resurfacing-vs-replacement', label: 'Resurface vs replace' },
          { href: '/deck-permit-loudoun-county-virginia', label: 'Loudoun permit guide' },
          { href: '/composite-decks/ashburn', label: 'Composite decks in Ashburn' },
          { href: '/screened-porches/ashburn', label: 'Screened porches in Ashburn' },
          { href: '/get-estimate', label: 'Get an Ashburn estimate' }
        ]}
      />
      {ashburnProject && (
        <section aria-labelledby="ashburn-project-heading" style={{ maxWidth: 900, margin: '0 auto 2rem', padding: '0 1.5rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', padding: '1.5rem', border: '1px solid #e5e5e5', borderRadius: 12 }}>
            <div style={{ flex: '1 1 260px', minWidth: 0 }}>
              <Image
                src={ashburnProject.photos[0].src}
                alt={ashburnProject.photos[0].alt}
                width={640}
                height={480}
                sizes="(max-width: 700px) 100vw, 400px"
                style={{ width: '100%', height: 'auto', borderRadius: 8 }}
              />
            </div>
            <div style={{ flex: '1 1 260px', minWidth: 0, alignSelf: 'center' }}>
              <h2 id="ashburn-project-heading" style={{ color: 'var(--color-primary)', marginBottom: '0.75rem' }}>An Ashburn composite deck project</h2>
              <p style={{ lineHeight: 1.7, marginBottom: '1rem' }}>
                {ashburnProject.scope} in {ashburnProject.city}, {ashburnProject.county}. Showcase record: {ashburnProject.completedLabel}.
                {' '}View the project photograph and details while planning your own deck.
              </p>
              <Link href={`/projects/${ashburnProject.slug}`} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                View this Ashburn composite deck project
              </Link>
            </div>
          </div>
        </section>
      )}
      <ServiceContentExpansion sections={expansionSections} />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ position: 'relative', width: '100%', height: '400px', borderRadius: '12px', overflow: 'hidden', marginBottom: '2rem' }}>
          <Image
            src="/images/img17.jpeg"
            alt="Premium custom Trex deck built by LDN Decks in Brambleton, Ashburn, Virginia"
            fill
            style={{ objectFit: 'cover' }}
            sizes="(max-width: 900px) 100vw, 900px"
          />
        </div>
        <h2 style={{ fontSize: '2.2rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--color-primary)' }}>Deck Cost in Ashburn, VA (2026 Pricing)</h2>
        <p style={{ color: '#555', lineHeight: 1.7, marginBottom: '1.5rem' }}>
          Ashburn deck pricing reflects the community standards in Brambleton, Broadlands and <Link href="/deck-builder-one-loudoun-va" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>One Loudoun</Link> — most homeowners choose mid-to-premium composite materials. The examples below illustrate different project scopes; request a written estimate for your property.
        </p>
        <div style={{ overflowX: 'auto', marginBottom: '2rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95rem' }}>
            <thead>
              <tr style={{ background: '#f7f7f5', borderBottom: '2px solid #ddd' }}>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'left', fontWeight: 700 }}>Project Type</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'left', fontWeight: 700 }}>Pricing</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'left', fontWeight: 700 }}>Details</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Trex Enhance Deck (300–400 sq ft)</td>
                <td style={{ padding: '0.75rem 1rem' }}>a written estimate</td>
                <td style={{ padding: '0.75rem 1rem', color: '#555' }}>Standard single-level, aluminum railing, basic lighting</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Trex Transcend Deck (400–600 sq ft)</td>
                <td style={{ padding: '0.75rem 1rem' }}>a written estimate</td>
                <td style={{ padding: '0.75rem 1rem', color: '#555' }}>Multi-level option, picture-frame border, full lighting</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>Outdoor Living Package</td>
                <td style={{ padding: '0.75rem 1rem' }}>a written estimate</td>
                <td style={{ padding: '0.75rem 1rem', color: '#555' }}>Deck + screened porch, pergola, outdoor kitchen, full electrical</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ color: '#555', lineHeight: 1.7, marginBottom: '1rem' }}>
          To explore payment scenarios, use our <Link href="/deck-payment-estimator" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>monthly payment estimator</Link> or read the full <Link href="/composite-deck-cost-northern-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Northern Virginia deck cost guide</Link>.
        </p>
      </div>
      <SimpleCTA title="Get Your Free Ashburn Deck Estimate" buttonText="Request Estimate" link="/get-estimate" />
      <ServiceInclusions
        title="Why Ashburn Chooses Loudoun Decks"
        description="We are not a franchise. We are a local Loudoun County team with deep roots in Ashburn and the credentials to back every build."
        items={inclusions}
      />
      <ProcessSteps />
      <ServicesFAQ
        title="Deck Builder Ashburn VA  -  FAQs"
        faqs={ashburnFAQs}
        canonicalUrl="https://ldndecks.com/deck-builder-ashburn-va"
      />
      <ServiceAreasGrid />
      <section style={{ padding: '2rem 1.5rem', maxWidth: 900, margin: '0 auto' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Related Guides</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {[
            ['/composite-deck-builder-loudoun', 'Composite Deck Builder in Loudoun County'],
            ['/ashburn-composite-deck-cost-financing', 'Ashburn Composite Deck Cost &amp; Financing Guide'],
            ['/screened-porch-builder-northern-virginia', 'Screened Porch Builder Northern Virginia'],
            ['/deck-permit-loudoun-county-virginia', 'Loudoun County Deck Permit Guide'],
            ['/deck-permit-hoa-cost-loudoun-county', 'Loudoun Permit + HOA Cost Breakdown'],
            ['/hoa-deck-rules-northern-virginia', 'HOA Deck Rules in Northern Virginia'],
            ['/services/deck-repair', 'Deck Repair Service in Northern Virginia'],
            ['/composite-deck-cost-northern-virginia', 'How Much Does a Deck Cost in Northern Virginia?'],
            ['/deck-payment-estimator', 'Estimate Deck Costs by Monthly Payment'],
            ['/composite-deck-vs-wood-deck-virginia', 'Composite Deck vs Wood Deck'],
          ].map(([href, text]) => (
            <li key={href} style={{ marginBottom: '0.5rem' }}>
              <Link href={href} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{text} →</Link>
            </li>
          ))}
        
            <li key="/reviews" style={{ marginBottom: '0.5rem' }}><Link href="/reviews" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Loudoun Decks Reviews (Google reviews) →</Link></li>
            <li key="/bbb" style={{ marginBottom: '0.5rem' }}><Link href="/bbb-accredited-deck-builder-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>BBB Accredited Deck Builder →</Link></li>
            <li key="/before-after" style={{ marginBottom: '0.5rem' }}><Link href="/before-and-after" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Before & After Ashburn-Style Projects →</Link></li>
            <li key="/deck-cost-calculator" style={{ marginBottom: '0.5rem' }}><Link href="/deck-cost-calculator" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Free Deck Cost Calculator →</Link></li>
            <li key="/get-estimate" style={{ marginBottom: '0.5rem' }}><Link href="/get-estimate" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Request a Written Ashburn Estimate →</Link></li>
            <li key="/services/new-decks" style={{ marginBottom: '0.5rem' }}><Link href="/services/new-decks" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Custom Deck Building Services →</Link></li>
          </ul>
      </section>
      <section style={{ padding: '2rem 1.5rem' }}><div style={{ maxWidth: 900, margin: '0 auto' }}><GoogleMapEmbed city="Ashburn" /></div></section>
      <SimpleCTA title="Build Your Dream Deck in Ashburn" buttonText="Get Free Estimate" link="/get-estimate" />
      <RelatedGuides currentPath="/deck-builder-ashburn-va" />
      <ContactHome />
    </main>
  );
}
