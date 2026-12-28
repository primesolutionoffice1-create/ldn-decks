import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('empty news sitemap route is removed and robots.txt does not advertise it', () => {
  assert.equal(
    existsSync(new URL('../src/app/news-sitemap.xml/route.js', import.meta.url)),
    false,
  );
  const robots = readFileSync(new URL('../src/app/robots.js', import.meta.url), 'utf8');
  assert.doesNotMatch(robots, /news-sitemap\.xml/);
  assert.match(robots, /sitemap\.xml/);
  assert.match(robots, /image-sitemap\.xml/);
});
