'use client';

import React, { useState, useMemo, useEffect } from 'react';
import PageShell from '@/shared/components/layout/PageShell';
import CouponMainCard from './components/CouponMainCard';
import CouponSidebar from './components/CouponSidebar';
import { getCouponBySlug, getRelatedCoupons } from './data/getCoupon';
import { localeHref } from '@/shared/lib/locale';
import { slugify } from '@/shared/lib/slugify';
import { apiFetch, getCountryId } from '@/shared/lib/api';
import { BreadcrumbItem, Coupon, Store } from '@/shared/types';

interface CouponDetailPageProps {
  country: string;
  slug: string;
}

export default function CouponDetailPage({ country, slug }: CouponDetailPageProps) {
  const initial = useMemo(() => getCouponBySlug(slug, country), [slug, country]);
  const [coupon, setCoupon] = useState<Coupon>(initial.coupon);
  const [store, setStore] = useState<Store>(initial.store);

  // Synchronize when route slug or country changes
  useEffect(() => {
    const updated = getCouponBySlug(slug, country);
    setCoupon(updated.coupon);
    setStore(updated.store);
  }, [slug, country]);

  // Dynamic Live API fetch from backend /coupons/detail/{slug}
  useEffect(() => {
    let isMounted = true;
    const fetchLiveDetail = async () => {
      try {
        const cid = getCountryId(country);
        const data = await apiFetch<{
          status: string;
          coupon?: any;
          store?: any;
        }>(`/coupons/detail/${encodeURIComponent(slug)}?country_id=${cid}`);

        if (isMounted && data && data.coupon) {
          const c = data.coupon;
          const s = data.store;

          setCoupon((prev) => ({
            ...prev,
            id: String(c.id || prev.id),
            slug: c.slug || slug,
            title: c.title || prev.title,
            description: c.description || prev.description,
            code: c.code !== undefined ? c.code : prev.code,
            isCoupon: c.isCoupon !== undefined ? Boolean(c.isCoupon) : Boolean(c.code),
            discountPercent: c.discountPercent || c.discount_percent || prev.discountPercent,
            discountType: c.discountType || c.discount_type || prev.discountType,
            redirectUrl: c.redirectUrl || c.redirect_url,
            affiliateUrl: c.affiliateUrl || c.affiliate_url,
            redirectDelaySeconds: c.redirectDelaySeconds || c.redirect_delay_seconds || 6,
            storeName: c.storeName || s?.name || prev.storeName,
            storeSlug: c.storeSlug || s?.slug || prev.storeSlug,
            storeLogo: c.storeLogo || s?.logo || prev.storeLogo,
            storeUrl: c.storeUrl || s?.url || prev.storeUrl,
            terms: Array.isArray(c.terms) && c.terms.length > 0 ? c.terms : prev.terms,
            expiryDate: c.expiresAt || prev.expiryDate,
            bank: c.bank || prev.bank,
            badgeTag: c.badgeTag || prev.badgeTag || (c.title ? c.title.split(' ').slice(0, 3).join(' ').toUpperCase() : undefined),
          }));

          if (s) {
            setStore((prevStore) => ({
              ...prevStore,
              name: s.name || prevStore.name,
              slug: s.slug || prevStore.slug,
              logo: s.logo || prevStore.logo,
              url: s.url || prevStore.url,
            }));
          }
        }
      } catch {
        // Fallback gracefully to default local data
      }
    };

    fetchLiveDetail();
    return () => {
      isMounted = false;
    };
  }, [slug, country]);

  const relatedCoupons = useMemo(() => getRelatedCoupons(coupon, country, 3), [coupon, country]);

  const breadcrumbs: BreadcrumbItem[] = useMemo(
    () => [
      { label: 'Home', href: localeHref(country, '/') },
      { label: 'Stores', href: localeHref(country, '/stores') },
      {
        label: store.name,
        href: localeHref(country, `/stores/${store.slug || slugify(store.name)}`),
      },
      { label: coupon.title },
    ],
    [country, store, coupon]
  );

  return (
    <PageShell breadcrumb={breadcrumbs}>
      {/* 2-Column Responsive Layout matching reference screenshot */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start py-2">
        {/* Main Left Card Column */}
        <main className="lg:col-span-8 w-full min-w-0">
          <CouponMainCard coupon={coupon} store={store} country={country} />
        </main>

        {/* Right Sidebar Column: Related Coupons & Google Preferred Source */}
        <div className="lg:col-span-4 w-full min-w-0">
          <CouponSidebar relatedCoupons={relatedCoupons} country={country} />
        </div>
      </div>
    </PageShell>
  );
}
