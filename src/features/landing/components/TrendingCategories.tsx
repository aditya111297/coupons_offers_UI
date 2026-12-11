'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { localeHref } from '@/shared/lib/locale';
import { getCountryId } from '@/shared/lib/countryId';
import { getLandingAll } from '@/features/landing/lib/landingApi';
import { fetchWithRetry } from '@/shared/lib/api';

interface CategoryItem {
  icon: string;
  label: string;
  deals: string;
  slug: string;
  bg: string;
  borderColor: string;
  darkBg: string;
  darkBorder: string;
  iconBg: string;
}

const TICKET_PATH =
  'M 4,0 L 296,0 A 4 4 0 0 1 300 4 L 300,5 A 5 5 0 0 0 300 15 L 300,20 A 5 5 0 0 0 300 30 L 300,35 A 5 5 0 0 0 300 45 L 300,50 A 5 5 0 0 0 300 60 L 300,65 A 5 5 0 0 0 300 75 L 300,76 A 4 4 0 0 1 296,80 L 4,80 A 4 4 0 0 1 0,76 L 0,75 A 5 5 0 0 0 0,65 L 0,60 A 5 5 0 0 0 0,50 L 0,45 A 5 5 0 0 0 0,35 L 0,30 A 5 5 0 0 0 0,20 L 0,15 A 5 5 0 0 0 0,5 L 0,4 A 4 4 0 0 1 4,0 Z';

const CATEGORY_PALETTES = [
  { bg: '#F0F8FF', borderColor: '#BAE0FD', darkBg: '#212121', darkBorder: '#2B4A78', iconBg: '#0084FF' },
  { bg: '#F7F2FE', borderColor: '#E5D2FA', darkBg: '#212121', darkBorder: '#4E367C', iconBg: '#7C3AED' },
  { bg: '#F0F8FF', borderColor: '#BAE0FD', darkBg: '#212121', darkBorder: '#2B4A78', iconBg: '#0080FF' },
  { bg: '#EFFCFA', borderColor: '#B2F0E7', darkBg: '#212121', darkBorder: '#245C5A', iconBg: '#00BDCE' },
  { bg: '#FFF8F0', borderColor: '#FFE2C8', darkBg: '#212121', darkBorder: '#693E1F', iconBg: '#FF7A00' },
  { bg: '#F0F7FF', borderColor: '#C8E1FF', darkBg: '#212121', darkBorder: '#274773', iconBg: '#0062FF' },
  { bg: '#F0FDF4', borderColor: '#BBF7D0', darkBg: '#212121', darkBorder: '#235D38', iconBg: '#00A84E' },
  { bg: '#FFF0F6', borderColor: '#FFD1E6', darkBg: '#212121', darkBorder: '#6E2D52', iconBg: '#E91E63' },
  { bg: '#FFF0F3', borderColor: '#FFD0DA', darkBg: '#212121', darkBorder: '#722A3C', iconBg: '#FF2D55' },
  { bg: '#F3F0FF', borderColor: '#D6CBFF', darkBg: '#212121', darkBorder: '#483980', iconBg: '#5C4CE5' },
  { bg: '#FFF8EE', borderColor: '#FFE4C4', darkBg: '#212121', darkBorder: '#6C3C1E', iconBg: '#FF3D00' },
  { bg: '#F0F8FF', borderColor: '#BAE0FD', darkBg: '#212121', darkBorder: '#2B4A78', iconBg: '#0088FF' },
  { bg: '#F8F2FF', borderColor: '#E5D2FA', darkBg: '#212121', darkBorder: '#4E367C', iconBg: '#8736F5' },
  { bg: '#F1F5F9', borderColor: '#CBD5E1', darkBg: '#212121', darkBorder: '#40526B', iconBg: '#2B3B4C' },
  { bg: '#F0FDF4', borderColor: '#BBF7D0', darkBg: '#212121', darkBorder: '#235D38', iconBg: '#00A84E' },
];

interface TrendingCategoriesProps {
  country?: string;
}

