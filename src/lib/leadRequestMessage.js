// Hidden lead "message" prefill. City pages and paid landing pages share
// PaidSearchLeadForm. Organic visits use the city-page label. A visit keeps
// the historical paid-search label only when this page load is actually paid:
// a gclid, or utm_medium of cpc, ppc, or paid. Stale cookies are ignored so a
// later organic visit is not labeled as paid search.

export const PAID_SEARCH_REQUEST_PREFIX = 'Paid search written estimate request for ';
export const ORGANIC_CITY_REQUEST_PREFIX = 'Organic city page request for ';

const PAID_MEDIUMS = new Set(['cpc', 'ppc', 'paid']);

export function isPaidVisit({ gclid = '', utmMedium = '' } = {}) {
  if (String(gclid).trim()) return true;
  return PAID_MEDIUMS.has(String(utmMedium).trim().toLowerCase());
}

export function leadRequestMessage(service, signals) {
  const prefix = isPaidVisit(signals)
    ? PAID_SEARCH_REQUEST_PREFIX
    : ORGANIC_CITY_REQUEST_PREFIX;
  return `${prefix}${service}.`;
}

export function readVisitPaidSignals(win) {
  const target = win === undefined
    ? (typeof window === 'undefined' ? undefined : window)
    : win;
  if (!target) return { gclid: '', utmMedium: '' };

  let gclid = '';
  let utmMedium = '';
  try {
    const href = target.location?.href;
    if (href) {
      const params = new URL(href).searchParams;
      gclid = params.get('gclid') || '';
      utmMedium = params.get('utm_medium') || '';
    }
  } catch {
    // A malformed location falls through to the pending touch captured at load.
  }

  const pending = target.__ldnPendingAttribution || {};
  if (!String(gclid).trim() && pending.gclid) gclid = String(pending.gclid);
  if (!String(utmMedium).trim() && pending.utm_medium) utmMedium = String(pending.utm_medium);
  return { gclid, utmMedium };
}
