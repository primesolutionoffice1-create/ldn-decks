import CountyServiceHub from '@/components/CountyServiceHub';
import { PARTNER_SENTENCE } from '@/lib/partnerBrands';
import { buildMetadata } from '@/lib/seo';

const path = '/deck-resurfacing-loudoun-county';
const description = 'Deck resurfacing in Loudoun County after a frame inspection. Written estimate only. Call (571) 655-7207.';

export const metadata = buildMetadata({
  path,
  title: 'Deck Resurfacing in Loudoun County, VA | Loudoun Decks',
  description,
});

export default function Page() {
  return (
    <CountyServiceHub
      path={path}
      name="Deck Resurfacing in Loudoun County, VA | Loudoun Decks"
      description={description}
      h1="Deck Resurfacing in Loudoun County, VA"
      serviceName="Deck Resurfacing in Loudoun County"
      serviceType="Deck resurfacing"
      category="Deck Resurfacing"
      countyName="Loudoun County"
      countySlug="loudoun-county"
      areaServedName="Loudoun County, VA"
      question="Who resurfaces decks in Loudoun County?"
      answer={`Loudoun Decks resurfaces decks in Loudoun County, including Ashburn, Leesburg, Sterling, Cascades, Brambleton, and South Riding, when the frame passes inspection. ${PARTNER_SENTENCE} We inspect the frame first and price each project in a written estimate. Call (571) 655-7207 or request a written estimate.`}
      localParagraphs={[
        'Resurfacing replaces the boards and railings on a frame that is sound. Aging decks in Sterling, Cascades, Ashburn, and Leesburg are candidates only after posts, beams, joists, the ledger, and the footings are inspected. A failed frame is a replacement, not a resurface.',
        'Loudoun Decks prices each Loudoun County resurfacing project in a written estimate after the frame inspection. Size, stairs, railings, and any needed repairs change the scope.',
      ]}
      permitHref="/deck-permit-loudoun-county-virginia"
      permitLabel="Loudoun County permit guide"
      serviceCityLinks={[
        { href: '/deck-builder-ashburn-va', label: 'Ashburn deck builder' },
        { href: '/deck-builder-leesburg-va', label: 'Leesburg deck builder' },
        { href: '/deck-builder-sterling-va', label: 'Sterling deck builder' },
        { href: '/deck-builder-brambleton-va', label: 'Brambleton deck builder' },
        { href: '/composite-decks/ashburn', label: 'Composite decks in Ashburn' },
        { href: '/composite-decks/leesburg', label: 'Composite decks in Leesburg' },
      ]}
      relatedLinks={[
        { href: '/services/deck-resurfacing', label: 'Deck resurfacing in Northern Virginia' },
        { href: '/deck-resurfacing-northern-virginia', label: 'Resurfacing counties and cities' },
        { href: '/deck-resurfacing-vs-replacement', label: 'Resurfacing vs replacement' },
        { href: '/near-you/loudoun-county', label: 'Deck builder in Loudoun County' },
        { href: '/deck-resurfacing-fairfax-county', label: 'Deck resurfacing in Fairfax County' },
        { href: '/deck-resurfacing-prince-william-county', label: 'Deck resurfacing in Prince William County' },
        { href: '/patio-contractor-loudoun-county', label: 'Patio contractor in Loudoun County' },
        { href: '/screened-porch-contractor-loudoun-county', label: 'Screened porch contractor in Loudoun County' },
      ]}
      dateModified="2026-11-17"
      faqs={[
        {
          q: 'Who does deck resurfacing in Loudoun County?',
          a: 'Loudoun Decks resurfaces decks in Loudoun County, including Ashburn, Leesburg, Sterling, Cascades, and Brambleton, after a frame inspection. We install Trex and TimberTech decking and work with both as partner brands. Call (571) 655-7207 or request a written estimate.',
        },
        {
          q: 'Who offers deck resurfacing near me in Loudoun County?',
          a: 'Loudoun Decks serves Loudoun County from Centreville, VA. Resurfacing near you starts with a frame inspection, not a board order. Call (571) 655-7207 to schedule the written estimate.',
        },
        {
          q: 'How much does deck resurfacing cost in Loudoun County?',
          a: 'Resurfacing cost depends on the deck size, the boards and railings you choose, the stairs, and what the frame inspection finds. Loudoun Decks prices each Loudoun County project in a written estimate after that inspection. Call (571) 655-7207 to request one.',
        },
        {
          q: 'Can every Loudoun County deck be resurfaced?',
          a: 'No. Resurfacing requires a sound frame. If posts, beams, joists, the ledger, or the footings fail inspection, the project is a replacement. The Loudoun County permit guide covers structural changes. The written estimate names the product line, the county permit, and the HOA review.',
        },
      ]}
    />
  );
}
