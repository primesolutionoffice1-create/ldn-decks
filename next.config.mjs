import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gsc404Redirects } from './src/lib/gsc404Redirects.mjs';
import { competingCityServiceRedirects } from './src/lib/consolidatedCityUrls.mjs';

const cityServiceRedirects = [
  ...competingCityServiceRedirects(),
  { source: '/service/lansdowne', destination: '/deck-builder-lansdowne-va', permanent: true },
  { source: '/service/broadlands', destination: '/deck-builder-broadlands-va', permanent: true },
];

// www host rules must stay above the www catch-all so these city URLs
// reach the deck-builder page in one hop.
const cityServiceWwwRedirects = cityServiceRedirects.map(({ source, destination }) => ({
  source,
  has: [{ type: 'host', value: 'www.ldndecks.com' }],
  destination: `https://ldndecks.com${destination}`,
  statusCode: 301,
}));

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Host-specific copies go before the www catch-all so www.ldndecks.com/old
// lands on the apex target in one hop when this app sees the www host.
const gscWwwRedirects = gsc404Redirects.map(({ source, destination }) => ({
  source,
  has: [{ type: 'host', value: 'www.ldndecks.com' }],
  destination: `https://ldndecks.com${destination}`,
  statusCode: 301,
}));

const gscPathRedirects = gsc404Redirects.map(({ source, destination }) => ({
  source,
  destination,
  statusCode: 301,
}));

// Screened porch duplicates. www copies stay above the www catch-all so each
// old URL reaches the canonical in one hop.
const screenedPorchRedirects = [
  { source: '/blog/screened-porch-cost-northern-virginia-2026', destination: '/screened-porch-cost-northern-virginia' },
  { source: '/blog/screened-porch-vs-three-season-room-virginia', destination: '/blog/screened-porch-vs-three-season-room-northern-virginia' },
];

const screenedPorchWwwRedirects = screenedPorchRedirects.map(({ source, destination }) => ({
  source,
  has: [{ type: 'host', value: 'www.ldndecks.com' }],
  destination: `https://ldndecks.com${destination}`,
  statusCode: 301,
}));

