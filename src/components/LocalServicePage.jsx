import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import CallLink from '@/components/CallLink';
import ContactHome from '@/components/ContactHome';
import NamedAuthor from '@/components/NamedAuthor';
import RelatedGuides from '@/components/RelatedGuides';
import TrackedLink from '@/components/TrackedLink';
import { ORG_ID } from '@/lib/business';
import { SITE_URL } from '@/lib/seo';
import { publicProfileLinks } from '@/lib/publicProfiles';
import { buildCityProfile, servicePageTypes } from '@/data/localServicePages';
import { competingCityServiceDestination, competingCityServiceLinkLabel, deckBuilderPath } from '@/lib/consolidatedCityUrls';
import { localServiceBuyerFaqs } from '@/data/localServiceBuyerFaqs';
import styles from './LocalServicePage.module.css';

const STATIC_DECK_BUILDER_CITY_SLUGS = new Set([
  'alexandria',
  'arlington',
  'ashburn',
  'brambleton',
  'bristow',
  'burke',
  'centreville',
  'chantilly',
  'fairfax',
  'falls-church',
  'gainesville',
  'great-falls',
  'haymarket',
  'herndon',
  'leesburg',
  'lorton',
  'manassas',
  'mclean',
  'oakton',
  'purcellville',
  'reston',
  'south-riding',
  'springfield',
  'lansdowne',
  'broadlands',
  'cascades',
  'one-loudoun',
  'stafford',
  'sterling',
  'tysons',
  'vienna',
  'woodbridge',
]);

const PORCH_FOCUS_CITIES = new Set(['ashburn', 'leesburg', 'fairfax']);
const WRITTEN_PORCH_ESTIMATE_PATHS = new Set(['/screened-porches/ashburn', '/screened-porches/leesburg']);
const porchTableCellStyle = { padding: '12px', borderBottom: '1px solid #e6ded7', verticalAlign: 'top' };

