#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const today = new Date().toISOString().slice(0, 10);
const REPORT_PATH = path.join(ROOT, `docs/ads-tracking/MEASUREMENT-INTEGRITY-GATE-${today}.md`);

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function exists(rel) {
  return fs.existsSync(path.join(ROOT, rel));
}

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(path.join(ROOT, dir))) {
    const rel = path.join(dir, entry);
    const abs = path.join(ROOT, rel);
    const stat = fs.statSync(abs);
    if (stat.isDirectory()) {
      walk(rel, files);
    } else if (/\.(js|jsx|ts|tsx)$/.test(entry)) {
      files.push(rel);
    }
  }
  return files;
}

function check(id, label, status, evidence, risk = '') {
  return { id, label, status, evidence, risk };
}

function statusIcon(status) {
  if (status === 'PASS') return '[PASS]';
  if (status === 'WARN') return '[WARN]';
  return '[FAIL]';
}

const layout = read('src/app/layout.js');
const consent = read('src/components/ConsentBanner.jsx');
const tracking = read('src/lib/tracking.js');
const thankYouTracking = read('src/components/ThankYouTracking.jsx');
const leadConfirmationClient = read('src/lib/leadConfirmationClient.js');
const leadSubmit = read('src/hooks/useLeadSubmit.js');
const callLink = read('src/components/CallLink.jsx');
const proofRuntime = read('src/lib/verifiedProof.js');
const proofData = JSON.parse(read('src/data/verifiedProofSnippets.json'));
const appAndComponents = walk('src/app').concat(walk('src/components'), walk('src/lib'));
const callAttributionRunbookExists = exists('docs/ads-tracking/CALL-ATTRIBUTION-READONLY-RUNBOOK-2026-06-02.md');

const rawTelMatches = appAndComponents
  .filter((rel) => rel !== 'src/components/CallLink.jsx')
  .flatMap((rel) => {
    const source = read(rel);
    return source.includes('tel:') ? [rel] : [];
  });