const screenedPorchPathRedirects = screenedPorchRedirects.map(({ source, destination }) => ({
  source,
  destination,
  statusCode: 301,
}));

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  // Next otherwise inserts `/:path+/` -> `/:path+` at the front of redirects().
  // That 308 runs before every legacy rule, so /old/ becomes /old and then the
  // real destination (two hops). Skipping it lets each rule match /old and
  // /old/ itself — Next makes the trailing slash optional on redirect sources.
  // The same strip is appended at the end of redirects() for every other URL.
  skipTrailingSlashRedirect: true,
  outputFileTracingRoot: __dirname,
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      ...gscWwwRedirects,
      ...screenedPorchWwwRedirects,
      ...cityServiceWwwRedirects,
      { source: '/review-request', destination: 'https://ldndecks.com/review', statusCode: 301 },
      // Primary Domain Normalization (www -> non-www)
      // Moving this to the top ensures 1-hop redirection for Googlebot.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.ldndecks.com' }],
        destination: 'https://ldndecks.com/:path*',
        statusCode: 301,
      },
      // Legacy XML sitemaps that Google Search Console still polls.
      // Keep these as 301s instead of 404s so historical submissions consolidate
      // into the current canonical sitemap.
      { source: '/sitemap', destination: '/sitemap.xml', permanent: true },
      { source: '/site-map', destination: '/sitemap.xml', permanent: true },
      { source: '/sitemaps', destination: '/sitemap.xml', permanent: true },
      { source: '/sitemap.html', destination: '/sitemap.xml', permanent: true },
      { source: '/xml-sitemap', destination: '/sitemap.xml', permanent: true },
      { source: '/page-sitemap.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/post-sitemap.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/sitemap_index.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/sitemap-index.xml', destination: '/sitemap.xml', permanent: true },

      // Legacy web app manifest paths. Next.js outputs the manifest at
      // /manifest.webmanifest via src/app/manifest.js, but some browsers,
      // PWA installers and SEO crawlers still probe /manifest.json and
      // /site.webmanifest. Redirect so they hit the live file instead of 404.
      { source: '/manifest.json', destination: '/manifest.webmanifest', permanent: true },
      { source: '/site.webmanifest', destination: '/manifest.webmanifest', permanent: true },

                     // Core Pages
      { source: '/tag/trex-decking', destination: '/trex-decks', permanent: true },
      { source: '/tag/loudoun-county', destination: '/near-you/loudoun-county', permanent: true },
      { source: '/tag/gazebos', destination: '/services/gazebo-pergola', permanent: true },
      { source: '/composite-deck-builder-loudoun-2', destination: '/deck-builders-loudoun', permanent: true },
      { source: '/contact-us', destination: '/contact', statusCode: 301 },
      { source: '/service', destination: '/services', permanent: true },
      { source: '/patios', destination: '/services/patios', permanent: true },
      { source: '/pergolas', destination: '/services/gazebo-pergola', permanent: true },
      { source: '/screened-porches', destination: '/screened-porch-builder-northern-virginia', permanent: true },
      { source: '/outdoor-living', destination: '/outdoor-living-northern-virginia', permanent: true },
      { source: '/deck-design-ideas-northern-virginia-2026', destination: '/deck-design-ideas-2026', permanent: true },
      { source: '/deck-remodeling', destination: '/services/deck-resurfacing', permanent: true },
      { source: '/deck-repair', destination: '/services/deck-repair', permanent: true },
      { source: '/services/porches/screened-porch', destination: '/screened-porch-builder-northern-virginia', permanent: true },
      { source: '/best-composite-decking-virginia-trex-timbertech-fiberon', destination: '/trex-vs-timbertech-vs-azek', permanent: true },
      { source: '/timbertech-azek-decking', destination: '/timbertech-decks', permanent: true },
      // BEAST plan Cluster H: legacy /blog/ URL competing with apex owner at #4
      // Explicit 301 (matches canonical-signal convention used for www→apex above)
      { source: '/blog/trex-vs-timbertech-vs-azek', destination: '/trex-vs-timbertech-vs-azek', statusCode: 301 },
      ...screenedPorchPathRedirects,
      // P0 city canonical consolidation. These blog articles duplicate the
      // commercial city-page intent and are paired with canonicalPath in
      // blogData so redirected sources are not submitted in the sitemap.
      { source: '/blog/deck-builder-alexandria-va', destination: '/deck-builder-alexandria-va', statusCode: 301 },
      { source: '/blog/deck-builder-aldie-va', destination: '/deck-builder-aldie-va', statusCode: 301 },
      { source: '/blog/deck-builder-broadlands-va', destination: '/deck-builder-broadlands-va', statusCode: 301 },
      { source: '/blog/deck-builder-cascades-va', destination: '/deck-builder-cascades-va', statusCode: 301 },
      { source: '/blog/deck-builder-leesburg-va', destination: '/deck-builder-leesburg-va', statusCode: 301 },
      { source: '/blog/deck-builder-lansdowne-va', destination: '/deck-builder-lansdowne-va', statusCode: 301 },
      { source: '/blog/deck-builder-mclean-va', destination: '/deck-builder-mclean-va', statusCode: 301 },
      { source: '/blog/under-deck-drainage-system-northern-virginia', destination: '/blog/under-deck-drainage-systems-northern-virginia', permanent: true },
      // Near-duplicate consolidation: two smart-deck posts split impressions;
      // technologies (weaker) folds into technology-trends (stronger), paired
      // with canonicalPath in blogData so the source drops out of the sitemap.
      { source: '/blog/smart-deck-technologies-2026', destination: '/blog/smart-deck-technology-trends-2026', statusCode: 301 },
      { source: '/rooftop-deck-washington-dc', destination: '/showcase/rooftop-deck-washington-dc', permanent: true },
      { source: '/trex-deck-builder-loudoun', destination: '/deck-builders-loudoun', permanent: true },
      // Cost-page cannibalization fix (2026-05-26): /composite-deck-cost-northern-virginia
      // is the canonical deep page (1,773 words, composite-specific). The
      // shorter /how-much-does-a-deck-cost-northern-virginia (518 words) and
      // /northern-virginia-deck-cost-report-2026 (268 words) were splitting
      // equity on the same SERP. Consolidating to the deepest URL.
      // Legacy redirect target collapsed from a chain into the canonical destination.
      { source: '/how-much-does-it-cost-to-build-a-deck-in-northern-virginia', destination: '/composite-deck-cost-northern-virginia', permanent: true },
      { source: '/how-much-does-a-deck-cost-northern-virginia', destination: '/composite-deck-cost-northern-virginia', permanent: true },
      { source: '/northern-virginia-deck-cost-report-2026', destination: '/composite-deck-cost-northern-virginia', permanent: true },
      { source: '/deck-resurfacing-vs-replacement-northern-virginia', destination: '/deck-resurfacing-vs-replacement', permanent: true },
      { source: '/deck-financing-northern-virginia', destination: '/deck-financing', permanent: true },
      { source: '/terms-and-conditions', destination: '/privacy-policy', permanent: true },
      { source: '/choosing-right-deck-material-wood-vs-composite', destination: '/composite-deck-vs-wood-deck-virginia', permanent: true },
      
      // Batch 2 - Legacy & WordPress Remnants

      { source: '/blog-deck-tips/2', destination: '/blog', permanent: true },
      { source: '/new-composite-deck-in-ashburn', destination: '/deck-builder-ashburn-va', permanent: true },
      { source: '/new-deck-building-in-manassas', destination: '/deck-builder-manassas-va', permanent: true },
      { source: '/wood-multi-level-deck-in-chantilly', destination: '/deck-builder-chantilly-va', permanent: true },
      { source: '/tag/deck-builders', destination: '/near-you', permanent: true },
      { source: '/tag/deck-resurfacing', destination: '/services/deck-resurfacing', permanent: true },
      { source: '/tag/pavilions', destination: '/services/gazebo-pergola', permanent: true },
      { source: '/tag/decking-for-homes', destination: '/composite-decks', permanent: true },
      { source: '/tag/low-maintenance-decking', destination: '/composite-decks', permanent: true },
      { source: '/tag/licenced-contractor-in-virginia', destination: '/about', permanent: true },
      { source: '/cookie-policy', destination: '/privacy-policy', permanent: true },
      { source: '/tag/outdoor-decking-options', destination: '/composite-decks', permanent: true },
      { source: '/new-custom-wood-fence-ashburn', destination: '/services/fence', permanent: true },
      { source: '/deck-construction-in-reston', destination: '/deck-builder-reston-va', permanent: true },
      { source: '/tag/screened-porch', destination: '/services/porches', permanent: true },
      { source: '/tag/enclosed-porch', destination: '/services/porches', permanent: true },
      { source: '/tag/composite-decking-pros-and-cons', destination: '/composite-deck-vs-wood-deck-virginia', permanent: true },
      
      // Batch 3 - More Location & Tag Fixes
      { source: '/tag/split-rail-fencing', destination: '/services/fence', permanent: true },

      { source: '/tag/deck-companies', destination: '/near-you', permanent: true },
      { source: '/deck-builder-in-loudoun-county/landing', destination: '/near-you/loudoun-county', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-dale-city', destination: '/near-you/prince-william-county/dale-city', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-stafford-county', destination: '/deck-builder-stafford-va', permanent: true },
      { source: '/tag/deck-installers', destination: '/near-you', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-bristow', destination: '/deck-builder-bristow-va', permanent: true },
      { source: '/deck-resurfacing', destination: '/services/deck-resurfacing', permanent: true },

      { source: '/new-decks-installation', destination: '/services/new-decks', permanent: true },
      { source: '/the-ultimate-deck-building-guide-avoid-these-common-mistakes', destination: '/blog', permanent: true },
      { source: '/composite-decks-essential-tips-for-choosing-the-perfect-builder', destination: '/how-to-choose-a-deck-builder-northern-virginia', permanent: true },
      { source: '/deck-builder-fairfax-county', destination: '/near-you/fairfax-county', permanent: true },
      { source: '/tag/deck-contractor-in-loudoun-county', destination: '/near-you/loudoun-county', permanent: true },
      { source: '/tag/deck-builder-near-me', destination: '/near-you', permanent: true },
      { source: '/tag/deck-installation', destination: '/services/new-decks', permanent: true },
      { source: '/tag/fence-repair', destination: '/services/fence', permanent: true },
      { source: '/tag/wood-vs-composite-decking', destination: '/composite-deck-vs-wood-deck-virginia', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-fairfax-station', destination: '/near-you/fairfax-county/fairfax-station', permanent: true },

      // Batch 4 - Additional Missing Pages
      { source: '/multi-level-deck-balcony-in-alexandria', destination: '/deck-builder-alexandria-va', permanent: true },
      { source: '/outdoor-projects', destination: '/showcase', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-arcola', destination: '/near-you/loudoun-county/arcola', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-dunn-loring', destination: '/near-you/fairfax-county/dunn-loring', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-belmont', destination: '/near-you/loudoun-county/belmont', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-fort-belvoir', destination: '/near-you/fairfax-county', permanent: true }, // city page never existed
      { source: '/top-decks-build-near-you/deck-builder-in-merrifield', destination: '/near-you/fairfax-county/merrifield', permanent: true },

      // City-duplicate blog posts consolidated into canonical city pages (2026-08-07).
      // 22 /blog/deck-builder-*-va posts targeted the same queries as the /deck-builder-*-va
      // service pages — classic cannibalization. 301 merges signals into the canonical page.
      { source: '/blog/deck-builder-ashburn-va', destination: '/deck-builder-ashburn-va', permanent: true },
      { source: '/blog/deck-builder-reston-va', destination: '/deck-builder-reston-va', permanent: true },
      { source: '/blog/deck-builder-sterling-va', destination: '/deck-builder-sterling-va', permanent: true },
      { source: '/blog/deck-builder-herndon-va', destination: '/deck-builder-herndon-va', permanent: true },
      { source: '/blog/deck-builder-great-falls-va', destination: '/deck-builder-great-falls-va', permanent: true },
      { source: '/blog/deck-builder-centreville-va', destination: '/deck-builder-centreville-va', permanent: true },
      { source: '/blog/deck-builder-annandale-va', destination: '/deck-builder-annandale-va', permanent: true },
      { source: '/blog/deck-builder-clifton-va', destination: '/deck-builder-clifton-va', permanent: true },
      { source: '/blog/deck-builder-chantilly-va', destination: '/deck-builder-chantilly-va', permanent: true },
      { source: '/blog/deck-builder-fairfax-va', destination: '/deck-builder-fairfax-va', permanent: true },
      { source: '/blog/deck-builder-burke-va', destination: '/deck-builder-burke-va', permanent: true },
      { source: '/blog/deck-builder-springfield-va', destination: '/deck-builder-springfield-va', permanent: true },
      { source: '/blog/deck-builder-woodbridge-va', destination: '/deck-builder-woodbridge-va', permanent: true },
      { source: '/blog/deck-builder-manassas-va', destination: '/deck-builder-manassas-va', permanent: true },
      { source: '/blog/deck-builder-lorton-va', destination: '/deck-builder-lorton-va', permanent: true },
      { source: '/blog/deck-builder-vienna-va', destination: '/deck-builder-vienna-va', permanent: true },
      { source: '/blog/deck-builder-falls-church-va', destination: '/deck-builder-falls-church-va', permanent: true },
      { source: '/blog/deck-builder-oakton-va', destination: '/deck-builder-oakton-va', permanent: true },
      { source: '/blog/deck-builder-gainesville-va', destination: '/deck-builder-gainesville-va', permanent: true },
      { source: '/blog/deck-builder-haymarket-va', destination: '/deck-builder-haymarket-va', permanent: true },
      { source: '/blog/deck-builder-purcellville-va', destination: '/deck-builder-purcellville-va', permanent: true },
      { source: '/blog/deck-builder-south-riding-va', destination: '/deck-builder-south-riding-va', permanent: true },
      { source: '/blog/deck-builder-brambleton-va', destination: '/deck-builder-brambleton-va', permanent: true },
      { source: '/blog/deck-builder-bristow-va', destination: '/deck-builder-bristow-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-mount-vernon', destination: '/near-you/fairfax-county/mount-vernon', permanent: true },

      { source: '/top-decks-build-near-you/deck-builder-in-hillsboro', destination: '/near-you/loudoun-county', permanent: true }, // city page never existed
      { source: '/top-decks-build-near-you/deck-builder-in-occoquan', destination: '/near-you/prince-william-county/occoquan', permanent: true },
      { source: '/deck-projects-showcase/new-custom-wood-fence-ashburn', destination: '/services/fence', permanent: true },

      // Batch 5 - /feed/ cleanup and specific tags
      { source: '/top-decks-build-near-you/deck-builder-in-ashburn', destination: '/deck-builder-ashburn-va', permanent: true },
      { source: '/tag/deck-in-fairfax/feed', destination: '/near-you/fairfax-county', permanent: true },

      { source: '/tag/vienna', destination: '/deck-builder-vienna-va', permanent: true },
      { source: '/tag/wood-fences', destination: '/services/fence', permanent: true },

      { source: '/deck-balcony-resurfacing-in-sterling', destination: '/deck-builder-sterling-va', permanent: true },
      { source: '/deck-projects-showcase/deck-builder-ashburn-va', destination: '/deck-builder-ashburn-va', permanent: true },
      { source: '/deck-projects-showcase/deck-builder-ashburn', destination: '/deck-builder-ashburn-va', permanent: true },

      // Batch 6 - Path Normalization & Final Tag Cleanup

      { source: '/deck-repair-loudoun-county-va', destination: '/deck-repair-loudoun-county', permanent: true },
      { source: '/tag/:path*', destination: '/near-you', permanent: true }, // Catch-all for any remaining tag URLs
      { source: '/about-loudoun-deck-company', destination: '/about', permanent: true },
      { source: '/why-choose-us', destination: '/about/why-choose-us', permanent: true },
      { source: '/our-process', destination: '/about/process', permanent: true },
      { source: '/faq-deck-building', destination: '/faqs', permanent: true },
      { source: '/project-gallery', destination: '/showcase', permanent: true },
      { source: '/contacts', destination: '/contact', permanent: true },
      { source: '/blog-deck-tips', destination: '/blog', permanent: true },
      { source: '/free-estimates', destination: '/get-estimate', permanent: true },

      { source: '/the-ultimate-deck-building-guide', destination: '/blog', permanent: true },
      { source: '/deck/replacement', destination: '/services/deck-replacement', permanent: true },
      { source: '/deck-replacement', destination: '/services/deck-replacement', permanent: true },

      // Services
      { source: '/services/new-decks-installation', destination: '/services/new-decks', permanent: true },
      { source: '/services/deck-repair-and-structural-maintenance', destination: '/services/deck-repair', permanent: true },
      { source: '/services/outdoor-power-washing', destination: '/services/outdoor-washing', permanent: true },
      { source: '/services/outdoor-power-washing/:path*', destination: '/services/outdoor-washing', permanent: true },
      { source: '/services/gazebos-and-pergolas', destination: '/services/gazebo-pergola', permanent: true },
      { source: '/services/fences', destination: '/services/fence', permanent: true },
      { source: '/fence-builder-northern-virginia', destination: '/services/fence', permanent: true },
      { source: '/fire-pit-builder-northern-virginia', destination: '/services/fire-pits', permanent: true },
      { source: '/pergola-builder-northern-virginia', destination: '/services/gazebo-pergola', permanent: true },

      // Location Hubs
      { source: '/top-decks-build-near-you', destination: '/near-you', permanent: true },
      { source: '/get-quote', destination: '/get-estimate', permanent: true },
      { source: '/deck-builders', destination: '/near-you', permanent: true },
      { source: '/deck-builder', destination: '/near-you', permanent: true },
      { source: '/deck-builder-in-loudoun-county', destination: '/near-you/loudoun-county', permanent: true },
      { source: '/deck-builder-in-fairfax-county', destination: '/near-you/fairfax-county', permanent: true },
      { source: '/deck-builder-in-prince-william-county', destination: '/near-you/prince-william-county', permanent: true },

      // Loudoun County Cities
      { source: '/near-you/ashburn-va', destination: '/deck-builder-ashburn-va', permanent: true },
      { source: '/near-you/ashburn', destination: '/deck-builder-ashburn-va', permanent: true },
      { source: '/near-you/leesburg-va', destination: '/deck-builder-leesburg-va', permanent: true },
      { source: '/near-you/leesburg', destination: '/deck-builder-leesburg-va', permanent: true },
      { source: '/near-you/broadlands-va', destination: '/deck-builder-broadlands-va', permanent: true },
      { source: '/near-you/broadlands', destination: '/deck-builder-broadlands-va', permanent: true },
      { source: '/near-you/cascades-va', destination: '/deck-builder-cascades-va', permanent: true },
      { source: '/near-you/cascades', destination: '/deck-builder-cascades-va', permanent: true },
      { source: '/near-you/sterling-va', destination: '/deck-builder-sterling-va', permanent: true },
      { source: '/near-you/sterling', destination: '/deck-builder-sterling-va', permanent: true },
      { source: '/near-you/aldie-va', destination: '/deck-builder-aldie-va', permanent: true },
      { source: '/near-you/aldie', destination: '/deck-builder-aldie-va', permanent: true },
      { source: '/near-you/middleburg-va', destination: '/near-you/loudoun-county/middleburg', permanent: true },
      { source: '/near-you/middleburg', destination: '/near-you/loudoun-county/middleburg', permanent: true },
      { source: '/near-you/round-hill-va', destination: '/near-you/loudoun-county/round-hill', permanent: true },
      { source: '/near-you/round-hill', destination: '/near-you/loudoun-county/round-hill', permanent: true },
      { source: '/near-you/purcellville-va', destination: '/deck-builder-purcellville-va', permanent: true },
      { source: '/near-you/purcellville', destination: '/deck-builder-purcellville-va', permanent: true },
      { source: '/near-you/lansdowne-va', destination: '/deck-builder-lansdowne-va', permanent: true },
      { source: '/near-you/lansdowne', destination: '/deck-builder-lansdowne-va', permanent: true },
      { source: '/near-you/one-loudoun-va', destination: '/deck-builder-one-loudoun-va', permanent: true },
      { source: '/near-you/one-loudoun', destination: '/deck-builder-one-loudoun-va', permanent: true },

      // Fairfax County Cities
      { source: '/near-you/alexandria-va', destination: '/deck-builder-alexandria-va', permanent: true },
      { source: '/near-you/alexandria', destination: '/deck-builder-alexandria-va', permanent: true },
      { source: '/near-you/fairfax-va', destination: '/deck-builder-fairfax-va', permanent: true },
      { source: '/near-you/fairfax', destination: '/deck-builder-fairfax-va', permanent: true },
      { source: '/near-you/vienna-va', destination: '/deck-builder-vienna-va', permanent: true },
      { source: '/near-you/vienna', destination: '/deck-builder-vienna-va', permanent: true },
      { source: '/near-you/reston-va', destination: '/deck-builder-reston-va', permanent: true },
      { source: '/near-you/reston', destination: '/deck-builder-reston-va', permanent: true },
      { source: '/near-you/herndon-va', destination: '/deck-builder-herndon-va', permanent: true },
      { source: '/near-you/herndon', destination: '/deck-builder-herndon-va', permanent: true },
      { source: '/near-you/mclean-va', destination: '/deck-builder-mclean-va', permanent: true },
      { source: '/near-you/mclean', destination: '/deck-builder-mclean-va', permanent: true },
      { source: '/near-you/centreville-va', destination: '/deck-builder-centreville-va', permanent: true },
      { source: '/near-you/centreville', destination: '/deck-builder-centreville-va', permanent: true },
      { source: '/near-you/annandale-va', destination: '/deck-builder-annandale-va', permanent: true },
      { source: '/near-you/annandale', destination: '/deck-builder-annandale-va', permanent: true },
      { source: '/near-you/clifton-va', destination: '/deck-builder-clifton-va', permanent: true },
      { source: '/near-you/clifton', destination: '/deck-builder-clifton-va', permanent: true },

      // Prince William County Cities
      { source: '/near-you/manassas-va', destination: '/deck-builder-manassas-va', permanent: true },
      { source: '/near-you/manassas', destination: '/deck-builder-manassas-va', permanent: true },
      { source: '/near-you/woodbridge-va', destination: '/deck-builder-woodbridge-va', permanent: true },
      { source: '/near-you/woodbridge', destination: '/deck-builder-woodbridge-va', permanent: true },
      { source: '/near-you/haymarket-va', destination: '/deck-builder-haymarket-va', permanent: true },
      { source: '/near-you/haymarket', destination: '/deck-builder-haymarket-va', permanent: true },
      { source: '/near-you/gainesville-va', destination: '/deck-builder-gainesville-va', permanent: true },
      { source: '/near-you/gainesville', destination: '/deck-builder-gainesville-va', permanent: true },

      // 301 from /near-you/[county]/[city] → /deck-builder-[city]-va (canonical)
      { source: '/near-you/loudoun-county/ashburn', destination: '/deck-builder-ashburn-va', permanent: true },
      { source: '/near-you/loudoun-county/leesburg', destination: '/deck-builder-leesburg-va', permanent: true },
      { source: '/near-you/loudoun-county/aldie', destination: '/deck-builder-aldie-va', permanent: true },
      { source: '/near-you/loudoun-county/broadlands', destination: '/deck-builder-broadlands-va', permanent: true },
      { source: '/near-you/loudoun-county/cascades', destination: '/deck-builder-cascades-va', permanent: true },
      { source: '/near-you/loudoun-county/sterling', destination: '/deck-builder-sterling-va', permanent: true },
      { source: '/near-you/loudoun-county/purcellville', destination: '/deck-builder-purcellville-va', permanent: true },
      { source: '/near-you/loudoun-county/brambleton', destination: '/deck-builder-brambleton-va', permanent: true },
      { source: '/near-you/loudoun-county/south-riding', destination: '/deck-builder-south-riding-va', permanent: true },
      { source: '/near-you/loudoun-county/lansdowne', destination: '/deck-builder-lansdowne-va', permanent: true },
      { source: '/near-you/loudoun-county/one-loudoun', destination: '/deck-builder-one-loudoun-va', permanent: true },
      { source: '/near-you/fairfax-county/alexandria', destination: '/deck-builder-alexandria-va', permanent: true },
      { source: '/near-you/fairfax-county/fairfax', destination: '/deck-builder-fairfax-va', permanent: true },
      { source: '/near-you/fairfax-county/vienna', destination: '/deck-builder-vienna-va', permanent: true },
      { source: '/near-you/fairfax-county/reston', destination: '/deck-builder-reston-va', permanent: true },
      { source: '/near-you/fairfax-county/herndon', destination: '/deck-builder-herndon-va', permanent: true },
      { source: '/near-you/fairfax-county/mclean', destination: '/deck-builder-mclean-va', permanent: true },
      { source: '/near-you/fairfax-county/centreville', destination: '/deck-builder-centreville-va', permanent: true },
      { source: '/near-you/fairfax-county/annandale', destination: '/deck-builder-annandale-va', permanent: true },
      { source: '/near-you/fairfax-county/clifton', destination: '/deck-builder-clifton-va', permanent: true },
      { source: '/near-you/fairfax-county/chantilly', destination: '/deck-builder-chantilly-va', permanent: true },
      { source: '/near-you/fairfax-county/falls-church', destination: '/deck-builder-falls-church-va', permanent: true },
      { source: '/near-you/fairfax-county/burke', destination: '/deck-builder-burke-va', permanent: true },
      { source: '/near-you/fairfax-county/springfield', destination: '/deck-builder-springfield-va', permanent: true },
      { source: '/near-you/fairfax-county/oakton', destination: '/deck-builder-oakton-va', permanent: true },
      { source: '/near-you/fairfax-county/great-falls', destination: '/deck-builder-great-falls-va', permanent: true },
      { source: '/near-you/fairfax-county/lorton', destination: '/deck-builder-lorton-va', permanent: true },
      { source: '/near-you/fairfax-county/tysons', destination: '/deck-builder-tysons-va', permanent: true },
      { source: '/near-you/prince-william-county/manassas', destination: '/deck-builder-manassas-va', permanent: true },
      { source: '/near-you/prince-william-county/woodbridge', destination: '/deck-builder-woodbridge-va', permanent: true },
      { source: '/near-you/prince-william-county/haymarket', destination: '/deck-builder-haymarket-va', permanent: true },
      { source: '/near-you/prince-william-county/gainesville', destination: '/deck-builder-gainesville-va', permanent: true },
      { source: '/near-you/prince-william-county/bristow', destination: '/deck-builder-bristow-va', permanent: true },
      { source: '/near-you/arlington-county/arlington', destination: '/deck-builder-arlington-va', permanent: true },
      { source: '/near-you/stafford-county/stafford', destination: '/deck-builder-stafford-va', permanent: true },

      // Old /top-decks-build-near-you/deck-builder-in-{city} — ALL cities
      // Loudoun County cities
      { source: '/top-decks-build-near-you/deck-builder-in-leesburg', destination: '/deck-builder-leesburg-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-sterling', destination: '/deck-builder-sterling-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-sterling-va', destination: '/deck-builder-sterling-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-aldie', destination: '/deck-builder-aldie-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-middleburg', destination: '/near-you/loudoun-county/middleburg', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-purcellville', destination: '/deck-builder-purcellville-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-round-hill', destination: '/near-you/loudoun-county/round-hill', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-brambleton', destination: '/deck-builder-brambleton-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-south-riding', destination: '/deck-builder-south-riding-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-broadlands', destination: '/deck-builder-broadlands-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-cascades', destination: '/deck-builder-cascades-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-lovettsville', destination: '/near-you/loudoun-county/lovettsville', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-hamilton', destination: '/near-you/loudoun-county/hamilton', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-lansdowne', destination: '/deck-builder-lansdowne-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-one-loudoun', destination: '/deck-builder-one-loudoun-va', permanent: true },

      // Fairfax County cities
      { source: '/top-decks-build-near-you/deck-builder-in-herndon', destination: '/deck-builder-herndon-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-reston', destination: '/deck-builder-reston-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-fairfax', destination: '/deck-builder-fairfax-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-vienna', destination: '/deck-builder-vienna-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-mclean', destination: '/deck-builder-mclean-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-centreville', destination: '/deck-builder-centreville-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-alexandria', destination: '/deck-builder-alexandria-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-falls-church', destination: '/deck-builder-falls-church-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-burke', destination: '/deck-builder-burke-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-springfield', destination: '/deck-builder-springfield-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-chantilly', destination: '/deck-builder-chantilly-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-oakton', destination: '/deck-builder-oakton-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-great-falls', destination: '/deck-builder-great-falls-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-lorton', destination: '/deck-builder-lorton-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-tysons', destination: '/deck-builder-tysons-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-annandale', destination: '/deck-builder-annandale-va', permanent: true },

      // Prince William County cities
      { source: '/top-decks-build-near-you/deck-builder-in-manassas', destination: '/deck-builder-manassas-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-woodbridge', destination: '/deck-builder-woodbridge-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-haymarket', destination: '/deck-builder-haymarket-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-gainesville', destination: '/deck-builder-gainesville-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-dumfries', destination: '/near-you/prince-william-county/dumfries', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-lake-ridge', destination: '/near-you/prince-william-county/lake-ridge', permanent: true },

      // Arlington County cities
      { source: '/top-decks-build-near-you/deck-builder-in-arlington', destination: '/deck-builder-arlington-va', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-rosslyn', destination: '/near-you/arlington-county/rosslyn', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-ballston', destination: '/near-you/arlington-county/ballston', permanent: true },
      { source: '/top-decks-build-near-you/deck-builder-in-clarendon', destination: '/near-you/arlington-county/clarendon', permanent: true },

      // Stafford County cities
      { source: '/top-decks-build-near-you/deck-builder-in-stafford', destination: '/deck-builder-stafford-va', permanent: true },

      // Specific legacy Sterling post. Must stay above the catch-all, which sends leftovers to /near-you.
      { source: '/top-decks-build-near-you/new-decks-in-sterling-va-loudoun-decks', destination: '/deck-builder-sterling-va', permanent: true },

      // Catch-all for any remaining old city URLs not covered above
      { source: '/top-decks-build-near-you/:path*', destination: '/near-you', permanent: true },

      // Old /deck-builder-{city} patterns (without -va suffix)
      { source: '/deck-builder-ashburn', destination: '/deck-builder-ashburn-va', permanent: true },
      { source: '/deck-builder-herndon', destination: '/deck-builder-herndon-va', permanent: true },
      { source: '/deck-builder-leesburg', destination: '/deck-builder-leesburg-va', permanent: true },
      { source: '/deck-builder-reston', destination: '/deck-builder-reston-va', permanent: true },
      { source: '/deck-builder-centreville', destination: '/deck-builder-centreville-va', permanent: true },
      { source: '/deck-builder-manassas', destination: '/deck-builder-manassas-va', permanent: true },

      // Old /decks-build-near-you/ pattern (typo variant without "top-")
      { source: '/decks-build-near-you/deck-builder-in-loudoun-county', destination: '/near-you/loudoun-county', permanent: true },
      { source: '/decks-build-near-you/:path*', destination: '/near-you', permanent: true },

      // Old Showcase Redirects
      { source: '/deck-projects-showcase', destination: '/showcase', permanent: true },
      { source: '/deck-projects-showcase/:path*', destination: '/showcase', permanent: true },

      // /service/{city} hub pages → /deck-builder-{city}-va money pages (cannibalization fix)
      // Applies only to cities that have a dedicated static deck-builder page.
      { source: '/service/ashburn', destination: '/deck-builder-ashburn-va', permanent: true },
      { source: '/service/leesburg', destination: '/deck-builder-leesburg-va', permanent: true },
      { source: '/service/sterling', destination: '/deck-builder-sterling-va', permanent: true },
      { source: '/service/herndon', destination: '/deck-builder-herndon-va', permanent: true },
      { source: '/service/reston', destination: '/deck-builder-reston-va', permanent: true },
      { source: '/service/fairfax', destination: '/deck-builder-fairfax-va', permanent: true },
      { source: '/service/vienna', destination: '/deck-builder-vienna-va', permanent: true },
      { source: '/service/mclean', destination: '/deck-builder-mclean-va', permanent: true },
      { source: '/service/centreville', destination: '/deck-builder-centreville-va', permanent: true },
      { source: '/service/chantilly', destination: '/deck-builder-chantilly-va', permanent: true },
      { source: '/service/burke', destination: '/deck-builder-burke-va', permanent: true },
      { source: '/service/springfield', destination: '/deck-builder-springfield-va', permanent: true },
      { source: '/service/falls-church', destination: '/deck-builder-falls-church-va', permanent: true },
      { source: '/service/oakton', destination: '/deck-builder-oakton-va', permanent: true },
      { source: '/service/great-falls', destination: '/deck-builder-great-falls-va', permanent: true },
      { source: '/service/lorton', destination: '/deck-builder-lorton-va', permanent: true },
      { source: '/service/tysons', destination: '/deck-builder-tysons-va', permanent: true },
      { source: '/service/alexandria', destination: '/deck-builder-alexandria-va', permanent: true },
      { source: '/service/arlington', destination: '/deck-builder-arlington-va', permanent: true },
      { source: '/service/manassas', destination: '/deck-builder-manassas-va', permanent: true },
      { source: '/service/woodbridge', destination: '/deck-builder-woodbridge-va', permanent: true },
      { source: '/service/haymarket', destination: '/deck-builder-haymarket-va', permanent: true },
      { source: '/service/gainesville', destination: '/deck-builder-gainesville-va', permanent: true },
      { source: '/service/bristow', destination: '/deck-builder-bristow-va', permanent: true },
      { source: '/service/brambleton', destination: '/deck-builder-brambleton-va', permanent: true },
      { source: '/service/cascades', destination: '/deck-builder-cascades-va', permanent: true },
      { source: '/service/south-riding', destination: '/deck-builder-south-riding-va', permanent: true },
      { source: '/service/purcellville', destination: '/deck-builder-purcellville-va', permanent: true },
      { source: '/service/one-loudoun', destination: '/deck-builder-one-loudoun-va', permanent: true },
      { source: '/service/stafford', destination: '/deck-builder-stafford-va', permanent: true },

      // Competing city-service copies for the 14 deck-builder pages.
      // Composite copies land on that city's deck-builder page. Deck-repair
      // copies land on /services/deck-repair. Screened-porch copies land on
      // the Fairfax, Loudoun, or Northern Virginia porch page. Cascades is
      // not sent to Sterling. Broadlands, Lansdowne, and One Loudoun are not
      // sent to Ashburn. Fairfax Station is not included.
      // PR #264 (open) only adds /deck-builder-sterling, a different source.
      // /service/lansdowne and /service/broadlands were the two dedicated
      // deck-builder cities still missing from the /service/ list above.
      ...cityServiceRedirects,

      // Legacy WordPress image redirects (broken 404s from old WP upload paths)
      { source: '/wp-content/uploads/2024/09/ldndecks-logo-new-e1731874431860.webp', destination: '/ldndecks-logo.webp', permanent: true },
      { source: '/wp-content/uploads/2024/09/ldndecks-logo-new.png', destination: '/ldndecks-logo.webp', permanent: true },

      // Organic 404 patterns observed in Vercel runtime logs (2026-05-27).
      // External sites and crawlers probe common URL conventions that don't
      // match our actual slugs — give them 301s instead of 404s.
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/our-team', destination: '/team', permanent: true },
      { source: '/staff', destination: '/team', permanent: true },
      { source: '/leadership', destination: '/team', permanent: true },
      { source: '/locations', destination: '/near-you', permanent: true },
      { source: '/location', destination: '/near-you', permanent: true },
      { source: '/service-area', destination: '/near-you', permanent: true },
      { source: '/deck-repair-loudoun', destination: '/deck-repair-loudoun-county', permanent: true },
      { source: '/feed', destination: '/blog', permanent: true },
      { source: '/sitemaps/sitemap.xml', destination: '/sitemap.xml', permanent: true },

      // Second-pass 404s observed after the first wave shipped.
      { source: '/northern-virginia-deck-building', destination: '/northern-virginia-deck-building-guide', permanent: true },
      { source: '/page/:n*', destination: '/blog', permanent: true },
      { source: '/blog/page/:n*', destination: '/blog', permanent: true },

      // "Wood to composite" URL family (2026-09-20). /wood-to-composite was a
      // live 404 that never existed as a route; the intent is served by the
      // replace-wood-deck page. Cover the natural slug variants too.
      { source: '/wood-to-composite', destination: '/replace-wood-deck-with-composite-northern-virginia', permanent: true },
      { source: '/wood-to-composite-deck', destination: '/replace-wood-deck-with-composite-northern-virginia', permanent: true },
      { source: '/wood-deck-to-composite', destination: '/replace-wood-deck-with-composite-northern-virginia', permanent: true },
      { source: '/convert-wood-deck-to-composite', destination: '/replace-wood-deck-with-composite-northern-virginia', permanent: true },

      // GSC "Not found (404)" report, 2026-09-21: real content URLs Google keeps
      // crawling (old WordPress slugs, shorthand guesses, a www-only near-you
      // path). Each mapped to the page that serves the same intent; every
      // destination verified 200 before commit. Garbage probes (/$, /*, /&,
      // /mo, /bbb) and stale _next/static hashes are left as 404 on purpose.
      { source: '/near-you/loudoun-county/lucketts', destination: '/near-you/loudoun-county', permanent: true },
      { source: '/deck-contractor-northern-virginia', destination: '/deck-builder-northern-virginia', permanent: true },
      { source: '/fairfax-hoa-rules', destination: '/hoa-deck-rules-northern-virginia', permanent: true },
      { source: '/before-after', destination: '/showcase', permanent: true },
      { source: '/deck-stair-construction-diagram', destination: '/education/deck-stair-construction-diagram', permanent: true },
      { source: '/deck-vs-patio-guide', destination: '/deck-vs-patio-which-is-right', permanent: true },
      { source: '/virginia-deck-stair-code', destination: '/education/deck-stair-code-rise-run-virginia', permanent: true },
      { source: '/permit-loudoun', destination: '/deck-permit-loudoun-county-virginia', permanent: true },
      { source: '/deck-permit-fairfax', destination: '/deck-permit-fairfax-county-virginia', permanent: true },
      { source: '/deck-cost-loudoun-county', destination: '/composite-deck-cost-northern-virginia', permanent: true },
      { source: '/custom-fence-heavy-gate-falls-church-va', destination: '/showcase/fence-gate-falls-church', permanent: true },
      { source: '/deck-ledger-board-flashing', destination: '/education/ledger-board-flashing-deck-attachment-virginia', permanent: true },

      // GSC 404 history (2026-11-27). Exact paths only. High, medium, and the
      // one low-confidence Yorkshire URL. /drafts and the orphaned wp-content
      // images are intentionally absent — they stay 410 / 403.
      ...gscPathRedirects,

      // Single-hop www → non-www canonical redirect
      // Eliminates 2-hop chain: http://www → https://www → https://non-www
      // Now: http://www → https://non-www (1 hop)

      // Trailing-slash strip for URLs that are not redirect sources above.
      // Must stay last. With skipTrailingSlashRedirect, earlier rules already
      // match their own /path and /path/ forms in one hop.
      { source: '/:path+/', destination: '/:path+', permanent: true },
    ];
  },
  async headers() {
    const headers = [];
    
    // Security headers
    //
    // CSP shipped as Report-Only so the policy can be observed in production
    // without breaking pages. Violations POST to /api/csp-report for 30 days,
    // then promote to enforcing `Content-Security-Policy` once the report
    // stream is clean. Allowlist covers: Vercel infra, GTM + GA + Google
    // Ads conversion endpoints, Fonts + AdSense, Ahrefs analytics, Meta
    // Pixel, Pinterest Tag, Reddit Pixel, OpenAI measurement, CallRail dynamic number
    // insertion (cdn.callrail.com and *.callrail.com), XAPP lead widget,
    // Google Maps embed,
    // YouTube/Vimeo
    // (if/when embedded), Next.js inline-style/script needs, and image
    // sources used by next/image including the BBB seal (self-hosted).
    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.googletagservices.com https://www.googleadservices.com https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://analytics.ahrefs.com https://*.vercel-scripts.com https://va.vercel-scripts.com https://www.google.com https://www.gstatic.com https://s.pinimg.com https://connect.facebook.net https://www.clarity.ms https://*.clarity.ms https://www.redditstatic.com https://cdn.callrail.com https://*.callrail.com https://*.xapp.ai https://bzrcdn.openai.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://www.redditstatic.com https://*.xapp.ai",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob: https://*.googleusercontent.com https://www.google-analytics.com https://*.google.com https://*.googletagmanager.com https://pagead2.googlesyndication.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://stats.g.doubleclick.net https://maps.gstatic.com https://maps.googleapis.com https://ct.pinterest.com https://*.pinimg.com https://www.facebook.com https://*.facebook.com https://alb.reddit.com https://*.xapp.ai https://bzr.openai.com",
      "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://analytics.ahrefs.com https://*.vercel-insights.com https://vitals.vercel-insights.com https://www.googletagmanager.com https://pagead2.googlesyndication.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://stats.g.doubleclick.net https://td.doubleclick.net https://adservice.google.com https://ct.pinterest.com https://*.pinterest.com https://www.facebook.com https://*.facebook.com https://*.clarity.ms https://c.bing.com https://pixel-config.reddit.com https://ads.reddit.com https://www.redditstatic.com https://alb.reddit.com https://cdn.callrail.com https://*.callrail.com https://*.xapp.ai wss://*.xapp.ai https://bzr.openai.com https://bzrcdn.openai.com",
      "frame-src 'self' https://www.google.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://td.doubleclick.net https://www.youtube.com https://www.youtube-nocookie.com https://ct.pinterest.com https://*.xapp.ai",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
      "report-uri /api/csp-report",
    ].join('; ');

    headers.push({
      source: '/:path*',
      headers: [
        { key: 'X-DNS-Prefetch-Control', value: 'on' },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        { key: 'Content-Security-Policy-Report-Only', value: csp },
      ],
    });

    // Block indexing on staging / preview deployments
    // Only apply noindex when we KNOW it's a non-production Vercel env (preview/development)
    // If VERCEL_ENV is undefined (e.g., custom hosting), do NOT block — assume production
    const vercelEnv = process.env.VERCEL_ENV;
    if (vercelEnv && vercelEnv !== 'production') {
      headers.push({
        source: '/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
        ],
      });
    }

    // Static asset caching — aggressive caching for images, fonts, CSS, JS
    headers.push({
      source: '/images/:path*',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
      ],
    });
    headers.push({
      source: '/showcase/:path*',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
      ],
    });
    headers.push({
      source: '/team/:path*',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=2592000' },
      ],
    });
    headers.push({
      source: '/:path*.webp',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
      ],
    });

    // Chrome Privacy Sandbox traffic-advice. Spec requires
    // Content-Type: application/trafficadvice+json (not application/json).
    headers.push({
      source: '/.well-known/traffic-advice',
      headers: [
        { key: 'Content-Type', value: 'application/trafficadvice+json' },
      ],
    });

    return headers;
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [65, 70, 75],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
};

export default nextConfig;
