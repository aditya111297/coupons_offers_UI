'use client';

import React, { useEffect, useState } from 'react';
import { getCountryId } from '@/shared/lib/countryId';
import { getLandingAll } from '@/features/landing/lib/landingApi';
import { fetchWithRetry } from '@/shared/lib/api';

export interface PopularOfferTheme {
  cardBg: string;
  cardBorder: string;
  svgFill: string;
  svgStroke: string;
  titleColor: string;
  dashedBorder: string;
  btnBorder: string;
  btnText: string;
  btnHover: string;
}

export interface PopularOfferItem {
  id: string;
  brand: string;
  logo: string;
  title: string;
  desc: string;
  url: string;
  btnText: string;
  btnIcon: string;
  theme: PopularOfferTheme;
  icon?: string;
  iconColor?: string;
}

const THEME_PALETTES: Record<string, PopularOfferTheme> = {
  orange: {
    cardBg: 'bg-[#FFF8EE] dark:bg-[#212121]',
    cardBorder: 'border-[#FED7AA] dark:border-[#75421D]',
    svgFill: 'fill-[#FFF8EE] dark:fill-[#212121]',
    svgStroke: 'stroke-[#FED7AA] dark:stroke-[#75421D]',
    titleColor: 'text-[#F97316] dark:text-[#FB923C]',
    dashedBorder: 'border-[#FDBA74] dark:border-[#A35220]',
    btnBorder: 'border-[#F97316] dark:border-[#FB923C]',
    btnText: 'text-[#F97316] dark:text-[#FB923C]',
    btnHover: 'hover:bg-[#F97316] hover:text-white dark:hover:bg-[#FB923C] dark:hover:text-gray-950',
  },
  green: {
    cardBg: 'bg-[#F0FDF4] dark:bg-[#212121]',
    cardBorder: 'border-[#BBF7D0] dark:border-[#256641]',
    svgFill: 'fill-[#F0FDF4] dark:fill-[#212121]',
    svgStroke: 'stroke-[#BBF7D0] dark:stroke-[#256641]',
    titleColor: 'text-[#16A34A] dark:text-[#4ADE80]',
    dashedBorder: 'border-[#86EFAC] dark:border-[#2E8052]',
    btnBorder: 'border-[#16A34A] dark:border-[#4ADE80]',
    btnText: 'text-[#16A34A] dark:text-[#4ADE80]',
    btnHover: 'hover:bg-[#16A34A] hover:text-white dark:hover:bg-[#4ADE80] dark:hover:text-gray-950',
  },
  red: {
    cardBg: 'bg-[#FFF1F2] dark:bg-[#212121]',
    cardBorder: 'border-[#FECDD3] dark:border-[#782631]',
    svgFill: 'fill-[#FFF1F2] dark:fill-[#212121]',
    svgStroke: 'stroke-[#FECDD3] dark:stroke-[#782631]',
    titleColor: 'text-[#DC2626] dark:text-[#F87171]',
    dashedBorder: 'border-[#FDA4AF] dark:border-[#9E2E3B]',
    btnBorder: 'border-[#DC2626] dark:border-[#F87171]',
    btnText: 'text-[#DC2626] dark:text-[#F87171]',
    btnHover: 'hover:bg-[#DC2626] hover:text-white dark:hover:bg-[#F87171] dark:hover:text-gray-950',
  },
  blue: {
    cardBg: 'bg-[#EFF6FF] dark:bg-[#212121]',
    cardBorder: 'border-[#BFDBFE] dark:border-[#2C5082]',
    svgFill: 'fill-[#EFF6FF] dark:fill-[#212121]',
    svgStroke: 'stroke-[#BFDBFE] dark:stroke-[#2C5082]',
    titleColor: 'text-[#2563EB] dark:text-[#60A5FA]',
    dashedBorder: 'border-[#93C5FD] dark:border-[#3B6BAE]',
    btnBorder: 'border-[#2563EB] dark:border-[#60A5FA]',
    btnText: 'text-[#2563EB] dark:text-[#60A5FA]',
    btnHover: 'hover:bg-[#2563EB] hover:text-white dark:hover:bg-[#60A5FA] dark:hover:text-gray-950',
  },
  purple: {
    cardBg: 'bg-[#F5F3FF] dark:bg-[#212121]',
    cardBorder: 'border-[#DDD6FE] dark:border-[#553787]',
    svgFill: 'fill-[#F5F3FF] dark:fill-[#212121]',
    svgStroke: 'stroke-[#DDD6FE] dark:stroke-[#553787]',
    titleColor: 'text-[#7C3AED] dark:text-[#A78BFA]',
    dashedBorder: 'border-[#C4B5FD] dark:border-[#7349B5]',
    btnBorder: 'border-[#7C3AED] dark:border-[#A78BFA]',
    btnText: 'text-[#7C3AED] dark:text-[#A78BFA]',
    btnHover: 'hover:bg-[#7C3AED] hover:text-white dark:hover:bg-[#A78BFA] dark:hover:text-gray-950',
  },
};

const PALETTE_KEYS = ['orange', 'green', 'red', 'blue', 'purple'];

