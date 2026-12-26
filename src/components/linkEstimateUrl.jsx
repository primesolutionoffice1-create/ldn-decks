import Link from 'next/link';

export const ESTIMATE_URL = 'https://ldndecks.com/get-estimate';

export function linkEstimateUrl(text, keyPrefix = 'estimate', label = ESTIMATE_URL) {
  if (typeof text !== 'string' || !text.includes(ESTIMATE_URL)) return text;
  const parts = text.split(ESTIMATE_URL);
  const nodes = [];
  parts.forEach((part, index) => {
    if (part) nodes.push(part);
    if (index < parts.length - 1) {
      nodes.push(
        <Link key={`${keyPrefix}-${index}`} href="/get-estimate">
          {label}
        </Link>
      );
    }
  });
  return nodes;
}
