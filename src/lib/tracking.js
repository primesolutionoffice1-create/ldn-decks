// src/lib/tracking.js
// GTM dataLayer helpers for ldndecks.com - SSR safe

import { recordDedupHit } from '@/lib/attribution-debug';
import { getClickIds, getUtmParams, hasAnalyticsConsent, claimChatGPTArrival, getLeadAttributionContext } from '@/lib/clickIds';
import { BUSINESS } from '@/lib/business';
import { trackRedditConfirmedLead } from '@/lib/redditTracking';
import { safeCampaign, safePagePath } from '@/lib/leadAttribution';
import { trackOpenAIConfirmedLead, isOpenAIMeasurementAllowed } from '@/lib/openaiTracking';
import { track as trackVercelEvent } from '@vercel/analytics';

const firedLeadIds = new Set();
const pendingFunnelContexts = new Map();

function ensureTagLayer() {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtagFallback() {
      window.dataLayer.push(arguments);
    };
  }
}

/**
 * Push event to GTM dataLayer - no-ops on server render
 */
function push(event) {
  if (typeof window === 'undefined') return;
  ensureTagLayer();
  window.dataLayer.push(event);
}

function hasSessionEventFired(key) {
  if (typeof window === 'undefined' || !key) return false;
  try {
    if (!window.sessionStorage) return false;
    if (window.sessionStorage.getItem(key)) return true;
    window.sessionStorage.setItem(key, '1');
    return false;
  } catch {
    return false;
  }
}

function leadPendingKey(eventId) {
  return eventId ? `lead_pending_${eventId}` : null;
}

function leadFiredKey(eventId) {
  return eventId ? `lead_fired_${eventId}` : null;
}

function leadAttributionKey(eventId) {
  return eventId ? `lead_attribution_${eventId}` : null;
}

function getPendingLeadSet() {
  if (typeof window === 'undefined') return null;
  window.__ldnPendingLeadIds = window.__ldnPendingLeadIds || new Set();
  return window.__ldnPendingLeadIds;
}

export function markLeadConfirmationPending(eventId) {
  if (typeof window === 'undefined' || !eventId) return;
  const pendingSet = getPendingLeadSet();
  if (pendingSet) pendingSet.add(eventId);
  try {
    if (window.sessionStorage) {
      window.sessionStorage.setItem(leadPendingKey(eventId), '1');
    }
  } catch {
    // Browser storage can fail in private/embedded contexts; the in-memory
    // pending set still protects the same SPA submission flow.
  }
}

function storeLeadAttributionPayload(eventId, payload) {
  if (typeof window === 'undefined' || !eventId || !payload) return;
  try {
    if (window.sessionStorage) {
      window.sessionStorage.setItem(leadAttributionKey(eventId), JSON.stringify(payload));
    }
  } catch {
    // Enhanced-conversion enrichment is best effort. The conversion event still
    // fires without it when browser storage is unavailable or blocked.
  }
}

function consumeLeadAttributionPayload(eventId) {
  if (typeof window === 'undefined' || !eventId) return {};
  try {
    const key = leadAttributionKey(eventId);
    const raw = window.sessionStorage?.getItem(key);
    if (!raw) return {};
    window.sessionStorage.removeItem(key);
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function consumeLeadConfirmationPending(eventId) {
  if (typeof window === 'undefined' || !eventId) return false;
  const pendingSet = getPendingLeadSet();
  if (pendingSet?.has(eventId)) {
    pendingSet.delete(eventId);
    try {
      if (window.sessionStorage) window.sessionStorage.removeItem(leadPendingKey(eventId));
    } catch {}
    return true;
  }
  try {
    if (window.sessionStorage?.getItem(leadPendingKey(eventId))) {
      window.sessionStorage.removeItem(leadPendingKey(eventId));
      return true;
    }
  } catch {}
  return false;
}

/**
 * Track deck payment estimator interactions.
 * These events are GA4/GTM friendly and intentionally stay separate from
 * lead-conversion events. They describe calculator engagement only.
 */
export function trackEstimatorEvent(eventName, {
  amount,
  apr,
  years,
  monthlyPayment,
  totalInterest,
  ctaLocation,
  optionType,
  dedupeKey,
} = {}) {
  if (typeof window === 'undefined' || !eventName) return;
  const eventKey = dedupeKey ? `estimator_${eventName}_${dedupeKey}` : null;
  if (hasSessionEventFired(eventKey)) return;

  push({
    event: eventName,
    tool_name: 'deck_payment_estimator',
    project_amount: typeof amount === 'number' ? amount : null,
    estimated_apr: typeof apr === 'number' ? apr : null,
    loan_term_years: typeof years === 'number' ? years : null,
    estimated_monthly_payment: typeof monthlyPayment === 'number' ? Math.round(monthlyPayment) : null,
    estimated_total_interest: typeof totalInterest === 'number' ? Math.round(totalInterest) : null,
    cta_location: ctaLocation || null,
    financing_option: optionType || null,
    page_location: window.location.href,
    page_path: window.location.pathname,
  });
}

function trackPinterestLead({ eventId } = {}) {
  if (typeof window === 'undefined') {
    return;
  }

  const payload = { event_id: eventId || undefined };
  let attempts = 0;

  function sendWhenReady() {
    if (typeof window.pintrk === 'function') {
      window.pintrk('track', 'lead', payload);
      return;
    }

    attempts += 1;
    if (attempts < 10) {
      window.setTimeout(sendWhenReady, 500);
    }
  }

  sendWhenReady();
}

function trackMetaLead({ eventId } = {}) {
  if (typeof window === 'undefined') {
    return;
  }

  let attempts = 0;

  function sendWhenReady() {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', {}, eventId ? { eventID: eventId } : undefined);
      return;
    }

    attempts += 1;
    if (attempts < 10) {
      window.setTimeout(sendWhenReady, 500);
    }
  }

  sendWhenReady();
}

export function trackMetaPageView() {
  if (typeof window === 'undefined') {
    return;
  }

  let attempts = 0;

  function sendWhenReady() {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'PageView');
      return;
    }

    attempts += 1;
    if (attempts < 10) {
      window.setTimeout(sendWhenReady, 500);
    }
  }

  sendWhenReady();
}

