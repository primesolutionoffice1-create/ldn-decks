const CONSENT_KEY = 'ldn_cookie_consent';

export function sanitizeLeadUrl(value, baseUrl) {
  if (!value) return '';

  try {
    const parsed = baseUrl ? new URL(String(value), baseUrl) : new URL(String(value));
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
    return `${parsed.origin}${parsed.pathname}`;
  } catch {
    return '';
  }
}

function readStoredConsentChoice() {
  try {
    return window.localStorage?.getItem(CONSENT_KEY) || null;
  } catch {
    return null;
  }
}

function hasGlobalPrivacyControl() {
  try {
    return window.navigator?.globalPrivacyControl === true;
  } catch {
    return false;
  }
}

export function getOptionalTrackingConsent() {
  if (typeof window === 'undefined') return 'declined';

  // An in-page Decline must win over a stale stored Accept when writes fail.
  if (window.ldnAttributionAllowed === false) return 'declined';
  if (window.ldnConsentGranted === true) return 'accepted';
  const choice = readStoredConsentChoice();
  if (choice === 'accepted') return 'accepted';
  if (choice === 'declined' || hasGlobalPrivacyControl()) return 'declined';
  return 'unset';
}

export function getLeadAttributionConsent() {
  if (typeof window === 'undefined') return 'declined';
  if (typeof window.ldnAttributionAllowed === 'boolean') {
    return window.ldnAttributionAllowed ? 'accepted' : 'declined';
  }
  const choice = readStoredConsentChoice();
  if (choice === 'declined') return 'declined';
  if (choice === 'accepted' || window.ldnConsentGranted === true) return 'accepted';
  if (hasGlobalPrivacyControl()) return 'declined';
  return 'accepted';
}

export function deriveServerLeadSource({ requestReferrer, submittedSourceUrl } = {}) {
  return sanitizeLeadUrl(requestReferrer) || sanitizeLeadUrl(submittedSourceUrl);
}
