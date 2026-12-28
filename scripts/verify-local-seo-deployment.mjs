#!/usr/bin/env node

const CANONICAL_ORIGIN = 'https://ldndecks.com';
const FETCH_ORIGIN = (process.env.SEO_AUDIT_ORIGIN || CANONICAL_ORIGIN).replace(/\/$/, '');
// After the May 2026 core update / June 2026 spam update hardening, the
// sitemap intentionally submits only vetted local service pages. The broader
// programmatic set remains live, but should stay out of the sitemap until each
// page has enough local proof to be indexable.
// P0/P1 city canonicalization in July 2026 removed duplicate city surfaces and
// promoted vetted city pages. Broadlands replaces its near-you URL in the
// sitemap, so the intentional canonical total remained 377.
// 2026-08-07: 22 /blog/deck-builder-*-va posts were 301-redirected to their
// canonical city pages and removed from the sitemap (cannibalization fix),
// lowering the intentional canonical total to 355.
// 2026-11-29: Sterling and Centreville composite, deck-repair, and
// screened-porch URLs redirect, so those 6 leave the sitemap. The vetted
// local-service floor drops from 33 (11 cities × 3) to 27 (9 × 3).
// O3 Step 1: remaining indexable /deck-repair/{city} URLs redirect to
// /services/deck-repair, so those 9 leave the sitemap. The vetted
// local-service floor drops from 27 to 18 (9 composite + 9 screened-porch).
const EXPECTED_SITEMAP_URLS = Number(process.env.EXPECTED_SITEMAP_URLS || 355);
const EXPECTED_LOCAL_SERVICE_URLS = Number(process.env.EXPECTED_LOCAL_SERVICE_URLS || 18);
const KNOWN_BAD_SITEMAP_URLS = Number(process.env.KNOWN_BAD_SITEMAP_URLS || 260);
const TIMEOUT_MS = Number(process.env.SEO_DEPLOYMENT_GUARD_TIMEOUT_MS || 12000);

const localServicePattern = /\/(service|composite-decks|wood-decks|deck-repair|screened-porches|pergolas|patios|outdoor-living)\//;

const priorityPaths = [
  '/composite-decks/leesburg',
  '/services/deck-repair',
  '/screened-porches/ashburn',
  '/composite-decks/mclean',
  '/deck-repair-loudoun-county',
  '/screened-porches/reston',
];

