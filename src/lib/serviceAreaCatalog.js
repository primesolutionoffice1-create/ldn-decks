// Canonical public service area for Loudoun Decks. Virginia only.
// Counties use AdministrativeArea. Independent cities use City.
// Towns and census-designated places, including Fairfax Station, use City.
// Schema nodes are name and type only: no street address, rating, or price.

export const COVERAGE_SENTENCE = 'Serving Northern Virginia: Loudoun, Fairfax, Prince William & Stafford Counties, Arlington, Alexandria, Fairfax City, Falls Church, Manassas and Manassas Park';

export const AREAS_META_DESCRIPTION = 'Communities across Northern Virginia: Loudoun, Fairfax, Prince William, and Stafford counties, plus Arlington, Alexandria, Fairfax City, Falls Church, Manassas, and Manassas Park.';

export const SERVICE_AREA_FAQ_ANSWER = 'Loudoun Decks is based in Centreville, Virginia, and serves Loudoun County, Fairfax County, Prince William County, and Stafford County, plus Arlington, Alexandria, Fairfax City, Falls Church, Manassas, and Manassas Park. The areas page lists towns and communities inside those jurisdictions. The service area is Virginia only. A mailing address or ZIP code does not decide which office issues the building permit.';

export const SERVICE_AREA_CARD_LABEL = 'Loudoun, Fairfax, Prince William, and Stafford counties, plus Arlington, Alexandria, Fairfax City, Falls Church, Manassas, and Manassas Park.';

