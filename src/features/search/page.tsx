'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import PageShell from '@/shared/components/layout/PageShell';
import { StoreCard } from '@/shared/components/ui/StoreCard';
import CategoryListCard from '@/shared/components/ui/CategoryListCard';
import CouponCard from '@/shared/components/ui/CouponCard';
import { localeHref } from '@/shared/lib/locale';
import { getCountryId } from '@/shared/lib/countryId';
import { slugify } from '@/shared/lib/slugify';
import { Store, CategoryItem, Coupon } from '@/shared/types';

interface SearchPageProps {
  country: string;
  initialQuery?: string;
}

type SearchTab = 'all' | 'stores' | 'coupons' | 'categories' | 'banks' | 'cities' | 'festivals';

const POPULAR_SEARCH_CHIPS = [
  'Amazon',
  'Flipkart',
  'Fashion',
  'Electronics',
  'HDFC Bank',
  'Mumbai',
  'Diwali',
  'Swiggy',
];

const TICKET_PATH =
  'M 16,0 L 284,0 A 16,16 0 0 1 300,16 L 300,35 A 9,9 0 0 0 300,53 L 300,72 A 16,16 0 0 1 284,88 L 16,88 A 16,16 0 0 1 0,72 L 0,53 A 9,9 0 0 0 0,35 L 0,16 A 16,16 0 0 1 16,0 Z';

