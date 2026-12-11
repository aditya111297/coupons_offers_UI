import type { Metadata } from 'next';
import CouponDetailPage from '@/features/coupon-detail/page';
import { getCouponBySlug } from '@/features/coupon-detail/data/getCoupon';
import { getStores } from '@/features/stores/data/stores';
import { generateCouponsForStore } from '@/shared/data/coupons';
import { SUPPORTED_COUNTRY_CODES } from '@/shared/data/countries';

export function generateStaticParams() {
  return SUPPORTED_COUNTRY_CODES.flatMap((country) => {
    const stores = getStores(country).slice(0, 5);
    const storeCoupons = stores.flatMap((s) =>
      generateCouponsForStore(s, undefined, 3).map((c) => ({
        country,
        slug: c.id,
      }))
    );
    return [
      { country, slug: 'amazon-great-indian-festival' },
      ...storeCoupons,
    ];
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; slug: string }>;
}): Promise<Metadata> {
  const { country, slug } = await params;
  const normalized = (slug || '').toLowerCase().trim();
  const { coupon, store } = getCouponBySlug(normalized, country);

  return {
    title: `${coupon.title} | ${store.name} Promo Codes - DealQuest`,
    description:
      coupon.description ||
      `Verified coupon offer for ${store.name}. Save with active discounts on DealQuest.`,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ country: string; slug: string }>;
}) {
  const { country, slug } = await params;
  const normalized = (slug || '').toLowerCase().trim();
  return <CouponDetailPage country={country} slug={normalized} />;
}