const RAW_SERVICE_AREAS = [
  { id: 'loudoun-county', name: 'Loudoun County', schemaName: 'Loudoun County, VA', kind: 'county', role: 'named-jurisdiction', path: '/near-you/loudoun-county', hasPage: true, inSummary: true, summaryLabel: 'Loudoun', proseName: 'Loudoun County' },
  { id: 'fairfax-county', name: 'Fairfax County', schemaName: 'Fairfax County, VA', kind: 'county', role: 'named-jurisdiction', path: '/near-you/fairfax-county', hasPage: true, inSummary: true, summaryLabel: 'Fairfax', proseName: 'Fairfax County' },
  { id: 'prince-william-county', name: 'Prince William County', schemaName: 'Prince William County, VA', kind: 'county', role: 'named-jurisdiction', path: '/near-you/prince-william-county', hasPage: true, inSummary: true, summaryLabel: 'Prince William', proseName: 'Prince William County' },
  { id: 'stafford-county', name: 'Stafford County', schemaName: 'Stafford County, VA', kind: 'county', role: 'named-jurisdiction', path: '/near-you/stafford-county', hasPage: true, inSummary: true, summaryLabel: 'Stafford', proseName: 'Stafford County' },
  { id: 'arlington-county', name: 'Arlington County', schemaName: 'Arlington County, VA', kind: 'county', role: 'named-jurisdiction', path: '/near-you/arlington-county', alsoPath: '/deck-builder-arlington-va', hasPage: true, inSummary: true, summaryLabel: 'Arlington', proseName: 'Arlington' },
  { id: 'alexandria', name: 'Alexandria', schemaName: 'Alexandria, VA', kind: 'independent-city', role: 'named-jurisdiction', path: '/deck-builder-alexandria-va', hasPage: true, inSummary: true, summaryLabel: 'Alexandria', proseName: 'Alexandria' },
  { id: 'fairfax-city', name: 'City of Fairfax', directoryName: 'Fairfax', schemaName: 'City of Fairfax, VA', kind: 'independent-city', role: 'named-jurisdiction', path: '/deck-builder-fairfax-va', hasPage: true, inSummary: true, summaryLabel: 'Fairfax City', proseName: 'Fairfax City' },
  { id: 'falls-church', name: 'Falls Church', schemaName: 'Falls Church, VA', kind: 'independent-city', role: 'named-jurisdiction', path: '/deck-builder-falls-church-va', hasPage: true, inSummary: true, summaryLabel: 'Falls Church', proseName: 'Falls Church' },
  { id: 'manassas', name: 'Manassas', schemaName: 'Manassas, VA', kind: 'independent-city', role: 'named-jurisdiction', path: '/deck-builder-manassas-va', hasPage: true, inSummary: true, summaryLabel: 'Manassas', proseName: 'Manassas' },
  { id: 'manassas-park', name: 'Manassas Park', schemaName: 'Manassas Park, VA', kind: 'independent-city', role: 'named-jurisdiction', path: null, hasPage: false, inSummary: true, summaryLabel: 'Manassas Park', proseName: 'Manassas Park' },
  { id: 'fairfax-station', name: 'Fairfax Station', schemaName: 'Fairfax Station, VA', kind: 'cdp', role: 'named-jurisdiction', path: '/deck-builder-fairfax-station-va', hasPage: true, inSummary: false, parent: 'Fairfax County' },

  { id: 'centreville', name: 'Centreville', schemaName: 'Centreville, VA', kind: 'cdp', role: 'community', path: '/deck-builder-centreville-va', hasPage: true, parent: 'Fairfax County' },
  { id: 'chantilly', name: 'Chantilly', schemaName: 'Chantilly, VA', kind: 'cdp', role: 'community', path: '/deck-builder-chantilly-va', hasPage: true, parent: 'Fairfax County' },
  { id: 'vienna', name: 'Vienna', schemaName: 'Vienna, VA', kind: 'town', role: 'community', path: '/deck-builder-vienna-va', hasPage: true, parent: 'Fairfax County' },
  { id: 'reston', name: 'Reston', schemaName: 'Reston, VA', kind: 'cdp', role: 'community', path: '/deck-builder-reston-va', hasPage: true, parent: 'Fairfax County' },
  { id: 'herndon', name: 'Herndon', schemaName: 'Herndon, VA', kind: 'town', role: 'community', path: '/deck-builder-herndon-va', hasPage: true, parent: 'Fairfax County' },
  { id: 'mclean', name: 'McLean', schemaName: 'McLean, VA', kind: 'cdp', role: 'community', path: '/deck-builder-mclean-va', hasPage: true, parent: 'Fairfax County' },
  { id: 'burke', name: 'Burke', schemaName: 'Burke, VA', kind: 'cdp', role: 'community', path: '/deck-builder-burke-va', hasPage: true, parent: 'Fairfax County' },
  { id: 'springfield', name: 'Springfield', schemaName: 'Springfield, VA', kind: 'cdp', role: 'community', path: '/deck-builder-springfield-va', hasPage: true, parent: 'Fairfax County' },
  { id: 'great-falls', name: 'Great Falls', schemaName: 'Great Falls, VA', kind: 'cdp', role: 'community', path: '/deck-builder-great-falls-va', hasPage: true, parent: 'Fairfax County' },
  { id: 'oakton', name: 'Oakton', schemaName: 'Oakton, VA', kind: 'cdp', role: 'community', path: '/deck-builder-oakton-va', hasPage: true, parent: 'Fairfax County' },
  { id: 'lorton', name: 'Lorton', schemaName: 'Lorton, VA', kind: 'cdp', role: 'community', path: '/deck-builder-lorton-va', hasPage: true, parent: 'Fairfax County' },
  { id: 'tysons', name: 'Tysons', schemaName: 'Tysons, VA', kind: 'cdp', role: 'community', path: '/deck-builder-tysons-va', hasPage: true, parent: 'Fairfax County' },
  { id: 'annandale', name: 'Annandale', schemaName: 'Annandale, VA', kind: 'cdp', role: 'community', path: null, hasPage: false, parent: 'Fairfax County' },
  { id: 'west-springfield', name: 'West Springfield', schemaName: 'West Springfield, VA', kind: 'cdp', role: 'community', path: null, hasPage: false, parent: 'Fairfax County' },
  { id: 'mount-vernon', name: 'Mount Vernon', schemaName: 'Mount Vernon, VA', kind: 'cdp', role: 'community', path: null, hasPage: false, parent: 'Fairfax County' },
  { id: 'clifton', name: 'Clifton', schemaName: 'Clifton, VA', kind: 'town', role: 'community', path: null, hasPage: false, parent: 'Fairfax County' },

  { id: 'ashburn', name: 'Ashburn', schemaName: 'Ashburn, VA', kind: 'cdp', role: 'community', path: '/deck-builder-ashburn-va', hasPage: true, parent: 'Loudoun County' },
  { id: 'ashburn-farm', name: 'Ashburn Farm', schemaName: 'Ashburn Farm, VA', kind: 'cdp', role: 'community', path: '/blog/deck-builder-ashburn-farm-va', hasPage: true, parent: 'Loudoun County' },
  { id: 'leesburg', name: 'Leesburg', schemaName: 'Leesburg, VA', kind: 'town', role: 'community', path: '/deck-builder-leesburg-va', hasPage: true, parent: 'Loudoun County' },
  { id: 'sterling', name: 'Sterling', schemaName: 'Sterling, VA', kind: 'cdp', role: 'community', path: '/deck-builder-sterling-va', hasPage: true, parent: 'Loudoun County' },
  { id: 'south-riding', name: 'South Riding', schemaName: 'South Riding, VA', kind: 'cdp', role: 'community', path: '/deck-builder-south-riding-va', hasPage: true, parent: 'Loudoun County' },
  { id: 'aldie', name: 'Aldie', schemaName: 'Aldie, VA', kind: 'cdp', role: 'community', path: '/deck-builder-aldie-va', hasPage: true, parent: 'Loudoun County' },
  { id: 'purcellville', name: 'Purcellville', schemaName: 'Purcellville, VA', kind: 'town', role: 'community', path: '/deck-builder-purcellville-va', hasPage: true, parent: 'Loudoun County' },
  { id: 'brambleton', name: 'Brambleton', schemaName: 'Brambleton, VA', kind: 'cdp', role: 'community', path: '/deck-builder-brambleton-va', hasPage: true, parent: 'Loudoun County' },
  { id: 'broadlands', name: 'Broadlands', schemaName: 'Broadlands, VA', kind: 'cdp', role: 'community', path: '/deck-builder-broadlands-va', hasPage: true, parent: 'Loudoun County' },
  { id: 'cascades', name: 'Cascades', schemaName: 'Cascades, VA', kind: 'cdp', role: 'community', path: '/deck-builder-cascades-va', hasPage: true, parent: 'Loudoun County' },
  { id: 'lansdowne', name: 'Lansdowne', schemaName: 'Lansdowne, VA', kind: 'cdp', role: 'community', path: '/deck-builder-lansdowne-va', hasPage: true, parent: 'Loudoun County' },
  { id: 'one-loudoun', name: 'One Loudoun', schemaName: 'One Loudoun, VA', kind: 'cdp', role: 'community', path: '/deck-builder-one-loudoun-va', hasPage: true, parent: 'Loudoun County' },
  { id: 'middleburg', name: 'Middleburg', schemaName: 'Middleburg, VA', kind: 'town', role: 'community', path: null, hasPage: false, parent: 'Loudoun County' },
  { id: 'hamilton', name: 'Hamilton', schemaName: 'Hamilton, VA', kind: 'town', role: 'community', path: null, hasPage: false, parent: 'Loudoun County' },
  { id: 'lovettsville', name: 'Lovettsville', schemaName: 'Lovettsville, VA', kind: 'town', role: 'community', path: null, hasPage: false, parent: 'Loudoun County' },
  { id: 'round-hill', name: 'Round Hill', schemaName: 'Round Hill, VA', kind: 'town', role: 'community', path: null, hasPage: false, parent: 'Loudoun County' },

  { id: 'gainesville', name: 'Gainesville', schemaName: 'Gainesville, VA', kind: 'cdp', role: 'community', path: '/deck-builder-gainesville-va', hasPage: true, parent: 'Prince William County' },
  { id: 'haymarket', name: 'Haymarket', schemaName: 'Haymarket, VA', kind: 'town', role: 'community', path: '/deck-builder-haymarket-va', hasPage: true, parent: 'Prince William County' },
  { id: 'woodbridge', name: 'Woodbridge', schemaName: 'Woodbridge, VA', kind: 'cdp', role: 'community', path: '/deck-builder-woodbridge-va', hasPage: true, parent: 'Prince William County' },
  { id: 'bristow', name: 'Bristow', schemaName: 'Bristow, VA', kind: 'cdp', role: 'community', path: '/deck-builder-bristow-va', hasPage: true, parent: 'Prince William County' },
  { id: 'dumfries', name: 'Dumfries', schemaName: 'Dumfries, VA', kind: 'town', role: 'community', path: null, hasPage: false, parent: 'Prince William County' },
  { id: 'dale-city', name: 'Dale City', schemaName: 'Dale City, VA', kind: 'cdp', role: 'community', path: null, hasPage: false, parent: 'Prince William County' },
  { id: 'lake-ridge', name: 'Lake Ridge', schemaName: 'Lake Ridge, VA', kind: 'cdp', role: 'community', path: null, hasPage: false, parent: 'Prince William County' },
  { id: 'occoquan', name: 'Occoquan', schemaName: 'Occoquan, VA', kind: 'town', role: 'community', path: null, hasPage: false, parent: 'Prince William County' },

  { id: 'stafford', name: 'Stafford', schemaName: 'Stafford, VA', kind: 'cdp', role: 'community', path: '/deck-builder-stafford-va', hasPage: true, parent: 'Stafford County' },
  { id: 'falmouth', name: 'Falmouth', schemaName: 'Falmouth, VA', kind: 'cdp', role: 'community', path: null, hasPage: false, parent: 'Stafford County' },
  { id: 'garrisonville', name: 'Garrisonville', schemaName: 'Garrisonville, VA', kind: 'cdp', role: 'community', path: null, hasPage: false, parent: 'Stafford County' },
  { id: 'aquia-harbour', name: 'Aquia Harbour', schemaName: 'Aquia Harbour, VA', kind: 'cdp', role: 'community', path: null, hasPage: false, parent: 'Stafford County' },

  {
    id: 'northern-virginia',
    name: 'Northern Virginia (region)',
    kind: 'region',
    role: 'region',
    paths: ['/deck-builder-northern-virginia', '/near-you', '/areas-we-serve'],
    hasPage: true,
    covers: [
      'loudoun-county',
      'fairfax-county',
      'prince-william-county',
      'stafford-county',
      'arlington-county',
      'alexandria',
      'fairfax-city',
      'falls-church',
      'manassas',
      'manassas-park',
    ],
  },
];

