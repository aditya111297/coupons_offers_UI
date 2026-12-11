'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { localeHref } from '@/shared/lib/locale';
import { slugify } from '@/shared/lib/slugify';
import { getCountryId } from '@/shared/lib/countryId';
import { getLandingAll } from '@/features/landing/lib/landingApi';
import { fetchWithRetry } from '@/shared/lib/api';

interface StoreItem {
  id?: string | number;
  name: string;
  domain: string;
  coupons: string;
  offers: string;
  url: string;
  logo: string;
  gradClass: string;
  cardBorder: string;
  leftSvgFill: string;
  rightSvgFill: string;
  svgStroke: string;
  dashedBorder: string;
  couponColor: string;
  offerColor: string;
  statDivider: string;
  watermarkColor: string;
}

const THEME_PALETTES = [
  // 1. Flipkart (Yellow)
  {
    gradClass: 'bg-gradient-to-r from-[#FEFCE8] to-[#FEF08A] dark:from-[#212121] dark:to-[#212121]',
    cardBorder: 'border-[#FDE047] dark:border-[#544812]',
    leftSvgFill: 'fill-[#FEFCE8] dark:fill-[#212121]',
    rightSvgFill: 'fill-[#FEF08A] dark:fill-[#212121]',
    svgStroke: 'stroke-[#FDE047] dark:stroke-[#544812]',
    dashedBorder: 'border-[#FACC15] dark:border-[#713F12]',
    couponColor: 'text-blue-600 dark:text-blue-400',
    offerColor: 'text-amber-600 dark:text-amber-400',
    statDivider: 'border-l border-[#FDE047] dark:border-[#544812]',
    watermarkColor: 'text-yellow-500 dark:text-yellow-300',
  },
  // 2. Myntra (Pink)
  {
    gradClass: 'bg-gradient-to-r from-[#FDF2F8] to-[#FBCFE8] dark:from-[#212121] dark:to-[#212121]',
    cardBorder: 'border-[#F9A8D4] dark:border-[#5C1D42]',
    leftSvgFill: 'fill-[#FDF2F8] dark:fill-[#212121]',
    rightSvgFill: 'fill-[#FBCFE8] dark:fill-[#212121]',
    svgStroke: 'stroke-[#F9A8D4] dark:stroke-[#5C1D42]',
    dashedBorder: 'border-[#F472B6] dark:border-[#831843]',
    couponColor: 'text-pink-600 dark:text-pink-400',
    offerColor: 'text-pink-600 dark:text-pink-400',
    statDivider: 'border-l border-[#F9A8D4] dark:border-[#5C1D42]',
    watermarkColor: 'text-pink-500 dark:text-pink-300',
  },
  // 3. Ajio (Slate)
  {
    gradClass: 'bg-gradient-to-r from-[#F8FAFC] to-[#E2E8F0] dark:from-[#212121] dark:to-[#212121]',
    cardBorder: 'border-[#CBD5E1] dark:border-[#334155]',
    leftSvgFill: 'fill-[#F8FAFC] dark:fill-[#212121]',
    rightSvgFill: 'fill-[#E2E8F0] dark:fill-[#212121]',
    svgStroke: 'stroke-[#CBD5E1] dark:stroke-[#334155]',
    dashedBorder: 'border-[#94A3B8] dark:border-[#475569]',
    couponColor: 'text-blue-600 dark:text-blue-400',
    offerColor: 'text-amber-600 dark:text-amber-400',
    statDivider: 'border-l border-[#CBD5E1] dark:border-[#334155]',
    watermarkColor: 'text-slate-400 dark:text-slate-500',
  },
  // 4. Swiggy (Orange)
  {
    gradClass: 'bg-gradient-to-r from-[#FFF5F0] to-[#FFD5C2] dark:from-[#212121] dark:to-[#212121]',
    cardBorder: 'border-[#FDBA74] dark:border-[#5C2B14]',
    leftSvgFill: 'fill-[#FFF5F0] dark:fill-[#212121]',
    rightSvgFill: 'fill-[#FFD5C2] dark:fill-[#212121]',
    svgStroke: 'stroke-[#FDBA74] dark:stroke-[#5C2B14]',
    dashedBorder: 'border-[#FB923C] dark:border-[#7C2D12]',
    couponColor: 'text-orange-600 dark:text-orange-400',
    offerColor: 'text-orange-600 dark:text-orange-400',
    statDivider: 'border-l border-[#FDBA74] dark:border-[#5C2B14]',
    watermarkColor: 'text-orange-500 dark:text-orange-300',
  },
  // 5. Red (Zomato)
  {
    gradClass: 'bg-gradient-to-r from-[#FEF2F2] to-[#FECACA] dark:from-[#212121] dark:to-[#212121]',
    cardBorder: 'border-[#FCA5A5] dark:border-[#5E1A24]',
    leftSvgFill: 'fill-[#FEF2F2] dark:fill-[#212121]',
    rightSvgFill: 'fill-[#FECACA] dark:fill-[#212121]',
    svgStroke: 'stroke-[#FCA5A5] dark:stroke-[#5E1A24]',
    dashedBorder: 'border-[#F87171] dark:border-[#881337]',
    couponColor: 'text-red-600 dark:text-red-400',
    offerColor: 'text-red-600 dark:text-red-400',
    statDivider: 'border-l border-[#FCA5A5] dark:border-[#5E1A24]',
    watermarkColor: 'text-red-500 dark:text-red-300',
  },
  // 6. Sky (Dominos)
  {
    gradClass: 'bg-gradient-to-r from-[#F0F9FF] to-[#BAE6FD] dark:from-[#212121] dark:to-[#212121]',
    cardBorder: 'border-[#7DD3FC] dark:border-[#1E3A5F]',
    leftSvgFill: 'fill-[#F0F9FF] dark:fill-[#212121]',
    rightSvgFill: 'fill-[#BAE6FD] dark:fill-[#212121]',
    svgStroke: 'stroke-[#7DD3FC] dark:stroke-[#1E3A5F]',
    dashedBorder: 'border-[#38BDF8] dark:border-[#0369A1]',
    couponColor: 'text-sky-600 dark:text-sky-400',
    offerColor: 'text-orange-600 dark:text-orange-400',
    statDivider: 'border-l border-[#7DD3FC] dark:border-[#1E3A5F]',
    watermarkColor: 'text-sky-500 dark:text-sky-300',
  },
];

