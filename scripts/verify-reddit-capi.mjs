import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';

const read = (path) => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const strip = (source) => source
  .replace(/^\s*import[\s\S]*?;\n/gm, '')
  .replaceAll('export async function ', 'async function ')
  .replaceAll('export function ', 'function ')
  .replaceAll('export const ', 'const ');

const capiSource = strip(read('src/server/redditCapi.js'));
const sendEmailSource = strip(read('src/server/sendEmail.js'));
const clickIdsSource = strip(read('src/lib/clickIds.js')) + '\n' + strip(read('src/lib/leadAttribution.js'));

function loadCapi(env = {}, fetchImpl) {
  const fetches = [];
  const context = {
    crypto,
    console: { error() {}, log() {} },
    Date,
    AbortController,
    setTimeout,
    clearTimeout,
    encodeURIComponent,
    process: { env: { ...env } },
    async fetch(url, options) {
      fetches.push({ url, options, body: JSON.parse(options.body) });
      if (fetchImpl) return fetchImpl(url, options);
      return { ok: true, status: 200 };
    },
  };
  vm.runInNewContext(
    `${capiSource}\nglobalThis.__capi = {
      sendRedditLeadEvent,
      buildRedditLeadPayload,
      hashRedditEmail,
      hashRedditPhone,
      normalizeRedditEmail,
      normalizeRedditPhone,
    };`,
    context,
    { filename: 'src/server/redditCapi.js' }
  );
  return { api: context.__capi, fetches, context };
}

assert.equal(
  loadCapi().api.normalizeRedditEmail('Al.ice+Apple@Example.Com'),
  'alice@example.com'
);
assert.equal(
  loadCapi().api.hashRedditEmail('Al.ice+Apple@Example.Com'),
  'ff8d9819fc0e12bf0d24892e45987e249a28dce836a85cad60e28eaaa8c6d976'
);
assert.equal(
  loadCapi().api.hashRedditEmail('alice@example.com'),
  'ff8d9819fc0e12bf0d24892e45987e249a28dce836a85cad60e28eaaa8c6d976'
);
assert.equal(loadCapi().api.normalizeRedditPhone('+1 (555) 444-1234 ext. 789'), '+15554441234');
assert.equal(loadCapi().api.normalizeRedditPhone('5554441234'), '+15554441234');
assert.equal(
  loadCapi().api.hashRedditPhone('+1 (555) 444-1234'),
  'e5b124c58580eb16bd959b8d0cac12b12c952e2ceae0203d416cff94f10b994a'
);

{
  const { api } = loadCapi();
  const payload = api.buildRedditLeadPayload({
    eventId: 'lead-uuid-1',
    eventSourceUrl: 'https://ldndecks.com/get-estimate',
    email: 'Al.ice+Apple@Example.Com',
    phone: '+1 (555) 444-1234',
    clickId: 'rdt-click-1',
    ipAddress: '192.0.2.10',
    userAgent: 'TestAgent/1.0',
    eventAt: 1797800000000,
  });
  const event = payload.data.events[0];
  assert.equal(payload.data.events.length, 1);
  assert.equal(event.action_source, 'WEBSITE');
  assert.equal(event.type.tracking_type, 'LEAD');
  assert.equal(event.metadata.conversion_id, 'lead-uuid-1');
  assert.equal(event.click_id, 'rdt-click-1');
  assert.equal(event.user.ip_address, '192.0.2.10');
  assert.equal(event.user.user_agent, 'TestAgent/1.0');
  assert.equal(event.user.email, undefined, 'hashed email stays off until the approval flag is true');
  assert.equal(event.user.phone_number, undefined, 'hashed phone stays off until the approval flag is true');
  assert.equal(payload.data.test_mode, undefined);
}

{
  const { api } = loadCapi({ REDDIT_CAPI_HASHED_MATCH_KEYS_APPROVED: 'true', REDDIT_CAPI_TEST_MODE: 'true' });
  const payload = api.buildRedditLeadPayload({
    eventId: 'lead-uuid-2',
    email: 'Al.ice+Apple@Example.Com',
    phone: '5554441234',
  });
  assert.equal(payload.data.test_mode, true);
  assert.equal(payload.data.events[0].user.email, 'ff8d9819fc0e12bf0d24892e45987e249a28dce836a85cad60e28eaaa8c6d976');
  assert.equal(payload.data.events[0].user.phone_number, 'e5b124c58580eb16bd959b8d0cac12b12c952e2ceae0203d416cff94f10b994a');
}

