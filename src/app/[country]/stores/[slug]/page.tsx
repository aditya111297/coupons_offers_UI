import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import StoreDetailPage from '@/features/store-detail/page';
import { getStores } from '@/features/stores/data/stores';
import { slugify } from '@/shared/lib/slugify';
import { SUPPORTED_COUNTRY_CODES } from '@/shared/data/countries';

export function generateStaticParams() {
  return SUPPORTED_COUNTRY_CODES.flatMap((country) =>
    getStores(country).map((store) => ({
      country,
      slug: slugify(store.name),
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; slug: string }>;
}): Promise<Metadata> {
  const { country, slug } = await params;
  const normalized = (slug || '').toLowerCase().trim();
  const store = getStores(country).find((s) => slugify(s.name) === normalized);
  const displayName = store ? store.name : normalized ? normalized.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : 'Store';

  return {
    title: `${displayName} Coupons & Promo Codes | DealQuest`,
    description: `Save big at ${displayName} with verified promo codes, coupons, and discounts on DealQuest.`,
  };
}

export default async function Page({ params }: { params: Promise<{ country: string; slug: string }> }) {
  const { country, slug } = await params;
  const normalized = (slug || '').toLowerCase().trim();
  return <StoreDetailPage country={country} slug={normalized} />;
}
