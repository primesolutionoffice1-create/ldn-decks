import assert from 'node:assert/strict';
import test from 'node:test';
import { isPaidVisit, leadRequestMessage, readVisitPaidSignals } from './leadRequestMessage.js';

const service = 'Leesburg deck replacement or composite deck';
const paid = `Paid search written estimate request for ${service}.`;
const organic = `Organic city page request for ${service}.`;

test('organic city pages use the organic prefill and keep the city string', () => {
  assert.equal(leadRequestMessage(service), organic);
  assert.equal(leadRequestMessage(service, { gclid: '', utmMedium: '' }), organic);
  assert.equal(leadRequestMessage(service, { gclid: '   ', utmMedium: 'organic' }), organic);
});

test('a real paid visit keeps the historical paid-search prefill', () => {
  assert.equal(leadRequestMessage(service, { gclid: 'abc123' }), paid);
  for (const medium of ['cpc', 'ppc', 'paid', 'CPC', ' Paid ']) {
    assert.equal(leadRequestMessage(service, { utmMedium: medium }), paid, medium);
  }
});

test('nearby mediums that are not cpc, ppc, or paid stay organic', () => {
  for (const medium of ['paid_social', 'cpc_display', 'social', 'referral']) {
    assert.equal(isPaidVisit({ utmMedium: medium }), false, medium);
    assert.equal(leadRequestMessage(service, { utmMedium: medium }), organic);
  }
});

test('paid signals come from this visit URL or the load-time pending touch, not old cookies', () => {
  const fromUrl = readVisitPaidSignals({
    location: { href: 'https://ldndecks.com/deck-builder-leesburg-va?gclid=click-1&utm_medium=cpc' },
    __ldnPendingAttribution: {},
    document: { cookie: 'gclid=stale' },
  });
  assert.deepEqual(fromUrl, { gclid: 'click-1', utmMedium: 'cpc' });

  const fromPending = readVisitPaidSignals({
    location: { href: 'https://ldndecks.com/deck-builder-arlington-va' },
    __ldnPendingAttribution: { gclid: 'from-landing', utm_medium: 'ppc' },
  });
  assert.deepEqual(fromPending, { gclid: 'from-landing', utmMedium: 'ppc' });

  const organicVisit = readVisitPaidSignals({
    location: { href: 'https://ldndecks.com/deck-builder-leesburg-va' },
    __ldnPendingAttribution: {},
    document: { cookie: 'gclid=old-ad; utm_medium=cpc' },
  });
  assert.deepEqual(organicVisit, { gclid: '', utmMedium: '' });
  assert.equal(leadRequestMessage(service, organicVisit), organic);
});