/**
 * Track quote form submission
 * Fires: form_submit attribution payload.
 * GA4 generate_lead is emitted only after server confirmation, when GTM maps
 * lead_confirmed to the authoritative conversion event.
 * Google Ads direct conversion fires after the server confirms the submit in
 * useLeadSubmit, using the same event_id and attribution payload.
 * Click IDs (gclid/gbraid/wbraid/fbclid/msclkid) are pushed to dataLayer so GTM
 * can forward them to Google Ads conversion tags and store for offline import.
 * page_path, form_id, and geo are extra GA4 parameters on this same event.
 * They do not add a Google Ads conversion and they do not emit qualified_lead.
 *
 * firstName/lastName/zip carry user-provided data for Google Ads Enhanced
 * Conversions for Web. GTM's Google Ads conversion tag template hashes
 * these client-side before the conversion request leaves the browser; no
 * plaintext PII reaches Google.
 */
export function trackFormSubmit({
  email,
  phone,
  firstName,
  lastName,
  address,
  zip,
  city,
  state,
  service,
  timeline,
  budgetRange,
  materialInterest,
  homeownerStatus,
  hoa,
  formLocation,
  formId,
  formType = 'quote',
  clickIds = {},
  utmParams = {},
  eventId,
  pageContext,
  funnelContext = getLeadAttributionContext(),
} = {}) {
  if (typeof window === 'undefined') return;
  const leadEventId = eventId || `lead_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  const attributionPayload = {
    form_type: formType,
    form_location: formLocation || formType,
    email: email || null,
    phone: phone || null,
    first_name: firstName || null,
    last_name: lastName || null,
    street: address || null,
    zip: zip || null,
    city: city || null,
    state: state || null,
    country: 'US',
    service: service || null,
    timeline: timeline || null,
    budget_range: budgetRange || null,
    material_interest: materialInterest || null,
    homeowner_status: homeownerStatus || null,
    hoa_permit_status: hoa || null,
    ...pageContextPayload(pageContext),
    gclid: clickIds.gclid || null,
    gbraid: clickIds.gbraid || null,
    wbraid: clickIds.wbraid || null,
    fbclid: clickIds.fbclid || null,
    msclkid: clickIds.msclkid || null,
    utm_source: utmParams.utm_source || null,
    utm_medium: utmParams.utm_medium || null,
    utm_campaign: utmParams.utm_campaign || null,
    utm_content: utmParams.utm_content || null,
    utm_term: utmParams.utm_term || null,
  };
  pendingFunnelContexts.set(leadEventId, funnelContext);
  storeLeadAttributionPayload(leadEventId, { ...attributionPayload, funnel_context: funnelContext });

  push({
    event: 'form_submit',
    event_id: leadEventId,
    transaction_id: leadEventId,
    ...attributionPayload,
    page: window.location.pathname,
    page_path: window.location.pathname,
    form_id: formId || formLocation || formType,
    geo: estimateGeoFromFields({ zip, city }),
  });

  return { eventId: leadEventId, attributionPayload };
}

/**
 * Track phone number click
 * Fires: GA4 phone_call_click (engagement signal).
 *
 * Note: phone_click is a vanity event — click != actual call. Use Google
 * Ads call asset + website call-tracking forwarding numbers as the real
 * phone-conversion signal. Keep this event for GA4 reporting and
 * audience building only.
 */
export function trackPhoneClick(event) {
  if (typeof window === 'undefined') return;
  const clickIds = getClickIds();
  const utmParams = getUtmParams();
  const currentTarget = event?.currentTarget;
  const linkText = currentTarget?.textContent?.replace(/\s+/g, ' ').trim().slice(0, 120) || null;
  const ctaLocation =
    currentTarget?.dataset?.ctaLocation ||
    currentTarget?.getAttribute?.('aria-label') ||
    null;

  push({
    event: 'phone_click',
    event_id: `phone_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`,
    phone_source: 'tel_link',
    phone_number: BUSINESS.telephone,
    link_text: linkText,
    cta_location: ctaLocation,
    page_location: window.location.href,
    page_path: window.location.pathname,
    page: window.location.pathname,
    gclid: clickIds.gclid || null,
    gbraid: clickIds.gbraid || null,
    wbraid: clickIds.wbraid || null,
    fbclid: clickIds.fbclid || null,
    msclkid: clickIds.msclkid || null,
    utm_source: utmParams.utm_source || null,
    utm_medium: utmParams.utm_medium || null,
    utm_campaign: utmParams.utm_campaign || null,
    utm_content: utmParams.utm_content || null,
    utm_term: utmParams.utm_term || null,
  });
  trackVercelEvent('phone_cta_click', {
    path: window.location.pathname,
    cta_location: ctaLocation,
  });
}

function pageContextPayload(pageContext = {}) {
  return {
    city: pageContext.city || null,
    county: pageContext.county || null,
    service: pageContext.service || null,
    page_type: pageContext.pageType || null,
  };
}

function clipGeo(value) {
  return String(value).replace(/\s+/g, ' ').trim().slice(0, 80);
}

function readNamedField(form, name) {
  if (form?.elements && typeof form.elements.namedItem === 'function') {
    const field = form.elements.namedItem(name);
    if (!field || !('value' in field) || typeof field.value !== 'string') return '';
    return field.value.trim();
  }
  if (typeof document === 'undefined') return '';
  const field = document.querySelector(`[name="${name}"]`);
  if (!field || typeof field.value !== 'string') return '';
  return field.value.trim();
}

/**
 * ZIP wins when a zip field is filled. Otherwise the city field.
 * Empty or absent fields stay 'unknown' so CTA clicks before a form
 * is filled do not invent a location.
 */
export function readEstimateGeo(form) {
  const zip = readNamedField(form, 'zip')
    || readNamedField(form, 'postalCode')
    || readNamedField(form, 'postal');
  if (zip) return clipGeo(zip);
  const city = readNamedField(form, 'city');
  if (city) return clipGeo(city);
  return 'unknown';
}

export function estimateGeoFromFields({ zip, city } = {}) {
  const zipValue = typeof zip === 'string' ? zip.trim() : '';
  if (zipValue) return clipGeo(zipValue);
  const cityValue = typeof city === 'string' ? city.trim() : '';
  if (cityValue) return clipGeo(cityValue);
  return 'unknown';
}

function estimateFormId(form, fallback) {
  return form?.id || form?.dataset?.formId || form?.dataset?.formLocation || fallback || 'estimate_form';
}

/**
 * First real interaction with an estimate form. Fires once per form element.
 * Honeypot focus does not count. This stays separate from form_submit and
 * from any later qualified-lead signal.
 */
export function trackFormStart(form, eventTarget) {
  if (typeof window === 'undefined' || !form) return;
  if (form.dataset?.estimateFormStart === '1') return;
  const fieldName = eventTarget?.name || eventTarget?.getAttribute?.('name');
  if (fieldName === 'ldn_extra_field') return;
  if (form.dataset) form.dataset.estimateFormStart = '1';
  push({
    event: 'form_start',
    page_path: window.location.pathname,
    form_id: estimateFormId(form),
    geo: readEstimateGeo(form),
  });
}

export function onEstimateFormFocus(event) {
  trackFormStart(event.currentTarget, event.target);
}

export function trackPhoneClickWithContext({ ctaLocation, pageContext } = {}) {
  if (typeof window === 'undefined') return;
  push({
    event: 'phone_click',
    phone_source: 'tel_link',
    cta_location: ctaLocation || null,
    ...pageContextPayload(pageContext),
    page_location: window.location.href,
    page_path: window.location.pathname,
    page: window.location.pathname,
  });
  trackVercelEvent('phone_cta_click', {
    path: window.location.pathname,
    cta_location: ctaLocation || null,
  });
}

export function trackEmailClick({ ctaLocation, email, pageContext } = {}) {
  if (typeof window === 'undefined') return;
  push({
    event: 'email_click',
    email_source: 'mailto_link',
    cta_location: ctaLocation || null,
    email: email || null,
    ...pageContextPayload(pageContext),
    page_location: window.location.href,
    page_path: window.location.pathname,
  });
}

export function trackCtaClick({ ctaLocation, ctaLabel, ctaText, href, pageContext, geo } = {}) {
  if (typeof window === 'undefined') return;
  const text = ctaText || ctaLabel || null;
  push({
    event: 'cta_click',
    cta_location: ctaLocation || null,
    cta_label: ctaLabel || text,
    cta_text: text,
    cta_href: href || null,
    geo: geo || readEstimateGeo(),
    ...pageContextPayload(pageContext),
    page_location: window.location.href,
    page_path: window.location.pathname,
  });
}

/**
 * Fires the authoritative lead conversion event on /thank-you page-view
 * after ThankYouTracking verifies the server-issued confirmation token.
 * GTM owns the Google Ads conversion dispatch for this event so there is one
 * accountable Ads conversion path for every verified lead.
 *
 * event_id matches the one passed into ContactForm's form_submit event,
 * enabling client-side dedup in this module and GTM.
 *
 * Anti-replay: useEffect re-runs on /thank-you reload or back-forward
 * navigation; without a guard, each re-mount fires another conversion
 * with the same event_id. GTM transaction_id dedup catches this in the
 * tag layer, while an in-memory Set plus sessionStorage block repeat fires
 * in the current browser context.
 * Server-side proof verification in ThankYouTracking is the authority
 * that this was a real submitted lead, so local pending state is consumed
 * when present but must not block a verified conversion.
 */
export function trackLeadConfirmed({ eventId, confirmationPath = 'thank_you' } = {}) {
  if (typeof window === 'undefined') return;
  if (!eventId) return;

  if (firedLeadIds.has(eventId)) {
    recordDedupHit();
    return;
  }

  const firedKey = leadFiredKey(eventId);
  try {
    if (window.sessionStorage && window.sessionStorage.getItem(firedKey)) {
      recordDedupHit();
      return;
    }
  } catch {
    // sessionStorage unavailable; continue with the pending-lead guard below.
  }

  // Mark the ID before any downstream dispatch. This remains effective when
  // sessionStorage is blocked or throws in private/embedded contexts.
  firedLeadIds.add(eventId);
  consumeLeadConfirmationPending(eventId);

  try {
    if (window.sessionStorage) window.sessionStorage.setItem(firedKey, '1');
  } catch {
    // The in-memory Set remains the current-page dedup fallback.
  }

  const attributionPayload = consumeLeadAttributionPayload(eventId);

  push({
    event: 'lead_confirmed',
    event_id: eventId,
    transaction_id: eventId,
    ...attributionPayload,
    page_location: window.location.href,
    page_path: window.location.pathname,
    page: window.location.pathname,
  });
  const funnel = pendingFunnelContexts.get(eventId) || attributionPayload.funnel_context || {};
  pendingFunnelContexts.delete(eventId);
  if (hasAnalyticsConsent()) {
    trackVercelEvent('lead_confirmed', {
      path: safePagePath(window.location.pathname),
      channel: ['chatgpt_paid','chatgpt_organic','other_tagged','direct_or_unknown'].includes(funnel.attribution_channel) ? funnel.attribution_channel : 'direct_or_unknown',
      attribution_basis: ['utm_session','persisted_last_non_direct','legacy_cookie','external_referral'].includes(funnel.attribution_basis) ? funnel.attribution_basis : 'unknown',
      campaign: safeCampaign(funnel.campaign),
      first_landing_path: safePagePath(funnel.first_landing_path),
      submit_page_path: safePagePath(funnel.submit_page_path),
      arrival_observed: funnel.arrival_observed === true,
      arrival_campaign: safeCampaign(funnel.arrival_campaign),
      arrival_channel: ['chatgpt_paid','chatgpt_organic'].includes(funnel.arrival_channel) ? funnel.arrival_channel : 'unknown',
      confirmation_path: confirmationPath === 'inline' ? 'inline' : 'thank_you',
    });
  }
  trackMetaLead({ eventId });
  trackPinterestLead({ eventId });
  void trackRedditConfirmedLead({ eventId }).catch(() => {});
  void trackOpenAIConfirmedLead({ eventId }).catch(() => {});
}

export function trackChatGPTArrival() {
  if (!hasAnalyticsConsent() || !isOpenAIMeasurementAllowed()) return;
  const properties = claimChatGPTArrival();
  if (properties) trackVercelEvent('chatgpt_arrival', properties);
}
