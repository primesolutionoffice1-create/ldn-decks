import { createHash } from 'node:crypto';

// Public page summaries only. Never import Obsidian, CRM, env or private memory.
// Seed is deliberately narrow; expanding this manifest requires content review.
export const COMPANY = 'ldn';
export const DOMAIN = 'ldndecks.com';
export const PUBLIC_SUMMARIES = [
  {
    "path": "/deck-builder-northern-virginia",
    "title": "Deck Builder in Northern Virginia",
    "text": "Custom decks, permits, HOA support and local service areas."
  },
  {
    "path": "/trex-vs-timbertech-vs-azek",
    "title": "Trex vs TimberTech vs AZEK",
    "text": "Side-by-side brand comparison for Virginia climate."
  },
  {
    "path": "/deck-permit-loudoun-county-virginia",
    "title": "Deck Permits in Loudoun County",
    "text": "Permit requirements, review steps and inspection context for Loudoun homeowners."
  },
  {
    "path": "/deck-permit-fairfax-county-virginia",
    "title": "Deck Permits in Fairfax County",
    "text": "Requirements, timeline, fees, and inspection process."
  },
  {
    "path": "/covered-deck-builder-northern-virginia",
    "title": "Covered Deck Builder",
    "text": "Covered deck planning, outdoor living upgrades and shade structure decisions."
  },
  {
    "path": "/deck-resurfacing-vs-replacement",
    "title": "Deck Resurfacing vs Replacement",
    "text": "How to decide between resurfacing, structural repair and full replacement."
  }
];
export function publicDocuments() {
  return PUBLIC_SUMMARIES.map(({path,title,text}) => ({
    company: COMPANY, url: `https://${DOMAIN}${path}`, title, text,
    visibility: 'public', source: 'src/components/RelatedGuides.jsx',
    sourceHash: createHash('sha256').update(JSON.stringify({path,title,text})).digest('hex'),
  }));
}
const tokens = value => [...new Set(value.toLowerCase().match(/[a-z0-9]+/g) || [])]
  .filter(value => value.length > 2 && !['the','and','for','with','how','does'].includes(value));
export function searchPublic(query, limit = 5) {
  if (typeof query !== 'string' || query.length > 240 || /[\x00-\x1f\x7f]/.test(query)) {
    throw new TypeError('Query must be plain text of at most 240 characters.');
  }
  const terms = tokens(query);
  if (!terms.length) return [];
  const boundedLimit = Number.isInteger(limit) ? Math.max(1, Math.min(10, limit)) : 5;
  return publicDocuments().map(doc => {
    const title = tokens(doc.title), body = tokens(doc.text);
    const score = terms.reduce((n,t) => n + (title.includes(t) ? 3 : 0) + (body.includes(t) ? 1 : 0), 0);
    return {...doc, score};
  }).filter(doc => doc.score > 0).sort((a,b) => b.score-a.score || a.url.localeCompare(b.url)).slice(0,boundedLimit);
}
const markdownText = value => value.replace(/[\[\]<>`]/g, '').replace(/[\r\n]+/g, ' ');
export function searchMarkdown(query) {
  const results = searchPublic(query);
  return '# Loudoun Decks public search\n\n' + (results.length ? results.map(doc =>
    `## ${markdownText(doc.title)}\nSource: ${doc.url}\nContent hash: ${doc.sourceHash}\n\n${markdownText(doc.text)}\n`
  ).join('\n') : 'No matching public summaries.\n');
}
// Explicit editorial relationships, resolved against existing route inventory.
const RELATIONS = {
 '/deck-resurfacing-vs-replacement': ['/services/deck-replacement','/deck-builder-northern-virginia'],
 '/services/deck-replacement': ['/deck-resurfacing-vs-replacement','/deck-permit-loudoun-county-virginia','/deck-permit-fairfax-county-virginia'],
 '/covered-deck-builder-northern-virginia': ['/deck-builder-northern-virginia','/trex-vs-timbertech-vs-azek'],
 '/trex-vs-timbertech-vs-azek': ['/deck-builder-northern-virginia','/services/deck-replacement'],
};
export function selectRelatedGuides(available, currentPath, fallback = [], limit = 6) {
  const inventory = new Map(available.map(guide => [guide.path,guide]));
  const candidates = [...(RELATIONS[currentPath] || []).map(path => inventory.get(path)),...fallback];
  const seen = new Set([currentPath]);
  return candidates.filter(guide => {
    if (!guide || !inventory.has(guide.path) || seen.has(guide.path)) return false;
    seen.add(guide.path); return true;
  }).slice(0,limit);
}