function schemaTypeFor(kind) {
  if (kind === 'region') return null;
  if (kind === 'county') return 'AdministrativeArea';
  return 'City';
}

export const SERVICE_AREAS = RAW_SERVICE_AREAS.map((area) => ({
  ...area,
  schemaType: schemaTypeFor(area.kind),
  directoryName: area.directoryName || area.name,
}));

export const SERVICE_AREA_COUNTY_SLUGS = SERVICE_AREAS
  .filter((area) => area.kind === 'county')
  .map((area) => area.id);

const ids = new Set();
for (const area of SERVICE_AREAS) {
  if (ids.has(area.id)) throw new Error(`Duplicate service area id ${area.id}`);
  ids.add(area.id);
  if (area.kind === 'region') {
    if (!Array.isArray(area.paths) || area.paths.length !== 3 || !Array.isArray(area.covers) || area.covers.length !== 10) {
      throw new Error('Northern Virginia region must map 3 pages and cover 10 top-level areas');
    }
    continue;
  }
  if (area.schemaType !== 'AdministrativeArea' && area.schemaType !== 'City') {
    throw new Error(`Unsupported schema type for ${area.id}`);
  }
  if (area.kind === 'county' && area.schemaType !== 'AdministrativeArea') {
    throw new Error(`${area.id} must use AdministrativeArea`);
  }
  if (area.kind === 'independent-city' && area.schemaType !== 'City') {
    throw new Error(`${area.id} must use City`);
  }
  if ((area.kind === 'town' || area.kind === 'cdp') && area.schemaType !== 'City') {
    throw new Error(`${area.id} must use City`);
  }
  if (area.hasPage !== Boolean(area.path)) {
    throw new Error(`${area.id} hasPage does not match its path`);
  }
  if (area.inSummary && !COVERAGE_SENTENCE.includes(area.summaryLabel)) {
    throw new Error(`Coverage sentence dropped ${area.summaryLabel}`);
  }
}

