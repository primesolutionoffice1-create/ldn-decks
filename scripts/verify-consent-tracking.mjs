import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';

const LAYOUT = new URL('../src/app/layout.js', import.meta.url);
const CONSENT = new URL('../src/components/ConsentBanner.jsx', import.meta.url);
const CLICK_IDS = new URL('../src/lib/clickIds.js', import.meta.url);
const LEAD_SUBMIT = new URL('../src/hooks/useLeadSubmit.js', import.meta.url);
const SEND_EMAIL = new URL('../src/server/sendEmail.js', import.meta.url);
const META_CAPI = new URL('../src/server/metaCapi.js', import.meta.url);
const LEAD_PRIVACY = new URL('../src/lib/leadPrivacy.js', import.meta.url);

const layout = fs.readFileSync(LAYOUT, 'utf8');
const consent = fs.readFileSync(CONSENT, 'utf8');
const clickIds = fs.readFileSync(CLICK_IDS, 'utf8');
const leadSubmit = fs.readFileSync(LEAD_SUBMIT, 'utf8');
const sendEmail = fs.readFileSync(SEND_EMAIL, 'utf8');
const metaCapi = fs.readFileSync(META_CAPI, 'utf8');
const leadPrivacySource = fs.readFileSync(LEAD_PRIVACY, 'utf8')
  .replaceAll('export function ', 'function ');
const leadPrivacyContext = { URL };
vm.runInNewContext(
  `${leadPrivacySource}\nglobalThis.__leadPrivacy = { sanitizeLeadUrl, getOptionalTrackingConsent, getLeadAttributionConsent, deriveServerLeadSource };`,
  leadPrivacyContext,
  { filename: 'src/lib/leadPrivacy.js' }
);
const {
  sanitizeLeadUrl,
  getOptionalTrackingConsent,
  getLeadAttributionConsent,
  deriveServerLeadSource,
} = leadPrivacyContext.__leadPrivacy;

function stripImports(source) {
  return source.replace(/^\s*import[\s\S]*?;\n/gm, '');
}

class TestFormData {
  constructor(formElement) {
    this.values = new Map(Object.entries(formElement?.fields || {}));
  }
  append(key, value) { this.values.set(key, value); }
  get(key) { return this.values.get(key) || ''; }
  set(key, value) { this.values.set(key, value); }
  entries() { return this.values.entries(); }
}

async function captureLeadSubmission(consentValue, receiptStored = true) {
  const source = stripImports(fs.readFileSync(LEAD_SUBMIT, 'utf8'))
    .replaceAll('export function ', 'function ');
  let submittedFormData;
  const confirmationOrder = [];
  const localStorage = {
    getItem(key) {
      return key === 'ldn_cookie_consent' ? consentValue : null;
    },
  };
  const context = {
    getLeadAttributionContext() { return {}; },
    CLICK_ID_KEYS: [], UTM_KEYS: [], FormData: TestFormData,
    crypto: { randomUUID() { return 'event-consent'; } },
    document: { referrer: 'https://search.example/results?q=private#fragment' },
    getClickIds() { return {}; }, getFbp() { return ''; }, getUtmParams() { return {}; },
    getOptionalTrackingConsent() { return consentValue === 'accepted' ? 'accepted' : (consentValue === 'declined' ? 'declined' : 'unset'); },
    getLeadAttributionConsent() { return consentValue === 'declined' ? 'declined' : 'accepted'; },
    sanitizeLeadUrl,
    markLeadConfirmationPending() { confirmationOrder.push('pending'); },
    trackFormSubmit() {},
    storeLeadConfirmationReceipt() {
      confirmationOrder.push('receipt');
      return receiptStored;
    },
    async sendConfirmedMetaLeadEvent(_formData, token) {
      assert.equal(token, 'proof', 'the stored confirmation proof must reach the Meta server action');
      confirmationOrder.push('meta');
    },
    async sendContactEmail(formData) {
      submittedFormData = formData;
      return { success: true, confirmationToken: 'proof' };
    },
    useRef(initialValue) { return { current: initialValue }; },
    useRouter() { return { push() { confirmationOrder.push('navigation'); } }; },
    window: {
      localStorage,
      location: { href: 'https://ldndecks.com/contact?email=private%40example.com#quote' },
    },
  };
  vm.runInNewContext(
    `${source}\nglobalThis.__exports = { useLeadSubmit };`,
    context,
    { filename: 'src/hooks/useLeadSubmit.js' }
  );
  const result = await context.__exports.useLeadSubmit()({ fields: {}, dataset: {} });
  return { submittedFormData, confirmationOrder, result };
}

