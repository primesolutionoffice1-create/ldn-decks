import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

// Execute the route itself with fixed time and fixture data; no network calls.
const source = readFileSync(new URL('../src/app/news-sitemap.xml/route.js', import.meta.url), 'utf8')
  .replace(/^import .*;\n/gm, '')
  .replace('export async function GET()', 'async function GET()');
const now = Date.parse('2026-12-13T12:00:00Z');
const twoDays = 48 * 60 * 60 * 1000;
const post = (slug, date) => ({ slug, date, title: 'Deck & porch <guide>' });

async function render(posts) {
  class FixedDate extends Date { static now() { return now; } }
  const context = vm.createContext({
    blogPosts: posts, SITE_URL: 'https://ldndecks.com', Date: FixedDate, Response,
  });
  const response = await vm.runInContext(`${source}\nGET()`, context);
  return { response, xml: await response.text() };
}

test('empty or exclusively old/invalid articles produce an empty news sitemap', async () => {
  for (const posts of [[], [post('old', '2026-11-02'), post('invalid', 'invalid')]]) {
    const { response, xml } = await render(posts);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('Content-Type'), 'application/xml');
    assert.match(xml, /<urlset[\s\S]*<\/urlset>/);
    assert.doesNotMatch(xml, /<url>|<news:news>/);
  }
});

test('recent articles retain their original publication dates and escaped titles', async () => {
  const eligible = new Date(now - twoDays).toISOString();
  const posts = [post('fresh', eligible), post('old', new Date(now - twoDays - 1).toISOString())];
  const { xml } = await render(posts);
  assert.match(xml, /\/blog\/fresh<\/loc>/);
  assert.match(xml, new RegExp(`<news:publication_date>${eligible}</news:publication_date>`));
  assert.match(xml, /Deck &amp; porch &lt;guide&gt;/);
  assert.doesNotMatch(xml, /\/blog\/old/);
  assert.equal((xml.match(/<news:news>/g) || []).length, 1);
  assert.equal(posts.length, 2);
});