const namedJurisdictionCount = SERVICE_AREAS.filter((area) => area.role === 'named-jurisdiction').length;
if (namedJurisdictionCount !== 11) {
  throw new Error(`Expected 11 named jurisdictions, found ${namedJurisdictionCount}`);
}
if (SERVICE_AREAS.some((area) => /maryland|washington|district of columbia|\bDC\b/i.test(`${area.name} ${area.schemaName}`))) {
  throw new Error('Service area catalog includes a place outside Virginia');
}

export function formatServiceArea(areas = SERVICE_AREAS.filter((area) => area.inSummary)) {
  const names = areas.map((area) => area.proseName || area.name);
  if (names.length <= 1) return names.join('');
  return `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`;
}

const TOP_LEVEL_COUNTY_IDS = [
  'loudoun-county',
  'fairfax-county',
  'prince-william-county',
  'stafford-county',
  'arlington-county',
];

const TOP_LEVEL_CITY_IDS = [
  'alexandria',
  'fairfax-city',
  'falls-church',
  'manassas',
  'manassas-park',
];

const regionEntry = SERVICE_AREAS.find((area) => area.id === 'northern-virginia');
const coveredTopLevel = [...TOP_LEVEL_COUNTY_IDS, ...TOP_LEVEL_CITY_IDS];
if (!regionEntry || regionEntry.covers.join() !== coveredTopLevel.join()) {
  throw new Error('Northern Virginia region must cover the 10 top-level areas');
}

