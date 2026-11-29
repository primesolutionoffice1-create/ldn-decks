import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { BUSINESS, ORG_ID, WEBSITE_ID } from '@/lib/business';
import { PORCH_QUOTED, QUOTE_SOURCE } from '@/lib/quotedPrices';
import JsonLd from '@/components/JsonLd';
import ArticleSchema from '@/components/ArticleSchema';
import RelatedGuides from '@/components/RelatedGuides';
import ServicesHome from '@/components/ServicesHome';
import ServiceAreasGrid from '@/components/ServiceAreasGrid';
import CallLink from '@/components/CallLink';
import MidArticleCta from '@/components/MidArticleCta';
import blogStyles from '@/app/blog/[slug]/BlogContent.module.css';
import styles from '../Insights.module.css';

const PAGE_PATH = '/insights/covered-deck-design-guide-for-northern-virginia';
const PAGE_URL = `${BUSINESS.url}${PAGE_PATH}`;
const PAGE_TITLE = 'Covered Deck Design Guide for Northern Virginia';
const PAGE_DESCRIPTION =
  'Compare a covered deck, pergola, screened porch, and roof extension in Northern Virginia, including roof tie-in, footings, permits, and cost drivers.';
const PUBLISHED = '2026-11-29';
const ROOF_ONLY_QUOTE = 'A roof-only 10×12 shed roof was $17,013 (about $17,000).';

const QUICK_ANSWER =
  'A covered deck is a deck with a solid roof and open sides. A pergola is an open-beam shade frame, and rain still reaches the floor. A screened porch is a roofed space enclosed with insect screens. A roof extension continues the house roof over the outdoor area. A new roof changes structural load, footing review, and the county permit.';

