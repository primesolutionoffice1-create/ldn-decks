// Reddit Conversions API v3 server-side Lead forwarder.
//
// Posts a single LEAD event to Reddit's pixel conversion endpoint when a
// conversion access token is configured. Missing token or Reddit errors
// never throw to the lead pipeline.
//
// Dedupes against the client Reddit Pixel Lead via metadata.conversion_id,
// which must be the same UUID the pixel sends as conversionId.
//
// Email and phone are included only when
// REDDIT_CAPI_HASHED_MATCH_KEYS_APPROVED === 'true'. Values are canonicalized
// per Reddit CAPI v3 and SHA-256 hashed before they leave this module.
//
// Env vars:
//   REDDIT_CAPI_ACCESS_TOKEN                 - conversion access token
//   REDDIT_PIXEL_ID                          - optional; defaults to a2_iwh4hjnt917a
//   REDDIT_CAPI_HASHED_MATCH_KEYS_APPROVED   - must be 'true' to send hashed email/phone
//   REDDIT_CAPI_TEST_MODE                    - optional; 'true' sends test_mode for verification
//   REDDIT_CAPI_TEST_ID                      - optional Events Manager test ID (CAPI v3)

import crypto from 'crypto';

const DEFAULT_REDDIT_PIXEL_ID = 'a2_iwh4hjnt917a';
const REDDIT_CAPI_TIMEOUT_MS = 3000;

function sha256Hex(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

export function normalizeRedditEmail(email) {
  if (!email) return '';
  const lowered = String(email).trim().toLowerCase();
  const at = lowered.lastIndexOf('@');
  if (at <= 0 || at === lowered.length - 1) return '';
  const local = lowered.slice(0, at).split('+')[0].replace(/\./g, '');
  const domain = lowered.slice(at + 1);
  if (!local || !domain || domain.includes('@')) return '';
  return `${local}@${domain}`;
}

export function hashRedditEmail(email) {
  const normalized = normalizeRedditEmail(email);
  return normalized ? sha256Hex(normalized) : undefined;
}

export function normalizeRedditPhone(phone) {
  if (!phone) return '';
  const withoutExtension = String(phone).replace(/(?:ext\.?|extension|x)\s*\d+\s*$/i, '');
  const digits = withoutExtension.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`;
  if (digits.length >= 8 && digits.length <= 15) return `+${digits}`;
  return '';
}

export function hashRedditPhone(phone) {
  const normalized = normalizeRedditPhone(phone);
  return normalized ? sha256Hex(normalized) : undefined;
}

function hashedMatchKeysApproved() {
  return process.env.REDDIT_CAPI_HASHED_MATCH_KEYS_APPROVED === 'true';
}

function testModeEnabled() {
  return process.env.REDDIT_CAPI_TEST_MODE === 'true';
}

function sanitizeClickId(value) {
  const clickId = String(value || '').replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 200);
  return clickId || undefined;
}

function stripUndefined(object) {
  Object.keys(object).forEach((key) => object[key] === undefined && delete object[key]);
  return object;
}

export function buildRedditLeadPayload(lead = {}) {
  const user = stripUndefined({
    ip_address: lead.ipAddress || undefined,
    user_agent: lead.userAgent || undefined,
    email: hashedMatchKeysApproved() ? hashRedditEmail(lead.email) : undefined,
    phone_number: hashedMatchKeysApproved() ? hashRedditPhone(lead.phone) : undefined,
  });

  const event = stripUndefined({
    event_at: Number.isFinite(lead.eventAt) ? lead.eventAt : Date.now(),
    action_source: 'WEBSITE',
    event_source_url: lead.eventSourceUrl || undefined,
    type: { tracking_type: 'LEAD' },
    click_id: sanitizeClickId(lead.clickId),
    metadata: { conversion_id: lead.eventId },
    user: Object.keys(user).length ? user : undefined,
  });

  const data = { events: [event] };
  if (testModeEnabled()) data.test_mode = true;
  const testId = String(process.env.REDDIT_CAPI_TEST_ID || '').trim();
  if (testId) data.test_id = testId;

  return { data };
}

/**
 * Fire a Reddit Lead event server-side. Safe to call without env configured.
 *
 * @param {object} lead
 * @returns {Promise<{success: boolean, skipped?: boolean, error?: string}>}
 */
export async function sendRedditLeadEvent(lead) {
  try {
    if (lead?.optionalTrackingConsent !== 'accepted') {
      return { success: false, skipped: true, error: 'optional tracking consent not accepted' };
    }

    if (!lead?.eventId) {
      return { success: false, skipped: true, error: 'missing conversion id' };
    }

    const pixelId = process.env.REDDIT_PIXEL_ID || DEFAULT_REDDIT_PIXEL_ID;
    const accessToken = process.env.REDDIT_CAPI_ACCESS_TOKEN;
    if (!accessToken) {
      return { success: false, skipped: true, error: 'REDDIT_CAPI_ACCESS_TOKEN not configured' };
    }

    const body = buildRedditLeadPayload(lead);
    const url = `https://ads-api.reddit.com/api/v3/pixels/${encodeURIComponent(pixelId)}/conversion_events`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REDDIT_CAPI_TIMEOUT_MS);

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      if (!res.ok) {
        console.error('Reddit CAPI non-2xx:', res.status);
        return { success: false, error: `Reddit CAPI ${res.status}` };
      }
      return { success: true };
    } finally {
      clearTimeout(timeout);
    }
  } catch (err) {
    console.error('Reddit CAPI request failed:', err?.name === 'AbortError' ? 'timeout' : 'request_failed');
    return { success: false, error: 'Reddit CAPI request failed' };
  }
}