function placeNode(area, county) {
  const node = {
    '@type': 'City',
    name: area.schemaName,
  };
  if (county) {
    node.containedInPlace = {
      '@type': 'AdministrativeArea',
      name: county.schemaName,
    };
  }
  return node;
}

export function areaServedSchema(areas = SERVICE_AREAS) {
  const byId = new Map(areas.map((area) => [area.id, area]));
  const counties = TOP_LEVEL_COUNTY_IDS.map((id) => byId.get(id));
  const cities = TOP_LEVEL_CITY_IDS.map((id) => byId.get(id));
  if (counties.some((area) => !area) || cities.some((area) => !area)) {
    throw new Error('areaServed is missing a top-level county or independent city');
  }

  const nestedIds = new Set();
  const nodes = counties.map((county) => {
    const containsPlace = areas
      .filter((area) => area.kind !== 'region' && area.parent === county.name)
      .map((area) => {
        nestedIds.add(area.id);
        return placeNode(area, county);
      });
    const node = {
      '@type': 'AdministrativeArea',
      name: county.schemaName,
    };
    if (containsPlace.length) node.containsPlace = containsPlace;
    return node;
  });

  for (const city of cities) {
    nodes.push(placeNode(city));
  }

  const fairfax = nodes.find((area) => area.name === 'Fairfax County, VA');
  const stafford = nodes.find((area) => area.name === 'Stafford County, VA');
  if (!stafford || stafford['@type'] !== 'AdministrativeArea') {
    throw new Error('Stafford County, VA must stay a top-level AdministrativeArea');
  }
  if (!fairfax?.containsPlace?.some((place) => place.name === 'Fairfax Station, VA' && place.containedInPlace?.name === 'Fairfax County, VA')) {
    throw new Error('Fairfax Station must be nested under Fairfax County');
  }
  const loudoun = nodes.find((area) => area.name === 'Loudoun County, VA');
  if (!loudoun?.containsPlace?.some((place) => place.name === 'Ashburn Farm, VA' && place.containedInPlace?.name === 'Loudoun County, VA')) {
    throw new Error('Ashburn Farm must be nested under Loudoun County');
  }
  if (JSON.stringify(nodes).includes('Northern Virginia')) {
    throw new Error('Northern Virginia (region) must stay out of areaServed');
  }
  if (nodes.length < 7 || nodes.length > 10) {
    throw new Error(`areaServed must have 7 to 10 top-level entries, found ${nodes.length}`);
  }
  const unnested = areas.filter((area) => area.parent && !nestedIds.has(area.id));
  if (unnested.length) {
    throw new Error(`Towns missing from containsPlace: ${unnested.map((area) => area.name).join(', ')}`);
  }
  return nodes;
}

export function isCatalogDirectoryName(name) {
  return SERVICE_AREAS.some((area) => area.directoryName === name || area.name === name);
}

export function serviceAreaForPath(pathname) {
  const path = String(pathname || '').replace(/\/$/, '') || '/';
  return SERVICE_AREAS.find((area) => {
    const paths = [area.path, area.alsoPath, ...(area.paths || [])].filter(Boolean);
    return paths.includes(path);
  }) || null;
}
