#!/usr/bin/env node
// Keeps the published Trex program name on one sentence.
// TrexPro Platinum stays an explanation of Trex's labor warranty, and only
// on the warranty guide.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CANONICAL = 'Loudoun Decks is a Trex Platinum Partner and TimberTech Certified.';
const WARRANTY = 'src/app/deck-warranty-guide-northern-virginia/page.js';
const EXTENSIONS = new Set(['.js', '.jsx', '.mjs', '.ts', '.tsx', '.txt', '.html', '.json', '.md']);
const failures = [];

function read(rel) {
  return fs.readFileSync(path.join(root, rel), 'utf8');
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.next') continue;
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(rel, out);
    else if (EXTENSIONS.has(path.extname(entry.name))) out.push(rel);
  }
  return out;
}

function lineHits(text, pattern) {
  return text.split('\n').flatMap((line, index) => (pattern.test(line) ? [index + 1] : []));
}

if (!read('src/lib/partnerBrands.js').includes(CANONICAL)) {
  failures.push('src/lib/partnerBrands.js is missing the canonical partner sentence');
}
for (const rel of ['src/lib/business.js', 'src/lib/trust.js']) {
  const text = read(rel);
  if (!text.includes('Trex Platinum Partner') || !text.includes('TimberTech Certified')) {
    failures.push(`${rel} does not publish both Trex Platinum Partner and TimberTech Certified`);
  }
}
const certifications = read('src/app/about/certifications-and-licenses/page.js');
if (!certifications.includes('PARTNER_SENTENCE') || !certifications.includes('Trex Platinum Partner')) {
  failures.push('certifications page does not render the canonical partner sentence');
}
if (!read(WARRANTY).includes('does not state a TrexPro')) {
  failures.push(`${WARRANTY} no longer keeps the TrexPro labor-warranty distinction`);
}

for (const rel of [...walk('src'), ...walk('public')]) {
  const text = read(rel);
  const barePartner = lineHits(text, /(?<!Platinum )Trex Partner\b/);
  if (barePartner.length) failures.push(`${rel} says Trex Partner without Platinum on lines ${barePartner.join(', ')}`);

  const certifiedTrex = lineHits(text, /certified Trex\b/i);
  if (certifiedTrex.length) failures.push(`${rel} says certified Trex on lines ${certifiedTrex.join(', ')}`);

  for (const wrong of ['TimberTech Partner', 'TimberTech Platinum']) {
    const lines = lineHits(text, new RegExp(wrong));
    if (lines.length) failures.push(`${rel} says ${wrong} on lines ${lines.join(', ')}`);
  }

  if (rel !== WARRANTY) {
    const laborTier = lineHits(text, /TrexPro Platinum/);
    if (laborTier.length) failures.push(`${rel} names TrexPro Platinum outside the warranty guide on lines ${laborTier.join(', ')}`);
    const partnerBrands = lineHits(text, /partner brands/);
    if (partnerBrands.length) failures.push(`${rel} still says partner brands on lines ${partnerBrands.join(', ')}`);
  }
}

if (failures.length) {
  console.error(JSON.stringify({ ok: false, failures }, null, 2));
  process.exit(1);
}

console.log(JSON.stringify({ ok: true, canonical: CANONICAL }, null, 2));
