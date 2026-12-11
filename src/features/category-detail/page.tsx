'use client';

import React, { useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import PageShell from '@/shared/components/layout/PageShell';
import ListingSortBar, { ListingSort, ListingTab } from '@/shared/components/listing/ListingSortBar';
import SavingsGuide from '@/shared/components/listing/SavingsGuide';
import CouponCard from '@/shared/components/ui/CouponCard';
import CategoryDetailHero from '@/features/category-detail/components/CategoryDetailHero';
import CategorySidebar from '@/features/category-detail/components/CategorySidebar';
import { slugify } from '@/shared/lib/slugify';
import { localeHref } from '@/shared/lib/locale';
import { getCountryId } from '@/shared/lib/countryId';
import { CategoryItem, Coupon, Store } from '@/shared/types';

interface CategoryDetailPageProps {
  country: string;
  slug: string;
}

export default function CategoryDetailPage({ country, slug }: CategoryDetailPageProps) {
  const placeholderCategory = useMemo<CategoryItem>(() => {
    const name = slug ? slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : 'Category';
    return {
      name,
      sub: 'Verified Coupons & Exclusive Deals',
      icon: 'category',
      color: 'bg-blue-50',
      iconColor: 'text-blue-600',
      dealsCount: 0,
    };
  }, [slug]);

  const [category, setCategory] = useState<CategoryItem>(placeholderCategory);
  const [relevantStores, setRelevantStores] = useState<Store[]>([]);
  const [allCoupons, setAllCoupons] = useState<Coupon[]>([]);
  const [similarCategories, setSimilarCategories] = useState<CategoryItem[]>([]);

  useEffect(() => {
    let isMounted = true;
    setCategory(placeholderCategory);
    setRelevantStores([]);
    setAllCoupons([]);
    setSimilarCategories([]);

    const cid = getCountryId(country);
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
    fetch(`${apiBase}/categories/detail/${encodeURIComponent(slug)}?country_id=${cid}`)
      .then((res) => {
        if (!res.ok) throw new Error('API fetch failed');
        return res.json();
      })
      .then((data) => {
        if (!isMounted) return;
        if (data && data.category) {
          setCategory((prev) => ({
            ...prev,
            ...data.category,
            name: data.category.name || prev.name,
            sub: data.category.sub || prev.sub,
            icon: data.category.icon || prev.icon,
            color: data.category.color || prev.color,
            iconColor: data.category.iconColor || prev.iconColor,
          }));
        }
        if (data && Array.isArray(data.stores)) {
          setRelevantStores(data.stores);
        }
        if (data && Array.isArray(data.similar_categories)) {
          setSimilarCategories(data.similar_categories);
        }
        if (data && Array.isArray(data.coupons)) {
          const dynamicCoupons: Coupon[] = data.coupons.map((c: any, index: number) => ({
            id: `dyn-cat-${c.id || index}`,
            title: c.title || 'Special Discount Deal',
            code: c.code || '',
            discountPercent: c.discountPercent || 25,
            discountType: c.discountType || 'instant',
            description: c.description || '',
            isCoupon: !!c.isCoupon,
            isExclusive: !!c.isExclusive,
            isVerified: c.isVerified !== undefined ? c.isVerified : true,
            featured: !!c.featured,
            postedHoursAgo: c.postedHoursAgo || 2,
            likes: c.likes || 45,
            daysLeft: c.daysLeft || 14,
            storeName: c.storeName || 'Store',
            storeSlug: c.storeSlug || slugify(c.storeName || 'store'),
            terms: Array.isArray(c.terms) ? c.terms : ['Terms apply'],
            storeLogo: c.storeLogo || '/images/common/stores/default.svg',
          }));
          setAllCoupons(dynamicCoupons);
        }
      })
      .catch(() => {
        // Keep empty on failure
      });

    return () => {
      isMounted = false;
    };
  }, [country, slug, placeholderCategory]);

  const [tab, setTab] = useState<ListingTab>('all');
  const [sort, setSort] = useState<ListingSort>('newest');
  const [selectedStores, setSelectedStores] = useState<string[]>([]);
  const [selectedDiscount, setSelectedDiscount] = useState<number | undefined>(undefined);
  const [subscribed, setSubscribed] = useState(false);
  const [favorited, setFavorited] = useState(false);

  const categoryRating = useMemo(() => {
    if (!category) return '4.5';
    return (4.3 + ((category.name.length % 6) * 0.1)).toFixed(1);
  }, [category]);

  const categoryReviews = useMemo(() => {
    if (!category) return '1.2K';
    return `${(1.1 + ((category.name.length % 9) * 0.3)).toFixed(1)}K`;
  }, [category]);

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
        { label: 'Categories', href: localeHref(country, '/categories') },
        { label: category.name },
      ]}
    >
      <CategoryDetailHero
        category={category}
        country={country}
        activeOffersCount={allCoupons.length}
        rating={categoryRating}
        reviews={categoryReviews}
        subscribed={subscribed}
        onToggleSubscribe={() => setSubscribed((v) => !v)}
        favorited={favorited}
        onToggleFavorite={() => setFavorited((v) => !v)}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <CategorySidebar
          category={category}
          country={country}
          relevantStores={relevantStores}
          similarCategories={similarCategories}
          selectedStores={selectedStores}
          onToggleStore={toggleStore}
          selectedDiscount={selectedDiscount}
          onSelectDiscount={setSelectedDiscount}
          onClearAll={() => {
            setSelectedStores([]);
            setSelectedDiscount(undefined);
          }}
        />

        {/* Main */}
        <div className="lg:col-span-9 order-2 space-y-6 min-w-0">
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

          {selectedStores.length > 0 || selectedDiscount ? (
            <div className="flex flex-wrap items-center gap-2">
              {selectedStores.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => toggleStore(s)}
                  className="flex items-center gap-1 text-xs font-bold bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-2.5 py-1 rounded-full"
                >
                  {s}
                  <span className="material-symbols-outlined text-[13px] leading-none">close</span>
                </button>
              ))}
              {selectedDiscount && (
                <button
                  type="button"
                  onClick={() => setSelectedDiscount(undefined)}
                  className="flex items-center gap-1 text-xs font-bold bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-2.5 py-1 rounded-full"
                >
                  {selectedDiscount}%+
                  <span className="material-symbols-outlined text-[13px] leading-none">close</span>
                </button>
              )}
            </div>
          ) : null}

          <div className="space-y-5">
            {sortedCoupons.length > 0 ? (
              sortedCoupons.map((coupon) => <CouponCard key={coupon.id} coupon={coupon} country={country} />)
            ) : (
              <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl py-16 flex flex-col items-center justify-center text-center shadow-xs overflow-hidden">
                <span className="material-symbols-outlined text-[36px] leading-none text-gray-300 dark:text-gray-600 mb-3">search_off</span>
                <h3 className="font-display font-bold text-xl text-gray-800 dark:text-white mb-1">No Coupons Found</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm">Try clearing a filter or checking back tomorrow for fresh deals.</p>
              </div>
            )}
          </div>

          <SavingsGuide subjectName={category.name} />
        </div>
      </div>
    </PageShell>
  );
}
