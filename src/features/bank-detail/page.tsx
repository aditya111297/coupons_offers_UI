'use client';

import React, { useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import PageShell from '@/shared/components/layout/PageShell';
import ListingSortBar, { ListingSort, ListingTab } from '@/shared/components/listing/ListingSortBar';
import SavingsGuide from '@/shared/components/listing/SavingsGuide';
import CouponCard from '@/shared/components/ui/CouponCard';
import BankDetailHero from '@/features/bank-detail/components/BankDetailHero';
import BankSidebar from '@/features/bank-detail/components/BankSidebar';
import { mapApiCouponToCoupon } from '@/features/bank-detail/data/bankCoupons';
import { slugify } from '@/shared/lib/slugify';
import { localeHref } from '@/shared/lib/locale';
import { getCountryId } from '@/shared/lib/countryId';
import { Bank, Coupon, Store } from '@/shared/types';

interface BankDetailPageProps {
  country: string;
  slug: string;
}

export default function BankDetailPage({ country, slug }: BankDetailPageProps) {
  const placeholderBank = useMemo<Bank>(() => {
    const formattedName = slug ? slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : 'Bank';
    return {
      id: slug,
      slug,
      name: formattedName.includes('Bank') ? formattedName : `${formattedName} Bank`,
      logo: `/images/countries/${country}/banks/${slug}.svg`,
      offersCount: 0,
      maxCashback: '',
      cardTypes: ['Credit Card', 'Debit Card'],
      featured: false,
    };
  }, [country, slug]);

  const [bank, setBank] = useState<Bank>(placeholderBank);
  const [relevantStores, setRelevantStores] = useState<Store[]>([]);
  const [otherBanks, setOtherBanks] = useState<Bank[]>([]);
  const [allCoupons, setAllCoupons] = useState<Coupon[]>([]);

  useEffect(() => {
    let isMounted = true;
    setBank(placeholderBank);
    setAllCoupons([]);
    setRelevantStores([]);
    setOtherBanks([]);

    const cid = getCountryId(country);
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

    // 1. Fetch bank metadata if available
    fetch(`${apiBase}/banks/${encodeURIComponent(slug)}?country_id=${cid}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!isMounted || !data) return;
        setBank((prev) => ({
          ...prev,
          ...data,
          name: data.name || prev.name,
          logo: data.logo || data.logo_url || prev.logo,
          offersCount: Number(data.offersCount ?? data.offers_count ?? prev.offersCount),
          maxCashback: data.maxCashback || data.max_cashback || prev.maxCashback,
          cardTypes: Array.isArray(data.cardTypes || data.card_types)
            ? (data.cardTypes || data.card_types)
            : prev.cardTypes,
        }));
      })
      .catch(() => {});

    // 2. Fetch live coupons for this bank
    fetch(`${apiBase}/banks/${encodeURIComponent(slug)}/coupons?country_id=${cid}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!isMounted || !Array.isArray(data)) return;
        const dynamicMapped = data.map((c: any, idx: number) =>
          mapApiCouponToCoupon(c, placeholderBank, [], idx)
        );
        setAllCoupons(dynamicMapped);
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, [country, slug, placeholderBank]);

  const [tab, setTab] = useState<ListingTab>('all');
  const [sort, setSort] = useState<ListingSort>('newest');
  const [selectedStores, setSelectedStores] = useState<string[]>([]);
  const [selectedDiscount, setSelectedDiscount] = useState<number | undefined>(undefined);
  const [subscribed, setSubscribed] = useState(false);
  const [favorited, setFavorited] = useState(false);

  const bankRating = useMemo(() => {
    const r = (bank as any).rating;
    return r ? Number(r).toFixed(1) : '4.8';
  }, [bank]);

  const bankReviews = useMemo(() => {
    const rc = (bank as any).review_count || (bank as any).reviews;
    return rc ? String(rc) : '1.5K';
  }, [bank]);

  const toggleStore = (s: string) =>
    setSelectedStores((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  const preTabFiltered = useMemo(() => {
    let list = allCoupons;
    if (selectedStores.length) list = list.filter((c) => selectedStores.includes(c.storeSlug));
    if (selectedDiscount) list = list.filter((c) => c.discountPercent >= selectedDiscount);
    return list;
  }, [allCoupons, selectedStores, selectedDiscount]);

  const counts = useMemo(
    () => ({
      all: preTabFiltered.length,
      coupons: preTabFiltered.filter((c) => c.isCoupon).length,
      offers: preTabFiltered.filter((c) => !c.isCoupon).length,
    }),
    [preTabFiltered]
  );

  const sortedCoupons = useMemo(() => {
    let list = preTabFiltered;
    if (tab === 'coupons') list = list.filter((c) => c.isCoupon);
    if (tab === 'offers') list = list.filter((c) => !c.isCoupon);
    const arr = [...list];
    if (sort === 'newest') arr.sort((a, b) => a.postedHoursAgo - b.postedHoursAgo);
    if (sort === 'popularity') arr.sort((a, b) => b.likes - a.likes);
    if (sort === 'ending-soon') arr.sort((a, b) => a.daysLeft - b.daysLeft);
    if (sort === 'discount') arr.sort((a, b) => b.discountPercent - a.discountPercent);
    return arr;
  }, [preTabFiltered, tab, sort]);

  return (
    <PageShell
      bottomBarSpace
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'Banks', href: localeHref(country, '/banks') },
        { label: bank.name },
      ]}
    >
      <BankDetailHero
        bank={bank}
        country={country}
        activeOffersCount={allCoupons.length}
        rating={bankRating}
        reviews={bankReviews}
        subscribed={subscribed}
        onToggleSubscribe={() => setSubscribed((v) => !v)}
        favorited={favorited}
        onToggleFavorite={() => setFavorited((v) => !v)}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <BankSidebar
          bank={bank}
          country={country}
          relevantStores={relevantStores}
          otherBanks={otherBanks}
          selectedStores={selectedStores}
          onToggleStore={toggleStore}
          selectedDiscount={selectedDiscount}
          onSelectDiscount={setSelectedDiscount}
          onClearAll={() => {
            setSelectedStores([]);
            setSelectedDiscount(undefined);
          }}
        />

        {/* Main Column */}
        <div className="lg:col-span-9 order-2 space-y-6 min-w-0">
          {/* Quick Store Pill Filters */}
          {relevantStores.length > 3 && (
            <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
              {relevantStores.map((store) => {
                const s = slugify(store.name);
                const active = selectedStores.includes(s);
                return (
                  <button
                    key={store.id}
                    type="button"
                    onClick={() => toggleStore(s)}
                    className={`shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold whitespace-nowrap transition-colors ${
                      active
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-primary'
                    }`}
                  >
                    <img src={store.logo} alt="" className="w-4 h-4 object-contain" />
                    {store.name}
                  </button>
                );
              })}
            </div>
          )}

          <ListingSortBar tab={tab} onTabChange={setTab} counts={counts} sort={sort} onSortChange={setSort} />

          {/* Active Filter Tags */}
          {selectedStores.length > 0 || selectedDiscount ? (
            <div className="flex flex-wrap items-center gap-2">
              {selectedStores.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => toggleStore(s)}
                  className="flex items-center gap-1 text-xs font-bold bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-2.5 py-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
                >
                  {s}
                  <span className="material-symbols-outlined text-[13px] leading-none">close</span>
                </button>
              ))}
              {selectedDiscount && (
                <button
                  type="button"
                  onClick={() => setSelectedDiscount(undefined)}
                  className="flex items-center gap-1 text-xs font-bold bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-2.5 py-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
                >
                  {selectedDiscount}%+
                  <span className="material-symbols-outlined text-[13px] leading-none">close</span>
                </button>
              )}
            </div>
          ) : null}

          {/* Coupons & Offers List */}
          <div className="space-y-5">
            {sortedCoupons.length > 0 ? (
              sortedCoupons.map((coupon) => <CouponCard key={coupon.id} coupon={coupon} country={country} />)
            ) : (
              <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl py-16 flex flex-col items-center justify-center text-center shadow-xs overflow-hidden">
                <span className="material-symbols-outlined text-[36px] leading-none text-gray-300 dark:text-gray-600 mb-3">
                  credit_card_off
                </span>
                <h3 className="font-display font-bold text-xl text-gray-800 dark:text-white mb-1">
                  No Offers Found
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm">
                  Try clearing store or discount filters to view all available offers for {bank.name}.
                </p>
              </div>
            )}
          </div>

          <SavingsGuide subjectName={`${bank.name} Cards`} />
        </div>
      </div>
    </PageShell>
  );
}
