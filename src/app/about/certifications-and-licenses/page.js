import React from 'react';
import Link from 'next/link';
import SimpleCTA from '@/components/SimpleCTA';
import ContactHome from '@/components/ContactHome';
import { buildMetadata } from '@/lib/seo';
import WebPageSchema from '@/components/WebPageSchema';
import NamedAuthor from '@/components/NamedAuthor';
import { BUSINESS } from '@/lib/business';
import { PARTNER_SENTENCE } from '@/lib/partnerBrands';
import CallLink from '@/components/CallLink';

export const metadata = buildMetadata({
  path: '/about/certifications-and-licenses',
  title: 'Certifications & Licenses | Loudoun Decks | Verified Contractor',
  description: 'Loudoun Decks is operated by Prime Solution LLC (Virginia contractor license #2705191673). Loudoun County building permits are filed under Prime Solution.',
  image: '/social/certifications-licenses-social.png',
});

// No page-level org JSON-LD here: the canonical #organization entity already
// carries hasCredential (sourced from business.js) and is emitted once globally
// by StructuredData in the root layout.
export default function CertificationsPage() {
  const nadraMembership = BUSINESS.memberships.find((membership) => membership.alternateName === 'NADRA');
  const credentialCards = [
    { title: 'Virginia Contractor License', detail: 'Class A Licensed Contractor — Virginia Department of Professional and Occupational Regulation (DPOR). Authorized for residential and commercial projects of any value in Virginia.', verify: 'Verify at dpor.virginia.gov → License Lookup', badge: 'DPOR Licensed' },
    { title: 'Insurance certificate', detail: 'A current general-liability or workers\' compensation certificate is not published on this page. Do not treat this page as proof of coverage.', verify: 'Ask for the certificate with the written estimate: office@ldndecks.com', badge: 'Not published here' },
    { title: 'Trex Platinum Partner', detail: `${PARTNER_SENTENCE} Homeowners can verify the public Trex profile directly through Trex.`, verify: 'Verify at trex.com/find-a-builder', badge: 'Trex Platinum Partner' },
    { title: 'NADRA Member Profile', detail: 'North American Deck and Railing Association Builder/Contractor/Remodeler membership. The public profile is linked directly for consumer verification.', verify: 'View NADRA member profile', verifyHref: nadraMembership?.directoryUrl, badge: 'NADRA Member' },
    { title: 'Google Review Profile', detail: 'Public Google reviews from Northern Virginia homeowners across Loudoun, Fairfax, and Prince William counties.', verify: 'Search "Loudoun Decks" on Google Maps and verify current count/rating directly', badge: 'Public reviews' },
    { title: 'Written Workmanship Warranty Terms', detail: 'Project paperwork documents workmanship warranty terms, coverage scope, and how manufacturer material warranties are handled for the selected products.', verify: 'Warranty terms provided in writing with project paperwork', badge: 'Written Warranty' },
    { title: 'Permit & Inspection Coordination', detail: 'Deck and porch projects often require county permit review, inspection scheduling, and HOA/ARC coordination. We prepare the project paperwork and coordinate the process with the relevant jurisdiction.', verify: 'Verify permit requirements with your county building department', badge: 'Permit Support' },
  ];

  return (
    <>
      <WebPageSchema dateModified="2026-11-30" url="https://ldndecks.com/about/certifications-and-licenses" name="Certifications &amp; Licenses | Loudoun Decks | Verified Contractor" description="Loudoun Decks is operated by Prime Solution LLC (Virginia contractor license #2705191673). Loudoun County building permits are filed under Prime Solution." speakable />
      <section style={{ background: 'var(--color-dark)', color: '#fff', padding: '4rem 0' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>Certifications &amp; Licenses</h1>
          <p style={{ color: '#ccc', fontSize: '1.1rem' }}>Verified credentials you can check yourself — transparency builds trust</p>
        </div>
      </section>
      <article style={{ padding: '4rem 0' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1.5rem' }}>

          <p style={{ marginBottom: '2rem', lineHeight: 1.7 }}>Loudoun Decks is operated by Prime Solution LLC (Virginia contractor license #2705191673). Loudoun County building permits are filed under Prime Solution. {PARTNER_SENTENCE}</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
            {credentialCards.map((item) => (
              <div key={item.title} style={{ background: '#f9f9f9', borderRadius: 8, padding: '1.5rem', border: '1px solid #e5e5e5' }}>
                <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.badge}</p>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.75rem' }}>{item.title}</h2>
                <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: '#555', marginBottom: '0.75rem' }}>{item.detail}</p>
                <p style={{ fontSize: '0.8rem', color: '#888' }}>
                  <strong>Verify:</strong>{' '}
                  {item.verifyHref ? (
                    <a href={item.verifyHref} target="_blank" rel="noopener nofollow" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{item.verify}</a>
                  ) : (
                    item.verify
                  )}
                </p>
              </div>
            ))}
          </div>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.5rem' }}>Why Credentials Matter</h2>
          <p style={{ marginBottom: '1rem', lineHeight: 1.7 }}>Virginia DPOR&apos;s contractor consumer statement, reviewed 19 October 2026, says a Class A license is required at $150,000 or more, a Class B license from $30,000 up to that amount, and a Class C license above $1,000 and below $30,000. Those are state license thresholds, not a Loudoun Decks price. The statement is at dpor.virginia.gov. Unlicensed work can leave a homeowner with:</p>
          <ul style={{ paddingLeft: '1.5rem', marginBottom: '2rem' }}>
            <li style={{ marginBottom: '0.5rem', lineHeight: 1.7 }}>No legal recourse if work is defective</li>
            <li style={{ marginBottom: '0.5rem', lineHeight: 1.7 }}>Personal liability if a worker is injured on your property (no workers&apos; comp)</li>
            <li style={{ marginBottom: '0.5rem', lineHeight: 1.7 }}>Unpermitted work that must be disclosed (and possibly demolished) at home sale</li>
            <li style={{ marginBottom: '0.5rem', lineHeight: 1.7 }}>No insurance coverage for property damage during construction</li>
          </ul>
          <p style={{ marginBottom: '2rem', lineHeight: 1.7 }}><Link href="/how-to-choose-a-deck-builder-northern-virginia" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Read our full guide to choosing a deck builder →</Link></p>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.5rem' }}>Service Area</h2>
          <p style={{ marginBottom: '1rem', lineHeight: 1.7 }}>The published service area is Loudoun County, Fairfax County, Prince William County, Arlington County, Alexandria, Falls Church, and Stafford County.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '1rem', marginBottom: '2rem' }}>
            {[
              { county: 'Loudoun County', cities: 'Ashburn, Leesburg, Sterling, Brambleton, South Riding, Broadlands, Purcellville, Aldie, Middleburg' },
              { county: 'Fairfax County', cities: 'McLean, Vienna, Reston, Great Falls, Herndon, Fairfax, Centreville, Chantilly, Oakton, Tysons' },
              { county: 'Prince William County', cities: 'Manassas, Woodbridge, Haymarket, Gainesville, Bristow, Dumfries, Lake Ridge' },
              { county: 'Also serving', cities: 'Arlington County, Alexandria, Falls Church, and Stafford County' },
            ].map((area) => (
              <div key={area.county}>
                <h3 style={{ fontWeight: 600, marginBottom: '0.25rem', fontSize: '0.95rem' }}>{area.county}</h3>
                <p style={{ fontSize: '0.85rem', color: '#555', lineHeight: 1.5 }}>{area.cities}</p>
              </div>
            ))}
          </div>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.5rem' }}>Contact</h2>
          <div style={{ background: '#f9f9f9', borderRadius: 8, padding: '1.5rem', marginBottom: '2rem' }}>
            <p style={{ marginBottom: '0.5rem' }}><strong>Loudoun Decks</strong></p>
            <p style={{ marginBottom: '0.5rem' }}>13704 Winding Oak Cir, Centreville, VA 20121</p>
            <p style={{ marginBottom: '0.5rem' }}>Phone: <CallLink style={{ color: 'var(--color-primary)', fontWeight: 600 }}>(571) 655-7207</CallLink></p>
            <p style={{ marginBottom: '0.5rem' }}>Email: <a href="mailto:office@ldndecks.com" style={{ color: 'var(--color-primary)' }}>office@ldndecks.com</a></p>
            <p>Hours: Monday to Saturday, 8:00 AM to 6:00 PM. Closed Sunday.</p>
          </div>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.5rem' }}>Related</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {[
              ['/about', 'About Loudoun Decks'],
              ['/how-to-choose-a-deck-builder-northern-virginia', 'How to Choose a Deck Builder'],
              ['/about/process', 'Our Build Process'],
              ['/bbb-accredited-deck-builder-virginia', 'BBB Accreditation'],
              ['/reviews', 'Customer Reviews'],
              ['/get-estimate', 'Request a Written Estimate'],
            ].map(([href, text]) => (
              <li key={href} style={{ marginBottom: '0.5rem' }}><Link href={href} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{text} →</Link></li>
            ))}
          </ul>
        </div>
      </article>
      <SimpleCTA title="Request a written estimate" buttonText="Get Free Estimate" link="/get-estimate" />
      <NamedAuthor context="Northern Virginia" lastUpdated="2026-11-30" />

      <ContactHome />
    </>
  );
}