function resolveTheme(raw: any, index: number): PopularOfferTheme {
  const indicator = (raw?.theme_color || raw?.badge_color || raw?.color || '').toLowerCase();
  let baseTheme: PopularOfferTheme;
  if (indicator.includes('green') || indicator.includes('emerald')) baseTheme = THEME_PALETTES.green;
  else if (indicator.includes('red') || indicator.includes('rose') || indicator.includes('pink')) baseTheme = THEME_PALETTES.red;
  else if (indicator.includes('blue') || indicator.includes('sky') || indicator.includes('cyan')) baseTheme = THEME_PALETTES.blue;
  else if (indicator.includes('purple') || indicator.includes('violet') || indicator.includes('indigo')) baseTheme = THEME_PALETTES.purple;
  else if (indicator.includes('orange') || indicator.includes('amber') || indicator.includes('yellow')) baseTheme = THEME_PALETTES.orange;
  else {
    const fallbackKey = PALETTE_KEYS[index % PALETTE_KEYS.length];
    baseTheme = THEME_PALETTES[fallbackKey];
  }

  const rawTheme = (raw?.theme && typeof raw.theme === 'object') ? raw.theme : {};
  const merged = { ...baseTheme, ...rawTheme };

  // Enforce solid #212121 for Dark Mode card background and notch fill
  const cleanCardBg = (merged.cardBg || baseTheme.cardBg)
    .replace(/dark:bg-\[[^\]]+\]/g, '')
    .replace(/dark:bg-\S+/g, '')
    .trim() + ' dark:bg-[#212121]';

  const cleanSvgFill = (merged.svgFill || baseTheme.svgFill)
    .replace(/dark:fill-\[[^\]]+\]/g, '')
    .replace(/dark:fill-\S+/g, '')
    .trim() + ' dark:fill-[#212121]';

  return {
    ...merged,
    cardBg: cleanCardBg,
    svgFill: cleanSvgFill,
  };
}

