import styles from './Hero.module.css';
import Link from 'next/link';
import HeroCTA from './HeroCTA';
import { BUSINESS } from '@/lib/business';
import { AREAS_HUB_PATH, COVERAGE_SENTENCE } from '@/lib/serviceArea';

// Static AVIF/WebP, not /_next/image. The optimizer's cold start was sitting
// on the LCP path, and these files are already sized for the hero slot.
const HERO_SIZES = '(min-width: 1200px) 1200px, 100vw';
const HERO_AVIF =
  '/images/lcp/home-640.avif 640w, /images/lcp/home-828.avif 828w, /images/lcp/home-1200.avif 1200w';
const HERO_WEBP =
  '/images/lcp/home-640.webp 640w, /images/lcp/home-828.webp 828w, /images/lcp/home-1200.webp 1200w';

const MAPS_URL = BUSINESS.sameAs.find((url) => url.includes('google.com/maps'))
  || 'https://www.google.com/maps?cid=10508603141052545545';

// Server component. The image, headline, and trust badge render at build time.
// The two CTAs are isolated in HeroButtons (client) so only that subtree hydrates.
export default function Hero() {
  return (
    <section className={styles.heroSection}>
      <link
        rel="preload"
        as="image"
        imageSrcSet={HERO_AVIF}
        imageSizes={HERO_SIZES}
        type="image/avif"
        fetchPriority="high"
      />
      <picture className={styles.heroPicture}>
        <source type="image/avif" srcSet={HERO_AVIF} sizes={HERO_SIZES} />
        <source type="image/webp" srcSet={HERO_WEBP} sizes={HERO_SIZES} />
        {/* Static srcset, not next/image: the optimizer is a cold-start hop on the LCP image. */}
        <img
          className={styles.heroImage}
          src="/images/lcp/home-828.webp"
          srcSet={HERO_WEBP}
          alt="Luxury custom composite deck with Trex Transcend boards built by Loudoun Decks in Northern Virginia"
          width={1536}
          height={1024}
          sizes={HERO_SIZES}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <div className={styles.subtextWrapper}>
          <span className={styles.line}></span>
          <span className={styles.subtext}>LOCAL DECK BUILDER NEAR YOU</span>
          <span className={styles.line}></span>
        </div>
        <a
          className={styles.trustBadge}
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className={styles.stars} aria-hidden="true">★</span>
          <span className={styles.ratingText}>
            <span className={styles.ratingFull}>Google Review Profile | Verify on Google Maps</span>
            <span className={styles.ratingShort}>Public Google reviews</span>
          </span>
        </a>
        <h1 className={styles.title}>Custom Deck Builder Near You in Northern Virginia</h1>
        <p className={styles.subtitle}>Led by owner Nick, with 15 years of hands-on deck building. You work directly with him, from the first visit to the final board.</p>
        <p className={styles.coverage}>
          {COVERAGE_SENTENCE}{' '}
          <Link href={AREAS_HUB_PATH} className={styles.coverageLink}>View all service areas</Link>
        </p>
        <p className={styles.licenseLine}>Class A licensed. County permits and HOA review are part of the written plan.</p>
        <HeroCTA />
      </div>
    </section>
  );
}
