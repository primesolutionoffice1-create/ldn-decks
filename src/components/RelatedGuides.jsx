import Link from 'next/link';
import { selectRelatedGuides } from '@/lib/agentSearch.mjs';

/**
 * RelatedGuides — Internal cross-linking component for SEO authority distribution.
 * Shows 4-6 related cornerstone guides at the bottom of every content page.
 * This is the #1 most impactful SEO fix: it passes PageRank to orphaned cornerstone pages.
 *
 * @param {string} currentPath - The current page path (to exclude from related list)
 * @param {string} category - Optional category to prioritize ('cost'|'materials'|'process'|'design'|'location')
 */

const CORNERSTONE_GUIDES = [
  { path: '/services/deck-replacement', title: 'Deck Replacement in Northern Virginia', desc: 'Deck replacement planning and the full-rebuild service.' },
  { path: '/deck-builder-northern-virginia', title: 'Deck Builder in Northern Virginia', desc: 'Custom decks, permits, HOA support and local service areas.' },
  { path: '/northern-virginia-deck-building-guide', title: 'Complete Deck Building Guide for NoVA', desc: 'Everything in one place costs, materials, permits, HOA, timeline.' },
  { path: '/deck-financing', title: 'Deck Financing Options', desc: 'Financing options may be available for eligible deck, resurfacing, repair and composite upgrade projects.' },
  { path: '/deck-payment-estimator', title: 'Deck Payment Estimator', desc: 'Plan payment ranges and project scope before requesting a consultation.' },
  { path: '/composite-deck-cost-northern-virginia', title: 'Composite Deck Cost in Northern Virginia', desc: 'Material pricing, verified source references, planning examples and what drives the price.' },
  { path: '/deck-cost-calculator', title: 'Free Deck Project Planner', desc: 'Record material, size, and add-ons before requesting a written estimate.' },
  { path: '/composite-deck-cost-by-size', title: 'Composite Deck Cost by Size', desc: '300, 400, 500 and 600 sqft pricing examples with monthly payment ranges.' },
  { path: '/deck-cost-12x20-northern-virginia', title: '12x20 Deck Cost', desc: 'Small-deck pricing by material, permit notes and realistic NoVA examples.' },
  { path: '/deck-cost-16x20-northern-virginia', title: '16x20 Deck Cost', desc: 'Family-deck pricing for the most requested Northern Virginia footprint.' },
  { path: '/deck-cost-20x20-northern-virginia', title: '20x20 Deck Cost', desc: 'Entertaining-scale deck pricing with structural and multi-level cost notes.' },
  { path: '/trex-vs-timbertech-vs-azek', title: 'Trex vs TimberTech vs AZEK', desc: 'Side-by-side brand comparison for Virginia climate.' },
  { path: '/timbertech-decks', title: 'TimberTech & AZEK Decks', desc: 'Premium PVC and composite deck options for Northern Virginia.' },
  { path: '/composite-deck-vs-wood-deck-virginia', title: 'Composite vs Wood Deck', desc: '15-year cost comparison composite wins long-term.' },
  { path: '/does-a-deck-add-value-to-your-home', title: 'Does a Deck Add Home Value?', desc: 'What affects resale value, and why no fixed ROI percentage is promised.' },
  { path: '/how-to-choose-a-deck-builder-northern-virginia', title: 'How to Choose a Deck Builder', desc: '10 questions to ask + 5 red flags to avoid.' },
  { path: '/screened-porch-cost-northern-virginia', title: 'Screened Porch Cost Guide', desc: 'What a porch estimate should include, with permit and material notes.' },
  { path: '/deck-permit-loudoun-county-virginia', title: 'Deck Permits in Loudoun County', desc: 'Permit requirements, review steps and inspection context for Loudoun homeowners.' },
  { path: '/deck-permit-fairfax-county-virginia', title: 'Deck Permits in Fairfax County', desc: 'Requirements, timeline, fees, and inspection process.' },
  { path: '/deck-permit-arlington-county-virginia', title: 'Deck Permits in Arlington County', desc: 'Permit, setback, inspection and urban-lot planning context for Arlington decks.' },
  { path: '/hoa-deck-rules-northern-virginia', title: 'HOA Deck Rules in NoVA', desc: 'Approval process, common restrictions, and tips.' },
  { path: '/near-you/loudoun-county', title: 'Loudoun County Deck Builder Hub', desc: 'Service-area guide for Ashburn, Leesburg, Sterling and western Loudoun projects.' },
  { path: '/near-you/fairfax-county', title: 'Fairfax County Deck Builder Hub', desc: 'Service-area guide for Fairfax, Reston, McLean, Vienna and nearby communities.' },
  { path: '/covered-deck-builder-northern-virginia', title: 'Covered Deck Builder', desc: 'Covered deck planning, outdoor living upgrades and shade structure decisions.' },
  { path: '/deck-resurfacing-vs-replacement', title: 'Deck Resurfacing vs Replacement', desc: 'How to decide between resurfacing, structural repair and full replacement.' },
  { path: '/premium-composite-deck-replacement-arlington-alexandria-mclean-va', title: 'Premium Composite Replacement', desc: 'High-value composite replacement planning for Arlington, Alexandria and McLean homeowners.' },
  { path: '/tools/deck-footing-depth-calculator-virginia', title: 'Deck Footing Depth Calculator', desc: 'Estimate footing depth, diameter, frost-depth guidance and inspection notes.' },
  { path: '/tools/deck-beam-span-calculator-virginia', title: 'Deck Beam Span Calculator', desc: 'Estimate beam span, post spacing, tributary width and framing warnings.' },
  { path: '/tools/deck-joist-span-calculator-virginia', title: 'Deck Joist Span Calculator', desc: 'Estimate joist span, spacing, cantilever and composite decking support warnings.' },
  { path: '/tools/deck-load-calculator-virginia', title: 'Deck Load Calculator', desc: 'Estimate distributed deck load, beam line load, post load and heavy-upgrade warnings.' },
  { path: '/tools/deck-stair-calculator', title: 'Virginia Deck Stair Calculator', desc: 'Estimate deck stair rise, run, number of steps, tread depth and stair angle.' },
  { path: '/education/deck-stair-code-rise-run-virginia', title: 'Virginia Deck Stair Code Guide', desc: 'Rise, run, handrail, guard, landing and lighting rules for inspection-ready stairs.' },
  { path: '/education/deck-stair-safety-inspection-checklist', title: 'Deck Stair Safety Checklist', desc: 'Printable stair safety checklist for treads, risers, rails, landings and warning signs.' },
  { path: '/education/common-deck-stair-inspection-failures-virginia', title: 'Common Stair Inspection Failures', desc: 'Uneven risers, weak rails, rotten stringers and other Virginia stair failures.' },
  { path: '/education/deck-stair-construction-diagram', title: 'Deck Stair Construction Diagram', desc: 'Stringers, treads, risers, landing pads and hardware explained.' },
  { path: '/education/ledger-board-flashing-deck-attachment-virginia', title: 'Ledger Board Flashing Guide', desc: 'House-attachment flashing, fasteners, rot risk and collapse-prevention basics.' },
  { path: '/education/deck-snow-load-requirements-virginia', title: 'Deck Snow Load Requirements', desc: 'Snow, drift, ledger and heavy-load guidance for Virginia deck structures.' },
  { path: '/before-and-after', title: 'Before & After Deck Projects', desc: 'Photo gallery with verification notes for deck replacements, composite upgrades and outdoor living work.' },
  { path: '/reviews', title: 'LDN Decks Reviews', desc: 'Homeowner feedback and trust signals for Northern Virginia deck projects.' },
  { path: '/bbb-accredited-deck-builder-virginia', title: 'BBB Accredited Deck Builder', desc: 'BBB profile, status context and third-party trust signals.' },
  { path: '/ldn-decks-reviews-yelp', title: 'LDN Decks Reviews on Yelp', desc: 'Yelp review profile and public reputation signals for homeowners.' },
  { path: '/review', title: 'Leave a Review for LDN Decks', desc: 'Customer review destination and public profile links.' },
  { path: '/best-time-to-build-a-deck-northern-virginia', title: 'Best Time to Build a Deck', desc: 'Month-by-month calendar for weather, scheduling, permits, and HOA review.' },
  { path: '/deck-maintenance-checklist-virginia', title: 'Deck Maintenance Checklist', desc: 'Seasonal care guide for Virginia climate.' },
  { path: '/deck-railing-options-northern-virginia', title: 'Deck Railing Options & Costs', desc: 'Composite, aluminum, cable, glass compared.' },
  { path: '/services/fire-pits', title: 'Fire Pit Design & Costs', desc: 'Gas vs wood-burning integration tips.' },
  { path: '/services/gazebo-pergola', title: 'Pergola & Shade Guide', desc: 'Attached vs freestanding costs and permits.' },
  { path: '/louvered-pergola-northern-virginia', title: 'Louvered Pergola Builder', desc: 'Motorized adjustable-roof pergolas over decks and patios.' },
  { path: '/three-season-room-northern-virginia', title: 'Three-Season Room Builder', desc: 'Sliding-window outdoor rooms usable 9-10 months a year.' },
  { path: '/outdoor-living-northern-virginia', title: 'Outdoor Living Contractor', desc: 'Decks, patios, porches and backyard systems planned together.' },
  { path: '/paver-vs-flagstone-patio-northern-virginia', title: 'Paver vs Flagstone', desc: 'Cost and durability comparison for Virginia patios.' },
  { path: '/eco-friendly-composite-decking', title: 'Eco-Friendly Decking Guide', desc: 'Recycled materials and sustainability facts.' },
  { path: '/pool-deck-builder-northern-virginia', title: 'Pool Deck Design & Safety', desc: 'Slip-resistant materials for Northern Virginia pools.' },
  { path: '/stamped-concrete-patio-northern-virginia', title: 'Stamped Concrete Patio Guide', desc: 'Colors, patterns, and cost per square foot.' },
  { path: '/under-deck-ceiling-ideas', title: 'Under-Deck Ceiling Ideas', desc: 'Dry-space solutions for multi-level decks.' },
  { path: '/services/deck-repair', title: 'Deck Repair Service', desc: 'Inspection-first deck repair for rot, stairs, railings, ledgers and unsafe framing.' },
  { path: '/blog/deck-structural-repair-rot-prevention', title: 'Deck Repair & Rot Prevention Guide', desc: 'Surgical structural fixes for Northern Virginia homes.' },
  { path: '/blog/loudoun-county-deck-permit-guide-2026', title: '2026 Loudoun Deck Permit Blueprint', desc: 'Everything you need to know for LandMARC approval.' },
  // Orphan-recovery additions (audited 2026-05-27): each previously had 0 inbound
  // links from other site pages. Adding them here distributes PageRank and lets
  // crawlers discover them without relying on sitemap alone.
  { path: '/deck-design-ideas-2026', title: 'Deck Design Ideas 2026', desc: 'Current design trends, color combos and layout ideas for Northern Virginia homes.' },
  { path: '/deck-materials-comparison-virginia', title: 'Deck Materials Comparison', desc: 'Side-by-side wood, composite, PVC and aluminum decking for Virginia climate.' },
  { path: '/services/deck-resurfacing', title: 'Deck Remodeling Services', desc: 'Update, expand or reconfigure an existing deck without a full tear-down.' },
  { path: '/services/deck-repair', title: 'Deck Repair Services', desc: 'Targeted structural and surface repairs for older Northern Virginia decks.' },
  { path: '/questions-to-ask-before-building-a-deck', title: '20 Questions Before Building a Deck', desc: 'Budget, materials, permits, HOA and timeline questions every homeowner should answer.' },
  { path: '/winterize-your-deck-northern-virginia', title: 'Winterize Your Deck', desc: 'Northern Virginia winter prep checklist to prevent freeze-thaw damage.' },
];

