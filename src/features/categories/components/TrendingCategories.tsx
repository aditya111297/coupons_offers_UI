'use client';

import React, { useState, useEffect } from 'react';
import { getCountryId } from '@/shared/lib/countryId';
import { getLandingAll } from '@/features/landing/lib/landingApi';
import { fetchWithRetry } from '@/shared/lib/api';

interface TrendingCategoriesProps {
  onCategoryClick: (name: string) => void;
  country?: string;
}

// Scalloped perforated ticket path from landing TrendingCategories
const TICKET_PATH =
  'M 4,0 L 296,0 A 4 4 0 0 1 300 4 L 300,5 A 5 5 0 0 0 300 15 L 300,20 A 5 5 0 0 0 300 30 L 300,35 A 5 5 0 0 0 300 45 L 300,50 A 5 5 0 0 0 300 60 L 300,65 A 5 5 0 0 0 300 75 L 300,76 A 4 4 0 0 1 296,80 L 4,80 A 4 4 0 0 1 0,76 L 0,75 A 5 5 0 0 0 0,65 L 0,60 A 5 5 0 0 0 0,50 L 0,45 A 5 5 0 0 0 0,35 L 0,30 A 5 5 0 0 0 0,20 L 0,15 A 5 5 0 0 0 0,5 L 0,4 A 4 4 0 0 1 4,0 Z';

interface CategoryTheme {
  bg: string;
  borderColor: string;
  darkBg: string;
  darkBorder: string;
  iconBg: string;
}

const CATEGORY_THEMES: Record<string, CategoryTheme> = {
  'mobile & accessories': {
    bg: '#F0F8FF',
    borderColor: '#BAE0FD',
    darkBg: '#212121',
    darkBorder: '#2B4A78',
    iconBg: '#0066FF',
  },
  'watches & eyewear': {
    bg: '#F7F2FE',
    borderColor: '#E5D2FA',
    darkBg: '#212121',
    darkBorder: '#4E367C',
    iconBg: '#7C3AED',
  },
  'groceries': {
    bg: '#F0FDF4',
    borderColor: '#BBF7D0',
    darkBg: '#212121',
    darkBorder: '#235D38',
    iconBg: '#00A84E',
  },
  'toys & games': {
    bg: '#FFF8F0',
    borderColor: '#FFE2C8',
    darkBg: '#212121',
    darkBorder: '#693E1F',
    iconBg: '#FF7A00',
  },
  'books & stationery': {
    bg: '#F3F0FF',
    borderColor: '#D6CBFF',
    darkBg: '#212121',
    darkBorder: '#483980',
    iconBg: '#5C4CE5',
  },
  'automotive': {
    bg: '#FFF0F3',
    borderColor: '#FFD0DA',
    darkBg: '#212121',
    darkBorder: '#722A3C',
    iconBg: '#E11D48',
  },
};

const DEFAULT_THEME: CategoryTheme = {
  bg: '#F0F8FF',
  borderColor: '#BAE0FD',
  darkBg: '#212121',
  darkBorder: '#2B4A78',
  iconBg: '#0066FF',
};

const CATEGORY_PALETTES = [
  { bg: '#F0F8FF', borderColor: '#BAE0FD', darkBg: '#212121', darkBorder: '#2a456c', iconBg: '#0084FF' },
  { bg: '#F7F2FE', borderColor: '#E5D2FA', darkBg: '#212121', darkBorder: '#403063', iconBg: '#7C3AED' },
  { bg: '#F0F8FF', borderColor: '#BAE0FD', darkBg: '#212121', darkBorder: '#2a456c', iconBg: '#0080FF' },
  { bg: '#EFFCFA', borderColor: '#B2F0E7', darkBg: '#212121', darkBorder: '#235250', iconBg: '#00BDCE' },
  { bg: '#FFF8F0', borderColor: '#FFE2C8', darkBg: '#212121', darkBorder: '#543622', iconBg: '#FF7A00' },
  { bg: '#F0F7FF', borderColor: '#C8E1FF', darkBg: '#212121', darkBorder: '#274773', iconBg: '#0062FF' },
  { bg: '#F0FDF4', borderColor: '#BBF7D0', darkBg: '#212121', darkBorder: '#225235', iconBg: '#00A84E' },
  { bg: '#FFF0F6', borderColor: '#FFD1E6', darkBg: '#212121', darkBorder: '#592646', iconBg: '#E91E63' },
  { bg: '#FFF0F3', borderColor: '#FFD0DA', darkBg: '#212121', darkBorder: '#5b2636', iconBg: '#FF2D55' },
  { bg: '#F3F0FF', borderColor: '#D6CBFF', darkBg: '#212121', darkBorder: '#3a326a', iconBg: '#5C4CE5' },
  { bg: '#F8F2FF', borderColor: '#E5D2FA', darkBg: '#212121', darkBorder: '#4E367C', iconBg: '#8736F5' },
];