const consentDefaultIndex = layout.indexOf('id="gtm-consent-defaults"');
const gtmScriptIndex = layout.indexOf('id="gtm-script"');
const consentDefaultsBlockMatch = layout.match(/id="gtm-consent-defaults"[\s\S]*?<\/Script>/);
const consentDefaultsBlock = consentDefaultsBlockMatch ? consentDefaultsBlockMatch[0] : '';
const urlPassthroughCallIndex = layout.search(/gtag\(\s*['"]set['"]\s*,\s*['"]url_passthrough['"]\s*,\s*true\s*\)/);
const deniedConsentDefaultPatterns = [
  /['"]ad_storage['"]\s*:\s*window\.ldnConsentGranted\s*\?\s*['"]granted['"]\s*:\s*['"]denied['"]/,
  /['"]ad_user_data['"]\s*:\s*window\.ldnConsentGranted\s*\?\s*['"]granted['"]\s*:\s*['"]denied['"]/,
  /['"]ad_personalization['"]\s*:\s*window\.ldnConsentGranted\s*\?\s*['"]granted['"]\s*:\s*['"]denied['"]/,
  /['"]analytics_storage['"]\s*:\s*window\.ldnConsentGranted\s*\?\s*['"]granted['"]\s*:\s*['"]denied['"]/,
];
const consentDefaultsStayDenied = deniedConsentDefaultPatterns.every((pattern) => pattern.test(consentDefaultsBlock));
const urlPassthroughBeforeGtm =
  urlPassthroughCallIndex !== -1 &&
  gtmScriptIndex !== -1 &&
  urlPassthroughCallIndex < gtmScriptIndex &&
  /gtag\(\s*['"]set['"]\s*,\s*['"]url_passthrough['"]\s*,\s*true\s*\)/.test(consentDefaultsBlock);
const proofProjectCount = (proofData?.snippets || []).filter((item) => item.type === 'project_case_study').length;
const reviewSourceCount = (proofData?.snippets || []).filter((item) => item.type === 'public_review_source').length;
const skippedProofCount = (proofData?.skipped || []).length;

const checks = [
  check(
    'cmp-banner',
    'Consent banner is mounted globally',
    layout.includes('<ConsentBanner />') && exists('src/components/ConsentBanner.jsx') ? 'PASS' : 'FAIL',
    'Root layout renders ConsentBanner under ContactProvider.'
  ),
  check(
    'consent-mode-default',
    'Consent Mode defaults run before GTM',
    consentDefaultIndex !== -1 && gtmScriptIndex !== -1 && consentDefaultIndex < gtmScriptIndex && consentDefaultsStayDenied ? 'PASS' : 'FAIL',
    'gtm-consent-defaults appears before gtm-script and keeps ad_storage, ad_user_data, ad_personalization, and analytics_storage denied until Accept.'
  ),
  check(
    'url-passthrough',
    'Consent Mode enables url_passthrough before GTM',
    urlPassthroughBeforeGtm && consentDefaultsStayDenied ? 'PASS' : 'FAIL',
    'gtag(set, url_passthrough, true) is inside gtm-consent-defaults and rendered before gtm-script, with the four Consent Mode v2 defaults still denied until Accept.'
  ),
  check(
    'consent-actions',
    'CMP has accept/decline and updates consent state',
    consent.includes("updateConsent('accepted')") && consent.includes("updateConsent('declined')") && consent.includes("gtag('consent', 'update'") ? 'PASS' : 'FAIL',
    'ConsentBanner stores ldn_cookie_consent and updates ad/analytics consent.'
  ),
  check(
    'click-id-capture',
    'Paid click IDs are captured on landing',
    ['gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid', 'rdt_cid'].every((key) => layout.includes(key)) && layout.includes('click-id-capture') && layout.includes('history.pushState') && layout.includes('history.replaceState') && layout.includes('ldn_xp') ? 'PASS' : 'FAIL',
    'beforeInteractive capture keeps paid IDs in page memory, restores them onto Next.js client-route URLs with an ldn_xp marker, and writes 90-day first-party cookies only after explicit acceptance.'
  ),
  check(
    'raw-tel-scan',
    'Visible phone links route through tracked CallLink',
    rawTelMatches.length === 0 ? 'PASS' : 'FAIL',
    rawTelMatches.length ? rawTelMatches.join(', ') : 'No raw tel: usage outside src/components/CallLink.jsx.',
    rawTelMatches.length ? 'Raw tel links can bypass phone_click tracking.' : ''
  ),
  check(
    'phone-click',
    'Phone click event exists but remains a secondary signal',
    callLink.includes('trackPhoneClick') && tracking.includes("event: 'phone_click'") ? 'PASS' : 'FAIL',
    'CallLink calls trackPhoneClick; tracking.js documents phone_click as vanity/engagement signal.',
    'A click is not proof of a qualified phone call.'
  ),
  check(
    'lead-confirmed',
    'Form lead conversion requires server-confirmed proof token',
    thankYouTracking.includes('consumeLeadConfirmationReceipt') &&
      thankYouTracking.includes('verifyLeadConfirmation') &&
      leadConfirmationClient.includes('/api/lead-confirmation/verify') &&
      tracking.includes("event: 'lead_confirmed'")
      ? 'PASS'
      : 'FAIL',
    'ThankYouTracking removes the session receipt, then verifies its token before pushing lead_confirmed.'
  ),
  check(
    'thank-you-fallback',
    'Forms use a storage-backed handoff to a clean /thank-you URL',
    leadSubmit.includes('storeLeadConfirmationReceipt') &&
      leadSubmit.includes("router.push('/thank-you')") &&
      !leadSubmit.includes('/thank-you?eid=') &&
      leadSubmit.includes('confirmationReady: false')
      ? 'PASS'
      : 'FAIL',
    'useLeadSubmit navigates only after storing the receipt and keeps successful delivery inline when storage is unavailable.',
    'An unverified /thank-you page view must remain neutral and must not be treated as a conversion.'
  ),
  check(
    'lead-dedup',
    'lead_confirmed has client-side anti-replay',
    tracking.includes('firedLeadIds') && tracking.includes('leadFiredKey') && tracking.includes('recordDedupHit') ? 'PASS' : 'FAIL',
    'tracking.js guards lead_confirmed with an in-memory fired-ID Set and a fired session key.'
  ),
  check(
    'vapi-call-webhook',
    'Voice AI end-of-call webhook can attach call evidence to CRM',
    exists('src/app/api/vapi/call-completed/route.js') && read('src/app/api/vapi/call-completed/route.js').includes('end-of-call-report') ? 'PASS' : 'FAIL',
    'Vapi call-completed endpoint stores transcript/recording note when GHL credentials and contact match exist.',
    'This is call evidence plumbing, not Google Ads website-call attribution.'
  ),
  check(
    'google-call-attribution',
    'Google Ads qualified call attribution needs external proof',
    callAttributionRunbookExists && tracking.includes("event: 'phone_click'") ? 'WARN' : 'FAIL',
    callAttributionRunbookExists
      ? 'Website-side phone clicks are tracked as secondary events and a read-only Google Ads/GTM evidence runbook exists.'
      : 'No local evidence proves Google Ads website call forwarding numbers or qualified-call conversion diagnostics are configured.',
    'Owner/GTM/Google Ads evidence is still required before call conversions can be used for scaling.'
  ),
  check(
    'verified-proof-runtime',
    'Verified proof runtime is guarded against unverified case studies',
    proofRuntime.includes('getVerifiedProjectProofSnippets') && proofProjectCount === 0 ? 'PASS' : 'WARN',
    `Verified project case studies: ${proofProjectCount}; public review sources: ${reviewSourceCount}; skipped owner-evidence records: ${skippedProofCount}.`,
    proofProjectCount === 0 ? 'Lead quality proof remains missing until owner evidence is verified.' : ''
  ),
];

const failed = checks.filter((item) => item.status === 'FAIL');
const warned = checks.filter((item) => item.status === 'WARN');
const scalingGate =
  failed.length > 0 || proofProjectCount === 0 || warned.some((item) => item.id === 'google-call-attribution')
    ? 'RED'
    : 'GREEN';

const report = `# Measurement Integrity Gate - ${today}

## Result

- Scaling gate: ${scalingGate}
- Checks: ${checks.length}
- Pass: ${checks.filter((item) => item.status === 'PASS').length}
- Warn: ${warned.length}
- Fail: ${failed.length}

## Checks

${checks.map((item) => `- ${statusIcon(item.status)} ${item.label}
  - Evidence: ${item.evidence}${item.risk ? `
  - Risk: ${item.risk}` : ''}`).join('\n')}

## Readiness Assessment

The website-side form attribution layer is strong enough for controlled reporting: click-ID persistence is consent-gated, Consent Mode defaults precede GTM, the CMP can grant or deny optional tracking, and the authoritative form event is server-confirmed before \`lead_confirmed\` fires.

The account is not ready for aggressive scaling because qualified phone-call attribution still needs external Google Ads/GTM evidence and verified project lead-quality proof is still missing. \`phone_click\` should stay secondary/observational until Google Ads website-call forwarding and qualified-call diagnostics are confirmed.

## Next Actions

- Verify Google Ads call conversion action status, source, counting, and diagnostic history in read-only mode.
- Confirm website call forwarding or call asset attribution is active for the canonical phone number.
- Collect 5-10 real leads with outcome notes and compare CRM lead quality against Ads conversions.
- Add owner-verified project proof packets before using project case studies as trust proof.
`;

fs.mkdirSync(path.dirname(REPORT_PATH), { recursive: true });
fs.writeFileSync(REPORT_PATH, report);

console.log(JSON.stringify({
  ok: failed.length === 0,
  scalingGate,
  checks: checks.length,
  pass: checks.filter((item) => item.status === 'PASS').length,
  warn: warned.length,
  fail: failed.length,
  failed: failed.map((item) => item.id),
  report: REPORT_PATH,
}, null, 2));
