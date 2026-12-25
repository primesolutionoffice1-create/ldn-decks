// Offline execution of the real watchdog and route; no vendor or customer calls.
import assert from 'node:assert/strict';
import fs from 'node:fs';
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const watch = fs.readFileSync('scripts/geo-claim-watch.mjs', 'utf8');
const title = fs.readFileSync('src/app/page.tsx', 'utf8').match(/const PAGE_TITLE = "([^"]+)"/)[1];
const pages = {
  '/': `<title>${title}</title><h1>Custom Deck Builder Near You in Northern Virginia</h1>Financing Available 2705191673 "foundingDate":"2022" Alexandria Falls Church Stafford`,
  '/deck-warranty-guide-northern-virginia': 'does not state a TrexPro',
  '/composite-deck-cost-northern-virginia': 'Planning ranges based on external not Loudoun Decks prices Request a written estimate for the project.',
  '/services/deck-resurfacing': '', '/get-estimate': '<form>',
  '/llms.txt': 'not a Loudoun Decks price', '/robots.txt': 'User-agent: Googlebot',
};
async function runWatch(overrides = {}, status = 200) {
  const messages = [];
  let exitCode = 0;
  const fakeProcess = { env: {}, exit(code) { exitCode = code; throw new Error('exit'); } };
  try {
    await new AsyncFunction('fetch', 'process', 'console', watch)(async url => {
      const path = new URL(url).pathname;
      assert.ok(path in pages, `unexpected path ${path}`);
      return { status, url, text: async () => ({ ...pages, ...overrides })[path] };
    }, fakeProcess, { log: x => messages.push(JSON.parse(x)), error: x => messages.push(JSON.parse(x)) });
  } catch (error) { if (error.message !== 'exit') throw error; }
  return { exitCode, messages };
}
assert.equal((await runWatch()).exitCode, 0);
for (const badTitle of ['', 'Custom Deck Builder in Northern Virginia | Loudoun Decks', 'Wrong business']) {
  const result = await runWatch({ '/': pages['/'].replace(`<title>${title}</title>`, `<title>${badTitle}</title>`) });
  assert.equal(result.exitCode, 1);
  assert.ok(result.messages[0].failures.includes('homepage title changed'));
}
assert.equal((await runWatch({ '/': pages['/'].replace('<h1>', '<h2>') })).exitCode, 1);
assert.equal((await runWatch({}, 503)).exitCode, 1);
assert.equal((await runWatch({ '/get-estimate': '' })).exitCode, 1);
const route = fs.readFileSync('src/app/image-sitemap.xml/route.js', 'utf8');
const showcase = new Function(fs.readFileSync('src/lib/showcaseData.js', 'utf8').replace('export const', 'const') + '; return showcaseProjects;')();
async function render(source) {
  return new AsyncFunction('showcaseProjects', 'SITE_URL', 'Response', source.replace(/^import .*;\n/gm, '').replace('export async function GET', 'async function GET') + '\nreturn GET();')(showcase, 'https://ldndecks.com', Response);
}
function inspect(xml) {
  const urls = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)];
  const seen = new Set();
  for (const [, block] of urls) {
    const page = block.match(/<loc>(.*?)<\/loc>/)[1];
    assert.ok(!seen.has(page), `duplicate page ${page}`); seen.add(page);
    const images = [...block.matchAll(/<image:loc>(.*?)<\/image:loc>/g)].map(x => x[1]);
    assert.equal(new Set(images).size, images.length, `duplicate image ${page}`);
  }
  return urls.length;
}
const response = await render(route);
assert.equal(response.headers.get('Content-Type'), 'application/xml');
const xml = await response.text();
const count = inspect(xml);
const pairs = document => new Set([...document.matchAll(/<url>([\s\S]*?)<\/url>/g)].flatMap(([, block]) => [...block.matchAll(/<image:loc>(.*?)<\/image:loc>/g)].map(([, image]) => `${block.match(/<loc>(.*?)<\/loc>/)[1]}|${image}`)));
const expectedPairs = new Set([
  ...showcase.map(project => `https://ldndecks.com/showcase/${project.slug}|https://ldndecks.com${project.image}`),
  'https://ldndecks.com|https://ldndecks.com/home-page-ldn.webp',
  ...[...route.matchAll(/["']?page["']?:\s*["']([^"']+)["'],\s*["']?image["']?:\s*["']([^"']+)["']/g)].map(([, page, image]) => `https://ldndecks.com${page}|https://ldndecks.com${image}`),
]);
assert.deepEqual(pairs(xml), expectedPairs, 'all unique source page/image pairs retained');
const firstUrl = xml.match(/<url>[\s\S]*?<\/url>/)[0];
assert.throws(() => inspect(xml.replace('</urlset>', firstUrl + '</urlset>')), /duplicate page/);
const firstImage = firstUrl.match(/<image:image>[\s\S]*?<\/image:image>/)[0];
assert.throws(() => inspect(xml.replace('</url>', firstImage + '</url>')), /duplicate image/);
const escaped = await (await render(route.replace('escapeXml(project.title)', `escapeXml("A&B<C>\" + String.fromCharCode(34, 39))`))).text();
assert.ok(escaped.includes('A&amp;B&lt;C&gt;&quot;&apos;'), 'XML escaping retained');
console.log(JSON.stringify({ ok: true, watchdogCases: 7, uniquePages: count, uniquePageImagePairs: pairs(xml).size, duplicatePageAndImageRejected: true }));