function PorchEstimateComparison({ city, projectExample }) {
  return (
    <div className={styles.answerCard} style={{ maxWidth: '1120px', margin: '24px auto 0' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', lineHeight: 1.6 }}>
        <caption style={{ textAlign: 'left', fontWeight: 800, marginBottom: '12px' }}>Compare Porch Options for Your {city} Home</caption>
        <thead>
          <tr><th scope="col" style={porchTableCellStyle}>Option</th><th scope="col" style={porchTableCellStyle}>Define in the written scope</th></tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row" style={porchTableCellStyle}><Link href="/services/porches">Open covered porch</Link></th>
            <td style={porchTableCellStyle}>A roofed outdoor space with open sides. Identify the roof connection, supports and water handling.</td>
          </tr>
          <tr>
            <th scope="row" style={porchTableCellStyle}><Link href="/screened-porch-builder-northern-virginia">Screened porch</Link></th>
            <td style={porchTableCellStyle}>Define the roof, screen panels, doors, flooring and railing details as one clear porch scope.</td>
          </tr>
          <tr>
            <th scope="row" style={porchTableCellStyle}><Link href="/three-season-room-northern-virginia">Window enclosure</Link></th>
            <td style={porchTableCellStyle}>Scope the window system, openings and compatible roof or floor work separately from a screened porch.</td>
          </tr>
        </tbody>
      </table>
      <h3>What Your Written Estimate Should Identify</h3>
      <ul>
        <li><strong>Retained structure:</strong> what can remain after assessment and any included repairs or supports.</li>
        <li><strong>Roof and drainage:</strong> roof shape, house connection, flashing and water handling.</li>
        <li><strong>Enclosure:</strong> open sides, screens and doors, or a separately scoped window system.</li>
        <li><strong>Finishes and stairs:</strong> flooring, trim, railings, landings and stair work.</li>
        <li><strong>Utilities:</strong> requested lighting, fan or electrical work and any exclusions.</li>
        <li><strong>Review:</strong> property jurisdiction, drawings, permit process and HOA steps.</li>
      </ul>
      <h3>Example {city} Project Brief</h3>
      <p>{projectExample}</p>
    </div>
  );
}


function isAshburnRepair(city, service) {
  return service.path === 'deck-repair' && city.citySlug === 'ashburn';
}

function cityIntro(city, service) {
  if (isAshburnRepair(city, service)) return `What changed on your Ashburn deck? Tell us if a railing moves, a stair feels uneven, or boards are wearing out. We’ll look at the affected area and the structure beneath it before recommending a repair, resurfacing, or replacement.`;
  if (service.path === 'screened-porches' && PORCH_FOCUS_CITIES.has(city.citySlug)) {
    return `Plan a screened porch in ${city.city}, VA with Loudoun Decks. Compare screened and three-season room options, then define the structure, roof connection and review requirements in a written estimate.`;
  }
  const profile = buildCityProfile(city);
  return `${city.city} homeowners planning ${service.intro} need a contractor who understands ${profile.context}. Loudoun Decks designs and builds around ${profile.homeStyle}, with ${profile.permit} handled before crews arrive.`;
}

function buildFaqs(city, service) {
  const profile = buildCityProfile(city);
  const buyerFaq = localServiceBuyerFaqs[`/${service.path}/${city.citySlug}`];
  return [
    ...(buyerFaq ? [{ q: buyerFaq.q, a: buyerFaq.a, sources: buyerFaq.sources, dateModified: buyerFaq.dateModified }] : []),
    isAshburnRepair(city, service) ? {
      q: `What deck repairs do you handle in Ashburn?`,
      a: `We repair stairs, railings, deck boards, and ledger connections. When you request an estimate, tell us where you noticed the issue and when it started. Existing photos are helpful if you have them.`,
    } : {
      q: `Do you build ${service.label.toLowerCase()} in ${city.city}, VA?`,
      a: `Yes. Loudoun Decks serves ${city.city} and nearby ${city.county} communities with ${service.intro}. We review the property, confirm permit and HOA requirements, and prepare a written scope before construction.`,
    },
    {
      q: `What affects the cost of ${service.label.toLowerCase()} in ${city.city}?`,
      a: `The biggest cost drivers are size, elevation, materials, stairs, railings, drainage, utilities, and review requirements. In ${city.city}, we also plan around ${profile.context}, which can affect design details and approval timing.`,
    },
    {
      q: `Can you handle HOA approval for ${city.city} neighborhoods?`,
      a: `Yes. We prepare drawings, material selections, color details, and project descriptions for HOA review. For ${city.city}, common planning considerations include ${profile.permit}.`,
    },
    {
      q: `How soon can a ${service.serviceName.toLowerCase()} project start in ${city.city}?`,
      a: `Most projects begin after design, material selection, permit review, and HOA approval are complete. Smaller projects can move faster, while screened porches, elevated decks, and outdoor living suites need more planning time.`,
    },
  ];
}

function buildQuickAnswers(city, service) {
  const profile = buildCityProfile(city);
  return [
    {
      q: `What affects the cost of ${service.label.toLowerCase()} in ${city.city}?`,
      a: `Loudoun Decks does not publish a fixed price for ${service.label.toLowerCase()} in ${city.city}. Size, elevation, materials, demolition, structure, stairs, railings, and permit review change the total. Request a written estimate for the project.`,
    },
    {
      q: `Do I need a permit in ${city.city}?`,
      a: `${profile.permit}. We confirm the jurisdiction, prepare drawings, and coordinate inspection-ready details before construction starts.`,
    },
    {
      q: 'What material performs best in Northern Virginia?',
      a: `For low-maintenance projects, Trex, TimberTech, and AZEK usually perform best because they handle moisture, shade, freeze-thaw cycles, and heavy family use better than unfinished wood.`,
    },
    {
      q: 'Who handles HOA approval?',
      a: `Loudoun Decks prepares the drawings, material selections, colors, and scope language needed for HOA or architectural review in ${city.city} communities.`,
    },
  ];
}

const relatedLinkLabels = {
  '/composite-decks': 'Composite deck options',
  '/trex-decks': 'Trex decking options',
  '/timbertech-decks': 'TimberTech and AZEK options',
  '/composite-deck-vs-wood-deck-virginia': 'Composite vs. wood guide',
  '/services/new-decks': 'New deck construction',
  '/services/deck-replacement': 'Deck replacement service',
  '/services/deck-repair': 'Northern Virginia deck repair',
  '/services/deck-repair-and-structural-maintenance': 'Structural deck repair',
  '/deck-safety-inspection-checklist': 'Deck safety inspection checklist',
  '/deck-resurfacing-vs-replacement': 'Resurface or replace guide',
  '/services/deck-resurfacing': 'Deck resurfacing service',
  '/screened-porch-builder-northern-virginia': 'Screened porch builder',
  '/services/porches': 'Porch services',
  '/three-season-room-northern-virginia': 'Three-season room guide',
  '/services/gazebo-pergola': 'Pergola and gazebo service',
  '/louvered-pergola-northern-virginia': 'Louvered pergola guide',
  '/outdoor-living-northern-virginia': 'Outdoor living contractor',
  '/deck-lighting-ideas-northern-virginia': 'Deck lighting ideas',
  '/services/patios': 'Patio services',
  '/stamped-concrete-patio-northern-virginia': 'Stamped concrete patios',
  '/paver-vs-flagstone-patio-northern-virginia': 'Paver vs. flagstone guide',
  '/deck-vs-patio-which-is-right': 'Deck vs. patio guide',
  '/outdoor-kitchen-builder-northern-virginia': 'Outdoor kitchen builder',
  '/services/fire-pits': 'Fire pit service',
  '/deck-design-ideas-2026': 'Deck design ideas',
  '/wood-decks': 'Wood deck builder',
  '/deck-maintenance-checklist-virginia': 'Deck maintenance checklist',
  '/services/deck-maintenance': 'Deck maintenance service',
};

function labelForRelatedPath(path) {
  if (relatedLinkLabels[path]) return relatedLinkLabels[path];
  return path
    .replace(/^\/+/, '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function schemaForPage({ city, service, path }) {
  const url = `${SITE_URL}${path}`;
  const faqs = buildFaqs(city, service);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: `${service.serviceName} in ${city.city}, VA`,
    serviceType: service.serviceName,
    category: service.category,
    description: `${service.serviceName} for homeowners in ${city.city}, ${city.county}. ${service.valueProp}.`,
    url,
    provider: { '@id': ORG_ID },
    areaServed: {
      '@type': 'City',
      name: `${city.city}, VA`,
      ...(city.administrativeParent
        ? { containedInPlace: { '@type': 'AdministrativeArea', name: city.administrativeParent } }
        : {}),
    },
    isRelatedTo: service.related.map((relatedUrl) => ({
      '@type': 'Service',
      '@id': `${SITE_URL}${relatedUrl}#service`,
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };

  // BreadcrumbList intentionally omitted here. Breadcrumbs.jsx already emits one
  // for every non-home route, and it is the authoritative copy because its trail
  // matches the breadcrumb the visitor actually sees. Emitting a second list from
  // this template produced two competing BreadcrumbList entities per city page —
  // identical trails differing only in the final item ("Ashburn" vs "Ashburn, VA")
  // — which leaves Google to pick one arbitrarily or ignore both.

  // Service areas refer to the root business; they are not separate branches.
  return { faqs, schemas: [serviceSchema, faqSchema] };
}

export default function LocalServicePage({ city, serviceKey }) {
  const service = servicePageTypes[serviceKey];
  const profile = buildCityProfile(city);
  const path = `/${service.path}/${city.citySlug}`;
  const writtenPorchEstimate = WRITTEN_PORCH_ESTIMATE_PATHS.has(path);
  const buyerFaq = localServiceBuyerFaqs[path];
  const { faqs, schemas } = schemaForPage({ city, service, path });
  const quickAnswers = buildQuickAnswers(city, service);
  const nearbyCities = profile.neighborhoods.slice(0, 4);
  const proofAreas = profile.affluentAreas || profile.neighborhoods.slice(0, 3);
  const allServices = Object.values(servicePageTypes).filter((item) => item.path !== service.path);
  const relatedMoneyLinks = [...new Set(service.related)].map((href) => ({
    href,
    label: labelForRelatedPath(href),
  }));
  const publicReviewSources = publicProfileLinks();
  const localServiceHref = (item) => {
    const consolidated = competingCityServiceDestination(item.path, city.citySlug);
    if (consolidated) return consolidated;
    if (item.path === 'service') {
      return STATIC_DECK_BUILDER_CITY_SLUGS.has(city.citySlug)
        ? deckBuilderPath(city.citySlug)
        : `/service/${city.citySlug}`;
    }
    return `/${item.path}/${city.citySlug}`;
  };
  const siblingServiceLinks = [];
  const seenSiblingHrefs = new Set();
  for (const item of allServices) {
    const href = localServiceHref(item);
    if (seenSiblingHrefs.has(href)) continue;
    seenSiblingHrefs.add(href);
    siblingServiceLinks.push({
      href,
      label: competingCityServiceLinkLabel(item.path, city.citySlug, city.city)
        || `${item.label} in ${city.city}`,
    });
  }
  const pageContext = {
    city: city.city,
    county: city.county,
    service: service.label,
    pageType: 'local_service',
  };

  return (
    <main className={styles.page}>
      {schemas.map((schema) => <JsonLd key={schema['@id'] || schema['@type']} data={schema} />)}

      <section className={styles.hero}>
        <div className={styles.heroText}>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href={service.related[0] || '/services'}>{service.label}</Link>
            <span>/</span>
            <span>{city.city}</span>
          </nav>
          <p className={styles.kicker}>{city.county} Local Service Page</p>
          <h1>{service.h1Noun} in {city.city}, VA</h1>
          <p className={styles.lead}>{cityIntro(city, service)}</p>
          <div className={styles.trustStrip} aria-label="Loudoun Decks trust signals">
            <span>Trex product-line planning</span>
            <span>TimberTech and AZEK product planning</span>
            <span>VA Class A Licensed</span>
            <span>BBB Accredited</span>
          </div>
          <div className={styles.ctaRow}>
            <TrackedLink href="/get-estimate" ctaLocation={`${service.path}_${city.citySlug}_hero`} ctaLabel="Request a Written Estimate" pageContext={pageContext} className={styles.primaryCta}>
              Request a Written Estimate
            </TrackedLink>
            <CallLink className={styles.secondaryCta} ctaLocation={`${service.path}_${city.citySlug}_hero_phone`} pageContext={pageContext}>Call Loudoun Decks</CallLink>
          </div>
        </div>
        <div className={styles.heroImageWrap}>
          <Image
            src={service.image}
            alt={`${service.label} project inspiration for ${city.city} VA homeowners`}
            fill
            sizes="(max-width: 900px) 100vw, 44vw"
            priority
            className={styles.heroImage}
          />
        </div>
      </section>

      <section className={styles.quickGrid} aria-label={`${service.label} planning facts for ${city.city}`}>
        <div>
          <span>Local Review</span>
          <strong>{profile.permit}</strong>
        </div>
        <div>
          <span>Best Fit</span>
          <strong>{profile.homeStyle}</strong>
        </div>
        <div>
          <span>Materials</span>
          <strong>{service.materialFocus}</strong>
        </div>
        <div>
          <span>Project Fit</span>
          <strong>{profile.projectFit}</strong>
        </div>
      </section>

      {serviceKey === 'screened-porches' && PORCH_FOCUS_CITIES.has(city.citySlug) && (
        <section className={styles.answerSection} aria-label="Screened porch estimate planning">
          <div className={styles.sectionHeader}>
            <p className={styles.kicker}>Before Your Estimate</p>
            <h2>Plan Your {city.city} Screened Porch Scope</h2>
            <p>Loudoun Decks is based in Centreville and serves {city.city}. Start with the decisions that shape your written estimate.</p>
          </div>
          <div className={styles.answerGrid}>
            <article className={styles.answerCard}>
              <h3>Choose the type of room</h3>
              <p>Tell us whether you want an open screened porch or window enclosure options for a three-season room. Include how you plan to use the space and which seasons matter most.</p>
              <Link href="/three-season-room-northern-virginia">Compare three-season room options</Link>
            </article>
            <article className={styles.answerCard}>
              <h3>Assess the existing deck</h3>
              <p>If you want to cover an existing deck, send photos of the framing, posts and house connection, plus any original plans. Reusing the structure needs an assessment; photographs alone do not confirm that it can support a roof.</p>
              <Link href="/services/deck-inspection">Plan a deck assessment</Link>
            </article>
            <article className={styles.answerCard}>
              <h3>Prepare the project details</h3>
              <p>Have your project city, rough dimensions, roof preferences and HOA documents ready. The written scope should identify included work, exclusions and the review steps that apply to your address.</p>
              <TrackedLink href="#local-service-inquiry" ctaLocation={`${service.path}_${city.citySlug}_planning`} ctaLabel="Start a screened porch inquiry" pageContext={pageContext}>Start a screened porch inquiry</TrackedLink>
            </article>
          </div>
          {writtenPorchEstimate && <PorchEstimateComparison city={city.city} projectExample={buyerFaq.projectExample} />}
        </section>
      )}

      <section className={styles.cityServiceNav} aria-label={`Compare Loudoun Decks services in ${city.city}`}>
        <div className={styles.sectionHeader}>
          <p className={styles.kicker}>More {city.city} Services</p>
          <h2>Compare Related Outdoor Projects in {city.city}</h2>
          <p>
            Homeowners often compare several scopes before deciding. These local service pages help connect {service.label.toLowerCase()} with the other deck, porch, patio, pergola, and outdoor living options available in {city.city}.
          </p>
        </div>
        <div className={styles.cityServiceGrid}>
          {siblingServiceLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.contentBand}>
        <div className={styles.contentGrid}>
          <article>
            {path === '/screened-porches/leesburg' ? (
              <>
                <h2>Where should the screened porch end and the open deck begin?</h2>
                <p>Start with the door you use most. Picture carrying dinner outside, walking to the yard, and opening the screen door with chairs pulled back from the table. Those routes help determine the size of the screened area and where the stairs belong.</p>
                <p>If you want to keep part of an existing deck open, tell us which section gets the most use. We’ll review how the proposed roof meets the house and where rainwater would drain before recommending a layout.</p>
              </>
            ) : (
              <>
                {isAshburnRepair(city, service) ? (
                  <>
                    <h2>Can the existing deck frame stay?</h2>
                    <p>A worn surface and a damaged frame call for different work. For a loose railing, we check how the posts connect to the framing. For worn boards, we assess the joists and supports before discussing resurfacing. Ask us to identify what can stay and what needs replacement in your written estimate.</p>
                  </>
                ) : (
                  <>
                    <h2>{city.city} {service.titleNoun}: Local Planning That Prevents Expensive Rework</h2>
                    <p>
                      A strong {service.label.toLowerCase()} project in {city.city} starts before the first footing or base excavation. We look at access, drainage, sun exposure, existing elevations, stair placement, door thresholds, property lines, and how the new space will connect to daily life inside the home.
                    </p>
                  </>
                )}
                <p>
                  In {city.county}, the small details matter: permit notes, railing height, footing depth, ledger flashing, HOA color rules, stormwater patterns, and inspection expectations. Loudoun Decks builds these items into the design package so the finished project feels polished and passes review cleanly.
                </p>
              </>
            )}
            <p>
              For {city.city} addresses near {proofAreas.join(', ')}, we plan the scope around the way the property is actually used: sun exposure, privacy, stair traffic, furniture zones, maintenance expectations, and the level of finish the neighborhood supports.
            </p>
            {serviceKey === 'deck-repair' && (
              <p>
                This {city.city} page is for local planning. For repair and rebuild decisions across Loudoun, Fairfax, and Prince William, use the{' '}
                <Link href="/services/deck-repair">Northern Virginia deck repair page</Link>.
              </p>
            )}
            <h3>Common {city.city} Projects</h3>
            <ul>
              {service.projectTypes.map((type) => <li key={type}>{type} for {profile.homeStyle}</li>)}
            </ul>
          </article>

          <aside className={styles.sidePanel}>
            <h2>Plan Around {city.city}</h2>
            <p>Explore the service and county pages most relevant to {city.city} homeowners.</p>
            <div className={styles.linkList}>
              {siblingServiceLinks.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
              <Link href={`/near-you/${city.countySlug}`}>{city.hubName || city.county} service area</Link>
              <Link href="/contact">Contact Loudoun Decks</Link>
            </div>
          </aside>
        </div>
      </section>

      <section className={styles.answerSection}>
        <div className={styles.sectionHeader}>
          <p className={styles.kicker}>Fast Answers</p>
          <h2>What {city.city} Homeowners Ask Before Booking</h2>
        </div>
        <div className={styles.answerGrid}>
          {quickAnswers.map((item) => (
            <article key={item.q} className={styles.answerCard}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
      </section>

      {publicReviewSources.length > 0 && (
        <section className={styles.verificationSection} aria-label="Public verification sources">
          <div className={styles.sectionHeader}>
            <p className={styles.kicker}>Verification Sources</p>
            <h2>Check Loudoun Decks Before You Book</h2>
            <p>
              Use these public profiles to verify the company before requesting a {city.city} {service.label.toLowerCase()} estimate. Project case studies are added only after scope, photos, dates, and permission are confirmed.
            </p>
          </div>
          <div className={styles.verificationGrid}>
            {publicReviewSources.map((source) => (
              <a key={source.id} href={source.href} target="_blank" rel="noopener noreferrer">
                <span>{source.label}</span>
                <strong>Open public profile</strong>
              </a>
            ))}
          </div>
        </section>
      )}

      <section className={styles.localSection}>
        <div>
          <p className={styles.kicker}>Neighborhood-Aware Design</p>
          <h2>Built Around {nearbyCities.join(', ')}</h2>
          <p>
            Around {city.city}, outdoor projects often need to satisfy both the homeowner and the community review process. We tailor drawings, material selections, and scope language for the neighborhoods and property types around {nearbyCities.join(', ')} so the project reads as intentional from the street, the rear yard, and the inspection record.
          </p>
          <p>{profile.proofAngle}</p>
        </div>
        <div className={styles.checklist}>
          <h3>What We Optimize</h3>
          <ul>
            <li>HOA-ready material and color selections</li>
            <li>County permit notes and inspection-friendly details</li>
            <li>Drainage, grading, and traffic flow</li>
            <li>Lighting, stairs, privacy, and usable furniture zones</li>
          </ul>
        </div>
      </section>

      <section className={styles.moneyPathSection} aria-label={`${service.label} planning links for ${city.city}`}>
        <div className={styles.sectionHeader}>
          <p className={styles.kicker}>Plan The Details</p>
          <h2>Next Pages for a Better {city.city} Scope</h2>
          <p>
            Use these guides to compare materials, repair paths, porch options, and full outdoor living upgrades before requesting a final {city.city} estimate.
          </p>
        </div>
        <div className={styles.moneyPathGrid}>
          {relatedMoneyLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <Link href="/get-estimate">Request a written estimate</Link>
        </div>
      </section>

      <section className={styles.faqSection}>
        <div className={styles.sectionHeader}>
          <p className={styles.kicker}>Local FAQ</p>
          <h2>{service.label} Questions in {city.city}</h2>
        </div>
        <div className={styles.faqGrid}>
          {faqs.map((faq) => (
            <article key={faq.q} className={styles.faqCard}>
              <h3>{faq.q}</h3>
              <p>{faq.a}</p>
              {writtenPorchEstimate && faq.dateModified && (
                <p>Planning guidance updated: <time dateTime={faq.dateModified}>{faq.dateModified}</time></p>
              )}
              {faq.sources?.map((source) => (
                <p key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a></p>
              ))}
            </article>
          ))}
        </div>
      </section>

      <section className={styles.finalCta}>
        <div>
          <h2>Plan Your {city.city} {service.label} Project</h2>
          <p>Send a few details and we will respond with the right next step for your address, scope, and review requirements.</p>
        </div>
        <div className={styles.ctaRow}>
          <TrackedLink href="/get-estimate" ctaLocation={`${service.path}_${city.citySlug}_final`} ctaLabel={writtenPorchEstimate ? 'Request a Written Estimate' : 'Get Free Estimate'} pageContext={pageContext} className={styles.primaryCta}>
            {writtenPorchEstimate ? 'Request a Written Estimate →' : 'Get Free Estimate'}
          </TrackedLink>
          <TrackedLink href="mailto:office@ldndecks.com" ctaLocation={`${service.path}_${city.citySlug}_email`} ctaLabel="Email Office" pageContext={pageContext} className={styles.secondaryCta}>
            Email Office
          </TrackedLink>
        </div>
      </section>

      <div className={styles.mobileActionBar} aria-label={`${city.city} ${service.label} contact actions`}>
        <TrackedLink href="/get-estimate" ctaLocation={`${service.path}_${city.citySlug}_mobile_sticky`} ctaLabel="Estimate" pageContext={pageContext}>
          Estimate
        </TrackedLink>
        <CallLink ctaLocation={`${service.path}_${city.citySlug}_mobile_phone`} pageContext={pageContext}>
          Call
        </CallLink>
      </div>

      <NamedAuthor context={`${service.label} in ${city.city}, ${city.county}`} {...(writtenPorchEstimate ? {} : { lastUpdated: '2026-06-01' })} />
      <RelatedGuides currentPath={path} />
      <ContactHome
        formId="local-service-inquiry"
        pageContext={pageContext}
        {...(writtenPorchEstimate ? {
          submitLabel: 'Request a Written Estimate →',
          messagePlaceholder: `Tell us about your ${city.city} porch: rough size, existing deck, roof/screens, stairs, utilities and HOA details.`,
        } : {})}
      />
    </main>
  );
}
