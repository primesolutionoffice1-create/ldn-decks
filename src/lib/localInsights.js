// Hand-authored /insights articles. The Soro feed can publish the same slug,
// and the feed is often empty at build time. These records keep the index
// card and the sitemap entry available either way. The page component is the
// article body. Feed-published articles that must stay reachable when the
// feed is down live in sibling modules and are merged only as a fallback.

import { BEST_COMPOSITE_DECKING_BRANDS_INSIGHT } from './bestCompositeDeckingBrandsInsight.js';

export { BEST_COMPOSITE_DECKING_BRANDS_INSIGHT };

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
  if (slug === BEST_COMPOSITE_DECKING_BRANDS_INSIGHT.slug) {
    return BEST_COMPOSITE_DECKING_BRANDS_INSIGHT;
  }
  return null;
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
  const brandsSlug = BEST_COMPOSITE_DECKING_BRANDS_INSIGHT.slug;
  const withBrands = rest.some((article) => article.slug === brandsSlug)
    ? rest
    : [BEST_COMPOSITE_DECKING_BRANDS_INSIGHT, ...rest];
  return [card, ...withBrands].sort((a, b) => {
    const ta = a.date ? Date.parse(a.date) : 0;
    const tb = b.date ? Date.parse(b.date) : 0;
    return tb - ta;
  });
}