const FAQS = [
  {
    q: 'What is the difference between a gable, hip, and shed roof on a covered deck?',
    a: 'A gable roof has two slopes and a ridge. A hip roof slopes to all four sides. A shed roof has one slope, and a porch roof described as flat still needs pitch so water reaches a gutter. The house roof and the HOA usually decide which shape belongs on the addition.',
  },
  {
    q: 'How does a covered deck roof attach to the house?',
    a: 'The new roof either ties into the house framing with flashing that sends water out of the wall, or it stands on its own posts when the wall cannot carry the load. Extending the house roof adds valleys and a shingle tie-in. The written estimate states which of those three the project uses.',
  },
  {
    q: 'How deep are covered-deck footings in Northern Virginia?',
    a: 'The 2021 Virginia Residential Code includes deck footing provisions in R507 and sizes concrete footings by tributary area and soil bearing assumptions. That section does not publish one frost depth for every Northern Virginia lot. Loudoun County\'s typical deck guidance uses a 24-inch minimum footing depth, and a roof can require more footing than that open-deck minimum. Fairfax County and Prince William County confirm depth on their own details and at the footing inspection.',
  },
  {
    q: 'Do Fairfax, Loudoun, and Prince William counties permit a covered deck the same way?',
    a: 'Each county has its own application, and a roof sits outside the shortcut used for a simple open deck. Loudoun County states that all decks need a building permit and a zoning permit, filed in LandMARC. Fairfax County and Prince William County publish their own triggers for attached structures. Plan on drawings, review, and footing, framing, and final inspections. This guide does not publish fees or review times.',
  },
  {
    q: 'Can a ceiling fan or heater go under a deck roof?',
    a: 'Yes, when the fan or heater is listed for that exposure and the wiring is drawn before the ceiling closes. A fan needs a fan-rated box. A heater has to keep the clearance printed on its listing. Put the fan, heater, and light locations on the plan with the framing.',
  },
  {
    q: 'What should the HOA see before a covered deck is built?',
    a: 'Elevations that show roof shape, roofing material, posts, ceiling, railing, and colors. Many Northern Virginia associations review appearance before the county permit, or at the same time. County review does not replace the association review.',
  },
  {
    q: 'What changes the price of a covered deck?',
    a: 'The roof structure, whether the house roof is altered, whether new footings are required, the ceiling and gutters, electrical work, screens, decking, railings, height, and stairs. Recent written quotes, including shed, gable, and flat roofs, are on the covered deck cost page. Those figures are quoted prices from September through October 2026, and the written estimate is the only project price.',
  },
  {
    q: 'How long does a covered deck take from design to first use?',
    a: 'There is no single timeline. Design, association review, county review, and construction are separate steps. The written estimate states the construction window for that scope after the permit is issued. Weather and correction comments move the date.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${PAGE_URL}#faq`,
  isPartOf: { '@id': WEBSITE_ID },
  publisher: { '@id': ORG_ID },
  mainEntity: FAQS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

const baseMetadata = buildMetadata({
  path: PAGE_PATH,
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  image: '/social/covered-deck-builder-northern-virginia-social.png',
});

export const metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    type: 'article',
    publishedTime: PUBLISHED,
    modifiedTime: PUBLISHED,
  },
};

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function CoveredDeckDesignGuidePage() {
  const showRoofOnlyQuote = PORCH_QUOTED.includes(ROOF_ONLY_QUOTE);

  return (
    <article className={blogStyles.articlePage}>
      <ArticleSchema
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        path={PAGE_PATH}
        image="/social/covered-deck-builder-northern-virginia-social.png"
        imageWidth={1200}
        imageHeight={630}
        datePublished={PUBLISHED}
        dateModified={PUBLISHED}
        speakable={['[data-speakable]', 'h1', 'h2']}
      />
      <JsonLd data={faqSchema} />

      <header className={styles.header}>
        <div className={styles.headerContainer}>
          <Link href="/insights" className={styles.backLink}>&larr; Back to Insights</Link>
          <ul className={styles.categoryList} aria-label="Topics">
            <li className={styles.categoryBadge}>Covered decks</li>
            <li className={styles.categoryBadge}>Design</li>
          </ul>
          <h1 className={styles.title}>{PAGE_TITLE}</h1>
          <p className={styles.servicePointer}>
            The build path for a roofed open-air deck is the{' '}
            <Link href="/covered-deck-builder-northern-virginia">covered deck builder</Link> page.
            Quoted prices stay on the{' '}
            <Link href="/covered-deck-cost-northern-virginia">covered deck cost</Link> page.
            This guide is the design decision that comes before either one.
          </p>
          <div className={styles.meta}>
            <span>By {BUSINESS.founder.name}, {BUSINESS.name}</span>
            <span className={styles.metaDivider} aria-hidden="true">•</span>
            <time dateTime={PUBLISHED}>November 29, 2026</time>
          </div>
        </div>
      </header>

      <div className={blogStyles.contentSection}>
        <div className={blogStyles.containerNarrow}>
          <div className={`${blogStyles.contentBody} ${styles.articleBody}`}>
            <section data-geo-answer="true" aria-label="Quick answer">
              <p className={blogStyles.leadParagraph} data-speakable>{QUICK_ANSWER}</p>
            </section>

            <p>
              Loudoun Decks was founded in 2022 in Centreville. Owner {BUSINESS.founder.name} has 15 years of hands-on deck-building experience, and the team brings 40+ years of combined experience. The company holds a Virginia Class A contractor license ({BUSINESS.founder.hasCredential.replace('VA Class A Contractor License ', '')}). Workmanship coverage is the written workmanship warranty in the project paperwork, described on the <Link href="/about/warranty">warranty</Link> page.
            </p>

            <h2 id="choose-the-cover">Choose the cover before the roof shape</h2>
            <p>
              Start with how the household uses the yard in July and in a light rain. A south or west wall in Fairfax, Loudoun, or Prince William County takes hard afternoon sun. Shade fixes that hour. A solid roof also keeps a dining table dry. The open <Link href="/blog/covered-deck-vs-open-deck-northern-virginia">covered deck versus open deck</Link> comparison is the sun question. This page is the next question: which kind of cover belongs on the house.
            </p>

            <h3>Covered deck</h3>
            <p>
              A covered deck has a solid roof and open sides. People sit out of the rain and still see the yard. The roof adds dead load, wind load, and a drainage path the open deck never had. Posts have to land on footings sized for that roof, and the house connection has to keep water out of the wall. Grills and fire features belong on an open side, where the appliance listing has air and clearance. A solid lid over a grill is a different design.
            </p>

            <h3>Pergola</h3>
            <p>
              A pergola is an open-beam shade frame. It cuts glare and leaves the sky visible. Rain still reaches the floor. A <Link href="/louvered-pergola-northern-virginia">louvered pergola</Link> can close against a shower and open again for sun. It is still a shade structure with its own posts, not a shingled roof. Pergolas and gazebos are planned on the <Link href="/services/gazebo-pergola">pergola and gazebo</Link> page. Tell the builder during the deck design if a pergola might come later. The post footings and the framing around them are much simpler to place before the deck boards go down.
            </p>

            <h3>Screened porch</h3>
            <p>
              A screened porch is a roofed room with insect screens in the walls. It is the right cover when mosquitoes, pollen, and leaves decide whether anyone eats outside. Airflow, a screen door, and the path back to the kitchen matter as much as the roof. The commercial page is the <Link href="/screened-porch-builder-northern-virginia">screened porch builder</Link>. The porch hub, including open porches, is <Link href="/services/porches">porches</Link>. A three-season room, with solid windows rather than screens, is a further step and has its own page at <Link href="/three-season-room-northern-virginia">three-season rooms</Link>.
            </p>

            <h3>Roof extension</h3>
            <p>
              A roof extension continues the house roof over the outdoor floor. The new plane meets the existing shingles with valleys, step flashing, and a shingle that matches the house. That is a roofing tie-in, not only a deck ledger. It is the cleanest look when the addition should read as part of the original roof, and it is the wrong shortcut when a second-story window, a low eave, or a hip on the house leaves no room to continue the plane. The written estimate states whether the house roof is altered.
            </p>

            <div className={styles.scrollTable}>
              <table>
                <caption>
                  Four covers, and what each one asks of the house
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Cover</th>
                    <th scope="col">Rain</th>
                    <th scope="col">Structure</th>
                    <th scope="col">Typical next page</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Covered deck</th>
                    <td data-label="Rain">Solid roof, open sides</td>
                    <td data-label="Structure">Roof load to posts and footings, plus a wall tie-in</td>
                    <td data-label="Next page"><Link href="/covered-deck-builder-northern-virginia">Covered deck builder</Link></td>
                  </tr>
                  <tr>
                    <th scope="row">Pergola</th>
                    <td data-label="Rain">Filtered shade; louvers can close</td>
                    <td data-label="Structure">Posts and beams; not a shingle roof</td>
                    <td data-label="Next page"><Link href="/services/gazebo-pergola">Pergolas and gazebos</Link></td>
                  </tr>
                  <tr>
                    <th scope="row">Screened porch</th>
                    <td data-label="Rain">Roof plus insect screens</td>
                    <td data-label="Structure">Roof, walls, and a screen door</td>
                    <td data-label="Next page"><Link href="/screened-porch-builder-northern-virginia">Screened porch builder</Link></td>
                  </tr>
                  <tr>
                    <th scope="row">Roof extension</th>
                    <td data-label="Rain">House roof continues outdoors</td>
                    <td data-label="Structure">Valleys and shingles tied into the existing roof</td>
                    <td data-label="Next page"><Link href="/covered-deck-cost-northern-virginia">Covered deck cost</Link></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 id="match-the-roof">Match the roof to the house</h2>
            <p>
              Northern Virginia houses are a mix of colonial gables, rambler hips, and townhome sheds. The new roof should use the same language. HOA boards read the elevation from the street and from the rear property line. A roof shape that fights the house is the detail they send back.
            </p>

            <h3>Gable</h3>
            <p>
              A gable has two slopes and a ridge. It matches a gable on the house and gives a taller ceiling in the middle of the room. The ridge needs a beam or trusses, and the outer corners need posts down to footings. It is a strong choice over a dining table, where headroom matters, and a heavy choice on a narrow townhome lot where the ridge would tower over the fence.
            </p>

            <h3>Shed and flat</h3>
            <p>
              A shed roof is one slope, usually falling away from the house. It tucks under a second-story window and under a low eave. A roof people call flat still pitches toward a gutter. Standing water on a dead-level porch roof becomes a leak at the house wall. Shed and flat roofs are the shapes that show up most often when a cover is added to a one-story rear wall. The cost page separates those quotes from gable quotes because the framing is different.
            </p>

            <h3>Hip</h3>
            <p>
              A hip roof slopes to all four sides. It belongs when the house roof is hipped and the addition should match that silhouette. There is more framing than a shed roof, and more edge metal. The September–October 2026 quote set has shed, gable, and flat examples. It does not include a hip-roof-only price. A hip is priced in the written estimate for that house.
            </p>

            <figure className={styles.heroFigure}>
              <Image
                src="/images/composite-deck-screened-porch-lighting.jpg"
                alt="Gable-roof screened porch with a ceiling fan and string lights, beside an open composite deck with stair lights"
                width={1536}
                height={1024}
                sizes="(max-width: 800px) 100vw, 720px"
                style={{ width: '100%', height: 'auto' }}
              />
              <figcaption>
                A gable roof over a screened porch, with the open deck left beside it for sun. The fan, string lights, and stair lights are part of the frame, not a later add-on.
              </figcaption>
            </figure>

            <h3>Tie-in at the wall</h3>
            <p>
              Two attachments are common. In the first, a ledger or roof ledger connects to the house framing, and flashing kicks water out over the deck, not into the band joist or the siding. Brick veneer, a bay window, or a wall full of glass often cannot take that load. In the second, the roof stands on posts beside the house and the wall only receives flashing. A roof extension is the third case: the house rafters or the house roof plane continue, and the roofer ties shingles and valleys into the existing roof. The scope names the roofing product. Asphalt shingles that match the house are the usual HOA path. Metal belongs when the house or the association already allows it.
            </p>

            <MidArticleCta />

            <h2 id="roof-load">Where the roof load has to land</h2>
            <p>
              A covered deck carries people, furniture, and the roof. Wind on an open-sided roof pulls up as well as down. That load goes from the roof to a beam, to posts, to footings, to soil. It does not stop in the deck boards. Railing posts are not roof posts.
            </p>

            <h3>Footings and frost</h3>
            <p>
              The <Link href="/tools/deck-footing-depth-calculator-virginia">deck footing depth calculator</Link> states the code reference we use for planning: the 2021 Virginia Residential Code includes deck footing provisions in R507 and sizes concrete footings by tributary area and soil bearing assumptions. R507 does not hand every lot in Northern Virginia the same frost number. <Link href="/deck-footing-code-northern-virginia">Deck footing code</Link> is the longer explanation of load path, ledger, and inspections.
            </p>
            <p>
              Loudoun County&apos;s typical deck guidance uses a 24-inch minimum footing depth. Hole diameter and final depth increase with load, soil bearing, slope, and height. That sentence is Loudoun&apos;s open-deck detail, published on the county deck page and summarized on our <Link href="/deck-permit-loudoun-county-virginia">Loudoun County deck permit</Link> page. A roof adds load beyond that typical open deck. The 24-inch figure is the county&apos;s published minimum for the typical detail, and the roof design can go deeper or wider. Confirm it on the{' '}
              <ExternalLink href="https://www.loudoun.gov/1166/Decks">Loudoun County deck page</ExternalLink>
              {' '}and at the footing inspection. The statewide code books are on the{' '}
              <ExternalLink href="https://www.dhcd.virginia.gov/virginia-uniform-statewide-building-code-usbc">Virginia Uniform Statewide Building Code</ExternalLink> site.
            </p>
            <p>
              Fairfax County and Prince William County review footing details on their own permit sets. This guide does not assign them a frost depth. Use the calculator&apos;s planning notes, which are labeled for local verification, then build what the approved drawing and the inspector require. The usual inspection sequence is the footing before concrete, then framing, then a final inspection.
            </p>

            <h3>Adding a roof to a deck that is already built</h3>
            <p>
              An existing deck is a candidate for a roof only after someone reads the posts, beams, ledger, and footings. Many open decks were designed for people and a railing. Their footings are the wrong size for a roof, and their posts land in the wrong place. Setting a roof post on the decking, or on a surface base that only held a railing, leaves the roof load in the joists. The honest scopes are a new footing beside the old one, a rebuilt frame, or a decision to leave the deck open and shade it with a pergola the structure can carry.
            </p>

            <figure className={styles.heroFigure}>
              <Image
                src="/images/img15.jpeg"
                alt="Open composite deck with white rail posts, black balusters, and stairs along a house wall"
                width={1600}
                height={1200}
                sizes="(max-width: 800px) 100vw, 720px"
                style={{ width: '100%', height: 'auto' }}
              />
              <figcaption>
                An open deck at the house wall. The posts in a photo like this carry the deck and the railing. A roof needs its own path to footings in the ground.
              </figcaption>
            </figure>

            <h2 id="ceiling-and-water">Drainage, materials, fans, and light</h2>
            <h3>Drainage</h3>
            <p>
              Design the water before the shingles. The roof plane, gutter, and downspout are one system with the grade at the house. Downspouts should discharge away from the foundation, the stair, and the landing. A deck under a roof still gets wind-driven rain, so the deck boards still need a fall that does not trap water against the ledger. When a patio sits under the deck, the ceiling is also a roof for that lower room. That scope is an <Link href="/services/under-deck-patios">under-deck patio</Link>, with its own drainage, not a bead of caulk on the joists.
            </p>

            <h3>Decking, framing, and roofing</h3>
            <p>
              Composite decking is still the usual walking surface under a roof in this climate. Open sides let in pollen, humidity, and wet leaves. Trex, TimberTech, and AZEK are the lines we install; the product on a given job is the one named in the written estimate. Compare them on the <Link href="/composite-decks">composite decks</Link> page and in <Link href="/trex-vs-timbertech-vs-azek">Trex vs TimberTech vs AZEK</Link>. Boards in permanent shade and boards on the open sun deck age differently. Look at samples on the house, in the shade, before the order.
            </p>
            <p>
              Framing is sized for the roof, with the joist and beam layout on the drawing. Roofing is specified to match the house when the association requires a match. The ceiling finish is a design choice and a lighting choice. A dark ceiling needs more light. A light ceiling reflects the daylight that still comes in from the open sides. Close the ceiling only after the fan boxes, heater feeds, and light locations are in.
            </p>

            <h3>Fans, heaters, and lights</h3>
            <p>
              A ceiling fan under a porch roof needs a fan-rated box, and the fan has to be listed for the exposure the inspector will see. An electric heater has to keep the clearance printed on its own listing, away from the ceiling and from anything combustible. Recessed lights, post caps, and stair lights are easier in the original frame than as a retrofit through a finished ceiling. The lighting patterns we use are on <Link href="/deck-lighting-ideas-northern-virginia">deck lighting ideas</Link>. String lights are a finish. They are not the stair lighting.
            </p>

            <h2 id="permits-and-hoa">Permits and HOA review</h2>
            <p>
              Fairfax County, Loudoun County, and Prince William County each run their own permit counter. A mailing address does not pick the office. The process, in general, is the same shape: drawings that show the roof, the tie-in, the footings, and the guards; an application to the county that has jurisdiction; review; then inspections. Fees and review times change, and this page does not publish either. Read the current county page, then put the county&apos;s number in the estimate.
            </p>
            <ul>
              <li>
                <Link href="/deck-permit-loudoun-county-virginia">Loudoun County</Link> states that all decks need a building permit and a zoning permit. Filing is through LandMARC. The county&apos;s typical deck detail is for a simple open deck. A roof or a screened porch needs its own drawings. County source:{' '}
                <ExternalLink href="https://www.loudoun.gov/1166/Decks">loudoun.gov/1166/Decks</ExternalLink>.
              </li>
              <li>
                <Link href="/deck-permit-fairfax-county-virginia">Fairfax County</Link> publishes its own triggers for attached structures, size, and height. Start with the county&apos;s{' '}
                <ExternalLink href="https://www.fairfaxcounty.gov/landdevelopment/when-permit-required">when a permit is required</ExternalLink> page, then use our Fairfax permit page for how we assemble the set.
              </li>
              <li>
                <Link href="/deck-permit-prince-william-county-virginia">Prince William County</Link> publishes its own triggers. The county&apos;s residential deck page is{' '}
                <ExternalLink href="https://www.pwcva.gov/department/building-development-division/residential-deck">pwcva.gov residential deck</ExternalLink>.
                Manassas and Manassas Park are independent cities with their own offices.
              </li>
            </ul>
            <p>
              Service-area context for the three counties is on the <Link href="/near-you/loudoun-county">Loudoun</Link>, <Link href="/near-you/fairfax-county">Fairfax</Link>, and <Link href="/near-you/prince-william-county">Prince William</Link> hubs. The shop is in Centreville: <Link href="/deck-builder-centreville-va">deck builder in Centreville</Link>.
            </p>

            <h3>What the association reviews</h3>
            <p>
              HOA architectural review is about appearance: roof shape, roofing color, posts, ceiling, railing, and sometimes the screen or the fan. It is a separate approval from the building permit. Many communities want the association package before, or at the same time as, the county set. Submit elevations, not a catalog photo of a different house. The regional overview is <Link href="/hoa-deck-rules-northern-virginia">HOA deck rules in Northern Virginia</Link>. Community pages on this site cover specific associations when we have published their process. Bring the guidelines for your community to the site visit.
            </p>

            <h2 id="cost-and-schedule">Cost drivers and schedule</h2>
            <h3>What moves the price</h3>
            <p>
              The price moves with the structure, not with a single square-foot rate for &quot;a covered deck.&quot; A pergola is a different scope from a shingled roof. A ledger at the wall is a different scope from a roof extension that opens the house roof. New footings cost more than a frame that was already designed for a roof. Gable and hip framing cost more than a single-slope shed. Ceiling, gutters, fans, heaters, screens, composite boards, railings, height, and stairs each add a line. {QUOTE_SOURCE}
            </p>
            {showRoofOnlyQuote && (
              <p>
                One line from that set, so the scale is visible: {ROOF_ONLY_QUOTE} The rest of the roofed-porch quotes, including gable and flat examples with an attached deck, are on the <Link href="/covered-deck-cost-northern-virginia">covered deck cost</Link> page. They are quoted prices for those scopes. They are not a price for a different lot.
              </p>
            )}

            <h3>Timeline</h3>
            <p>
              Design and the association packet come first when the community requires them. County review comes next, on that county&apos;s clock. Construction starts after the permit is in hand, and the written estimate states the build window for that scope. Weather, a correction letter, and a special-order roofing color move the date. We do not publish one number of weeks for every covered deck in Northern Virginia. The open-deck schedule page, <Link href="/how-long-to-build-a-deck-northern-virginia">how long it takes to build a deck</Link>, explains why permit review often outlasts the carpentry.
            </p>

            <h2 id="who-builds-it">Plan the project with Loudoun Decks</h2>
            <p>
              Bring the house elevation, a photo of the existing roof, and the HOA guidelines if you have them. We will tell you whether the right cover is a solid roof, a pergola, a screened porch, or a roof extension, and whether the deck that is there can carry it. The written estimate after the site visit is the only project price. Start at <Link href="/get-estimate">get a written estimate</Link> or <Link href="/contact">contact</Link>, or call <CallLink />.
            </p>

            <div className={blogStyles.conclusionBox}>
              <h3>Ready for a covered-deck scope?</h3>
              <p>
                Call <CallLink style={{ color: 'var(--button-color)', fontWeight: 700 }} /> or request the written estimate. The design guide is the decision. The estimate is the price.
              </p>
              <Link href="/get-estimate" className={blogStyles.ctaBtn} style={{ color: '#fff', textDecoration: 'none' }}>Get a Free Estimate</Link>
            </div>

            <h2 id="faq">Frequently asked questions</h2>
            {FAQS.map((item, index) => (
              <section key={item.q} aria-labelledby={`covered-deck-faq-${index}`}>
                <h3 id={`covered-deck-faq-${index}`}>{item.q}</h3>
                <p>{item.a}</p>
              </section>
            ))}
          </div>
        </div>
      </div>

      <ServicesHome />
      <ServiceAreasGrid />
      <RelatedGuides currentPath={PAGE_PATH} category="blog-commercial" />
    </article>
  );
}
