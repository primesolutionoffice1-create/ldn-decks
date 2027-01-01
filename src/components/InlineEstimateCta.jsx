import styles from './InlineEstimateCta.module.css';

export const INLINE_ESTIMATE_PHONE_HREF = 'tel:+15716557207';
export const INLINE_ESTIMATE_PATH = '/get-estimate';

// In-body estimate card for the high-traffic guides. Rendered in the article
// HTML, so it does not pop in after load. Phone and estimate clicks stay on
// the existing tel href and /get-estimate path. Attribution already rides in
// the first-party visit capture; there is no separate internal-link query helper.
export default function InlineEstimateCta({ pageSlug }) {
  return (
    <aside className={styles.card} aria-label="Request a written deck estimate">
      <p className={styles.copy}>
        <span className={styles.prompt}>Planning a deck in Northern Virginia? </span>
        <span className={styles.actions}>
          <a
            className={styles.phone}
            href="tel:+15716557207"
            data-cta-location="inline_article"
            data-cta-page={pageSlug}
          >
            Call (571) 655-7207
          </a>
          <span className={styles.or}> or </span>
          <a
            className={styles.estimate}
            href="/get-estimate"
            data-cta-location="inline_article"
            data-cta-page={pageSlug}
          >
            request a written estimate.
          </a>
        </span>
      </p>
    </aside>
  );
}