const capture = layout.match(/id="click-id-capture"[\s\S]*?<\/Script>/)[0];
assert.equal(capture.includes('document.cookie'), false, 'initial capture must never write cookies');
assert.match(capture, /history\.pushState/, 'Next.js client navigations must restore pending click IDs onto the URL');
assert.match(capture, /history\.replaceState/, 'history.replaceState must keep pending click IDs on same-origin URLs');
assert.match(capture, /__ldnPendingAttribution/, 'URL passthrough must read the in-memory landing attribution');
assert.match(capture, /ldn_xp/, 'internally copied click IDs must be marked so session expiry can discard them');
const consentDefaultsBlock = layout.match(/id="gtm-consent-defaults"[\s\S]*?<\/Script>/)?.[0] || '';
const urlPassthroughCallIndex = layout.search(/gtag\(\s*['"]set['"]\s*,\s*['"]url_passthrough['"]\s*,\s*true\s*\)/);
const gtmScriptIndex = layout.indexOf('id="gtm-script"');
assert.match(
  consentDefaultsBlock,
  /gtag\(\s*['"]set['"]\s*,\s*['"]url_passthrough['"]\s*,\s*true\s*\)/,
  'Consent Mode must enable url_passthrough so paid click IDs survive navigation before cookies are accepted'
);
assert.ok(
  urlPassthroughCallIndex !== -1 && gtmScriptIndex !== -1 && urlPassthroughCallIndex < gtmScriptIndex,
  'url_passthrough must be rendered before the GTM container script'
);
assert.match(consentDefaultsBlock, /wait_for_update['"]?\s*:\s*500/, 'EEA Consent Mode defaults must wait for a CMP update');
assert.match(consentDefaultsBlock, /region\s*:\s*\[/, 'Consent Mode must set a region-scoped denied default');
for (const regionCode of ['AT', 'DE', 'FR', 'IE', 'GB', 'CH', 'IS', 'LI', 'NO']) {
  assert.match(consentDefaultsBlock, new RegExp(`['"]${regionCode}['"]`), `region-scoped denied default must include ${regionCode}`);
}
assert.match(consentDefaultsBlock, /globalPrivacyControl/, 'Consent defaults must honor Global Privacy Control');
assert.match(consentDefaultsBlock, /ldn_cookie_consent/, 'Consent defaults must read the stored CMP choice before GTM');
assert.match(
  consentDefaultsBlock,
  /gtag\('consent','default',granted\)/,
  'regions outside the denied list must default Consent Mode v2 signals to granted'
);
assert.doesNotMatch(
  consentDefaultsBlock,
  /window\.ldnConsentGranted\s*\?\s*['"]granted['"]\s*:\s*['"]denied['"]/,
  'Consent Mode defaults must no longer deny every visitor until Accept'
);

function runConsentDefaults({ consentValue = null, gpc = false, storageThrows = false } = {}) {
  const script = consentDefaultsBlock.match(/\{`([\s\S]*?)`\}/)?.[1];
  assert.ok(script, 'consent default inline script must be extractable');
  const dataLayer = [];
  const localStorage = {
    getItem(key) {
      if (storageThrows) throw new Error('blocked');
      return key === 'ldn_cookie_consent' ? consentValue : null;
    },
  };
  const context = {
    window: { dataLayer, localStorage, navigator: { globalPrivacyControl: gpc } },
    localStorage,
    navigator: { globalPrivacyControl: gpc },
    dataLayer,
  };
  context.window.dataLayer = dataLayer;
  vm.runInNewContext(script, context, { filename: 'gtm-consent-defaults.js' });
  const defaults = dataLayer.filter((entry) => entry[0] === 'consent' && entry[1] === 'default').map((entry) => entry[2]);
  return { context, defaults, dataLayer };
}

const usDefaults = runConsentDefaults();
assert.equal(usDefaults.defaults.length, 2, 'undecided visitors must receive a region default and a global default');
assert.equal(usDefaults.defaults[0].analytics_storage, 'denied');
assert.equal(usDefaults.defaults[0].wait_for_update, 500);
assert.ok(Array.isArray(usDefaults.defaults[0].region) && usDefaults.defaults[0].region.includes('DE') && usDefaults.defaults[0].region.includes('GB'));
assert.equal(usDefaults.defaults[1].analytics_storage, 'granted');
assert.equal(usDefaults.defaults[1].ad_storage, 'granted');
assert.equal(usDefaults.defaults[1].region, undefined);
assert.equal(usDefaults.context.window.ldnConsentGranted, false, 'pixel loaders must still wait for explicit Accept');
assert.equal(usDefaults.context.window.ldnAttributionAllowed, true, 'undecided visitors may keep first-party click IDs');

const declinedDefaults = runConsentDefaults({ consentValue: 'declined' });
assert.equal(declinedDefaults.defaults.length, 1);
assert.equal(declinedDefaults.defaults[0].analytics_storage, 'denied');
assert.equal(declinedDefaults.defaults[0].ad_storage, 'denied');
assert.equal(declinedDefaults.context.window.ldnAttributionAllowed, false);

const acceptedDefaults = runConsentDefaults({ consentValue: 'accepted' });
assert.equal(acceptedDefaults.defaults.length, 1);
assert.equal(acceptedDefaults.defaults[0].analytics_storage, 'granted');
assert.equal(acceptedDefaults.context.window.ldnConsentGranted, true);

const gpcDefaults = runConsentDefaults({ gpc: true });
assert.equal(gpcDefaults.defaults.length, 1);
assert.equal(gpcDefaults.defaults[0].ad_user_data, 'denied');
assert.equal(gpcDefaults.context.window.ldnAttributionAllowed, false);

const blockedStorageDefaults = runConsentDefaults({ storageThrows: true });
assert.equal(blockedStorageDefaults.defaults[1].analytics_storage, 'granted', 'blocked storage must still apply region defaults');
assert.equal(layout.includes('googletagmanager.com/ns.html'), false, 'GTM noscript bypass must be removed');
assert.equal(layout.includes('facebook.com/tr?id='), false, 'Meta noscript bypass must be removed');
assert.equal(layout.includes('ct.pinterest.com/v3/'), false, 'Pinterest noscript bypass must be removed');
assert.match(consent, /persistAttributionCookies\(\)/, 'accepting consent must persist current attribution');
assert.match(consent, /clearAttributionCookies\(\)/, 'declining consent must clear attribution storage');
assert.match(clickIds, /hasAnalyticsConsent/, 'attribution reads must be consent-aware');
// CallRail is retired from the site. A second dynamic-number-insertion
// loader must not be reintroduced alongside the WhatConverts cutover.
assert.doesNotMatch(
  layout,
  /callrail|calltrk|ldnLoadCallRail/i,
  'the root layout must not load CallRail or retain its DNS hint/listener'
);
const nextConfig = fs.readFileSync(new URL('../next.config.mjs', import.meta.url), 'utf8');
for (const directive of ['script-src', 'connect-src']) {
  const directiveLine = nextConfig.split('\n').find((line) => line.includes(`"${directive} `));
  assert.ok(directiveLine, `${directive} must exist in the report-only CSP`);
  assert.doesNotMatch(
    directiveLine,
    /callrail\.com|calltrk\.com/i,
    `${directive} must not retain retired CallRail endpoints`
  );
}
const scriptSrcLine = nextConfig.split('\n').find((line) => line.includes('"script-src '));
assert.match(
  scriptSrcLine,
  /https:\/\/scripts\.iconnode\.com/,
  'script-src must allow the WhatConverts script host'
);
const connectSrcLine = nextConfig.split('\n').find((line) => line.includes('"connect-src '));
assert.match(
  connectSrcLine,
  /https:\/\/scripts\.iconnode\.com https:\/\/process\.iconnode\.com https:\/\/p\.ksrndkehqnwntyxlhgto\.com/,
  'connect-src must allow WhatConverts collection hosts'
);
assert.match(
  nextConfig,
  /Content-Security-Policy-Report-Only/,
  'CSP must stay report-only'
);

assert.match(
  layout,
  /rel="dns-prefetch" href="https:\/\/scripts\.iconnode\.com"/,
  'WhatConverts host must be dns-prefetched with the other tracking hosts'
);
assert.match(
  layout,
  /https:\/\/scripts\.iconnode\.com\/180908\.js/,
  'WhatConverts profile 180908 must load over https'
);
assert.match(
  layout,
  /function ldnLoadWhatConverts\(\)\{if\(window\.__ldnWhatConvertsLoaded\|\|!window\.ldnConsentGranted\)return;/,
  'WhatConverts must not insert its script before optional tracking consent'
);
assert.match(
  layout,
  /addEventListener\("ldn:consent-accepted",ldnLoadWhatConverts\)/,
  'WhatConverts must load when the visitor accepts optional tracking'
);
const whatConvertsIndex = layout.indexOf('id="whatconverts-tracking"');
assert.ok(
  whatConvertsIndex > layout.indexOf('<body>') && whatConvertsIndex < layout.lastIndexOf('</body>'),
  'WhatConverts loader must sit in the root body, before </body>'
);
assert.match(
  layout.slice(whatConvertsIndex, whatConvertsIndex + 180),
  /strategy="afterInteractive"/,
  'WhatConverts loader must use next/script afterInteractive'
);

function runWhatConvertsLoader(consent) {
  const match = layout.match(/function ldnLoadWhatConverts\(\)\{[\s\S]*?addEventListener\("ldn:consent-accepted",ldnLoadWhatConverts\);/);
  assert.ok(match, 'WhatConverts loader source must be executable');
  const scripts = [];
  const listeners = {};
  const context = {
    window: {
      ldnConsentGranted: consent,
      addEventListener(name, fn) { listeners[name] = fn; },
    },
    document: {
      createElement() { return {}; },
      body: { appendChild(node) { scripts.push(node); } },
    },
  };
  vm.runInNewContext(match[0], context, { filename: 'whatconverts-tracking.js' });
  return { scripts, listeners, window: context.window };
}

const declinedWhatConverts = runWhatConvertsLoader(false);
assert.equal(declinedWhatConverts.scripts.length, 0, 'declined consent must not insert the WhatConverts script');
declinedWhatConverts.window.ldnConsentGranted = true;
declinedWhatConverts.listeners['ldn:consent-accepted']();
assert.equal(declinedWhatConverts.scripts.length, 1, 'accepting consent must insert the WhatConverts script once');
declinedWhatConverts.listeners['ldn:consent-accepted']();
assert.equal(declinedWhatConverts.scripts.length, 1, 'a second consent event must not insert WhatConverts twice');
assert.equal(
  declinedWhatConverts.scripts[0].src,
  'https://scripts.iconnode.com/180908.js'
);
assert.equal(declinedWhatConverts.scripts[0].type, 'text/javascript');

const acceptedWhatConverts = runWhatConvertsLoader(true);
assert.equal(acceptedWhatConverts.scripts.length, 1, 'stored consent must insert the WhatConverts script on load');

for (const consentValue of ['accepted', 'declined', null]) {
  leadPrivacyContext.window = {
    localStorage: { getItem() { return consentValue; } },
    navigator: { globalPrivacyControl: false },
  };
  const expectedOptional = consentValue === 'accepted' ? 'accepted' : (consentValue === 'declined' ? 'declined' : 'unset');
  assert.equal(
    getOptionalTrackingConsent(),
    expectedOptional,
    `consent helper must preserve exact ${expectedOptional} state`
  );
  assert.equal(
    getLeadAttributionConsent(),
    consentValue === 'declined' ? 'declined' : 'accepted',
    'click IDs must forward unless the visitor declined optional tracking'
  );
  const { submittedFormData: submitted, confirmationOrder } = await captureLeadSubmission(consentValue);
  assert.equal(
    submitted.get('optional_tracking_consent'),
    expectedOptional,
    `the client must pass the exact ${expectedOptional} consent state`
  );
  assert.equal(submitted.get('source_url'), 'https://ldndecks.com/contact');
  assert.equal(submitted.get('referrer'), 'https://search.example/results');
  assert.deepEqual(
    confirmationOrder,
    consentValue === 'accepted'
      ? ['receipt', 'meta', 'pending', 'navigation']
      : ['receipt', 'pending', 'navigation'],
    'Meta CAPI may start only after the browser stores the confirmation receipt'
  );
}
leadPrivacyContext.window = {
  localStorage: { getItem() { return null; } },
  navigator: { globalPrivacyControl: true },
};
assert.equal(getOptionalTrackingConsent(), 'declined', 'Global Privacy Control must count as a Decline for optional tracking');
assert.equal(getLeadAttributionConsent(), 'declined', 'Global Privacy Control must block click-ID forwarding');
leadPrivacyContext.window = {
  ldnConsentGranted: false,
  ldnAttributionAllowed: false,
  localStorage: { getItem() { return 'accepted'; } },
  navigator: { globalPrivacyControl: false },
};
assert.equal(
  getOptionalTrackingConsent(),
  'declined',
  'an in-memory Decline must override a stale stored Accept when localStorage writes fail'
);
assert.equal(getLeadAttributionConsent(), 'declined');
const unavailableStorage = await captureLeadSubmission('accepted', false);
assert.deepEqual(
  unavailableStorage.confirmationOrder,
  ['receipt'],
  'Meta CAPI and confirmation navigation must remain suppressed when receipt storage fails'
);
assert.equal(unavailableStorage.result.confirmationReady, false);

assert.equal(
  deriveServerLeadSource({
    requestReferrer: 'https://ldndecks.com/server-path?secret=1#private',
    submittedSourceUrl: 'https://evil.example/client-label',
  }),
  'https://ldndecks.com/server-path',
  'server request context must win over client-provided source labels'
);
assert.equal(
  deriveServerLeadSource({
    submittedSourceUrl: 'https://ldndecks.com/fallback?secret=1#private',
  }),
  'https://ldndecks.com/fallback',
  'sanitized client source is only a request-context fallback'
);

assert.match(
  leadSubmit,
  /sendConfirmedMetaLeadEvent\(formData,\s*result\.confirmationToken\)/,
  'the client must pass the signed receipt proof to the post-confirmation Meta action'
);
assert.match(
  sendEmail,
  /verifyLeadConfirmationToken\(eventId,\s*confirmationToken\)/,
  'the post-confirmation Meta server boundary must verify proof against event_id'
);
assert.match(
  sendEmail,
  /sendConfirmedMetaLeadEvent[\s\S]*optionalTrackingConsent\s*!==\s*['"]accepted['"]/,
  'the post-confirmation server boundary must reject every state except exact accepted consent'
);
assert.match(
  metaCapi,
  /optionalTrackingConsent\s*!==\s*['"]accepted['"]/,
  'the Meta CAPI transport boundary must reject every state except exact accepted consent'
);

const { normalizeLeadAttribution } = await import('data:text/javascript;base64,' + Buffer.from(fs.readFileSync(new URL('../src/lib/leadAttribution.js', import.meta.url), 'utf8')).toString('base64'));
const sendEmailSource = stripImports(sendEmail)
  .replaceAll('export async function ', 'async function ');
const callerMetaEvents = [];
const sendEmailContext = {
  console,
  FormData: TestFormData,
  normalizeLeadAttribution,
  process: { env: { EMAIL_TO: 'office@example.com', EMAIL_FROM: 'office@example.com' } },
  async headers() {
    return {
      get(name) {
        if (name === 'referer') return 'https://ldndecks.com/contact?private=1';
        if (name === 'user-agent') return 'test-agent';
        if (name === 'x-forwarded-for') return '192.0.2.1';
        return null;
      },
    };
  },
  async sendMetaLeadEvent(lead) { callerMetaEvents.push(lead); return { success: true }; },
  verifyLeadConfirmationToken(eventId, token) {
    return token === `proof-${eventId}`
      ? { ok: true }
      : { ok: false, reason: 'signature_mismatch' };
  },
  createLeadConfirmationToken() { return 'signed-proof'; },
  async sendGhlLead() { return { ok: false, skipped: true }; },
  async sendN8nWebsiteLead() { return { ok: false, skipped: true }; },
  async sendLeadNotificationEmail() { return { ok: true }; },
  deriveServerLeadSource,
  sanitizeLeadUrl,
};
vm.runInNewContext(
  `${sendEmailSource}\nglobalThis.__sendEmail = { sendContactEmail, sendConfirmedMetaLeadEvent };`,
  sendEmailContext,
  { filename: 'src/server/sendEmail.js' }
);
for (const consentValue of ['declined', 'accepted']) {
  const result = await sendEmailContext.__sendEmail.sendContactEmail(new TestFormData({
    fields: {
      event_id: `event-${consentValue}`,
      email: `${consentValue}@example.com`,
      phone: '202-555-0147',
      optional_tracking_consent: consentValue,
      source_url: 'https://ldndecks.com/contact?private=1',
    },
  }));
  assert.equal(result.success, true, `${consentValue} consent must not block operational lead delivery`);
}
assert.equal(
  callerMetaEvents.length,
  0,
  'operational lead delivery must not invoke Meta before receipt storage succeeds'
);
const makeConfirmedMetaForm = (consentValue, eventId = `event-${consentValue}`) => new TestFormData({
  fields: {
    event_id: eventId,
    email: `${consentValue}@example.com`,
    phone: '202-555-0147',
    optional_tracking_consent: consentValue,
    source_url: 'https://ldndecks.com/contact?private=1',
  },
});
await sendEmailContext.__sendEmail.sendConfirmedMetaLeadEvent(
  makeConfirmedMetaForm('declined'),
  'proof-event-declined'
);
await sendEmailContext.__sendEmail.sendConfirmedMetaLeadEvent(
  makeConfirmedMetaForm('accepted'),
  'invalid-proof'
);
await sendEmailContext.__sendEmail.sendConfirmedMetaLeadEvent(
  makeConfirmedMetaForm('accepted'),
  ''
);
assert.equal(
  callerMetaEvents.length,
  0,
  'declined consent and missing or invalid proof must never invoke Meta CAPI'
);
await sendEmailContext.__sendEmail.sendConfirmedMetaLeadEvent(
  makeConfirmedMetaForm('accepted'),
  'proof-event-accepted'
);
assert.equal(callerMetaEvents.length, 1, 'only the accepted proof-verified lead may invoke Meta CAPI');
assert.equal(callerMetaEvents[0].optionalTrackingConsent, 'accepted');
assert.equal(callerMetaEvents[0].eventSourceUrl, 'https://ldndecks.com/contact');

const capiSource = stripImports(metaCapi)
  .replaceAll('export async function ', 'async function ');
const capiFetches = [];
const capiContext = {
  crypto,
  console,
  Date,
  process: { env: { META_PIXEL_ID: 'pixel-test', META_CAPI_ACCESS_TOKEN: 'token-test' } },
  async fetch(url, options) {
    capiFetches.push({ url, options });
    return { ok: true, async json() { return { events_received: 1 }; } };
  },
};
vm.runInNewContext(
  `${capiSource}\nglobalThis.__capi = { sendMetaLeadEvent };`,
  capiContext,
  { filename: 'src/server/metaCapi.js' }
);
await capiContext.__capi.sendMetaLeadEvent({
  email: 'declined@example.com',
  optionalTrackingConsent: 'declined',
});
assert.equal(capiFetches.length, 0, 'declined consent must not reach the Meta transport');
await capiContext.__capi.sendMetaLeadEvent({
  email: 'accepted@example.com',
  optionalTrackingConsent: 'accepted',
});
assert.equal(capiFetches.length, 1, 'accepted consent may reach the Meta transport');

console.log('Consent-safe tracking checks passed.');
