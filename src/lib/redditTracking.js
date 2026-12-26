// Reddit Pixel helpers. Match keys stay off the browser pixel; hashed email
// and phone, when approved, are sent only through the server Conversions API.
export const REDDIT_PIXEL_ID = 'a2_iwh4hjnt917a';

const VIEW_CONTENT_EXACT = new Set([
  '/composite-decks',
  '/screened-porches',
  '/trex-decks',
  '/timbertech-decks',
  '/covered-deck-builder-northern-virginia',
  '/screened-porch-builder-northern-virginia',
  '/projects',
  '/before-and-after',
  '/deck-cost-calculator',
  '/trex-vs-timbertech-vs-azek',
  '/services',
  '/get-estimate',
  '/composite-deck-cost-northern-virginia',
  '/timbertech-azek-deck-cost-northern-virginia',
  '/monthly-payment-composite-deck-northern-virginia',
  '/trex-deck-cost-monthly-payment',
]);

function allowed() {
  if (typeof window === 'undefined' || window.ldnConsentGranted !== true) return false;
  if (/^\/(admin|api)(\/|$)/.test(window.location.pathname)) return false;
  const params = new URLSearchParams(window.location.search);
  // Never load or dispatch while a confirmation credential is in the URL.
  return !params.has('proof') && !params.has('eid');
}

function state() {
  return window.__ldnReddit || (window.__ldnReddit = {
    loading: null, ready: false, initialized: false, page: null, viewContent: null,
    leads: new Set(), custom: new Set(),
  });
}

function load() {
  if (!allowed()) return Promise.resolve(false);
  const s = state();
  if (s.ready) return Promise.resolve(true);
  if (s.loading) return s.loading;
  s.loading = new Promise((resolve) => {
    // Do not take over another integration or risk initializing this pixel twice.
    if (window.rdt) { resolve(false); return; }
    const queue = function (...args) {
      if (queue.sendEvent) queue.sendEvent(...args);
      else queue.callQueue.push(args);
    };
    queue.callQueue = [];
    window.rdt = queue;
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.redditstatic.com/ads/pixel.js?pixel_id=${REDDIT_PIXEL_ID}`;
    script.onload = () => {
      s.ready = true;
      resolve(true);
    };
    script.onerror = () => { resolve(false); };
    document.head.appendChild(script);
  });
  return s.loading;
}

function initialize() {
  const s = state();
  if (!s.initialized) {
    window.rdt('init', REDDIT_PIXEL_ID);
    s.initialized = true;
  }
}

function sessionSeen(key) {
  try { return Boolean(window.sessionStorage.getItem(key)); } catch { return false; }
}

function markSession(key) {
  try { window.sessionStorage.setItem(key, '1'); } catch {}
}

export function isRedditViewContentPath(pathname = '') {
  const path = String(pathname || '').split('?')[0].replace(/\/+$/, '') || '/';
  if (VIEW_CONTENT_EXACT.has(path)) return true;
  if (path.startsWith('/services/')) return true;
  if (path.startsWith('/projects/')) return true;
  if (path.startsWith('/composite-decks/')) return true;
  if (path.startsWith('/screened-porches/')) return true;
  if (/^\/deck-builder-[a-z0-9-]+-va$/.test(path)) return true;
  if (/^\/(outdoor-living|patios|pergolas|wood-decks|service)\/[a-z0-9-]+$/.test(path)) return true;
  if (/(^|\/)(.*-)?(cost|calculator|monthly-payment|financing)(-|\/|$)/.test(path)) return true;
  return false;
}

export async function trackRedditPageVisit() {
  if (!allowed() || !(await load()) || !allowed()) return false;
  initialize();
  const s = state();
  const page = window.location.pathname;
  if (s.page === page) return false;
  window.rdt('track', 'PageVisit');
  s.page = page;
  return true;
}

export async function trackRedditViewContent() {
  if (typeof window === 'undefined') return false;
  const s = state();
  const page = window.location.pathname;
  if (!isRedditViewContentPath(page)) {
    s.viewContent = null;
    return false;
  }
  if (!allowed()) return false;
  if (!(await load()) || !allowed()) return false;
  initialize();
  if (s.viewContent === page) return false;
  window.rdt('track', 'ViewContent');
  s.viewContent = page;
  return true;
}

export async function trackRedditCustomEvent(customEventName, { onceKey } = {}) {
  if (!customEventName || !allowed()) return false;
  if (!(await load()) || !allowed()) return false;
  initialize();
  const s = state();
  const key = onceKey || '';
  if (key) {
    if (s.custom.has(key) || sessionSeen(`ldn_reddit_custom_${key}`)) return false;
  }
  window.rdt('track', 'Custom', { customEventName });
  if (key) {
    s.custom.add(key);
    markSession(`ldn_reddit_custom_${key}`);
  }
  return true;
}

export async function trackRedditEstimateFormStart({ formLocation } = {}) {
  const location = String(formLocation || 'estimate_form').slice(0, 80);
  const page = typeof window === 'undefined' ? '' : window.location.pathname;
  return trackRedditCustomEvent('EstimateFormStart', {
    onceKey: `estimate_form_start_${page}_${location}`,
  });
}

export async function trackRedditCalculatorComplete() {
  return trackRedditCustomEvent('CalculatorComplete', { onceKey: 'calculator_complete' });
}

export async function trackRedditPhoneClick() {
  return trackRedditCustomEvent('PhoneClick');
}

// Called exclusively from the existing server-verified lead_confirmed path.
export async function trackRedditConfirmedLead({ eventId } = {}) {
  if (!eventId || !allowed()) return false;
  if (!(await load()) || !allowed()) return false;
  initialize();
  const s = state();
  const key = `ldn_reddit_lead_${eventId}`;
  if (s.leads.has(eventId)) return false;
  try { if (window.sessionStorage.getItem(key)) return false; } catch {}
  window.rdt('track', 'Lead', { conversionId: eventId });
  s.leads.add(eventId);
  try { window.sessionStorage.setItem(key, '1'); } catch {}
  return true;
}