export const TrendingCategories: React.FC<TrendingCategoriesProps> = ({ country: propCountry }) => {
  const pathname = usePathname();
  const country = propCountry || (pathname ? pathname.split('/')[1] : '') || 'in';
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setCategories([]);
    const fetchCategories = async () => {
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
          const mapped: CategoryItem[] = rawItems
            .filter((it: any) => it.status !== 0 && it.is_active !== false)
            .map((it: any, idx: number) => {
              const rawIconBg = it.iconBg || it.icon_bg || it.badge_color;
              const matchedPalette =
                (rawIconBg &&
                  CATEGORY_PALETTES.find(
                    (p) => p.iconBg.toLowerCase() === String(rawIconBg).toLowerCase()
                  )) ||
                CATEGORY_PALETTES[idx % CATEGORY_PALETTES.length];
              const isHardcodedDefaultStub =
                !it.bg ||
                (String(it.bg).toUpperCase() === '#F0F8FF' &&
                  (!it.borderColor || String(it.borderColor).toUpperCase() === '#BAE0FD'));

              const label = it.label || it.name || it.title || 'Category';
              const deals = it.deals || it.dealsCount || (it.deals_count ? `${it.deals_count} Active Deals` : 'Active Deals');
              const slug = it.slug || it.code || 'all';
              const icon = it.icon || 'category';
              const iconBg = rawIconBg || matchedPalette.iconBg;
              const bg = isHardcodedDefaultStub ? matchedPalette.bg : it.bg;
              const borderColor = isHardcodedDefaultStub
                ? matchedPalette.borderColor
                : it.borderColor || it.border_color || matchedPalette.borderColor;
              const darkBg = '#212121';
              const darkBorder = isHardcodedDefaultStub
                ? matchedPalette.darkBorder
                : it.darkBorder || it.dark_border || matchedPalette.darkBorder;

              return {
                icon,
                label,
                deals,
                slug,
                bg,
                borderColor,
                darkBg,
                darkBorder,
                iconBg,
              };
            });

          setCategories(mapped);
        }
      } catch {
        // Keep empty when backend request fails
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchCategories();
    return () => {
      isMounted = false;
    };
  }, [country]);

  return (
    <section id="categories" className="landing-section relative scroll-mt-24">
      <div className="w-full px-3.5 py-4 sm:px-5 sm:py-6 md:px-7 md:py-7 bg-white dark:bg-card-dark rounded-xl overflow-hidden shadow-none border border-gray-100 dark:border-white/10 relative">
        {/* Section Header */}
        <div className="flex justify-between items-center mb-6 relative z-10">
          <h2 className="font-display font-black text-2xl md:text-3xl text-gray-900 dark:text-white flex items-center gap-2">
            Trending{' '}
            <span className="text-[#0066FF] underline decoration-[#0066FF] decoration-4 underline-offset-4">
              Categories
            </span>
          </h2>
          {/* Desktop View All Categories Button */}
          <Link
            href={localeHref(country, '/categories')}
            className="hidden sm:inline-flex items-center justify-center bg-[#0066FF] hover:bg-blue-600 text-white font-bold text-xs md:text-sm px-5 md:px-6 py-2.5 rounded-xl transition-all shadow-none shrink-0 cursor-pointer"
          >
            View All Categories
          </Link>
        </div>

        {/* 4-Column Ticket Grid: 2 cols on mobile, 3 on tablet, 4 on desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3.5 md:gap-4">
          {loading && categories.length === 0
            ? [1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <div
                  key={n}
                  className="h-[76px] sm:h-[80px] rounded-lg bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 animate-pulse"
                />
              ))
            : categories.length === 0
            ? (
              <div className="col-span-full py-10 text-center text-sm text-gray-500 dark:text-gray-400">
                No trending categories available right now.
              </div>
              )
            : categories.map((cat, idx) => (
            <Link
              key={idx}
              href={localeHref(country, `/categories/${cat.slug}`)}
              className="relative h-[76px] sm:h-[80px] w-full flex items-center group transition-all duration-300 hover:-translate-y-1 shadow-none hover:shadow-none dark:shadow-none dark:hover:shadow-none cursor-pointer rounded-lg"
              style={
                {
                  '--ticket-bg': cat.bg,
                  '--ticket-border': cat.borderColor,
                  '--ticket-dark-bg': '#212121',
                  '--ticket-dark-border': cat.darkBorder,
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
                <div className="w-[54px] sm:w-[64px] md:w-[72px] shrink-0 h-full flex items-center justify-center">
                  <div
                    className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-xl flex items-center justify-center text-white shrink-0 shadow-none dark:shadow-none transition-transform duration-300 group-hover:scale-105 overflow-hidden p-1 sm:p-1.5"
                    style={{ backgroundColor: cat.iconBg }}
                  >
                    {cat.icon && (cat.icon.includes('/') || cat.icon.includes('.')) ? (
                      <img
                        src={cat.icon}
                        alt={cat.label}
                        className="w-5 h-5 sm:w-6 sm:h-6 object-contain select-none"
                      />
                    ) : (
                      <span className="material-symbols-outlined icon-20 sm:icon-22 md:icon-24 leading-none select-none">
                        {cat.icon}
                      </span>
                    )}
                  </div>
                </div>

                {/* Vertical Dashed Perforation Line */}
                <div className="h-full w-0 border-r border-dashed shrink-0 border-[var(--ticket-border)] dark:border-[var(--ticket-dark-border)]" />

                {/* Right Category Details */}
                <div className="flex-1 min-w-0 pl-2 sm:pl-3 md:pl-3.5 pr-1.5 sm:pr-3 py-1.5 sm:py-2 flex flex-col justify-center">
                  <h3 className="font-display font-black text-xs sm:text-[13px] md:text-[15px] text-gray-900 dark:text-white leading-[1.2] tracking-tight truncate sm:whitespace-pre-line sm:line-clamp-2">
                    {cat.label}
                  </h3>
                  <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 font-medium mt-0.5 sm:mt-1 leading-none truncate">
                    {cat.deals}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile View All Categories Button at the bottom */}
        <div className="flex sm:hidden justify-center mt-4 relative z-10">
          <Link
            href={localeHref(country, '/categories')}
            className="w-full bg-[#0066FF] hover:bg-blue-600 text-white font-bold text-xs py-2.5 px-6 rounded-xl transition-all shadow-none text-center cursor-pointer active:scale-95"
          >
            View All Categories
          </Link>
        </div>
      </div>
    </section>
  );
};

