import Link from 'next/link';
import { notFound } from 'next/navigation';
import LocalServicePage from '@/components/LocalServicePage';
import { getCityBySlug, getLocalServiceParams, servicePageTypes, shouldIndexLocalServicePage } from '@/data/localServicePages';
import { buildMetadata } from '@/lib/seo';

const serviceKey = 'screened-porches';

export function generateStaticParams() {
  return getLocalServiceParams(serviceKey).map(({ city }) => ({ city }));
}

export async function generateMetadata({ params }) {
  const { city } = await params;
  const cityData = getCityBySlug(city);
  if (!cityData) return { title: 'Location Not Found', robots: { index: false, follow: false } };
  return buildMetadata({
    path: `/${servicePageTypes[serviceKey].path}/${cityData.citySlug}`,
    title: `Screened Porch Builder ${cityData.city} VA | Three-Season Rooms`,
    description: `Screened porch builder in ${cityData.city}, VA. Custom porches, covered deck conversions, EZE-Breeze options, permits and HOA support.`,
    image: servicePageTypes[serviceKey].image,
    noIndex: !shouldIndexLocalServicePage(serviceKey, cityData.citySlug),
  });
}

export default async function Page({ params }) {
  const { city } = await params;
  const cityData = getCityBySlug(city);
  if (!cityData) notFound();
  return (
    <>
      <aside aria-label="Northern Virginia screened porch builder" style={{ background: '#f7f4ef', borderBottom: '1px solid #e5e0d6' }}>
        <p style={{ maxWidth: 900, margin: '0 auto', padding: '0.95rem 1.5rem', lineHeight: 1.65, color: '#243433' }}>
          This {cityData.city} page covers a screened porch in {cityData.city}, {cityData.county}. For who builds screened porches across Fairfax, Prince William, and Loudoun, and what the project includes, see the{' '}
          <Link href="/screened-porch-builder-northern-virginia" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>screened porch builder in Northern Virginia</Link>.
        </p>
      </aside>
      <LocalServicePage city={cityData} serviceKey={serviceKey} />
    </>
  );
}