const DECK_CORE_PRIORITY = [
  '/deck-cost-calculator',
  '/composite-deck-cost-northern-virginia',
  '/composite-deck-cost-by-size',
  '/deck-financing',
  '/deck-payment-estimator',
  '/deck-builder-northern-virginia',
  '/deck-permit-loudoun-county-virginia',
  '/deck-permit-fairfax-county-virginia',
  '/deck-permit-arlington-county-virginia',
  '/hoa-deck-rules-northern-virginia',
  '/near-you/loudoun-county',
  '/near-you/fairfax-county',
  '/trex-vs-timbertech-vs-azek',
  '/covered-deck-builder-northern-virginia',
  '/deck-resurfacing-vs-replacement',
  '/premium-composite-deck-replacement-arlington-alexandria-mclean-va',
  '/tools/deck-footing-depth-calculator-virginia',
  '/tools/deck-beam-span-calculator-virginia',
  '/tools/deck-joist-span-calculator-virginia',
  '/tools/deck-load-calculator-virginia',
  '/tools/deck-stair-calculator',
  '/education/deck-stair-code-rise-run-virginia',
  '/education/deck-stair-safety-inspection-checklist',
  '/education/common-deck-stair-inspection-failures-virginia',
  '/education/deck-stair-construction-diagram',
  '/education/ledger-board-flashing-deck-attachment-virginia',
  '/education/deck-snow-load-requirements-virginia',
  '/before-and-after',
  '/reviews',
  '/bbb-accredited-deck-builder-virginia',
  '/ldn-decks-reviews-yelp',
  '/review',
];