async function fetchText(url) {
  const fetchUrl = url.replace(CANONICAL_ORIGIN, FETCH_ORIGIN);
  const response = await fetch(fetchUrl, {
    headers: { 'user-agent': 'LDNDecksDeploymentGuard/1.0 (+https://ldndecks.com)' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  return { url, status: response.status, ok: response.ok, text: await response.text() };
}

async function fetchStatus(pathname) {
  let response = await fetch(`${FETCH_ORIGIN}${pathname}`, {
    method: 'HEAD',
    headers: { 'user-agent': 'LDNDecksDeploymentGuard/1.0 (+https://ldndecks.com)' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (response.status === 405) {
    response = await fetch(`${FETCH_ORIGIN}${pathname}`, {
      method: 'GET',
      headers: { 'user-agent': 'LDNDecksDeploymentGuard/1.0 (+https://ldndecks.com)' },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  }

  return { path: pathname, status: response.status, ok: response.ok };
}

function getSitemapUrls(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}

function pass(checks, name, details = null) {
  checks.push({ name, ok: true, details });
}

function fail(checks, name, details = null) {
  checks.push({ name, ok: false, details });
}

const checks = [];
let sitemapUrls = [];
let localServiceUrls = [];
let priorityPages = [];

try {
  const sitemap = await fetchText(`${CANONICAL_ORIGIN}/sitemap.xml`);
  if (sitemap.ok) pass(checks, 'sitemap.xml reachable', `status ${sitemap.status}`);
  else fail(checks, 'sitemap.xml reachable', `status ${sitemap.status}`);

  sitemapUrls = getSitemapUrls(sitemap.text);
  localServiceUrls = sitemapUrls.filter((url) => localServicePattern.test(url));

  if (sitemapUrls.length === KNOWN_BAD_SITEMAP_URLS) {
    fail(checks, 'known 260-url regression absent', `sitemap has ${KNOWN_BAD_SITEMAP_URLS} URLs`);
  } else {
    pass(checks, 'known 260-url regression absent', `${sitemapUrls.length} URLs`);
  }

  if (sitemapUrls.length >= EXPECTED_SITEMAP_URLS) {
    pass(checks, 'sitemap URL count', `${sitemapUrls.length} >= ${EXPECTED_SITEMAP_URLS}`);
  } else {
    fail(checks, 'sitemap URL count', `${sitemapUrls.length} < ${EXPECTED_SITEMAP_URLS}`);
  }

  if (localServiceUrls.length >= EXPECTED_LOCAL_SERVICE_URLS) {
    pass(checks, 'local service URL count', `${localServiceUrls.length} >= ${EXPECTED_LOCAL_SERVICE_URLS}`);
  } else {
    fail(checks, 'local service URL count', `${localServiceUrls.length} < ${EXPECTED_LOCAL_SERVICE_URLS}`);
  }

  for (const pathname of priorityPaths) {
    const loc = `${CANONICAL_ORIGIN}${pathname}`;
    if (sitemapUrls.includes(loc)) pass(checks, `sitemap contains ${pathname}`);
    else fail(checks, `sitemap contains ${pathname}`);
  }

  priorityPages = await Promise.all(priorityPaths.map(fetchStatus));
  for (const page of priorityPages) {
    if (page.ok) pass(checks, `${page.path} returns 200`, `status ${page.status}`);
    else fail(checks, `${page.path} returns 200`, `status ${page.status}`);
  }

  const robots = await fetchText(`${CANONICAL_ORIGIN}/robots.txt`);
  if (robots.ok && new RegExp(`Sitemap:\\s*${CANONICAL_ORIGIN.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/sitemap\\.xml`, 'i').test(robots.text)) {
    pass(checks, 'robots.txt declares canonical sitemap');
  } else {
    fail(checks, 'robots.txt declares canonical sitemap', `status ${robots.status}`);
  }

  const llms = await fetchText(`${CANONICAL_ORIGIN}/llms.txt`);
  if (llms.ok && /vetted city-service combinations|screened-porches\/woodbridge|Local Service Architecture/i.test(llms.text)) {
    pass(checks, 'llms.txt exposes local architecture');
  } else {
    fail(checks, 'llms.txt exposes local architecture', `status ${llms.status}`);
  }

  const llmsFull = await fetchText(`${CANONICAL_ORIGIN}/llms-full.txt`);
  if (llmsFull.ok && /vetted city-service combinations|screened-porches\/woodbridge|Local Service Architecture/i.test(llmsFull.text)) {
    pass(checks, 'llms-full.txt exposes local architecture');
  } else {
    fail(checks, 'llms-full.txt exposes local architecture', `status ${llmsFull.status}`);
  }
} catch (error) {
  fail(checks, 'deployment guard completed', error.message);
}

const failed = checks.filter((check) => !check.ok);
const report = {
  status: failed.length ? 'FAIL' : 'PASS',
  canonicalOrigin: CANONICAL_ORIGIN,
  fetchOrigin: FETCH_ORIGIN,
  expectedSitemapUrls: EXPECTED_SITEMAP_URLS,
  expectedLocalServiceUrls: EXPECTED_LOCAL_SERVICE_URLS,
  sitemapUrls: sitemapUrls.length,
  localServiceUrls: localServiceUrls.length,
  priorityPages,
  checks,
};

console.log(JSON.stringify(report, null, 2));

if (failed.length) {
  process.exit(1);
}
