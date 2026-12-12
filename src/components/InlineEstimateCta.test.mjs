import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import InlineEstimateCta from './InlineEstimateCta.jsx';

test('inline estimate card renders the phone href, estimate path, and click attributes', () => {
  const html = renderToStaticMarkup(React.createElement(InlineEstimateCta, {
    pageSlug: '2x8-vs-2x10-deck-joists',
  }));
  assert.match(html, /href="tel:\+15716557207"/);
  assert.equal(html.includes('href="tel:'), true);
  assert.equal((html.match(/href="tel:[^"]+"/g) || [])[0], 'href="tel:+15716557207"');
  assert.match(html, /href="\/get-estimate"/);
  assert.equal((html.match(/data-cta-location="inline_article"/g) || []).length, 2);
  assert.equal((html.match(/data-cta-page="2x8-vs-2x10-deck-joists"/g) || []).length, 2);
  assert.equal(
    html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(),
    'Planning a deck in Northern Virginia? Call (571) 655-7207 or request a written estimate.',
  );
  assert.equal(html.includes('dataLayer'), false);
  assert.equal(html.includes('gtag('), false);
  assert.equal(html.includes('<script'), false);
});
