// One canonical URL per city for the 14 deck-builder pages from PR #275.
// Competing copies use the slugs generated from src/data/cityData.js.
// Stafford is omitted: it is not in the local-service target counties, so
// /composite-decks/stafford, /deck-repair/stafford, and
// /screened-porches/stafford are not generated. Cascades, Broadlands,
// Lansdowne, and One Loudoun keep their own deck-builder URLs.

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

const slugSet = new Set(CONSOLIDATED_CITY_SLUGS);
const prefixSet = new Set(COMPETING_CITY_SERVICE_PREFIXES);

export function deckBuilderPath(citySlug) {
  return `/deck-builder-${citySlug}-va`;
}

export function isCompetingCityServicePath(prefix, citySlug) {
  return prefixSet.has(prefix) && slugSet.has(citySlug);
}

export function competingCityServiceRedirects() {
  return CONSOLIDATED_CITY_SLUGS.flatMap((citySlug) =>
    COMPETING_CITY_SERVICE_PREFIXES.map((prefix) => ({
      source: `/${prefix}/${citySlug}`,
      destination: deckBuilderPath(citySlug),
      permanent: true,
    }))
  );
}