const BLOG_COMMERCIAL_PRIORITY = [
  '/deck-builder-northern-virginia',
  '/covered-deck-builder-northern-virginia',
  '/trex-vs-timbertech-vs-azek',
  '/composite-deck-cost-northern-virginia',
  '/services/deck-replacement',
  '/deck-cost-calculator',
  '/trex-decks',
  '/timbertech-decks',
  '/deck-permit-loudoun-county-virginia',
  '/deck-permit-fairfax-county-virginia',
];

const STRUCTURAL_REPAIR_PRIORITY = [
  '/services/deck-repair',
  '/deck-resurfacing-vs-replacement',
  '/education/deck-stair-construction-diagram',
  '/education/deck-stair-safety-inspection-checklist',
  '/education/common-deck-stair-inspection-failures-virginia',
  '/education/ledger-board-flashing-deck-attachment-virginia',
  '/tools/deck-stair-calculator',
  '/tools/deck-footing-depth-calculator-virginia',
  '/deck-permit-loudoun-county-virginia',
  '/deck-permit-fairfax-county-virginia',
  '/services/deck-replacement',
  '/deck-cost-calculator',
];

const TRUST_GUIDE_PATHS = [
  '/bbb-accredited-deck-builder-virginia',
  '/ldn-decks-reviews-yelp',
];