/* ═══ Bank Ticket Card (5-Column Grid Compatible) ═══ */
function BankTicketCard({ bank, country }: { bank: any; country: string }) {
  const gradId = `bank-grad-${bank.id || slugify(bank.name)}`;
  const darkGradId = `bank-dark-grad-${bank.id || slugify(bank.name)}`;

  return (
    <Link
      href={localeHref(country, `/banks/${bank.slug || slugify(bank.name)}`)}
      className="group relative h-[88px] sm:h-[90px] w-full flex items-center transition-all duration-300 hover:-translate-y-1 shadow-none hover:shadow-none dark:shadow-none dark:hover:shadow-none active:scale-[0.99] select-none cursor-pointer"
      title={`${bank.name} - ${bank.maxCashback || 'Bank Offers'}`}
    >
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
        viewBox="0 0 300 88"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F0F7FF" />
            <stop offset="100%" stopColor="#E6F0FA" />
          </linearGradient>
          <linearGradient id={darkGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#212121" />
            <stop offset="100%" stopColor="#212121" />
          </linearGradient>
        </defs>
        <path
          d={TICKET_PATH}
          fill={`url(#${gradId})`}
          stroke="#BFDBFE"
          strokeWidth="1.5"
          className="dark:hidden transition-all duration-300"
        />
        <path
          d={TICKET_PATH}
          fill={`url(#${darkGradId})`}
          stroke="#2C5082"
          strokeWidth="2"
          className="hidden dark:inline transition-all duration-300"
        />
      </svg>

      <div className="relative z-10 flex items-center h-full w-full px-2.5 sm:px-3.5 py-2 gap-2 sm:gap-2.5 min-w-0">
        <div className="w-9 h-9 min-w-9 sm:w-10 sm:h-10 sm:min-w-10 md:w-11 md:h-11 md:min-w-11 rounded-xl bg-white dark:bg-[#1E1E1E] p-1.5 shadow-none border border-black/5 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
          <img
            src={bank.logo || '/images/countries/in/banks/hdfc-bank.svg'}
            alt={bank.name}
            className="w-full h-full object-contain"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
        </div>
        <div className="flex flex-col justify-center min-w-0 flex-1 leading-tight">
          <span className="font-display font-black text-xs sm:text-sm text-gray-900 dark:text-white truncate">
            {bank.name}
          </span>
          <span className="text-[11px] sm:text-xs font-black text-primary dark:text-blue-400 truncate">
            {bank.maxCashback || 'Card Offers'}
          </span>
          <span className="text-[10px] sm:text-[11px] font-semibold text-gray-500 dark:text-gray-400 truncate">
            {bank.offersCount || 24} Active Deals
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ═══ City Ticket Card (5-Column Grid Compatible) ═══ */
function CityTicketCard({ city, country }: { city: any; country: string }) {
  const gradId = `city-grad-${city.id || slugify(city.name)}`;
  const darkGradId = `city-dark-grad-${city.id || slugify(city.name)}`;

  return (
    <Link
      href={localeHref(country, `/cities/${city.slug || slugify(city.name)}`)}
      className="group relative h-[88px] sm:h-[90px] w-full flex items-center transition-all duration-300 hover:-translate-y-1 shadow-none hover:shadow-none dark:shadow-none dark:hover:shadow-none active:scale-[0.99] select-none cursor-pointer"
      title={`${city.name} - ${city.tagline || 'City Deals'}`}
    >
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
        viewBox="0 0 300 88"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FAF5FF" />
            <stop offset="100%" stopColor="#F3E8FF" />
          </linearGradient>
          <linearGradient id={darkGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#212121" />
            <stop offset="100%" stopColor="#212121" />
          </linearGradient>
        </defs>
        <path
          d={TICKET_PATH}
          fill={`url(#${gradId})`}
          stroke="#E9D5FF"
          strokeWidth="1.5"
          className="dark:hidden transition-all duration-300"
        />
        <path
          d={TICKET_PATH}
          fill={`url(#${darkGradId})`}
          stroke="#553787"
          strokeWidth="2"
          className="hidden dark:inline transition-all duration-300"
        />
      </svg>

      <div className="relative z-10 flex items-center h-full w-full px-2.5 sm:px-3.5 py-2 gap-2 sm:gap-2.5 min-w-0">
        <div className="w-9 h-9 min-w-9 sm:w-10 sm:h-10 sm:min-w-10 md:w-11 md:h-11 md:min-w-11 rounded-xl bg-white dark:bg-[#1E1E1E] p-1.5 shadow-none border border-purple-200/50 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300 text-purple-600 dark:text-purple-400">
          <span className="material-symbols-outlined text-[18px] sm:text-[20px] select-none">
            {city.icon || 'location_city'}
          </span>
        </div>
        <div className="flex flex-col justify-center min-w-0 flex-1 leading-tight">
          <span className="font-display font-black text-xs sm:text-sm text-gray-900 dark:text-white truncate">
            {city.name}
          </span>
          <span className="text-[11px] sm:text-xs font-black text-purple-600 dark:text-purple-400 truncate">
            {city.state || city.promo_badge || 'Local Deals'}
          </span>
          <span className="text-[10px] sm:text-[11px] font-semibold text-gray-500 dark:text-gray-400 truncate">
            {city.offersCount || 80}+ Active Offers
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ═══ Festival Ticket Card (5-Column Grid Compatible) ═══ */
function FestivalTicketCard({ festival, country }: { festival: any; country: string }) {
  const gradId = `fest-grad-${festival.id || slugify(festival.name)}`;
  const darkGradId = `fest-dark-grad-${festival.id || slugify(festival.name)}`;

  return (
    <Link
      href={localeHref(country, `/festivals/${festival.slug || slugify(festival.name)}`)}
      className="group relative h-[88px] sm:h-[90px] w-full flex items-center transition-all duration-300 hover:-translate-y-1 shadow-none hover:shadow-none dark:shadow-none dark:hover:shadow-none active:scale-[0.99] select-none cursor-pointer"
      title={`${festival.name} - ${festival.discount || festival.promo_badge || 'Festive Sale'}`}
    >
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
        viewBox="0 0 300 88"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFF7ED" />
            <stop offset="100%" stopColor="#FFEDD5" />
          </linearGradient>
          <linearGradient id={darkGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#212121" />
            <stop offset="100%" stopColor="#212121" />
          </linearGradient>
        </defs>
        <path
          d={TICKET_PATH}
          fill={`url(#${gradId})`}
          stroke="#FED7AA"
          strokeWidth="1.5"
          className="dark:hidden transition-all duration-300"
        />
        <path
          d={TICKET_PATH}
          fill={`url(#${darkGradId})`}
          stroke="#75421D"
          strokeWidth="2"
          className="hidden dark:inline transition-all duration-300"
        />
      </svg>

      <div className="relative z-10 flex items-center h-full w-full px-2.5 sm:px-3.5 py-2 gap-2 sm:gap-2.5 min-w-0">
        <div className="w-9 h-9 min-w-9 sm:w-10 sm:h-10 sm:min-w-10 md:w-11 md:h-11 md:min-w-11 rounded-xl bg-white dark:bg-[#1E1E1E] p-1.5 shadow-none border border-orange-200/50 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300 text-orange-600 dark:text-orange-400">
          <span className="material-symbols-outlined text-[18px] sm:text-[20px] select-none">
            celebration
          </span>
        </div>
        <div className="flex flex-col justify-center min-w-0 flex-1 leading-tight">
          <span className="font-display font-black text-xs sm:text-sm text-gray-900 dark:text-white truncate">
            {festival.name}
          </span>
          <span className="text-[11px] sm:text-xs font-black text-orange-600 dark:text-orange-400 truncate">
            {festival.discount || festival.promo_badge || 'Up to 80% OFF'}
          </span>
          <span className="text-[10px] sm:text-[11px] font-semibold text-gray-500 dark:text-gray-400 truncate">
            {festival.offersCount || 250}+ Festive Deals
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function SearchPage({ country, initialQuery = '' }: SearchPageProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get('q') ?? initialQuery;

  const [query, setQuery] = useState(urlQuery);
  const [activeTab, setActiveTab] = useState<SearchTab>('all');
  const [loading, setLoading] = useState(false);
  const [correctedQuery, setCorrectedQuery] = useState<string | null>(null);
  const [rawStores, setRawStores] = useState<any[]>([]);
  const [rawCategories, setRawCategories] = useState<any[]>([]);
  const [rawCoupons, setRawCoupons] = useState<any[]>([]);
  const [rawBanks, setRawBanks] = useState<any[]>([]);
  const [rawCities, setRawCities] = useState<any[]>([]);
  const [rawFestivals, setRawFestivals] = useState<any[]>([]);

  // Sync state if URL query changes externally
  useEffect(() => {
    if (urlQuery !== query) {
      setQuery(urlQuery);
    }
  }, [urlQuery]);

  // Fetch search results across all website categories (debounced 200ms)
  useEffect(() => {
    const cid = getCountryId(country);
    const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const encodedQ = encodeURIComponent(query.trim());
        const res = await fetch(`${BASE_URL}/search?q=${encodedQ}&country_id=${cid}&limit=40`);
        if (res.ok) {
          const data = await res.json();
          setRawStores(data.stores || []);
          setRawCategories(data.categories || []);
          setRawCoupons(data.coupons || []);
          setRawBanks(data.banks || []);
          setRawCities(data.cities || []);
          setRawFestivals(data.festivals || []);
          setCorrectedQuery(data.corrected_query || null);
        }
      } catch (err) {
        console.warn('Search query failed:', err);
      } finally {
        setLoading(false);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [query, country]);

  // Update search query cleanly and notify header
  const handleApplyCorrection = (correction: string) => {
    setQuery(correction);
    const clean = correction.trim();
    const newPath = clean
      ? localeHref(country, `/search?q=${encodeURIComponent(clean)}`)
      : localeHref(country, '/search');
    router.replace(newPath);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('dq-search-update', { detail: clean }));
    }
  };

  // Normalized data for components
  const stores: Store[] = useMemo(() => {
    return rawStores.map((s) => ({
      id: String(s.id || `store-${s.slug || s.name}`),
      name: s.name,
      logo: s.logo || '/images/common/stores/default.svg',
      offersCount: Number(s.offersCount || 10),
      couponsCount: Number(s.couponsCount || 4),
      maxCashback: s.maxCashback || 'Up to 50% OFF',
      category: s.category || 'General',
      url: s.url || `https://www.${s.slug || 'store'}.com`,
      featured: s.featured ?? true,
      rating: Number(s.rating || 4.5),
      slug: s.slug || slugify(s.name),
    }));
  }, [rawStores]);

  const categories: CategoryItem[] = useMemo(() => {
    return rawCategories.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug || slugify(c.name),
      sub: c.sub || 'Coupons & Deals',
      icon: c.icon || 'category',
      color: c.color || 'bg-blue-50',
      iconColor: c.iconColor || 'text-blue-600',
      dealsCount: Number(c.dealsCount || 45),
      href: `/categories/${c.slug || c.id}`,
    }));
  }, [rawCategories]);

  const coupons: Coupon[] = useMemo(() => {
    return rawCoupons.map((cp, idx) => ({
      id: String(cp.id || `search-coupon-${idx}`),
      storeName: cp.storeName || 'Partner Store',
      storeLogo: cp.storeLogo || '/images/common/stores/default.svg',
      storeSlug: cp.storeSlug || slugify(cp.storeName || 'store'),
      categoryName: cp.categoryName || 'Deals',
      categorySlug: cp.categorySlug || 'deals',
      discountPercent: Number(cp.discountPercent || 25),
      tier: cp.tier || 'FEATURED',
      trust: cp.trust || 'VERIFIED',
      title: cp.title || 'Verified Discount Coupon',
      description: cp.description || 'Apply code at checkout to claim instant savings.',
      tags: Array.isArray(cp.tags) ? cp.tags : ['Verified'],
      isCoupon: cp.isCoupon ?? true,
      code: cp.code || 'DEAL2026',
      postedHoursAgo: Number(cp.postedHoursAgo || 3),
      likes: Number(cp.likes || 120),
      daysLeft: Number(cp.daysLeft || 14),
      terms: Array.isArray(cp.terms) && cp.terms.length > 0 ? cp.terms : ['Applicable on verified online orders.'],
      discountType: cp.discountType || 'instant',
      isHotDeal: cp.isHotDeal ?? false,
      colorTheme: cp.colorTheme || 'blue',
      expiryDate: cp.expiryDate || 'Valid this month',
    }));
  }, [rawCoupons]);

  const banks = rawBanks;
  const cities = rawCities;
  const festivals = rawFestivals;

  const totalResults =
    stores.length + categories.length + coupons.length + banks.length + cities.length + festivals.length;

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'Search' },
      ]}
    >
      <div className="space-y-6 pb-12">
        {/* ═══ SEARCH HEADER (No duplicate input — top header search bar drives this page) ═══ */}
        <div className="bg-white dark:bg-card-dark rounded-xl border dark:border-2 border-gray-100 dark:border-white/10 p-5 sm:p-6 md:p-7 shadow-none">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-5">
            <div className="flex-1 min-w-0 max-w-2xl">
              <h1 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 dark:text-white tracking-tight">
                {query.trim() ? (
                  <>
                    Search Results for{' '}
                    <span className="text-primary">&ldquo;{query}&rdquo;</span>
                  </>
                ) : (
                  'Explore Stores, Categories, Banks, Cities & Festivals'
                )}
              </h1>
              <p className="font-body text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                {query.trim()
                  ? `Showing matching stores, voucher codes, categories, banks, and cities for "${query}".`
                  : 'Search across stores, coupons, categories, banks, cities, and festive deals from the top search bar.'}
              </p>
            </div>

            {/* Quick Popular Searches */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
              <span className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mr-1">
                Popular:
              </span>
              {POPULAR_SEARCH_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleApplyCorrection(chip)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    query.toLowerCase() === chip.toLowerCase()
                      ? 'bg-primary text-white shadow-none'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:text-primary dark:hover:text-primary-light border border-transparent hover:border-blue-200 dark:hover:border-blue-800/50'
                  }`}
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ═══ "DID YOU MEAN" TYPO-CORRECTION BANNER ═══ */}
        {correctedQuery && correctedQuery.toLowerCase() !== query.trim().toLowerCase() && (
          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 rounded-xl p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in duration-200">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px] leading-none">lightbulb</span>
              </div>
              <div>
                <p className="font-body text-xs sm:text-sm text-gray-800 dark:text-gray-200 font-medium">
                  Did you mean:{' '}
                  <button
                    type="button"
                    onClick={() => handleApplyCorrection(correctedQuery)}
                    className="font-bold text-primary dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    {correctedQuery}
                  </button>
                  ?
                </p>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">
                  Showing typo-tolerant matches for &ldquo;{query}&rdquo; below.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleApplyCorrection(correctedQuery)}
              className="px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-body font-bold text-xs shadow-none transition-colors cursor-pointer self-start sm:self-auto shrink-0"
            >
              Search &ldquo;{correctedQuery}&rdquo;
            </button>
          </div>
        )}

        {/* ═══ FILTER TABS BAR ═══ */}
        <div className="flex items-center justify-between flex-wrap gap-3 border-b border-gray-200 dark:border-gray-800 pb-3">
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto hide-scrollbar py-0.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer shrink-0 ${
                activeTab === 'all'
                  ? 'bg-primary text-white shadow-none'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              <span>All Results</span>
              <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                activeTab === 'all' ? 'bg-white/20 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
              }`}>
                {totalResults}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('stores')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer shrink-0 ${
                activeTab === 'stores'
                  ? 'bg-primary text-white shadow-none'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              <span className="material-symbols-outlined text-[16px] leading-none shrink-0">storefront</span>
              <span>Stores</span>
              <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                activeTab === 'stores' ? 'bg-white/20 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
              }`}>
                {stores.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('coupons')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer shrink-0 ${
                activeTab === 'coupons'
                  ? 'bg-primary text-white shadow-none'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              <span className="material-symbols-outlined text-[16px] leading-none shrink-0">confirmation_number</span>
              <span>Coupons &amp; Deals</span>
              <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                activeTab === 'coupons' ? 'bg-white/20 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
              }`}>
                {coupons.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('categories')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer shrink-0 ${
                activeTab === 'categories'
                  ? 'bg-primary text-white shadow-none'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              <span className="material-symbols-outlined text-[16px] leading-none shrink-0">category</span>
              <span>Categories</span>
              <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                activeTab === 'categories' ? 'bg-white/20 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
              }`}>
                {categories.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('banks')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer shrink-0 ${
                activeTab === 'banks'
                  ? 'bg-primary text-white shadow-none'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              <span className="material-symbols-outlined text-[16px] leading-none shrink-0">account_balance</span>
              <span>Banks</span>
              <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                activeTab === 'banks' ? 'bg-white/20 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
              }`}>
                {banks.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('cities')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer shrink-0 ${
                activeTab === 'cities'
                  ? 'bg-primary text-white shadow-none'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              <span className="material-symbols-outlined text-[16px] leading-none shrink-0">location_city</span>
              <span>Cities</span>
              <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                activeTab === 'cities' ? 'bg-white/20 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
              }`}>
                {cities.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('festivals')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer shrink-0 ${
                activeTab === 'festivals'
                  ? 'bg-primary text-white shadow-none'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              <span className="material-symbols-outlined text-[16px] leading-none shrink-0">celebration</span>
              <span>Festivals</span>
              <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                activeTab === 'festivals' ? 'bg-white/20 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
              }`}>
                {festivals.length}
              </span>
            </button>
          </div>

          {/* Results Summary Status */}
          <div className="text-xs font-semibold text-gray-500 dark:text-gray-400">
            {loading ? (
              <span className="inline-flex items-center gap-1.5 text-primary">
                <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
                Updating results...
              </span>
            ) : (
              <span>
                Found <strong className="text-gray-900 dark:text-white">{totalResults}</strong> matching results
              </span>
            )}
          </div>
        </div>

        {/* ═══ EMPTY STATE ═══ */}
        {!loading && totalResults === 0 && (
          <div className="bg-white dark:bg-card-dark rounded-xl border dark:border-2 border-gray-100 dark:border-white/10 p-8 sm:p-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-400 flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-[32px] leading-none">search_off</span>
            </div>
            <div className="space-y-1">
              <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white">
                No matching results found
              </h3>
              <p className="font-body text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
                We couldn&apos;t find any stores, coupons, categories, banks, or cities matching &ldquo;{query}&rdquo;.
                Try checking for typos or explore popular searches below.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap justify-center gap-2">
              {POPULAR_SEARCH_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleApplyCorrection(chip)}
                  className="px-3.5 py-1.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:bg-primary hover:text-white transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ═══ 1. STORES & MERCHANTS SECTION (5-Column Desktop Grid) ═══ */}
        {(activeTab === 'all' || activeTab === 'stores') && stores.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] leading-none shrink-0 text-primary">storefront</span>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-gray-900 dark:text-white tracking-tight">
                  Stores &amp; Merchants
                </h2>
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/50 text-primary border border-blue-100 dark:border-blue-900/60">
                  {stores.length}
                </span>
              </div>
              {stores.length > 10 && activeTab === 'all' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('stores')}
                  className="text-xs font-bold text-primary hover:underline cursor-pointer"
                >
                  View All {stores.length} Stores &rarr;
                </button>
              )}
            </div>

            {/* 5-Column Grid on Desktop, 3 on tablet, 2 on mobile */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3.5">
              {(activeTab === 'all' ? stores.slice(0, 10) : stores).map((s) => (
                <StoreCard key={s.id || s.slug} store={s} country={country} />
              ))}
            </div>
          </section>
        )}

        {/* ═══ 2. COUPONS & DEALS SECTION ═══ */}
        {(activeTab === 'all' || activeTab === 'coupons') && coupons.length > 0 && (
          <section className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] leading-none shrink-0 text-primary">confirmation_number</span>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-gray-900 dark:text-white tracking-tight">
                  Coupons &amp; Deals
                </h2>
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/50 text-primary border border-blue-100 dark:border-blue-900/60">
                  {coupons.length}
                </span>
              </div>
              {coupons.length > 8 && activeTab === 'all' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('coupons')}
                  className="text-xs font-bold text-primary hover:underline cursor-pointer"
                >
                  View All {coupons.length} Deals &rarr;
                </button>
              )}
            </div>

            <div className="space-y-4">
              {(activeTab === 'all' ? coupons.slice(0, 8) : coupons).map((coupon) => (
                <CouponCard key={coupon.id} coupon={coupon} country={country} />
              ))}
            </div>
          </section>
        )}

        {/* ═══ 3. CATEGORIES SECTION (5-Column Desktop Grid) ═══ */}
        {(activeTab === 'all' || activeTab === 'categories') && categories.length > 0 && (
          <section className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] leading-none shrink-0 text-primary">category</span>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-gray-900 dark:text-white tracking-tight">
                  Categories
                </h2>
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/50 text-primary border border-blue-100 dark:border-blue-900/60">
                  {categories.length}
                </span>
              </div>
              {categories.length > 10 && activeTab === 'all' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('categories')}
                  className="text-xs font-bold text-primary hover:underline cursor-pointer"
                >
                  View All {categories.length} Categories &rarr;
                </button>
              )}
            </div>

            {/* 5-Column Grid on Desktop, 3 on tablet, 2 on mobile */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3.5">
              {(activeTab === 'all' ? categories.slice(0, 10) : categories).map((cat) => (
                <CategoryListCard key={cat.id || cat.slug} category={cat} country={country} />
              ))}
            </div>
          </section>
        )}

        {/* ═══ 4. BANKS SECTION (5-Column Desktop Grid) ═══ */}
        {(activeTab === 'all' || activeTab === 'banks') && banks.length > 0 && (
          <section className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] leading-none shrink-0 text-primary">account_balance</span>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-gray-900 dark:text-white tracking-tight">
                  Banks &amp; Card Discounts
                </h2>
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/50 text-primary border border-blue-100 dark:border-blue-900/60">
                  {banks.length}
                </span>
              </div>
              {banks.length > 10 && activeTab === 'all' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('banks')}
                  className="text-xs font-bold text-primary hover:underline cursor-pointer"
                >
                  View All {banks.length} Banks &rarr;
                </button>
              )}
            </div>

            {/* 5-Column Grid on Desktop, 3 on tablet, 2 on mobile */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3.5">
              {(activeTab === 'all' ? banks.slice(0, 10) : banks).map((b) => (
                <BankTicketCard key={b.id || b.slug} bank={b} country={country} />
              ))}
            </div>
          </section>
        )}

        {/* ═══ 5. CITIES SECTION (5-Column Desktop Grid) ═══ */}
        {(activeTab === 'all' || activeTab === 'cities') && cities.length > 0 && (
          <section className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] leading-none shrink-0 text-primary">location_city</span>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-gray-900 dark:text-white tracking-tight">
                  Cities
                </h2>
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/50 text-primary border border-blue-100 dark:border-blue-900/60">
                  {cities.length}
                </span>
              </div>
              {cities.length > 10 && activeTab === 'all' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('cities')}
                  className="text-xs font-bold text-primary hover:underline cursor-pointer"
                >
                  View All {cities.length} Cities &rarr;
                </button>
              )}
            </div>

            {/* 5-Column Grid on Desktop, 3 on tablet, 2 on mobile */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3.5">
              {(activeTab === 'all' ? cities.slice(0, 10) : cities).map((c) => (
                <CityTicketCard key={c.id || c.slug} city={c} country={country} />
              ))}
            </div>
          </section>
        )}

        {/* ═══ 6. FESTIVALS SECTION (5-Column Desktop Grid) ═══ */}
        {(activeTab === 'all' || activeTab === 'festivals') && festivals.length > 0 && (
          <section className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] leading-none shrink-0 text-primary">celebration</span>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-gray-900 dark:text-white tracking-tight">
                  Festivals &amp; Events
                </h2>
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/50 text-primary border border-blue-100 dark:border-blue-900/60">
                  {festivals.length}
                </span>
              </div>
              {festivals.length > 10 && activeTab === 'all' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('festivals')}
                  className="text-xs font-bold text-primary hover:underline cursor-pointer"
                >
                  View All {festivals.length} Festivals &rarr;
                </button>
              )}
            </div>

            {/* 5-Column Grid on Desktop, 3 on tablet, 2 on mobile */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3.5">
              {(activeTab === 'all' ? festivals.slice(0, 10) : festivals).map((f) => (
                <FestivalTicketCard key={f.id || f.slug} festival={f} country={country} />
              ))}
            </div>
          </section>
        )}
      </div>
    </PageShell>
  );
}