export default function TrendingCategories({ onCategoryClick, country = 'in' }: TrendingCategoriesProps) {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setCategories([]);
    const fetchTrending = async () => {
      try {
        const cid = getCountryId(country);
        const allData = await getLandingAll(cid);
        let rawItems = Array.isArray(allData?.trending_categories) ? allData.trending_categories : null;
        if (!rawItems) {
          const res = await fetchWithRetry(
            `/landing-manager/trending_categories?country_id=${cid}&include_inactive=false`,
            { cache: 'no-store' }
          );
          if (!res.ok) return;
          const json = await res.json();
          rawItems = Array.isArray(json.data) ? json.data : [];
        }

        if (isMounted) {
          const mapped = rawItems
            .filter((it: any) => it.status !== 0 && it.is_active !== false)
            .map((it: any, idx: number) => {
              const rawIconBg = it.iconBg || it.icon_bg || it.badge_color;
              const pal =
                (rawIconBg &&
                  CATEGORY_PALETTES.find(
                    (p) => p.iconBg.toLowerCase() === String(rawIconBg).toLowerCase()
                  )) ||
                CATEGORY_PALETTES[idx % CATEGORY_PALETTES.length];
              const isHardcodedDefaultStub =
                !it.bg ||
                (String(it.bg).toUpperCase() === '#F0F8FF' &&
                  (!it.borderColor || String(it.borderColor).toUpperCase() === '#BAE0FD'));

              const name = it.name || it.label || it.title || 'Category';
              const dealsCount = it.dealsCount || it.deals || (it.deals_count ? `${it.deals_count} Deals` : 'Active Deals');
              const icon = it.icon || 'category';
              const iconBg = rawIconBg || pal.iconBg;
              const bg = isHardcodedDefaultStub ? pal.bg : it.bg;
              const borderColor = isHardcodedDefaultStub
                ? pal.borderColor
                : it.borderColor || it.border_color || pal.borderColor;
              const darkBg = '#212121';
              const darkBorder = isHardcodedDefaultStub
                ? pal.darkBorder
                : it.darkBorder || it.dark_border || pal.darkBorder;

              return {
                name,
                dealsCount,
                icon,
                iconBg,
                bg,
                borderColor,
                darkBg,
                darkBorder,
              };
            });

          setCategories(mapped);
        }
      } catch {
        // Keep empty on network error
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchTrending();
    return () => {
      isMounted = false;
    };
  }, [country]);

  return (
    <section
      id="trending-categories"
      className="bg-white dark:bg-card-dark rounded-xl border border-gray-100 dark:border-white/10 p-3.5 sm:p-5 md:p-6 lg:p-7 shadow-none relative overflow-hidden"
    >
      <div className="relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-[#0066FF] flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined icon-20 text-[20px] leading-none">trending_up</span>
            </div>
            <div>
              <h2 className="font-display font-black text-xl sm:text-2xl text-gray-900 dark:text-white tracking-tight leading-tight">
                Trending Categories
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                Surging shopping categories with new discounts added today
              </p>
            </div>
          </div>
          <span className="text-[11px] font-extrabold text-[#0066FF] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-900/40 px-2.5 py-0.5 rounded-full uppercase tracking-wider self-start sm:self-auto">
            Rising Fast
          </span>
        </div>

        {/* 3-Column Ticket Voucher Grid: 2 cols on mobile, 3 on tablet/desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-2.5 sm:gap-3.5 md:gap-4">
          {loading && categories.length === 0 ? (
            [1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-[76px] sm:h-[80px] rounded-lg bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 animate-pulse" />
            ))
          ) : categories.length === 0 ? (
            <div className="col-span-full py-10 text-center text-sm text-gray-500 dark:text-gray-400">
              No trending categories available right now.
            </div>
          ) : categories.map((cat, idx) => {
            const themeKey = (cat.name || '').toLowerCase().trim();
            const fallbackTheme = CATEGORY_THEMES[themeKey] || DEFAULT_THEME;
            const theme: CategoryTheme = {
              bg: cat.bg || fallbackTheme.bg,
              borderColor: cat.borderColor || fallbackTheme.borderColor,
              darkBg: '#212121',
              darkBorder: cat.darkBorder || fallbackTheme.darkBorder,
              iconBg: cat.iconBg || fallbackTheme.iconBg,
            };

            return (
              <button
                key={idx}
                type="button"
                onClick={() => onCategoryClick(cat.name)}
                className="relative h-[76px] sm:h-[80px] w-full flex items-center group transition-all duration-300 hover:-translate-y-1 shadow-none hover:shadow-none cursor-pointer rounded-lg text-left"
                style={
                  {
                    '--ticket-bg': theme.bg,
                    '--ticket-border': theme.borderColor,
                    '--ticket-dark-bg': '#212121',
                    '--ticket-dark-border': theme.darkBorder,
                  } as React.CSSProperties
                }
              >
                {/* Scalloped Perforated Ticket Vector Background */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 300 80"
                  preserveAspectRatio="none"
                >
                  <path
                    d={TICKET_PATH}
                    className="fill-[var(--ticket-bg)] stroke-[var(--ticket-border)] dark:hidden transition-colors"
                    strokeWidth="1.2"
                    vectorEffect="non-scaling-stroke"
                  />
                  <path
                    d={TICKET_PATH}
                    className="fill-[#212121] stroke-[var(--ticket-dark-border)] hidden dark:block transition-colors"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>

                {/* Ticket Inner Layout */}
                <div className="relative z-10 w-full h-full flex items-center">
                  {/* Left Icon Stub */}
                  <div className="w-[52px] sm:w-[60px] md:w-[68px] shrink-0 h-full flex items-center justify-center">
                    <div
                      className="w-9 h-9 min-w-9 min-h-9 max-w-9 max-h-9 sm:w-10 sm:h-10 sm:min-w-10 sm:min-h-10 md:w-11 md:h-11 md:min-w-11 md:min-h-11 aspect-square rounded-xl flex items-center justify-center text-white shrink-0 shadow-none transition-transform duration-300 group-hover:scale-105 overflow-hidden p-1 sm:p-1.5"
                      style={{ backgroundColor: theme.iconBg }}
                    >
                      {cat.icon && (cat.icon.includes('/') || cat.icon.includes('.')) ? (
                        <img
                          src={cat.icon}
                          alt={cat.name}
                          className="w-full h-full object-contain aspect-square select-none"
                        />
                      ) : (
                        <span className="material-symbols-outlined icon-20 sm:icon-22 md:icon-24 text-[20px] sm:text-[22px] md:text-[24px] leading-none flex items-center justify-center select-none">
                          {cat.icon}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Vertical Dashed Perforation Line */}
                  <div className="h-full w-0 border-r border-dashed shrink-0 border-[var(--ticket-border)] dark:border-[var(--ticket-dark-border)]" />

                  {/* Right Category Details */}
                  <div className="flex-1 min-w-0 pl-2 sm:pl-3 md:pl-3.5 pr-1.5 sm:pr-2.5 py-1.5 sm:py-2 flex flex-col justify-center">
                    <h3 className="font-display font-black text-xs sm:text-[13px] md:text-[14px] text-gray-900 dark:text-white leading-[1.2] tracking-tight truncate group-hover:text-primary transition-colors">
                      {cat.name}
                    </h3>
                    <div className="flex items-center justify-between gap-1 mt-1">
                      <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 font-medium leading-none truncate">
                        {cat.dealsCount}
                      </p>
                      <span className="text-[10px] font-bold text-gray-400 group-hover:text-primary transition-colors pr-1 flex items-center">
                        <span className="material-symbols-outlined icon-14 sm:icon-16 text-[14px] sm:text-[16px] leading-none">chevron_right</span>
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

