// Competing local-service copies for the 14 deck-builder pages from PR #275.
// Composite city URLs consolidate to that city's deck-builder page.
// Deck-repair city URLs consolidate to the deck-repair service page.
// Screened-porch city URLs consolidate to the county or regional porch page
// that matches the search intent. Stafford is omitted: it is not in the
// local-service target counties, so those three city URLs are not generated.

export const CONSOLIDATED_CITY_SLUGS = [
  'sterling',
  'centreville',
  'lansdowne',
  'broadlands',
  'cascades',
  'one-loudoun',
  'great-falls',
  'oakton',
  'falls-church',
  'haymarket',
  'springfield',
  'lorton',
  'bristow',
];

export const COMPETING_CITY_SERVICE_PREFIXES = [
  'composite-decks',
  'deck-repair',
  'screened-porches',
];

export const DECK_REPAIR_DESTINATION = '/services/deck-repair';

const FAIRFAX_PORCH = '/screened-porch-contractor-fairfax-county';
const LOUDOUN_PORCH = '/screened-porch-contractor-loudoun-county';
const REGIONAL_PORCH = '/screened-porch-builder-northern-virginia';

const SCREENED_PORCH_DESTINATION = {
  centreville: FAIRFAX_PORCH,
  oakton: FAIRFAX_PORCH,
  springfield: FAIRFAX_PORCH,
  lorton: FAIRFAX_PORCH,
  'great-falls': FAIRFAX_PORCH,
  'falls-church': FAIRFAX_PORCH,
  sterling: LOUDOUN_PORCH,
  lansdowne: LOUDOUN_PORCH,
  broadlands: LOUDOUN_PORCH,
  cascades: LOUDOUN_PORCH,
  'one-loudoun': LOUDOUN_PORCH,
  haymarket: REGIONAL_PORCH,
  bristow: REGIONAL_PORCH,
};

const PORCH_LINK_LABEL = {
  [FAIRFAX_PORCH]: 'Screened porch contractor in Fairfax County',
  [LOUDOUN_PORCH]: 'Screened porch contractor in Loudoun County',
  [REGIONAL_PORCH]: 'Screened porch builder in Northern Virginia',
};

const slugSet = new Set(CONSOLIDATED_CITY_SLUGS);
const prefixSet = new Set(COMPETING_CITY_SERVICE_PREFIXES);

export function deckBuilderPath(citySlug) {
  return `/deck-builder-${citySlug}-va`;
}

export function isCompetingCityServicePath(prefix, citySlug) {
  return prefixSet.has(prefix) && slugSet.has(citySlug);
}

export function competingCityServiceDestination(prefix, citySlug) {
  if (!isCompetingCityServicePath(prefix, citySlug)) return null;
  if (prefix === 'composite-decks') return deckBuilderPath(citySlug);
  if (prefix === 'deck-repair') return DECK_REPAIR_DESTINATION;
  if (prefix === 'screened-porches') return SCREENED_PORCH_DESTINATION[citySlug] || null;
  return null;
}

export function competingCityServiceLinkLabel(prefix, citySlug, cityName) {
  const destination = competingCityServiceDestination(prefix, citySlug);
  if (!destination) return null;
  if (prefix === 'composite-decks') return `Deck builder in ${cityName}`;
  if (prefix === 'deck-repair') return 'Deck repair';
  return PORCH_LINK_LABEL[destination] || null;
}

export function competingCityServiceRedirects() {
  return CONSOLIDATED_CITY_SLUGS.flatMap((citySlug) =>
    COMPETING_CITY_SERVICE_PREFIXES.map((prefix) => ({
      source: `/${prefix}/${citySlug}`,
      destination: competingCityServiceDestination(prefix, citySlug),
      permanent: true,
    }))
  );
}