{
  const declined = loadCapi({ REDDIT_CAPI_ACCESS_TOKEN: 'token-test' });
  const skipped = await declined.api.sendRedditLeadEvent({
    eventId: 'lead-uuid-3',
    optionalTrackingConsent: 'declined',
  });
  assert.equal(skipped.skipped, true);
  assert.equal(declined.fetches.length, 0);
}

{
  const missing = loadCapi({});
  const skipped = await missing.api.sendRedditLeadEvent({
    eventId: 'lead-uuid-4',
    optionalTrackingConsent: 'accepted',
  });
  assert.equal(skipped.skipped, true);
  assert.equal(missing.fetches.length, 0);
}

{
  const live = loadCapi({
    REDDIT_CAPI_ACCESS_TOKEN: 'token-test',
    REDDIT_PIXEL_ID: 'a2_iwh4hjnt917a',
  });
  const result = await live.api.sendRedditLeadEvent({
    eventId: 'lead-uuid-5',
    optionalTrackingConsent: 'accepted',
    email: 'alice@example.com',
    phone: '5554441234',
    clickId: 'rdt-click-5',
    ipAddress: '192.0.2.10',
    userAgent: 'TestAgent/1.0',
    eventSourceUrl: 'https://ldndecks.com/contact',
  });
  assert.equal(result.success, true);
  assert.equal(live.fetches.length, 1);
  assert.equal(
    live.fetches[0].url,
    'https://ads-api.reddit.com/api/v3/pixels/a2_iwh4hjnt917a/conversion_events'
  );
  assert.equal(live.fetches[0].options.headers.Authorization, 'Bearer token-test');
  assert.equal(live.fetches[0].body.data.events[0].metadata.conversion_id, 'lead-uuid-5');
  assert.equal(live.fetches[0].body.data.events[0].user.email, undefined);
}

{
  const failing = loadCapi(
    { REDDIT_CAPI_ACCESS_TOKEN: 'token-test' },
    async () => { throw new Error('network down'); }
  );
  const result = await failing.api.sendRedditLeadEvent({
    eventId: 'lead-uuid-6',
    optionalTrackingConsent: 'accepted',
  });
  assert.equal(result.success, false);
}

class TestFormData {
  constructor(fields = {}) { this.values = new Map(Object.entries(fields)); }
  get(key) { return this.values.has(key) ? this.values.get(key) : ''; }
  set(key, value) { this.values.set(key, value); }
}

{
  const redditCalls = [];
  const context = {
    console: { error() {} },
    async headers() {
      return {
        get(name) {
          if (name === 'referer') return 'https://ldndecks.com/get-estimate?rdt_cid=secret';
          if (name === 'user-agent') return 'TestAgent/1.0';
          if (name === 'x-forwarded-for') return '192.0.2.10';
          return null;
        },
      };
    },
    verifyLeadConfirmationToken(eventId, token) {
      return token === `proof-${eventId}` ? { ok: true } : { ok: false };
    },
    deriveServerLeadSource({ requestReferrer }) {
      return String(requestReferrer || '').split('?')[0];
    },
    async sendRedditLeadEvent(lead) { redditCalls.push(lead); return { success: true }; },
    async sendMetaLeadEvent() { return { success: true }; },
    createLeadConfirmationToken() { return 'signed'; },
    normalizeLeadAttribution() {},
    sanitizeLeadUrl(value) { return value || ''; },
    async sendGhlLead() { return { ok: true }; },
    async sendN8nWebsiteLead() { return { ok: true }; },
    async sendLeadNotificationEmail() { return { ok: true }; },
    FormData: TestFormData,
    process: { env: {} },
  };
  vm.runInNewContext(
    `${sendEmailSource}\nglobalThis.__sendEmail = { sendConfirmedRedditLeadEvent };`,
    context,
    { filename: 'src/server/sendEmail.js' }
  );

  await context.__sendEmail.sendConfirmedRedditLeadEvent(
    new TestFormData({
      event_id: 'event-declined',
      optional_tracking_consent: 'declined',
      email: 'declined@example.com',
      rdt_cid: 'rdt-declined',
    }),
    'proof-event-declined'
  );
  await context.__sendEmail.sendConfirmedRedditLeadEvent(
    new TestFormData({
      event_id: 'event-accepted',
      optional_tracking_consent: 'accepted',
      email: 'accepted@example.com',
      phone: '5554441234',
      rdt_cid: 'rdt-accepted',
      source_url: 'https://ldndecks.com/get-estimate',
    }),
    'bad-proof'
  );
  assert.equal(redditCalls.length, 0, 'declined consent and invalid proof must not invoke Reddit CAPI');

  await context.__sendEmail.sendConfirmedRedditLeadEvent(
    new TestFormData({
      event_id: 'event-accepted',
      optional_tracking_consent: 'accepted',
      email: 'accepted@example.com',
      phone: '5554441234',
      rdt_cid: 'rdt-accepted',
      source_url: 'https://ldndecks.com/get-estimate',
    }),
    'proof-event-accepted'
  );
  assert.equal(redditCalls.length, 1);
  assert.equal(redditCalls[0].eventId, 'event-accepted');
  assert.equal(redditCalls[0].clickId, 'rdt-accepted');
  assert.equal(redditCalls[0].optionalTrackingConsent, 'accepted');
}