interface PopularStoresProps {
  country?: string;
}

export const PopularStores: React.FC<PopularStoresProps> = ({ country = 'in' }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [stores, setStores] = useState<StoreItem[]>([]);
  const [featuredStore, setFeaturedStore] = useState<{
    name: string;
    domain?: string;
    coupons: string;
    offers: string;
    url?: string;
    logo: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const scrollAmount = container.clientWidth * 0.75;
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setStores([]);
    setFeaturedStore(null);
    const fetchStores = async () => {
      try {
        const cid = getCountryId(country);
        const allData = await getLandingAll(cid);
        let rawItems = Array.isArray(allData?.stores) ? allData.stores : null;
        let featFromPayload = allData?.featured_store;

        if (!rawItems) {
          const res = await fetchWithRetry(
            `/landing-manager/stores?country_id=${cid}&include_inactive=false`,
            { cache: 'no-store' }
          );
          if (!res.ok) return;
          const json = await res.json();
          rawItems = Array.isArray(json.data) ? json.data : [];
          featFromPayload = json.featured_store;
        }

        if (rawItems.length > 0 && isMounted) {
          // 1. Featured Store (Store of the Month) selected in Backend Admin
          const feat = featFromPayload || rawItems.find((s: any) => s.is_store_of_month) || rawItems[0];
          const featName = (feat?.name || 'Amazon').trim().toLowerCase();
          if (feat) {
            setFeaturedStore({
              name: feat.name || 'Amazon',
              domain: feat.domain || 'amazon.in',
              coupons: String(feat.coupons || feat.active_coupon_count || '0').replace(/[^0-9]/g, '') || '0',
              offers: String(feat.offers || feat.active_offer_count || '0').replace(/[^0-9]/g, '') || '0',
              url: feat.url || feat.website_url || localeHref(country, `/stores/${slugify(feat.name || 'store')}`),
              logo: feat.logo || feat.logo_url || '/images/common/stores/default.svg',
            });
          }

          // 2. Filter out the featured store and deduplicate stores sharing the same domain
          const nonFeatured = rawItems.filter((st: any) => {
            const stName = (st.name || '').trim().toLowerCase();
            return stName !== featName && st.id !== feat?.id;
          });

          const byKey = new Map<string, any>();
          for (const st of nonFeatured) {
            const key = String(st.domain || slugify(st.name || String(st.id || ''))).trim().toLowerCase();
            const existing = byKey.get(key);
            if (!existing) {
              byKey.set(key, st);
            } else {
              const stHasLogo = st.logo && !String(st.logo).includes('default.svg');
              const exHasLogo = existing.logo && !String(existing.logo).includes('default.svg');
              if ((stHasLogo && !exHasLogo) || (st.is_popular && !existing.is_popular)) {
                byKey.set(key, st);
              }
            }
          }
          const otherStores = Array.from(byKey.values());

          // 3. Map stores using clean theme palettes
          const mapped: StoreItem[] = otherStores.map((st: any, idx: number) => {
            const fallbackTheme = THEME_PALETTES[idx % THEME_PALETTES.length];
            return {
              ...fallbackTheme,
              id: st.id || idx,
              name: st.name || `Store #${idx + 1}`,
              domain: st.domain || `${slugify(st.name || 'store')}.com`,
              coupons: typeof st.coupons === 'string' ? st.coupons : `${st.active_coupon_count || st.coupons || 0}`,
              offers: typeof st.offers === 'string' ? st.offers : `${st.active_offer_count || st.offers || 0}`,
              url: st.url || st.website_url || localeHref(country, `/stores/${slugify(st.name || 'store')}`),
              logo: st.logo || st.logo_url || '/images/common/stores/default.svg',
            };
          });
          setStores(mapped);
        }
      } catch {
        // Keep empty when backend request fails
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchStores();
    return () => {
      isMounted = false;
    };
  }, [country]);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      if (!scrollRef.current) return;
      const container = scrollRef.current;
      if (container.scrollWidth > container.clientWidth + 10) {
        if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 15) {
          container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          container.scrollBy({ left: container.clientWidth * 0.75, behavior: 'smooth' });
        }
      }
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section id="stores" className="landing-section relative scroll-mt-24">
      <div className="w-full px-5 py-6 sm:px-6 bg-white dark:bg-card-dark rounded-xl overflow-hidden shadow-none border border-gray-100 dark:border-white/10 relative">
        {/* Title Row */}
        <div className="flex justify-between items-center mb-6 relative z-10">
          <div className="text-left">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-gray-900 dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary icon-24 md:icon-28 leading-none">storefront</span>
              <span>Popular Stores</span>
            </h2>
          </div>
          {/* Desktop View All Stores Button */}
          <div className="hidden md:flex items-center gap-2">
            <Link
              href={localeHref(country, '/stores')}
              className="group text-primary font-bold text-xs md:text-sm md:bg-primary md:text-white md:px-6 md:py-2.5 md:rounded-xl transition-all flex items-center gap-1 cursor-pointer shrink-0 whitespace-nowrap"
            >
              <span>View All Stores</span>
              <span className="material-symbols-outlined text-[15px] md:text-[16px] leading-none transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>

        {/* Store Grid */}
        {loading && !featuredStore && stores.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
            <div className="md:col-span-4 lg:col-span-3 h-[316px] rounded-xl bg-gray-100 dark:bg-white/5 animate-pulse" />
            <div className="md:col-span-8 lg:col-span-9 grid grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-[148px] rounded-xl bg-gray-100 dark:bg-white/5 animate-pulse" />
              ))}
            </div>
          </div>
        ) : !featuredStore && stores.length === 0 ? (
          <div className="py-10 text-center text-sm text-gray-500 dark:text-gray-400">
            No popular stores available right now.
          </div>
        ) : (
        <>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {/* Store of the month / Featured Store */}
          {featuredStore && (
          <div className="md:col-span-4 lg:col-span-3">
            <div className="rounded-xl overflow-hidden h-[316px] min-h-[316px] max-h-[316px] flex flex-col justify-between relative transform hover:-translate-y-1 transition-all duration-300 bg-gradient-to-b from-[#FF6B00] via-[#FF5500] to-[#E64200] text-white">
              {/* Polished Solid Black Header with Gold Badge */}
              <div className="bg-black py-2.5 px-4 text-center flex items-center justify-center gap-2 shrink-0 z-20">
                <div className="inline-flex items-center gap-1.5 border-amber-400/40 shadow-none">
                  <span className="material-symbols-outlined text-amber-400 text-[13px] leading-none">workspace_premium</span>
                  <span className="text-[11px] font-black tracking-wider text-amber-300 uppercase">Store Of The Month</span>
                </div>
              </div>

              {/* 1. Upper Section */}
              <div className="relative flex-grow flex flex-col items-center justify-center pt-4 px-6 text-center z-10">
                {/* Watermark Icons (Using Material Symbols, No SVGs) */}
                <span className="material-symbols-outlined absolute -right-6 bottom-2 icon-130 leading-none pointer-events-none opacity-[0.10] text-white rotate-[15deg] select-none z-0">
                  local_mall
                </span>
                <span className="material-symbols-outlined absolute -left-8 top-4 icon-110 leading-none pointer-events-none opacity-[0.08] text-white -rotate-[15deg] select-none z-0">
                  local_mall
                </span>

                {/* Brand Logo Box */}
                <div className="h-16 bg-white rounded-xl inline-flex items-center justify-center mb-5 shadow-none gap-3.5 px-6 relative z-10 group-hover:scale-105 transition-transform duration-300">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0">
                    <img
                      src={featuredStore.logo}
                      alt={featuredStore.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="font-black text-2xl text-gray-900 tracking-tight">{featuredStore.name}</span>
                </div>

                {/* CTA Visit Store Button */}
                <Link
                  href={featuredStore.url || localeHref(country, `/stores/${slugify(featuredStore.name)}`)}
                  className="relative z-10 bg-white text-orange-600 hover:text-orange-700 font-extrabold py-2.5 px-8 rounded-xl shadow-none hover:shadow-none hover:bg-orange-50 text-sm md:text-base transition-all active:scale-95 text-center"
                >
                  Visit Store
                </Link>
              </div>

              {/* 2. Divider Row with Perfectly Aligned Semicircular Ticket Cutouts */}
              <div className="relative w-full flex items-center shrink-0 z-20">
                {/* Left Notch: Seamless half-circle cut cleanly into the ticket */}
                <div className="w-[18px] h-[36px] bg-white dark:bg-card-dark rounded-r-full shrink-0" />

                {/* Dashed Perforation Line: Exactly centered horizontally between cutouts */}
                <div className="flex-1 border-t-2 border-dashed border-white/50 mx-2" />

                {/* Right Notch: Seamless half-circle cut cleanly into the ticket */}
                <div className="w-[18px] h-[36px] bg-white dark:bg-card-dark rounded-l-full shrink-0" />
              </div>

              {/* 3. Lower Section (Coupons & Offers) */}
              <div className="pb-4 px-5 grid grid-cols-2 text-center relative z-10">
                <div>
                  <span className="block font-display font-black text-3xl md:text-4xl text-white leading-none mb-1">
                    {featuredStore.coupons}
                  </span>
                  <span className="text-xs font-bold text-white/90 tracking-wider uppercase">
                    Coupons
                  </span>
                </div>
                <div className="border-l border-white/30">
                  <span className="block font-display font-black text-3xl md:text-4xl text-white leading-none mb-1">
                    {featuredStore.offers}
                  </span>
                  <span className="text-xs font-bold text-white/90 tracking-wider uppercase">
                    Offers
                  </span>
                </div>
              </div>
            </div>
          </div>
          )}

          {/* Grid of Stores */}
          <div className={featuredStore ? 'md:col-span-8 lg:col-span-9' : 'md:col-span-12'}>
            <div
              ref={scrollRef}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={() => setIsPaused(true)}
              onTouchEnd={() => setIsPaused(false)}
              className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-4 overflow-x-auto md:overflow-visible pb-3 md:pb-0 hide-scrollbar snap-x snap-mandatory px-0.5"
            >
              {stores
                .filter(
                  (s) =>
                    !featuredStore ||
                    (s.name || '').trim().toLowerCase() !== (featuredStore.name || '').trim().toLowerCase()
                )
                .map((store, idx) => (
                <Link
                  key={store.id ?? idx}
                  href={store.url || localeHref(country, `/stores/${slugify(store.name || 'store')}`)}
                  className="min-w-[150px] w-[45vw] max-w-[210px] md:min-w-0 md:w-auto md:max-w-none shrink-0 md:shrink snap-center flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden rounded-xl shadow-none hover:shadow-none dark:shadow-none dark:hover:shadow-none cursor-pointer"
                >
                  {/* 1. Upper Section */}
                  <div
                    className={`w-full rounded-t-xl ${store.gradClass} border-t border-l border-r dark:border-t-2 dark:border-l-2 dark:border-r-2 ${store.cardBorder} px-3.5 pt-3.5 pb-2.5 relative z-10`}
                  >
                    {/* Large Subtle Bag Watermark (Bleeds into middle section) */}
                    <span
                      className={`material-symbols-outlined absolute -right-6 top-0 icon-110 leading-none pointer-events-none opacity-[0.12] dark:opacity-[0.08] rotate-[15deg] ${store.watermarkColor} select-none mix-blend-multiply dark:mix-blend-screen z-0`}
                    >
                      local_mall
                    </span>

                    {/* Brand Logo & Name */}
                    <div className="flex items-center justify-center gap-2.5 relative z-10">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 p-1 bg-white/50 dark:bg-[#212121] backdrop-blur-sm shadow-none">
                        <img
                          src={store.logo}
                          alt={store.name}
                          className="w-full h-full object-contain rounded-lg group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <span className="font-extrabold text-sm md:text-base text-gray-900 dark:text-white group-hover:text-primary transition-colors truncate">
                        {store.name}
                      </span>
                    </div>
                  </div>

                  {/* 2. Middle Divider Row with Clean Cutout Notches */}
                  <div className="relative w-full h-[18px] flex items-center shrink-0 z-0">
                    {/* Left Notch */}
                    <svg
                      className="absolute left-0 top-0 w-[9px] h-[18px] overflow-visible pointer-events-none z-10"
                      viewBox="0 0 9 18"
                      width="9"
                      height="18"
                    >
                      <path d="M 0 0 A 9 9 0 0 1 0 18 L 9 18 L 9 0 Z" className={store.leftSvgFill} />
                      <path d="M 0 0 A 9 9 0 0 1 0 18" fill="none" className={`${store.svgStroke} dark:[stroke-width:2]`} strokeWidth="1" />
                    </svg>

                    {/* Center Background Fill */}
                    <div className={`absolute inset-0 mx-[8px] ${store.gradClass}`} />

                    {/* Dashed Line */}
                    <div className="w-full px-5 relative z-10">
                      <div className={`w-full border-t border-dashed ${store.dashedBorder}`} />
                    </div>

                    {/* Right Notch */}
                    <svg
                      className="absolute right-0 top-0 w-[9px] h-[18px] overflow-visible pointer-events-none z-10"
                      viewBox="0 0 9 18"
                      width="9"
                      height="18"
                    >
                      <path d="M 9 0 A 9 9 0 0 0 9 18 L 0 18 L 0 0 Z" className={store.rightSvgFill} />
                      <path d="M 9 0 A 9 9 0 0 0 9 18" fill="none" className={`${store.svgStroke} dark:[stroke-width:2]`} strokeWidth="1" />
                    </svg>
                  </div>

                  {/* 3. Lower Section (Stats) */}
                  <div
                    className={`w-full rounded-b-xl ${store.gradClass} border-b border-l border-r dark:border-b-2 dark:border-l-2 dark:border-r-2 ${store.cardBorder} px-3 pb-2.5 pt-1 mt-auto relative z-10`}
                  >
                    <div className="grid grid-cols-2 text-center items-center relative z-10">
                      <div>
                        <span className={`block font-black text-base md:text-lg leading-tight ${store.couponColor}`}>
                          {store.coupons}
                        </span>
                        <span className="text-[11px] font-bold text-gray-600 dark:text-gray-300">Coupons</span>
                      </div>
                      <div className={store.statDivider}>
                        <span className={`block font-black text-base md:text-lg leading-tight ${store.offerColor}`}>
                          {store.offers}
                        </span>
                        <span className="text-[11px] font-bold text-gray-600 dark:text-gray-300">Offers</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Navigation Arrows & View All Stores Button at the bottom */}
        <div className="flex md:hidden flex-col items-center gap-3 mt-4 relative z-10">
          {/* Navigation Arrows */}
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => scroll('left')}
              className="w-8 h-8 rounded-full bg-white dark:bg-card-dark border border-gray-200 dark:border-white/15 text-gray-700 dark:text-gray-200 flex items-center justify-center shadow-none hover:bg-gray-50 dark:hover:bg-neutral-800 active:scale-95 transition-all cursor-pointer"
              aria-label="Previous Stores"
            >
              <span className="material-symbols-outlined text-[18px] leading-none">chevron_left</span>
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-8 h-8 rounded-full bg-white dark:bg-card-dark border border-gray-200 dark:border-white/15 text-gray-700 dark:text-gray-200 flex items-center justify-center shadow-none hover:bg-gray-50 dark:hover:bg-neutral-800 active:scale-95 transition-all cursor-pointer"
              aria-label="Next Stores"
            >
              <span className="material-symbols-outlined text-[18px] leading-none">chevron_right</span>
            </button>
          </div>

          {/* View All Stores Button */}
          <Link
            href={localeHref(country, '/stores')}
            className="w-full justify-center text-primary dark:text-blue-400 font-bold text-xs bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 py-2.5 px-6 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-none active:scale-95"
          >
            <span>View All Stores</span>
            <span className="material-symbols-outlined text-[14px] leading-none">arrow_forward</span>
          </Link>
        </div>
        </>
        )}
      </div>
    </section>
  );
};
