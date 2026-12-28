// Hand-authored /insights articles. The Soro feed can publish the same slug,
// and the feed is often empty at build time. These records keep the index
// card and the sitemap entry available either way. The page component is the
// article body. Feed-published articles that must stay reachable when the
// feed is down live in sibling modules and are merged only as a fallback.

import { BEST_COMPOSITE_DECKING_BRANDS_INSIGHT } from './bestCompositeDeckingBrandsInsight.js';
import { COVERED_DECK_VS_SUNROOM_INSIGHT } from './coveredDeckVsSunroomInsight.js';

export { BEST_COMPOSITE_DECKING_BRANDS_INSIGHT, COVERED_DECK_VS_SUNROOM_INSIGHT };

// Feed articles pinned in the sitemap. The live feed wins when the slug is
// present. These records are only merged when a build or request cannot see
// that slug.
const FEED_FALLBACK_INSIGHTS = [
  BEST_COMPOSITE_DECKING_BRANDS_INSIGHT,
  COVERED_DECK_VS_SUNROOM_INSIGHT,
];

export const COVERED_DECK_DESIGN_GUIDE = {
  slug: 'covered-deck-design-guide-for-northern-virginia',
  path: '/insights/covered-deck-design-guide-for-northern-virginia',
  title: 'Covered Deck Design Guide for Northern Virginia',
  date: '2026-11-29T12:00:00.000Z',
  dateDisplay: 'November 29, 2026',
  excerpt:
    'Compare a covered deck, pergola, screened porch, and roof extension in Northern Virginia, including roof tie-in, footings, permits, and cost drivers.',
  image: '/images/composite-deck-screened-porch-lighting.jpg',
  categories: ['Covered decks', 'Design'],
};

export function localInsightFallback(slug) {
  return FEED_FALLBACK_INSIGHTS.find((article) => article.slug === slug) || null;
}

export function mergeLocalInsights(articles) {
  const slug = COVERED_DECK_DESIGN_GUIDE.slug;
  const rest = (articles || []).filter((article) => article.slug !== slug);
  const card = {
    slug,
    title: COVERED_DECK_DESIGN_GUIDE.title,
    link: '',
    guid: slug,
    date: COVERED_DECK_DESIGN_GUIDE.date,
    dateDisplay: COVERED_DECK_DESIGN_GUIDE.dateDisplay,
    excerpt: COVERED_DECK_DESIGN_GUIDE.excerpt,
    contentHtml: '',
    image: COVERED_DECK_DESIGN_GUIDE.image,
    categories: COVERED_DECK_DESIGN_GUIDE.categories,
    wordCount: 0,
  };
  const withFallbacks = FEED_FALLBACK_INSIGHTS.reduce((articles, insight) => {
    return articles.some((article) => article.slug === insight.slug)
      ? articles
      : [insight, ...articles];
  }, rest);
  return [card, ...withFallbacks].sort((a, b) => {
    const ta = a.date ? Date.parse(a.date) : 0;
    const tb = b.date ? Date.parse(b.date) : 0;
    return tb - ta;
  });
}
