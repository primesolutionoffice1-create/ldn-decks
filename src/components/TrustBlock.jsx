import { BUSINESS } from '@/lib/business';
import { TRUST, programConfirmation, visibleGoogleRating } from '@/lib/trust';
import styles from './TrustBlock.module.css';

export default function TrustBlock() {
  const rating = visibleGoogleRating();

  return (
    <section className={styles.block} aria-label="Company credentials" data-trust-block>
      <h2 className={styles.heading}>Credentials</h2>
      <ul className={styles.list}>
        {TRUST.programs.map((program) => (
          <li key={program.id} className={styles.badge}>
            <strong>{program.label}</strong>
            <span>{programConfirmation(program)}</span>
          </li>
        ))}
        <li className={styles.badge}>
          <strong>Virginia Class A</strong>
          <span>{BUSINESS.founder.hasCredential}</span>
        </li>
        {rating ? (
          <li className={styles.badge}>
            {/* Visible text only. This line is not JSON-LD. */}
            <a href={rating.profileUrl}>
              {`Google: ${rating.ratingValue.toFixed(1)} from ${rating.reviewCount} ratings`}
            </a>
            <span>
              as of <time dateTime={rating.asOf}>{rating.asOfLabel}</time>
            </span>
            {rating.writeReviewUrl ? <a href={rating.writeReviewUrl}>Leave a review</a> : null}
          </li>
        ) : null}
      </ul>
    </section>
  );
}
