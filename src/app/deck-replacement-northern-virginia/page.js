import Image from 'next/image';
import Link from 'next/link';
import CallLink, { BUSINESS_PHONE_DISPLAY } from '@/components/CallLink';
import DeckReplacementPpcForm from '@/components/DeckReplacementPpcForm';
import HidePpcChatWidget from './HidePpcChatWidget';
import { buildMetadata } from '@/lib/seo';
import { REPLACEMENT_TIMELINE } from '@/lib/externalPlanningRanges';
import styles from './page.module.css';

export const metadata = buildMetadata({
  path: '/deck-replacement-northern-virginia',
  title: 'Deck Replacement Northern Virginia | Loudoun Decks',
  description:
    'Deck replacement and resurfacing in Loudoun, Fairfax, and Prince William. BBB Accredited. Written estimate. Call (571) 655-7207.',
  image: '/og-default.webp',
  noIndex: true,
});

const PAGE_CONTEXT = {
  pageType: 'paid_search_landing_page',
  service: 'deck_replacement',
  intent: 'deck_replacement',
  county: 'Northern Virginia',
};

const trustItems = [
  { title: 'BBB Accredited', text: 'Accreditation can be checked on the public BBB profile.' },
  { title: 'Written workmanship warranty', text: 'Workmanship terms are written into the project agreement.' },
  { title: 'Written estimate', text: 'The written estimate after a site visit is the only project price.' },
  { title: 'Permit and HOA requirements planned with you', text: 'County and association requirements are reviewed with the project scope.' },
  { title: 'Owner-led by Nick', text: 'Nick has 15+ years of personal experience; the crew has 40+ years combined.' },
];

export default function DeckReplacementNorthernVirginiaPage() {
  return (
    <div className={styles.page}>
      <HidePpcChatWidget />
      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label="Loudoun Decks home">
          <Image
            src="/ldndecks-logo.webp"
            alt="Loudoun Decks"
            width={138}
            height={72}
            priority
          />
        </Link>
        <CallLink className={styles.headerCall} ctaLocation="ppc_deck_replacement_header" pageContext={PAGE_CONTEXT}>
          Call {BUSINESS_PHONE_DISPLAY}
        </CallLink>
      </header>

      <main id="main">
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Northern Virginia deck replacement</p>
              <h1>Replace or resurface your deck in Loudoun, Fairfax, and Prince William</h1>
              <p className={styles.lead}>
                Loudoun Decks inspects the existing structure, then recommends resurfacing when the frame can stay or a full replacement when it cannot. Call {BUSINESS_PHONE_DISPLAY} or send the short form.
              </p>
              <CallLink className={styles.heroCall} ctaLocation="ppc_deck_replacement_hero" pageContext={PAGE_CONTEXT}>
                Call {BUSINESS_PHONE_DISPLAY}
              </CallLink>
              <p className={styles.area}>Serving Loudoun County, Fairfax County, Prince William County, and Stafford County.</p>
            </div>
            <div className={styles.formWrap}>
              <DeckReplacementPpcForm pageContext={PAGE_CONTEXT} />
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="compare-heading">
          <div className={styles.sectionInner}>
            <h2 id="compare-heading">Deck replacement vs. deck resurfacing</h2>
            <p className={styles.sectionLead}>
              Resurfacing is an option only when the existing frame passes inspection. Replacement rebuilds the structure. The written estimate is the only project price.
            </p>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">Question</th>
                    <th scope="col">Deck resurfacing</th>
                    <th scope="col">Deck replacement</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">When it fits</th>
                    <td>Existing frame, ledger, footings, stairs, and rails pass inspection.</td>
                    <td>Structure fails inspection, or the layout, height, or framing needs a rebuild.</td>
                  </tr>
                  <tr>
                    <th scope="row">Timeline</th>
                    <td>Shorter build window after inspection, because the structure stays in place.</td>
                    <td>{REPLACEMENT_TIMELINE}</td>
                  </tr>
                  <tr>
                    <th scope="row">Price</th>
                    <td>Confirmed in the written estimate after inspection.</td>
                    <td>Confirmed in the written estimate after inspection.</td>
                  </tr>
                  <tr>
                    <th scope="row">Warranty</th>
                    <td>Written workmanship warranty on the Loudoun Decks work in the agreement. Manufacturer material warranties follow the selected product line.</td>
                    <td>Written workmanship warranty on the Loudoun Decks work in the agreement. Manufacturer material warranties follow the selected product line.</td>
                  </tr>
                  <tr>
                    <th scope="row">Permits and HOA</th>
                    <td>Permit and HOA requirements planned with you.</td>
                    <td>Permit and HOA requirements planned with you.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className={styles.compareCards}>
              <article>
                <h3>When it fits</h3>
                <p><strong>Resurfacing:</strong> Existing frame, ledger, footings, stairs, and rails pass inspection.</p>
                <p><strong>Replacement:</strong> Structure fails inspection, or the layout, height, or framing needs a rebuild.</p>
              </article>
              <article>
                <h3>Timeline</h3>
                <p><strong>Resurfacing:</strong> Shorter build window after inspection, because the structure stays in place.</p>
                <p><strong>Replacement:</strong> {REPLACEMENT_TIMELINE}</p>
              </article>
              <article>
                <h3>Price</h3>
                <p>Both scopes are confirmed in the written estimate after inspection.</p>
              </article>
              <article>
                <h3>Warranty</h3>
                <p>Both scopes include a written workmanship warranty on the Loudoun Decks work in the agreement. Manufacturer material warranties follow the selected product line.</p>
              </article>
              <article>
                <h3>Permits and HOA</h3>
                <p>Permit and HOA requirements planned with you.</p>
              </article>
            </div>
          </div>
        </section>

        <section className={styles.trust} aria-labelledby="trust-heading">
          <div className={styles.sectionInner}>
            <h2 id="trust-heading">Local proof</h2>
            <ul className={styles.trustGrid}>
              {trustItems.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.finalCta}>
          <div className={styles.finalInner}>
            <div>
              <p className={styles.eyebrow}>Ready to talk through the deck?</p>
              <h2>Call Loudoun Decks or send the short form</h2>
            </div>
            <CallLink className={styles.heroCall} ctaLocation="ppc_deck_replacement_final" pageContext={PAGE_CONTEXT}>
              Call {BUSINESS_PHONE_DISPLAY}
            </CallLink>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>Loudoun Decks</span>
        <div>
          <Link href="/privacy-policy">Privacy</Link>
          <CallLink ctaLocation="ppc_deck_replacement_footer" pageContext={PAGE_CONTEXT}>
            {BUSINESS_PHONE_DISPLAY}
          </CallLink>
        </div>
      </footer>
    </div>
  );
}
