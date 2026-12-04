// Allowlist for the estimate CTA. Pages not listed here never render it.
export const ESTIMATE_CTA_TEXT = 'Free on-site estimate. Minimum project size: $2,400.';

export const ESTIMATE_ARTICLE_PLACEMENTS = {
  'education/ledger-board-flashing-deck-attachment-virginia': {
    href: '/services/deck-replacement',
    label: 'Deck replacement',
  },
  'education/understanding-deck-cantilevers-virginia': {
    href: '/services/deck-replacement',
    label: 'Deck replacement',
  },
  'education/deck-stair-code-rise-run-virginia': {
    href: '/services/deck-repair',
    label: 'Deck repair',
  },
  'education/deck-stair-construction-diagram': {
    href: '/services/deck-repair',
    label: 'Deck repair',
  },
  'blog/2x8-vs-2x10-deck-joists': {
    href: '/services/deck-replacement',
    label: 'Deck replacement',
  },
  'blog/deck-railing-code-requirements-northern-virginia-2026': {
    href: '/services/trex-railings',
    label: 'Trex railings',
  },
  'blog/how-to-restore-faded-composite-decking': {
    href: '/services/deck-resurfacing',
    label: 'Deck resurfacing',
  },
};

export function estimatePlacementFor(path) {
  return ESTIMATE_ARTICLE_PLACEMENTS[path] || null;
}

// Nearest H2 to the midpoint, so the block sits between sections.
// Falls back to the paragraph nearest the midpoint when a guide has no H2.
export function estimateMidIndex(paragraphs) {
  const h2Indexes = paragraphs
    .map((para, index) => (para.startsWith('## ') ? index : -1))
    .filter((index) => index > 0);
  const pool = h2Indexes.length
    ? h2Indexes
    : paragraphs.map((_, index) => index).filter((index) => index > 0);
  if (!pool.length) return 0;
  const target = paragraphs.length / 2;
  return pool.reduce((best, index) => (
    Math.abs(index - target) < Math.abs(best - target) ? index : best
  ));
}
