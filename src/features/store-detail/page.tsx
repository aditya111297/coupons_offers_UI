'use client';

import React, { useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import PageShell from '@/shared/components/layout/PageShell';
import ListingSortBar, { ListingSort, ListingTab } from '@/shared/components/listing/ListingSortBar';
import SavingsGuide from '@/shared/components/listing/SavingsGuide';
import CouponCard from '@/shared/components/ui/CouponCard';
import StoreDetailHero from '@/features/store-detail/components/StoreDetailHero';
import StoreSidebar from '@/features/store-detail/components/StoreSidebar';
import MobileFilterBar, { TagOption } from '@/features/store-detail/components/MobileFilterBar';
import MobileFilterDrawer from '@/features/store-detail/components/MobileFilterDrawer';
import { slugify } from '@/shared/lib/slugify';
import { localeHref } from '@/shared/lib/locale';
import { getCountryId } from '@/shared/lib/countryId';
import { Coupon, Store } from '@/shared/types';

interface StoreDetailPageProps {
  country: string;
  slug: string;
}

export default function StoreDetailPage({ country, slug }: StoreDetailPageProps) {
  const placeholderStore = useMemo<Store>(() => {
    const name = slug ? slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : 'Store';
    return {
      id: `store-${slug}`,
      name,
      logo: '/images/common/stores/default.svg',
      offersCount: 0,
      couponsCount: 0,
      maxCashback: '',
      category: 'Everything',
      url: `https://www.${slug}.com`,
      featured: false,
      rating: 4.5,
    };
  }, [slug]);

  const [currentStore, setCurrentStore] = useState<Store>(placeholderStore);
  const [allCoupons, setAllCoupons] = useState<Coupon[]>([]);
  const [similarStores, setSimilarStores] = useState<Store[]>([]);

  // Tab & Sort State
  const [tab, setTab] = useState<ListingTab>('all');
  const [sort, setSort] = useState<ListingSort>('newest');

  // Interactive Sidebar & Mobile Filter State
  const [minSavings, setMinSavings] = useState<number>(0);
  const [dealType, setDealType] = useState<'all' | 'coupons' | 'offers'>('all');
  const [discountType, setDiscountType] = useState<'all' | 'instant' | 'cashback' | 'free_shipping'>('all');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [subscribed, setSubscribed] = useState(false);
  const [favorited, setFavorited] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setCurrentStore(placeholderStore);
    setAllCoupons([]);
    setSimilarStores([]);

    const cid = getCountryId(country);
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
    fetch(`${apiBase}/stores/detail/${encodeURIComponent(slug)}?country_id=${cid}`)
      .then((res) => {
        if (!res.ok) throw new Error('API fetch failed');
        return res.json();
      })
      .then((data) => {
        if (!isMounted) return;
        if (data && data.store) {
          setCurrentStore((prev) => ({
            ...prev,
            ...data.store,
            id: String(data.store.id || prev.id),
            name: data.store.name || prev.name,
            logo: data.store.logo || prev.logo,
            category: data.store.category || prev.category,
            url: data.store.url || prev.url,
            maxCashback: data.store.maxCashback || prev.maxCashback,
            offersCount: Number(data.store.offersCount || 0),
            couponsCount: Number(data.store.couponsCount || 0),
          }));
        }

        if (data && Array.isArray(data.coupons)) {
          const mapped: Coupon[] = data.coupons.map((c: any, idx: number) => ({
            id: String(c.id || idx + 1),
            storeName: c.storeName || data.store?.name || placeholderStore.name,
            storeLogo: data.store?.logo || placeholderStore.logo,
            storeSlug: slug,
            categoryName: data.store?.category || placeholderStore.category || 'Everything',
            categorySlug: slugify(data.store?.category || placeholderStore.category || 'everything'),
            discountPercent: Number(c.discountPercent || c.discount_value || 25),
            tier: c.isExclusive ? 'EXCLUSIVE' : 'FEATURED',
            trust: c.isVerified ? 'VERIFIED' : 'POPULAR',
            title: c.title || `Special Offer at ${data.store?.name || placeholderStore.name}`,
            description: c.description || 'Verified coupon savings applied at checkout.',
            tags: c.tags || ['Verified', 'Trending'],
            isCoupon: Boolean(c.isCoupon),
            code: c.code || '',
            postedHoursAgo: c.postedHoursAgo || 2,
            likes: c.likes || 124,
            daysLeft: c.daysLeft || 14,
            terms: Array.isArray(c.terms) ? c.terms : ['Terms & Conditions apply.'],
            discountType: (c.discountType as any) || 'instant',
            colorTheme: (['rose', 'blue', 'amber', 'purple', 'emerald', 'coral'] as const)[idx % 6],
          }));
          setAllCoupons(mapped);
        }

        if (data && Array.isArray(data.similar_stores)) {
          setSimilarStores(data.similar_stores);
        }
      })
      .catch(() => {
        // Keep empty on failure
      });

    return () => {
      isMounted = false;
    };
  }, [country, slug, placeholderStore]);

  const store = currentStore;

  const storeReviews = useMemo(() => {
    if (!store) return '50+';
    const raw = (store as any).review_count || (store as any).reviews;
    return raw ? String(raw) : '50+';
  }, [store]);

  // Handle Tab changes from top bar & sync with dealType
  const handleTabChange = (newTab: ListingTab) => {
    setTab(newTab);
    setDealType(newTab);
  };

  // Handle DealType changes from sidebar & sync with tab
  const handleDealTypeChange = (newDealType: 'all' | 'coupons' | 'offers') => {
    setDealType(newDealType);
    setTab(newDealType);
  };

  // Dynamic filter counts
  const filterCounts = useMemo(() => {
    return {
      all: allCoupons.length,
      coupons: allCoupons.filter((c) => c.isCoupon).length,
      offers: allCoupons.filter((c) => !c.isCoupon).length,
      instant: allCoupons.filter((c) => c.discountType === 'instant').length,
      cashback: allCoupons.filter((c) => c.discountType === 'cashback').length,
      freeShipping: allCoupons.filter((c) => c.discountType === 'free_shipping').length,
    };
  }, [allCoupons]);

  // Dynamic tag options for Mobile Tag Bar (matching Image 1 "Sort By Tags: All | Electronics | Fashion | Mobile Offers...")
  const availableTags = useMemo<TagOption[]>(() => {
    const tagsSet = new Set<string>();

    const isAmazon = slug === 'amazon' || (store.name && store.name.toLowerCase().includes('amazon'));
    if (isAmazon) {
      ['Electronics', 'Fashion', 'Mobile Offers', 'Home & Kitchen', 'Beauty', 'Trending', 'Verified'].forEach((t) => tagsSet.add(t));
    } else {
      if (store.category && store.category !== 'Everything') {
        tagsSet.add(store.category);
      }
      allCoupons.forEach((c) => {
        if (Array.isArray(c.tags)) {
          c.tags.forEach((t) => {
            if (t && t.length > 2 && t.length < 24 && !t.includes('http')) {
              tagsSet.add(t);
            }
          });
        }
      });
      if (tagsSet.size < 4) {
        ['Electronics', 'Fashion', 'Trending', 'Verified'].forEach((t) => tagsSet.add(t));
      }
    }

    const list: TagOption[] = [{ key: 'all', label: 'All' }];
    Array.from(tagsSet).slice(0, 8).forEach((t) => {
      list.push({ key: t.toLowerCase(), label: t });
    });
    return list;
  }, [slug, store.name, store.category, allCoupons]);

  // Reset all filters
  const handleResetFilters = () => {
    setMinSavings(0);
    setDealType('all');
    setTab('all');
    setDiscountType('all');
    setSelectedTag('all');
    setSearchQuery('');
  };

  // Filter pipeline
  const filteredCoupons = useMemo(() => {
    return allCoupons.filter((coupon) => {
      // Minimum savings filter
      if (minSavings > 0 && coupon.discountPercent < minSavings) {
        return false;
      }

      // Deal type filter (synced with tab)
      if (dealType === 'coupons' && !coupon.isCoupon) return false;
      if (dealType === 'offers' && coupon.isCoupon) return false;

      // Discount type filter
      if (discountType === 'instant' && coupon.discountType !== 'instant') return false;
      if (discountType === 'cashback' && coupon.discountType !== 'cashback') return false;
      if (discountType === 'free_shipping' && coupon.discountType !== 'free_shipping') return false;

      // Search keyword filter (from mobile filter drawer search input)
      if (searchQuery.trim().length > 0) {
        const q = searchQuery.toLowerCase().trim();
        const matchesQuery =
          coupon.title.toLowerCase().includes(q) ||
          coupon.description.toLowerCase().includes(q) ||
          (coupon.code && coupon.code.toLowerCase().includes(q)) ||
          (coupon.tags && coupon.tags.some((t) => t.toLowerCase().includes(q))) ||
          coupon.discountType.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }

      // Selected Tag filter (from mobile tag chips)
      if (selectedTag !== 'all') {
        const normTag = selectedTag.toLowerCase();
        const matchesTag =
          (coupon.tags && coupon.tags.some((t) => t.toLowerCase().includes(normTag))) ||
          coupon.title.toLowerCase().includes(normTag) ||
          coupon.description.toLowerCase().includes(normTag) ||
          coupon.categoryName.toLowerCase().includes(normTag) ||
          coupon.categorySlug.toLowerCase().includes(normTag);
        if (!matchesTag) return false;
      }

      return true;
    });
  }, [allCoupons, minSavings, dealType, discountType, searchQuery, selectedTag]);

  // Tab counts for the top sort/tab bar
  const tabCounts = useMemo(() => {
    // If minSavings or discountType or tag is active, show counts matching those criteria
    const base = allCoupons.filter((c) => {
      if (minSavings > 0 && c.discountPercent < minSavings) return false;
      if (discountType === 'instant' && c.discountType !== 'instant') return false;
      if (discountType === 'cashback' && c.discountType !== 'cashback') return false;
      if (discountType === 'free_shipping' && c.discountType !== 'free_shipping') return false;
      if (searchQuery.trim().length > 0) {
        const q = searchQuery.toLowerCase().trim();
        const matchesQuery =
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          (c.code && c.code.toLowerCase().includes(q)) ||
          (c.tags && c.tags.some((t) => t.toLowerCase().includes(q)));
        if (!matchesQuery) return false;
      }
      if (selectedTag !== 'all') {
        const normTag = selectedTag.toLowerCase();
        const matchesTag =
          (c.tags && c.tags.some((t) => t.toLowerCase().includes(normTag))) ||
          c.title.toLowerCase().includes(normTag) ||
          c.description.toLowerCase().includes(normTag) ||
          c.categoryName.toLowerCase().includes(normTag);
        if (!matchesTag) return false;
      }
      return true;
    });

    return {
      all: base.length,
      coupons: base.filter((c) => c.isCoupon).length,
      offers: base.filter((c) => !c.isCoupon).length,
    };
  }, [allCoupons, minSavings, discountType, searchQuery, selectedTag]);

  // Sort pipeline
  const sortedCoupons = useMemo(() => {
    const arr = [...filteredCoupons];
    if (sort === 'newest') arr.sort((a, b) => a.postedHoursAgo - b.postedHoursAgo);
    if (sort === 'popularity') arr.sort((a, b) => b.likes - a.likes);
    if (sort === 'ending-soon') arr.sort((a, b) => a.daysLeft - b.daysLeft);
    if (sort === 'discount') arr.sort((a, b) => b.discountPercent - a.discountPercent);
    return arr;
  }, [filteredCoupons, sort]);

  const hasActiveFilters =
    minSavings > 0 ||
    dealType !== 'all' ||
    discountType !== 'all' ||
    selectedTag !== 'all' ||
    searchQuery.trim().length > 0;

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (minSavings > 0) count++;
    if (dealType !== 'all') count++;
    if (discountType !== 'all') count++;
    if (selectedTag !== 'all') count++;
    if (searchQuery.trim().length > 0) count++;
    return count;
  }, [minSavings, dealType, discountType, selectedTag, searchQuery]);

  if (!store) {
    return (
      <div className="page-container py-24 text-center">
        <h1 className="font-display font-black text-2xl md:text-3xl text-gray-900 dark:text-white mb-2">Store Not Found</h1>
        <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 mb-6">This store doesn&apos;t exist or may have been renamed.</p>
        <Link href={localeHref(country, '/stores')} className="text-primary font-bold hover:text-blue-700 transition-colors">
          Browse all stores
        </Link>
      </div>
    );
  }

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'Stores', href: localeHref(country, '/stores') },
        { label: store.name },
      ]}
    >
      {/* ─── Store Hero Card ─── */}
      <StoreDetailHero
        store={store}
        country={country}
        activeOffersCount={allCoupons.length}
        reviews={storeReviews}
        subscribed={subscribed}
        onToggleSubscribe={() => setSubscribed((v) => !v)}
        favorited={favorited}
        onToggleFavorite={() => setFavorited((v) => !v)}
      />

      {/* ─── Mobile Slide-over Filter Drawer (Inspired by Image 2) ─── */}
      <MobileFilterDrawer
        isOpen={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        store={store}
        minSavings={minSavings}
        onMinSavingsChange={setMinSavings}
        dealType={dealType}
        onDealTypeChange={handleDealTypeChange}
        discountType={discountType}
        onDiscountTypeChange={setDiscountType}
        sort={sort}
        onSortChange={setSort}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        counts={filterCounts}
        matchingCouponsCount={sortedCoupons.length}
        onReset={handleResetFilters}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        {/* ─── Left Sidebar: About Store + Filter Deals (Desktop only, untouched) ─── */}
        <StoreSidebar
          store={store}
          country={country}
          verifiedCouponsCount={filterCounts.coupons}
          similarStores={similarStores}
          minSavings={minSavings}
          onMinSavingsChange={setMinSavings}
          dealType={dealType}
          onDealTypeChange={handleDealTypeChange}
          discountType={discountType}
          onDiscountTypeChange={setDiscountType}
          counts={filterCounts}
          onReset={handleResetFilters}
          onApplyFilters={() => {}}
        />

        {/* ─── Main Coupons & Deals Feed ─── */}
        <div className="lg:col-span-9 order-2 space-y-4 lg:space-y-6 min-w-0">
          {/* Mobile Clean Compact Filter Bar (Inspired by Image 1) */}
          <MobileFilterBar
            tab={tab}
            onTabChange={handleTabChange}
            counts={tabCounts}
            onOpenFilterDrawer={() => setMobileFilterOpen(true)}
            activeFiltersCount={activeFiltersCount}
            availableTags={availableTags}
            selectedTag={selectedTag}
            onSelectTag={setSelectedTag}
          />

          {/* Desktop Sort / Tab Bar (Hidden on mobile to save vertical space) */}
          <ListingSortBar
            tab={tab}
            onTabChange={handleTabChange}
            counts={tabCounts}
            sort={sort}
            onSortChange={setSort}
            hideMobileStickyBar
            hideMobileSort
          />

          {/* Active Filter Chips */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {minSavings > 0 && (
                <div className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#EBF3FF] text-[#0066FF] dark:bg-blue-950/60 dark:text-blue-300 px-3 py-1.5 rounded-xl border border-[#D0E2FF] dark:border-blue-900/60 shadow-none">
                  <span>Savings: {minSavings}%+ OFF</span>
                  <button
                    type="button"
                    onClick={() => setMinSavings(0)}
                    className="w-4 h-4 rounded-md hover:bg-blue-200/60 dark:hover:bg-blue-800 flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Remove minimum savings filter"
                  >
                    <span className="material-symbols-outlined text-[12px] leading-none">close</span>
                  </button>
                </div>
              )}

              {dealType !== 'all' && (
                <div className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#EBF3FF] text-[#0066FF] dark:bg-blue-950/60 dark:text-blue-300 px-3 py-1.5 rounded-xl border border-[#D0E2FF] dark:border-blue-900/60 shadow-none">
                  <span>Type: {dealType === 'coupons' ? 'Coupon Codes' : 'Offers'}</span>
                  <button
                    type="button"
                    onClick={() => handleDealTypeChange('all')}
                    className="w-4 h-4 rounded-md hover:bg-blue-200/60 dark:hover:bg-blue-800 flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Remove deal type filter"
                  >
                    <span className="material-symbols-outlined text-[12px] leading-none">close</span>
                  </button>
                </div>
              )}

              {discountType !== 'all' && (
                <div className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#EBF3FF] text-[#0066FF] dark:bg-blue-950/60 dark:text-blue-300 px-3 py-1.5 rounded-xl border border-[#D0E2FF] dark:border-blue-900/60 shadow-none">
                  <span>
                    Discount: {discountType === 'instant' ? 'Instant' : discountType === 'cashback' ? 'Cashback' : 'Free Shipping'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDiscountType('all')}
                    className="w-4 h-4 rounded-md hover:bg-blue-200/60 dark:hover:bg-blue-800 flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Remove discount type filter"
                  >
                    <span className="material-symbols-outlined text-[12px] leading-none">close</span>
                  </button>
                </div>
              )}

              {selectedTag !== 'all' && (
                <div className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#EBF3FF] text-[#0066FF] dark:bg-blue-950/60 dark:text-blue-300 px-3 py-1.5 rounded-xl border border-[#D0E2FF] dark:border-blue-900/60 shadow-none">
                  <span>Tag: {availableTags.find((t) => t.key === selectedTag)?.label || selectedTag}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedTag('all')}
                    className="w-4 h-4 rounded-md hover:bg-blue-200/60 dark:hover:bg-blue-800 flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Remove tag filter"
                  >
                    <span className="material-symbols-outlined text-[12px] leading-none">close</span>
                  </button>
                </div>
              )}

              {searchQuery.trim().length > 0 && (
                <div className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#EBF3FF] text-[#0066FF] dark:bg-blue-950/60 dark:text-blue-300 px-3 py-1.5 rounded-xl border border-[#D0E2FF] dark:border-blue-900/60 shadow-none">
                  <span>Search: &ldquo;{searchQuery}&rdquo;</span>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="w-4 h-4 rounded-md hover:bg-blue-200/60 dark:hover:bg-blue-800 flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Remove search filter"
                  >
                    <span className="material-symbols-outlined text-[12px] leading-none">close</span>
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={handleResetFilters}
                className="text-xs font-bold text-gray-500 hover:text-red-600 transition-colors cursor-pointer ml-1"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Coupon Cards List */}
          <div className="space-y-4">
            {sortedCoupons.length > 0 ? (
              sortedCoupons.map((coupon) => (
                <CouponCard key={coupon.id} coupon={coupon} country={country} hideStoreLink />
              ))
            ) : (
              <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl py-16 px-6 flex flex-col items-center justify-center text-center shadow-none">
                <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined icon-24 leading-none text-gray-400">search_off</span>
                </div>
                <h3 className="font-display font-black text-lg text-gray-900 dark:text-white mb-1">
                  No Offers Found
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm mb-4">
                  No coupons match the selected filter criteria. Try adjusting the savings slider, clearing tags, or searching for other keywords.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-4 py-2 rounded-xl bg-[#0066FF] text-white text-xs font-bold hover:bg-blue-700 transition-colors shadow-2xs cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>

          {/* Informational Savings Guide */}
          <SavingsGuide subjectName={store.name} />

          {/* Mobile Similar Stores (Clean recommendation card placed at bottom) */}
          {similarStores.length > 0 && (
            <div className="lg:hidden relative bg-white dark:bg-card-dark border dark:border-2 border-gray-100 dark:border-white/10 rounded-xl p-4 shadow-xs overflow-hidden mt-6">
              <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-100 dark:border-white/10">
                <div className="w-6 h-6 rounded-lg bg-[#ECFDF5] dark:bg-emerald-950/60 flex items-center justify-center text-[#10B981] dark:text-emerald-400 shrink-0">
                  <span className="material-symbols-outlined text-[16px] leading-none">storefront</span>
                </div>
                <h3 className="font-display font-black text-sm text-gray-900 dark:text-white tracking-tight">
                  Similar Stores You May Like
                </h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {similarStores.map((s) => (
                  <Link
                    key={s.id}
                    href={localeHref(country, `/stores/${slugify(s.name)}`)}
                    className="flex items-center gap-2 p-2 rounded-xl bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 border border-transparent hover:border-gray-200 dark:hover:border-white/10 transition-all"
                  >
                    <div className="w-7 h-7 rounded-lg bg-white dark:bg-card-dark border border-gray-200/60 dark:border-white/10 p-1 flex items-center justify-center shrink-0">
                      <img src={s.logo} alt={s.name} className="w-full h-full object-contain" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-gray-800 dark:text-gray-200 truncate">{s.name}</p>
                      <p className="text-[10px] text-gray-400 truncate">{s.maxCashback || '50% OFF'}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}
