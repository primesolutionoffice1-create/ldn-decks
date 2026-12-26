import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import LeadRequestMessageInput, { syncLeadRequestMessage } from './LeadRequestMessageInput.jsx';

const service = 'Ashburn deck replacement or composite deck';

test('the hidden message field keeps its name and switches only the prefill', () => {
  const organic = renderToStaticMarkup(React.createElement(LeadRequestMessageInput, { service }));
  assert.equal(
    organic,
    `<input type="hidden" name="message" value="Organic city page request for ${service}."/>`,
  );
  assert.equal(organic.includes('name="leadSource"'), false);

  const previousWindow = globalThis.window;
  globalThis.window = {
    location: { href: 'https://ldndecks.com/deck-builder-ashburn-va?gclid=test-gclid' },
    __ldnPendingAttribution: {},
  };
  try {
    const node = { value: '' };
    syncLeadRequestMessage(node, service);
    assert.equal(node.value, `Paid search written estimate request for ${service}.`);
    assert.equal(node.value.startsWith('Paid search written estimate request for '), true);
    assert.equal(node.value.endsWith(`${service}.`), true);
  } finally {
    if (previousWindow === undefined) delete globalThis.window;
    else globalThis.window = previousWindow;
  }
});
