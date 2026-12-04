// Where the in-body estimate card sits on long-form articles.
// Listed guides get one card on the H2 boundary nearest 45% of the body,
// chosen from the boundaries after the 2nd, 3rd, and 4th sections.
// Every other post keeps the existing midpoint card.

export const INLINE_ESTIMATE_SLUGS = new Set([
  'ledger-board-flashing-deck-attachment-virginia',
  '2x8-vs-2x10-deck-joists',
  'understanding-deck-cantilevers-virginia',
  'deck-stair-code-rise-run-virginia',
  'deck-railing-code-requirements-northern-virginia-2026',
  'deck-footing-depth-virginia',
]);

function headingIndexes(paragraphs) {
  return paragraphs
    .map((para, index) => (para.startsWith('## ') ? index : -1))
    .filter((index) => index > 0);
}

function isSpecBlock(block = '') {
  const trimmed = String(block).trim();
  if (trimmed.startsWith('```')) return true;
  const lines = trimmed.split('\n').map((line) => line.trim()).filter(Boolean);
  return lines.length >= 2 && lines.every((line) => line.startsWith('|'));
}

export function inlineEstimateInsertIndex(paragraphs) {
  const headings = headingIndexes(paragraphs);
  const candidates = [2, 3, 4]
    .map((position) => headings[position])
    .filter((index) => Number.isInteger(index) && !isSpecBlock(paragraphs[index]));
  if (!candidates.length) return -1;
  const target = paragraphs.length * 0.45;
  return candidates.reduce((best, index) => (
    Math.abs(index - target) < Math.abs(best - target) ? index : best
  ));
}

export function articleCtaIndexes(content, slug) {
  const paragraphs = String(content || '').split('\n\n');
  if (INLINE_ESTIMATE_SLUGS.has(slug)) {
    return {
      inlineIndex: inlineEstimateInsertIndex(paragraphs),
      midIndex: -1,
    };
  }
  const headings = headingIndexes(paragraphs);
  const midIndex = paragraphs.length >= 16 && headings.length
    ? headings.reduce((best, index) => (
      Math.abs(index - paragraphs.length / 2) < Math.abs(best - paragraphs.length / 2) ? index : best
    ), headings[0])
    : -1;
  return { inlineIndex: -1, midIndex };
}