export const PopularOffers: React.FC<{ country?: string }> = ({ country = 'in' }) => {
  const [offers, setOffers] = useState<PopularOfferItem[]>([]);
  const [loading, setLoading] = useState(true);

  const cid = getCountryId(country);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setOffers([]);

    const fetchOffers = async () => {
      try {
        const allData = await getLandingAll(cid);
        let items = Array.isArray(allData?.popular_offers) ? allData.popular_offers : null;
        if (!items) {
          const res = await fetchWithRetry(
            `/landing-manager/popular_offers?country_id=${cid}&include_inactive=false`,
            { cache: 'no-store' }
          );
          if (!res.ok) return;
          const json = await res.json();
          items = Array.isArray(json.data) ? json.data : [];
        }

        if (isMounted) {
          const mapped: PopularOfferItem[] = items.map((item: any, idx: number) => ({
            id: String(item.id || idx),
            brand: item.brand || item.title || 'Featured Brand',
            logo: item.logo || item.image || '/images/common/stores/default.svg',
            title: item.title || '',
            desc: item.desc || item.description || '',
            url: item.url || item.affiliate_url || '#',
            btnText: item.btnText || item.cta_text || item.badge || 'Show Code',
            btnIcon: item.btnIcon || item.cta_icon || 'visibility',
            theme: resolveTheme(item, idx),
          }));
          setOffers(mapped);
        }
      } catch {
        // Keep empty when backend request fails
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchOffers();

    return () => {
      isMounted = false;
    };
  }, [cid]);

  return (
    <section className="landing-section relative">
      <div className="w-full px-5 py-6 sm:px-6 bg-white dark:bg-card-dark rounded-xl overflow-hidden shadow-none border border-gray-100 dark:border-white/10 relative">
        {/* Section Header matching Reference Image */}
        <div className="mb-6 relative z-10 flex items-center justify-between gap-3">
          <div className="hidden sm:block w-16" />

          <div className="flex-1 text-center">
            {/* Eyebrow */}
            <div className="flex items-center gap-1.5 mb-1.5 justify-center">
              <div className="w-5 h-5 rounded-full border border-orange-500 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-orange-500 text-xs leading-none">
                  local_fire_department
                </span>
              </div>
              <span className="text-xs font-bold tracking-wider text-gray-500 dark:text-gray-400 uppercase">
                Trending Today
              </span>
            </div>

            {/* Main Title */}
            <h2 className="font-display font-black text-2xl md:text-3xl text-gray-900 dark:text-white tracking-tight">
              Popular Verified Discounts
            </h2>
          </div>
        </div>

        {/* Coupon Grid: Grid layout across all screen sizes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 px-0.5 relative z-10">
          {loading && offers.length === 0
            ? [1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="h-64 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 animate-pulse"
                />
              ))
            : offers.length === 0
            ? (
              <div className="col-span-full py-10 text-center text-sm text-gray-500 dark:text-gray-400">
                No popular offers available right now.
              </div>
              )
            : offers.map((offer, idx) => {
            const { theme } = offer;
            return (
              <div
                key={`${offer.id}-${idx}`}
                className="w-full min-w-0 max-w-full transition-transform duration-300 hover:-translate-y-1.5 flex flex-col justify-between h-full shadow-none hover:shadow-none dark:shadow-none"
              >
                {/* 1. Upper Card Section (Top + Left + Right borders, rounded top corners) */}
                <div
                  className={`w-full rounded-t-xl ${theme.cardBg} border-t border-l border-r dark:border-t-2 dark:border-l-2 dark:border-r-2 ${theme.cardBorder} p-5 pb-3.5 flex flex-col shrink-0`}
                >
                  {/* Top Section: Logo, Brand Name, Verified Badge */}
                  <div className="flex items-center justify-between gap-3 mb-3.5 h-12 shrink-0">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="w-12 h-12 bg-white dark:bg-[#212121] rounded-xl shadow-none dark:shadow-none border border-gray-100 dark:border-white/10 flex items-center justify-center p-2 shrink-0">
                        <img
                          src={offer.logo}
                          alt={offer.brand}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="font-extrabold text-base md:text-lg text-gray-900 dark:text-white truncate">
                        {offer.brand}
                      </span>
                    </div>

                    {/* Verified Rosette Badge */}
                    <div className="relative inline-flex items-center justify-center w-5 h-5 shrink-0" title="Verified Discount">
                      <div className="w-[7px] h-[7px] bg-white rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                      <span className="material-symbols-outlined material-symbols-filled text-emerald-600 icon-20 relative z-10 select-none leading-none">
                        verified
                      </span>
                    </div>
                  </div>

                  {/* Offer Content */}
                  <div className="flex flex-col">
                    <div className="h-[52px] md:h-[60px] flex items-start mb-2 overflow-hidden shrink-0">
                      <h3
                        className={`font-display font-black text-xl md:text-2xl leading-[1.2] line-clamp-2 ${theme.titleColor}`}
                        title={offer.title}
                      >
                        {offer.title}
                      </h3>
                    </div>
                    <div className="h-[38px] md:h-[44px] flex items-start overflow-hidden shrink-0">
                      <p
                        className="text-gray-600 dark:text-gray-300 font-medium text-xs md:text-sm leading-relaxed line-clamp-2"
                        title={offer.desc}
                      >
                        {offer.desc}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. Middle Divider Row with Clean Cutout Curves & Dashed Perforation */}
                <div className="relative w-full h-[28px] flex items-center shrink-0 -my-px">
                  {/* Left Notch: Clean Inward Arc with NO line across the mouth */}
                  <svg
                    className="absolute left-0 top-0 w-[14px] h-[28px] overflow-visible pointer-events-none z-10"
                    viewBox="0 0 14 28"
                    width="14"
                    height="28"
                  >
                    <path
                      d="M 0 0 A 14 14 0 0 1 0 28 L 14 28 L 14 0 Z"
                      className={theme.svgFill}
                    />
                    <path
                      d="M 0 0 A 14 14 0 0 1 0 28"
                      fill="none"
                      className={`${theme.svgStroke} dark:[stroke-width:2]`}
                      strokeWidth="1"
                    />
                  </svg>

                  {/* Center Card Background Fill between Notches */}
                  <div className={`absolute -top-px -bottom-px inset-x-0 mx-[13px] ${theme.cardBg}`} />

                  {/* Perforation Dashed Line */}
                  <div className="w-full px-8 relative z-10">
                    <div className={`w-full border-t border-dashed ${theme.dashedBorder}`} />
                  </div>

                  {/* Right Notch: Clean Inward Arc with NO line across the mouth */}
                  <svg
                    className="absolute right-0 top-0 w-[14px] h-[28px] overflow-visible pointer-events-none z-10"
                    viewBox="0 0 14 28"
                    width="14"
                    height="28"
                  >
                    <path
                      d="M 14 0 A 14 14 0 0 0 14 28 L 0 28 L 0 0 Z"
                      className={theme.svgFill}
                    />
                    <path
                      d="M 14 0 A 14 14 0 0 0 14 28"
                      fill="none"
                      className={`${theme.svgStroke} dark:[stroke-width:2]`}
                      strokeWidth="1"
                    />
                  </svg>
                </div>

                {/* 3. Lower Card Section (Bottom + Left + Right borders, rounded bottom corners) */}
                <div
                  className={`w-full rounded-b-xl ${theme.cardBg} border-b border-l border-r dark:border-b-2 dark:border-l-2 dark:border-r-2 ${theme.cardBorder} p-5 pt-1.5 flex-1 flex flex-col justify-end`}
                >
                  <a
                    href={offer.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`w-full h-11 md:h-12 px-4 rounded-xl border-2 ${theme.btnBorder} ${theme.btnText} ${theme.btnHover} font-bold text-sm md:text-base flex items-center justify-center gap-2 transition-all duration-200 shadow-none hover:shadow-none dark:shadow-none dark:hover:shadow-none`}
                  >
                    <span className="truncate">{offer.btnText}</span>
                    <span className="material-symbols-outlined text-[16px] leading-none shrink-0">
                      {offer.btnIcon}
                    </span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
