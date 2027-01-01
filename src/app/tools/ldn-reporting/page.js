import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import styles from './report.module.css';

export const metadata = buildMetadata({
  path: '/tools/ldn-reporting',
  title: 'n8n LDN | Loudoun Decks Reporting',
  description: 'How Loudoun Decks uses read-only Google Analytics reports to understand visits to ldndecks.com.',
  noIndex: true,
});

export default function Reporting() {
  return (
    <article className={styles.report}>
      <p className={styles.label}>Loudoun Decks · Internal tools</p>
      <h1>n8n LDN</h1>
      <p>Our reporting tool helps Loudoun Decks understand how people find and use ldndecks.com. Staff use it to compare website traffic and see how often visitors take actions such as clicking a phone link.</p>
      <h2>Who connects a Google account?</h2>
      <p>Only authorized Loudoun Decks staff connect Google Analytics through n8n. The tool requests read-only access to generate reports. It cannot change Analytics settings. Visitors can use our website without connecting a Google account.</p>
      <p><Link href="/tools/ldn-reporting/privacy">Reporting tool privacy policy</Link></p>
      <p>Questions? Email <a href="mailto:office@ldndecks.com">office@ldndecks.com</a>.</p>
    </article>
  );
}
