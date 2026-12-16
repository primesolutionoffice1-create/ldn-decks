import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import styles from '../report.module.css';

export const metadata = buildMetadata({
  path: '/tools/ldn-reporting/privacy',
  title: 'n8n LDN Privacy Policy | Loudoun Decks',
  description: 'How Loudoun Decks accesses, stores and uses Google Analytics reporting data and how to revoke access or request deletion.',
  noIndex: true,
});

export default function ReportingPrivacy() {
  return (
    <article className={styles.report}>
      <p className={styles.label}><Link href="/tools/ldn-reporting">n8n LDN</Link> · Loudoun Decks</p>
      <h1>Reporting tool privacy policy</h1>
      <p>Effective December 16, 2026</p>
      <h2>What we read and why</h2>
      <p>Authorized staff grant n8n LDN read-only access to Google Analytics. Loudoun Decks uses reports for ldndecks.com to compare traffic sources, page visits, sessions, user counts and key events over time. We use these results to assess website performance and improve our pages.</p>
      <h2>Where the data goes</h2>
      <p>Google handles sign-in. Our workflow provider, n8n Cloud, stores the authorization needed to request reports and processes the results. Workflow history may contain report data. We use a restricted server hosted by Hostinger to process and store aggregate exports for internal analysis.</p>
      <h2>Retention and deletion</h2>
      <p>We keep the connection while staff use it for reporting. Reports may remain in workflow history, internal storage and backups after you disconnect. Removing access stops future reads through that connection. It does not erase reports already collected or data held in Google Analytics.</p>
      <p>To revoke access, open <a href="https://myaccount.google.com/connections">Google Account connections</a>, select n8n LDN and remove access. To request deletion of stored reports or ask about retention, email <a href="mailto:office@ldndecks.com">office@ldndecks.com</a> with the report dates. Please leave out passwords and access codes.</p>
      <p>For information about cookies and tracking on this website, see our <Link href="/privacy-policy">website privacy policy</Link>.</p>
    </article>
  );
}