function rotateGuides(guides, hash) {
  if (guides.length === 0) return [];
  const startIdx = hash % guides.length;
  return guides.map((_, i) => guides[(startIdx + i) % guides.length]);
}

const REPLACEMENT_LINK_PATHS = new Set([
  '/services/new-decks',
  '/deck-resurfacing-northern-virginia',
]);

function ReplacementGuideLink({ currentPath }) {
  if (!REPLACEMENT_LINK_PATHS.has(currentPath)) return null;
  return (
    <p style={{ margin: '0 0 1rem', lineHeight: 1.6, color: '#222' }}>
      When the frame should come out, see <Link href="/services/deck-replacement">deck replacement in Northern Virginia</Link>.
    </p>
  );
}

export default function RelatedGuides({ currentPath, category = null }) {
  // Filter out current page
  const available = CORNERSTONE_GUIDES.filter(g => g.path !== currentPath);
  const hash = currentPath.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);

  if (category === 'deck-core' || category === 'blog-commercial' || category === 'structural-repair') {
    const priority = category === 'blog-commercial'
      ? BLOG_COMMERCIAL_PRIORITY
      : category === 'structural-repair'
        ? STRUCTURAL_REPAIR_PRIORITY
        : DECK_CORE_PRIORITY;
    const priorityGuides = priority
      .map(path => available.find(g => g.path === path))
      .filter(Boolean);
    const selected = category === 'structural-repair'
      ? priorityGuides.slice(0, 6)
      : rotateGuides(priorityGuides, hash).slice(0, 6);

    return (
      <section style={{ background: '#f8f9fa', padding: '3rem 0', borderTop: '1px solid #e5e5e5' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem', color: '#111' }}>
            Guides Northern Virginia Homeowners Are Reading
          </h2>
          <ReplacementGuideLink currentPath={currentPath} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: '1rem' }}>
            {selected.map((guide) => (
              <Link
                key={guide.path}
                href={guide.path}
                style={{
                  display: 'block',
                  padding: '1.25rem',
                  background: '#fff',
                  borderRadius: 8,
                  border: '1px solid #e5e5e5',
                  textDecoration: 'none',
                  color: 'inherit',
                  transition: 'border-color 0.2s',
                }}
              >
                <p style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.35rem', color: 'var(--color-primary, #d14817)' }}>
                  {guide.title}
                </p>
                <p style={{ fontSize: '0.85rem', color: '#666', lineHeight: 1.5, margin: 0 }}>
                  {guide.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Smart rotation: use a hash of currentPath to deterministically select
  // different guides for different pages so cornerstone and trust pages get exposure.
  const startIdx = hash % available.length;
  const rotated = [];
  for (let i = 0; i < available.length; i++) {
    rotated.push(available[(startIdx + i) % available.length]);
  }
  const trustGuides = TRUST_GUIDE_PATHS
    .map(path => available.find(g => g.path === path))
    .filter(Boolean);
  const selected = selectRelatedGuides(available, currentPath, [
    ...trustGuides,
    ...rotated.filter(g => !TRUST_GUIDE_PATHS.includes(g.path)),
  ]);

  return (
    <section style={{ background: '#f8f9fa', padding: '3rem 0', borderTop: '1px solid #e5e5e5' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem', color: '#111' }}>
          Guides Northern Virginia Homeowners Are Reading
        </h2>
        <ReplacementGuideLink currentPath={currentPath} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: '1rem' }}>
          {selected.map((guide) => (
            <Link
              key={guide.path}
              href={guide.path}
              style={{
                display: 'block',
                padding: '1.25rem',
                background: '#fff',
                borderRadius: 8,
                border: '1px solid #e5e5e5',
                textDecoration: 'none',
                color: 'inherit',
                transition: 'border-color 0.2s',
              }}
            >
              <p style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.35rem', color: 'var(--color-primary, #d14817)' }}>
                {guide.title}
              </p>
              <p style={{ fontSize: '0.85rem', color: '#666', lineHeight: 1.5, margin: 0 }}>
                {guide.desc}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
