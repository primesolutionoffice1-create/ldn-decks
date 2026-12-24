"use client";

import { useRef, useState } from 'react';
import { useLeadSubmit } from '@/hooks/useLeadSubmit';
import { createSubmissionGate } from '@/lib/submissionGate';
import { PAID_SEARCH_REQUEST_PREFIX } from '@/lib/leadRequestMessage';
import styles from './DeckReplacementPpcForm.module.css';

const PROJECT_TYPES = [
  'Deck Replacement',
  'Deck Resurfacing',
  'Composite Upgrade',
];

export default function DeckReplacementPpcForm({
  formId = 'deck-replacement-ppc-form',
  formLocation = 'paid_search_deck_replacement_above_fold',
  pageContext,
}) {
  const [status, setStatus] = useState(null);
  const [projectType, setProjectType] = useState('');
  const submissionGateRef = useRef(createSubmissionGate());
  const submit = useLeadSubmit({ formType: 'paid_search', pageContext });

  async function handleSubmit(event) {
    event.preventDefault();
    event.stopPropagation();
    event.nativeEvent?.stopImmediatePropagation?.();
    if (status === 'success') return;

    setStatus('submitting');
    try {
      const attempt = await submissionGateRef.current.run(() => submit(event.currentTarget));
      if (attempt.skipped) return;
      const result = attempt.result;
      setStatus(result.success ? 'success' : 'error');
    } catch (error) {
      console.error('Deck replacement PPC form submission failed:', error?.message || error);
      setStatus('error');
    }
  }

  return (
    <form
      id={formId}
      className={styles.form}
      onSubmit={handleSubmit}
      data-form-location={formLocation}
      aria-label="Quick paid search estimate form"
    >
      <input
        type="text"
        name="ldn_extra_field"
        tabIndex={-1}
        autoComplete="new-password"
        aria-hidden="true"
        className={styles.honeypot}
      />
      <input type="hidden" name="state" value="VA" />
      <input type="hidden" name="leadSource" value="Google Ads Deck Replacement" />
      <input type="hidden" name="page_type" value={pageContext?.pageType || 'paid_search_landing_page'} />
      <input type="hidden" name="page_county" value={pageContext?.county || 'Northern Virginia'} />
      <input
        type="hidden"
        name="message"
        value={`${PAID_SEARCH_REQUEST_PREFIX}${projectType || 'Deck Replacement'}.`}
      />

      <p className={styles.heading}>Request a written estimate</p>
      <p className={styles.subheading}>Name, phone, ZIP, and project type. We follow up with next steps.</p>

      {status === 'error' && (
        <p className={styles.error} role="alert">The form did not send. Please call (571) 655-7207 or try again.</p>
      )}
      {status === 'success' && (
        <p className={styles.success} role="status">Message received. We will review your project details and follow up shortly.</p>
      )}

      <label className={styles.label} htmlFor={`${formLocation}-name`}>Name</label>
      <input id={`${formLocation}-name`} className={styles.field} name="name" required placeholder="Name" autoComplete="name" />

      <label className={styles.label} htmlFor={`${formLocation}-phone`}>Phone</label>
      <input id={`${formLocation}-phone`} className={styles.field} name="phone" required type="tel" placeholder="Phone" autoComplete="tel" />

      <label className={styles.label} htmlFor={`${formLocation}-zip`}>ZIP</label>
      <input id={`${formLocation}-zip`} className={styles.field} name="zip" required inputMode="numeric" pattern="[0-9]{5}" placeholder="ZIP" autoComplete="postal-code" />

      <label className={styles.label} htmlFor={`${formLocation}-project`}>Project type</label>
      <select
        id={`${formLocation}-project`}
        className={styles.field}
        name="service"
        required
        value={projectType}
        onChange={(event) => setProjectType(event.target.value)}
      >
        <option value="" disabled>Project type</option>
        {PROJECT_TYPES.map((type) => (
          <option key={type} value={type}>{type}</option>
        ))}
      </select>

      <button className={styles.submit} type="submit" disabled={status === 'submitting' || status === 'success'}>
        {status === 'success' ? 'Message Received' : status === 'submitting' ? 'Sending...' : 'Get Written Estimate'}
      </button>
      <p className={styles.note}>
        By submitting, you ask us to contact you about this project. See our{' '}
        <a href="/privacy-policy">Privacy Policy</a>.
      </p>
    </form>
  );
}
