import assert from 'node:assert/strict';
import test from 'node:test';
import { blogPosts } from './blogData.js';
import { educationArticles } from './educationData.js';
import { INLINE_ESTIMATE_SLUGS, articleCtaIndexes, inlineEstimateInsertIndex } from './articleCtaSlots.js';

const articles = [...blogPosts, ...educationArticles];

test('inline estimate guides are real articles and the card sits on an H2 near mid-article', () => {
  assert.equal(INLINE_ESTIMATE_SLUGS.size, 6);
  for (const slug of INLINE_ESTIMATE_SLUGS) {
    const article = articles.find((item) => item.slug === slug);
    assert.ok(article, `${slug} should exist in blog or education content`);
    const paragraphs = article.content.split('\n\n');
    const { inlineIndex, midIndex } = articleCtaIndexes(article.content, slug);
    assert.equal(midIndex, -1, `${slug} should not also render the generic mid-article card`);
    assert.ok(inlineIndex > 0, `${slug} should have an insertion point`);
    assert.match(paragraphs[inlineIndex], /^## /, `${slug} card must land on a heading, not inside a section or table`);
    assert.equal(paragraphs[inlineIndex].trim().startsWith('|'), false);
    assert.equal(paragraphs[inlineIndex].includes('```'), false);
    const fraction = inlineIndex / paragraphs.length;
    assert.ok(fraction >= 0.4 && fraction <= 0.52, `${slug} card fraction ${fraction.toFixed(2)} should be near 40-50%`);
  }
});

test('other articles keep the midpoint card and do not get the inline card', () => {
  const paragraphs = [
    'intro',
    '## One',
    'a',
    '## Two',
    'b',
    '## Three',
    'c',
    '## Four',
    'd',
    '## Five',
    'e',
    '## Six',
    'f',
    'g',
    'h',
    'i',
  ];
  const content = paragraphs.join('\n\n');
  const { inlineIndex, midIndex } = articleCtaIndexes(content, 'unrelated-guide');
  assert.equal(inlineIndex, -1);
  assert.equal(midIndex, 7);
});

test('short unrelated guides skip the midpoint card', () => {
  const { inlineIndex, midIndex } = articleCtaIndexes('## One\n\nShort.', 'unrelated-guide');
  assert.equal(inlineIndex, -1);
  assert.equal(midIndex, -1);
});

test('the inline card uses the H2 closest to 45 percent after the second section', () => {
  const paragraphs = ['intro', '## One', 'a', '## Two', 'b', '## Three', 'c', '## Four', 'd', '## Five', 'e'];
  assert.equal(inlineEstimateInsertIndex(paragraphs), 5);
  assert.match(paragraphs[5], /^## Three/);
  assert.equal(paragraphs.some((para) => para.trim().startsWith('|')), false);
});
