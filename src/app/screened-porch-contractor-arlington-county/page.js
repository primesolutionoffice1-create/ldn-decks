import CountyServiceHub from '@/components/CountyServiceHub';
import { PARTNER_SENTENCE } from '@/lib/partnerBrands';
import { PORCH_QUOTED } from '@/lib/quotedPrices';
import { buildMetadata } from '@/lib/seo';

const path = '/screened-porch-contractor-arlington-county';
const title = 'Screened Porch Contractor in Arlington VA | Loudoun Decks';
const description = 'Screened porch and 3-season room builder in Arlington, VA. Class A contractor, DPOR #2705191673. Call (571) 655-7207 or request a written estimate.';
const h1 = 'Screened Porch & 3-Season Room Builder in Arlington, VA';

const metadataBase = buildMetadata({
  path,
  title,
  description,
});

export const metadata = {
  ...metadataBase,
  title,
  description,
  openGraph: {
    ...metadataBase.openGraph,
    title,
    description,
  },
  twitter: {
    ...metadataBase.twitter,
    title,
    description,
  },
};

export default function Page() {
  return (
    <CountyServiceHub
      path={path}
      name={h1}
      description={description}
      h1={h1}
      serviceName="Screened porch and 3-season room builder in Arlington County"
      serviceType="Screened porch and 3-season room construction"
      category="Screened Porch Construction"
      countyName="Arlington County"
      countySlug="arlington-county"
      areaServedName="Arlington County, VA"
      question="Who builds screened porches and 3-season rooms in Arlington, VA?"
      answer={`Loudoun Decks builds screened porches and 3-season rooms for Arlington County, including Arlington, Rosslyn, Ballston, Clarendon, Crystal City, and Shirlington. A screened porch uses mesh and a roof. A 3-season room uses a roofed structure and adds enclosure panels. Alexandria, Falls Church, and McLean are nearby and have their own pages. Alexandria and Falls Church use their own permit offices. McLean is in Fairfax County. ${PARTNER_SENTENCE} Owner Nicolae Zugrav has 15 years of experience, and the team has 40+ years combined. Call (571) 655-7207 or request a written estimate.`}
      priceParagraphs={[PORCH_QUOTED]}
      localParagraphs={[
        'Loudoun Decks was founded in 2022. Nicolae Zugrav is the owner and lead contractor. The company is a Virginia Class A contractor. Project agreements use written workmanship warranty terms. A screened porch in Arlington County is planned as a roofed, screened outdoor room, often with an attached deck. The written estimate is the project price.',
      ]}
      sections={[
        {
          heading: '3-season rooms in Arlington County',
          paragraphs: [
            'A 3-season room on an Arlington County parcel is planned as a roofed porch with enclosure panels, often with an attached deck. The written estimate names the enclosure, the roof, and the deck boards. The Northern Virginia 3-season room page explains how that enclosure differs from mesh screening. This page does not add a permit timeline, because the homepage permit table has no Arlington County row.',
          ],
        },
        {
          heading: 'Screened porch builder in Arlington County',
          paragraphs: [
            'Loudoun Decks builds screened porches for Arlington County parcels, including Arlington, Rosslyn, Ballston, Clarendon, Crystal City, and Shirlington. The same crew plans the roof, the screen enclosure, and any attached deck in one written scope. Nearby cities are not folded into this page: Alexandria and Falls Church use their own permit offices, and McLean is in Fairfax County.',
            `${PARTNER_SENTENCE} When the porch includes deck boards, the written estimate names the Trex or TimberTech line. Screening, roof shape, and framing details are named in that same estimate rather than assumed from a catalog.`,
          ],
        },
        {
          heading: 'Arlington County permits',
          paragraphs: [
            'An Arlington County parcel is reviewed by Arlington County. The City of Alexandria and the City of Falls Church run their own permit offices. McLean uses the Fairfax County path. The Arlington County permit guide says an attached deck, or a freestanding deck 30 inches or more above grade, needs an Arlington County building permit. A screened porch built on that kind of structure follows the same county path.',
            'Some neighborhoods can also need historic-district review. The permit guide names Lyon Park, Maywood, and Westover as areas to check when the porch would be visible from the street. Confirm the parcel, the zoning district, and any historic overlay before the footprint is drawn. The guide covers the portal, drawings, and inspection sequence.',
          ],
        },
        {
          heading: 'Lots and association review',
          paragraphs: [
            'Arlington setbacks vary by zoning district and lot. Older neighborhoods can have tighter setbacks than many Loudoun or Fairfax lots, so the plat and zoning district have to be checked before the porch size is final. A smaller urban lot can also change stair placement, roof drainage, and how the porch meets the house.',
            'HOA or civic-association review, when the property has one, is separate from the county permit. The written estimate names the product line, the county permit, and the HOA review. Color, screening, and roof shape are the items those reviews usually ask to see.',
          ],
        },
        {
          heading: 'Materials',
          paragraphs: [
            'Deck boards on a porch project are specified from the Trex and TimberTech lines Loudoun Decks is certified to plan. The roof, posts, and screen system are part of the same structural scope. Options that showed up in recent Northern Virginia porch quotes, including EZE-Breeze on one screened porch, are listed only when they are in that project’s written estimate.',
            'Loudoun Decks was founded in 2022 by Nicolae Zugrav, who has 15 years of deck-building experience. The crew adds 40+ years of combined experience. The company is a Class A contractor, and project agreements use written workmanship warranty terms.',
          ],
        },
      ]}
      permitHref="/deck-permit-arlington-county-virginia"
      permitLabel="Arlington County permit guide"
      serviceCityLinks={[
        { href: '/deck-builder-arlington-va', label: 'Deck builder in Arlington' },
        { href: '/screened-porches/alexandria', label: 'Screened porches in Alexandria' },
        { href: '/screened-porch-contractor-fairfax-county', label: 'Screened porch contractor in Fairfax County' },
        { href: '/screened-porches/mclean', label: 'Screened porches in McLean' },
      ]}
      relatedLinks={[
        { href: '/screened-porch-builder-northern-virginia', label: 'Screened porch builder in Northern Virginia' },
        { href: '/three-season-room-northern-virginia', label: '3-season rooms in Northern Virginia' },
        { href: '/services/porches', label: 'Porch services' },
        { href: '/get-estimate', label: 'Request a written estimate' },
        { href: '/near-you/arlington-county', label: 'Deck builder in Arlington County' },
        { href: '/screened-porch-cost-northern-virginia', label: 'Screened porch cost in Northern Virginia' },
        { href: '/covered-deck-builder-northern-virginia', label: 'Covered deck builder in Northern Virginia' },
        { href: '/covered-deck-cost-northern-virginia', label: 'Covered deck cost in Northern Virginia' },
        { href: '/deck-permit-arlington-county-virginia', label: 'Arlington County permit guide' },
        { href: '/screened-porch-contractor-fairfax-county', label: 'Screened porch contractor in Fairfax County' },
      ]}
      relatedServices={[
        'https://ldndecks.com/screened-porch-builder-northern-virginia',
        'https://ldndecks.com/services/porches',
        'https://ldndecks.com/covered-deck-builder-northern-virginia',
      ]}
      dateModified="2026-11-29"
      faqs={[
        {
          q: 'Who is a screened porch contractor in Arlington VA?',
          a: 'Loudoun Decks is a screened porch contractor for Arlington County, including Arlington, Rosslyn, Ballston, Clarendon, Crystal City, and Shirlington. The company was founded in 2022. Owner Nicolae Zugrav has 15 years of experience, and the team has 40+ years combined. Loudoun Decks is a Class A contractor. Call (571) 655-7207 or request a written estimate.',
        },
        {
          q: 'Who is a screened porch builder in Arlington County?',
          a: 'Loudoun Decks builds screened porches in Arlington County from its Centreville office. The builder page for Northern Virginia and this Arlington County page describe the same company. Alexandria and Falls Church use their own permit offices. McLean is in Fairfax County and is not treated as an Arlington County parcel.',
        },
        {
          q: 'Which office permits a screened porch in Arlington County?',
          a: 'An Arlington County parcel is permitted by Arlington County. The permit guide says an attached deck, or a freestanding deck 30 inches or more above grade, needs a county building permit. A screened porch on that structure uses the same path. Alexandria and Falls Church have their own offices. Some neighborhoods, including Lyon Park, Maywood, and Westover, can also need historic-district review.',
        },
        {
          q: 'How do Arlington lots and HOAs affect a screened porch?',
          a: 'Setbacks vary by zoning district and lot. Older Arlington neighborhoods can be tighter than many Loudoun or Fairfax lots, so the plat has to be checked before the footprint is final. HOA or civic-association review, when it applies, is separate from the county permit. The written estimate names the product line, the county permit, and that review.',
        },
        {
          q: 'What materials are used on an Arlington screened porch?',
          a: 'Loudoun Decks is a Virginia Class A contractor (#2705191673), BBB A+ Accredited, and backs projects with a 5-Year Workmanship Warranty. Deck boards, when the porch includes a deck, are named from those lines in the written estimate. The roof, posts, and screen system are specified in the same scope. A product option is included only when that estimate lists it.',
        },
        {
          q: 'What license and warranty apply?',
          a: 'Loudoun Decks is a Virginia Class A contractor, founded in 2022. Nicolae Zugrav has 15 years of experience, and the team has 40+ years combined. Project agreements use written workmanship warranty terms. Those terms are in the agreement, not in a separate advertised year count on this page.',
        },
        {
          q: 'How much does a screened porch cost in Arlington County?',
          a: 'Loudoun Decks 2026 quoted prices: a roofed or screened porch with an attached open deck (120–236 sq ft of deck) was about $77,000–$112,500 in recent quotes. Those figures are Northern Virginia quotes, not an Arlington-only rate and not a guarantee. The written estimate is the only project price.',
        },
      ]}
    />
  );
}
