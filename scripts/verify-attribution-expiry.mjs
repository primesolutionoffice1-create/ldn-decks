import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = (path) => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const strip = (source) => source
  .replace(/^\s*import[\s\S]*?;\n/gm, '')
  .replace(/export (async )?function /g, '$1function ')
  .replace(/export const /g, 'const ');

function storage() {
  const values = new Map();
  return {
    getItem(key) { return values.get(key) || null; },
    setItem(key, value) { values.set(key, String(value)); },
    removeItem(key) { values.delete(key); },
  };
}

function browser(href) {
  const cookies = new Map();
  let now = 1_000_000;
  let writes = 0;
  const document = { referrer: '' };
  Object.defineProperty(document, 'cookie', {
    get() { return [...cookies].map(([key, value]) => `${key}=${value}`).join('; '); },
    set(value) {
      writes += 1;
      const [pair, ...rest] = value.split(';');
      const [key, cookieValue] = pair.split('=');
      if (rest.some((part) => part.trim() === 'max-age=0')) cookies.delete(key);
      else cookies.set(key, cookieValue);
    },
  });
  const window = {
    ldnConsentGranted: true,
    location: new URL(href),
    history: {
      state: null,
      replaceState(_state, _title, next) {
        window.location = new URL(String(next), window.location.origin);
      },
    },
    localStorage: { getItem() { return 'accepted'; } },
    sessionStorage: storage(),
    __ldnFirstLanding: new URL(href).pathname,
    __ldnPendingAttribution: {},
  };
  const context = {
    window,
    document,
    URL,
    URLSearchParams,
    Date: { now: () => now },
    console,
  };
  vm.runInNewContext(
    `${strip(read('src/lib/leadAttribution.js'))}\n${strip(read('src/lib/clickIds.js'))}\nglobalThis.api={captureAttributionContext,getClickIds,isInternallyPropagatedUrl};`,
    context,
  );
  return {
    window,
    api: context.api,
    cookies,
    get writes() { return writes; },
    advance(ms) { now += ms; },
  };
}

const layout = read('src/app/layout.js');
assert.match(layout, /ldn_xp/, 'internal URL passthrough must mark copied attribution params');

const session = browser('https://ldndecks.com/?gclid=old-paid-click');
session.window.__ldnPendingAttribution = { gclid: 'old-paid-click' };
session.api.captureAttributionContext();
assert.equal(session.api.getClickIds().gclid, 'old-paid-click');
assert.equal(session.cookies.get('gclid'), 'old-paid-click');
const writesAfterLanding = session.writes;

session.window.location = new URL('https://ldndecks.com/get-estimate?gclid=old-paid-click&ldn_xp=1');
session.window.__ldnPropagatedAttribution = true;
assert.equal(session.api.isInternallyPropagatedUrl(), true);
assert.equal(session.api.captureAttributionContext().touch.gclid, 'old-paid-click');

session.advance(31 * 60 * 1000);
const expired = session.api.captureAttributionContext();
assert.equal(expired.touch, undefined, 'expired session must discard the old paid touch');
assert.equal(session.api.getClickIds().gclid, 'old-paid-click', '90-day cookies may still hold the prior click');
assert.equal(session.window.location.searchParams.get('gclid'), null, 'expired propagated gclid must be stripped from the URL');
assert.equal(session.window.location.searchParams.get('ldn_xp'), null, 'expired passthrough marker must be stripped from the URL');
assert.equal(session.writes, writesAfterLanding, 'expiry must not renew attribution cookies from propagated params');
assert.equal(Object.keys(session.window.__ldnPendingAttribution || {}).length, 0);

const fresh = browser('https://ldndecks.com/?gclid=old-paid-click');
fresh.api.captureAttributionContext();
fresh.advance(31 * 60 * 1000);
fresh.window.location = new URL('https://ldndecks.com/?gclid=new-paid-click');
fresh.window.__ldnPendingAttribution = { gclid: 'new-paid-click' };
assert.equal(fresh.api.captureAttributionContext().touch.gclid, 'new-paid-click');
assert.equal(fresh.cookies.get('gclid'), 'new-paid-click');

console.log('PASS: 31-minute attribution expiry ignores internally propagated click IDs and does not renew cookies.');
