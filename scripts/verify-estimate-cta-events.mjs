import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const placementSource = fs.readFileSync(new URL('../src/lib/estimateCtaPlacements.js', import.meta.url), 'utf8')
  .replaceAll('export const ', 'const ')
  .replaceAll('export function ', 'function ');
const placementContext = {};
vm.runInNewContext(
  `${placementSource}\nglobalThis.__placements = { ESTIMATE_ARTICLE_PLACEMENTS, ESTIMATE_CTA_TEXT, estimateMidIndex };`,
  placementContext,
  { filename: 'src/lib/estimateCtaPlacements.js' },
);
const { ESTIMATE_ARTICLE_PLACEMENTS, ESTIMATE_CTA_TEXT, estimateMidIndex } = placementContext.__placements;

const TRACKING_PATH = new URL('../src/lib/tracking.js', import.meta.url);
const requiredArticles = [
  'education/ledger-board-flashing-deck-attachment-virginia',
  'education/understanding-deck-cantilevers-virginia',
  'education/deck-stair-code-rise-run-virginia',
  'education/deck-stair-construction-diagram',
  'blog/2x8-vs-2x10-deck-joists',
  'blog/deck-railing-code-requirements-northern-virginia-2026',
  'blog/how-to-restore-faded-composite-decking',
];

assert.deepEqual(Object.keys(ESTIMATE_ARTICLE_PLACEMENTS).sort(), [...requiredArticles].sort());
assert.equal(ESTIMATE_CTA_TEXT, 'Free on-site estimate. Minimum project size: $2,400.');
for (const path of requiredArticles) {
  assert.equal(ESTIMATE_ARTICLE_PLACEMENTS[path].href.startsWith('/services/'), true, path);
}
assert.equal(estimateMidIndex(['intro', '## Middle', 'end']), 1);

function loadTracking() {
  const source = fs.readFileSync(TRACKING_PATH, 'utf8')
    .replace(/^\s*import[\s\S]*?;\n/gm, '')
    .replaceAll('export function ', 'function ');
  const context = {
    console,
    recordDedupHit() {},
    getClickIds() { return {}; },
    getUtmParams() { return {}; },
    getLeadAttributionContext() { return {}; },
    hasAnalyticsConsent() { return false; },
    safePagePath(value) { return value || ''; },
    safeCampaign() { return 'unknown'; },
    async trackRedditConfirmedLead() {},
    async trackOpenAIConfirmedLead() {},
    trackVercelEvent() {},
    document: {
      querySelector() { return { value: '' }; },
    },
    window: {
      dataLayer: [],
      location: { href: 'https://ldndecks.com/blog/2x8-vs-2x10-deck-joists', pathname: '/blog/2x8-vs-2x10-deck-joists' },
    },
  };
  vm.runInNewContext(
    `${source}\nglobalThis.__trackingExports = { trackCtaClick, trackFormStart, trackFormSubmit, readEstimateGeo, estimateGeoFromFields };`,
    context,
    { filename: 'src/lib/tracking.js' },
  );
  return context;
}

const tracking = loadTracking();
const api = tracking.__trackingExports;

api.trackCtaClick({
  ctaLocation: 'mid_article',
  ctaText: ESTIMATE_CTA_TEXT,
  href: '/get-estimate',
});
const cta = tracking.window.dataLayer.find((event) => event.event === 'cta_click');
assert.equal(cta.page_path, '/blog/2x8-vs-2x10-deck-joists');
assert.equal(cta.cta_location, 'mid_article');
assert.equal(cta.cta_text, ESTIMATE_CTA_TEXT);
assert.equal(cta.geo, 'unknown');

const form = {
  id: 'embedded_contact_form',
  dataset: {},
  elements: {
    namedItem(name) {
      if (name === 'city') return { value: 'Ashburn' };
      return null;
    },
  },
};
api.trackFormStart(form, { name: 'ldn_extra_field' });
assert.equal(tracking.window.dataLayer.some((event) => event.event === 'form_start'), false);
api.trackFormStart(form, { name: 'city' });
api.trackFormStart(form, { name: 'email' });
const starts = tracking.window.dataLayer.filter((event) => event.event === 'form_start');
assert.equal(starts.length, 1);
assert.equal(starts[0].page_path, '/blog/2x8-vs-2x10-deck-joists');
assert.equal(starts[0].form_id, 'embedded_contact_form');
assert.equal(starts[0].geo, 'Ashburn');

api.trackFormSubmit({
  formId: 'embedded_contact_form',
  formLocation: 'embedded_contact_form',
  formType: 'quote',
  city: 'Leesburg',
  eventId: 'event-123',
});
const submits = tracking.window.dataLayer.filter((event) => event.event === 'form_submit');
assert.equal(submits.length, 1);
assert.equal(submits[0].page_path, '/blog/2x8-vs-2x10-deck-joists');
assert.equal(submits[0].form_id, 'embedded_contact_form');
assert.equal(submits[0].geo, 'Leesburg');
assert.equal(submits[0].event_id, 'event-123');
assert.equal(tracking.window.dataLayer.some((event) => event.event === 'qualified_lead'), false);
assert.equal(api.estimateGeoFromFields({ zip: '20147', city: 'Ashburn' }), '20147');

const blog = fs.readFileSync(new URL('../src/app/blog/[slug]/page.js', import.meta.url), 'utf8');
const education = fs.readFileSync(new URL('../src/app/education/[slug]/page.js', import.meta.url), 'utf8');
const home = fs.readFileSync(new URL('../src/app/page.tsx', import.meta.url), 'utf8');
assert.match(blog, /estimatePlacementFor\(`blog\/\$\{post\.slug\}`\)/);
assert.match(blog, /location="mid_article"/);
assert.match(blog, /location="end_article"/);
assert.match(education, /estimatePlacementFor\(`education\/\$\{article\.slug\}`\)/);
assert.match(education, /location="mid_article"/);
assert.match(education, /location="end_article"/);
assert.match(home, /<EstimateArticleCta location="home" \/>/);
assert.equal((home.match(/<EstimateArticleCta/g) || []).length, 1);

const componentUsers = [
  'src/app/blog/[slug]/page.js',
  'src/app/education/[slug]/page.js',
  'src/app/page.tsx',
];
for (const file of fs.readdirSync(new URL('../src', import.meta.url), { recursive: true })) {
  const full = `src/${String(file)}`;
  if (!/\.(js|jsx|tsx)$/.test(full) || full === 'src/components/EstimateArticleCta.jsx') continue;
  const absolute = new URL(`../${full}`, import.meta.url);
  if (!fs.statSync(absolute).isFile()) continue;
  const text = fs.readFileSync(absolute, 'utf8');
  if (text.includes('EstimateArticleCta') && !componentUsers.includes(full)) {
    throw new Error(`EstimateArticleCta leaked to ${full}`);
  }
}

console.log('estimate CTA events and placements ok');