function browser({ accepted = true, href = 'https://ldndecks.com/?rdt_cid=reddit-click-1' } = {}) {
  const cookies = new Map();
  const document = { referrer: '' };
  Object.defineProperty(document, 'cookie', {
    get() { return [...cookies].map(([k, v]) => `${k}=${v}`).join('; '); },
    set(v) {
      const [pair, ...rest] = v.split(';');
      const [k, value] = pair.split('=');
      if (rest.some((part) => part.trim() === 'max-age=0')) cookies.delete(k);
      else cookies.set(k, value);
    },
  });
  const window = {
    ldnConsentGranted: accepted,
    location: new URL(href),
    localStorage: { getItem() { return accepted ? 'accepted' : 'declined'; } },
    sessionStorage: { getItem() { return null; }, setItem() {}, removeItem() {} },
  };
  const context = { window, document, URL, URLSearchParams, Date, console };
  vm.runInNewContext(
    `${clickIdsSource}\nglobalThis.api = { captureAttributionContext, getClickIds, persistAttributionCookies, clearAttributionCookies, normalizeLeadAttribution };`,
    context
  );
  return { api: context.api, cookies, window };
}

{
  const accepted = browser({ accepted: true });
  accepted.api.captureAttributionContext();
  accepted.api.persistAttributionCookies();
  assert.equal(accepted.api.getClickIds().rdt_cid, 'reddit-click-1');
  accepted.api.clearAttributionCookies();
  assert.equal(accepted.cookies.has('rdt_cid'), false);

  const declined = browser({ accepted: false });
  declined.api.captureAttributionContext();
  declined.api.persistAttributionCookies();
  assert.equal(declined.api.getClickIds().rdt_cid, undefined);
  assert.equal(declined.cookies.has('rdt_cid'), false);

  const form = new TestFormData({
    optional_tracking_consent: 'declined',
    rdt_cid: 'reddit-click-1',
  });
  // normalizeLeadAttribution expects FormData-like get/set.
  const fd = {
    values: new Map([['optional_tracking_consent', 'declined'], ['rdt_cid', 'reddit-click-1'], ['source_url', ''], ['referrer', ''], ['arrival_referrer', ''], ['first_landing_path', ''], ['submit_page_path', '']]),
    get(key) { return this.values.get(key) || ''; },
    set(key, value) { this.values.set(key, value); },
  };
  declined.api.normalizeLeadAttribution(fd);
  assert.equal(fd.get('rdt_cid'), '');
}

const leadSubmit = read('src/hooks/useLeadSubmit.js');
assert.match(leadSubmit, /sendConfirmedRedditLeadEvent\(formData,\s*result\.confirmationToken\)/);
assert.match(leadSubmit, /confirmationPath: 'inline'[\s\S]*sendConfirmedRedditLeadEvent/);
assert.match(read('src/app/layout.js'), /rdt_cid/);
assert.match(read('src/lib/clickIds.js'), /rdt_cid/);

console.log('PASS: Reddit CAPI v3 payload, SHA-256 match keys, consent/env gating, rdt_cid capture, and confirmed-lead wiring. No network or real leads generated.');
