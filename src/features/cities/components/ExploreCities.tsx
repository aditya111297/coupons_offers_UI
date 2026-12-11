'use client';

import React from 'react';
import { slugify } from '@/shared/lib/slugify';
import { localeHref } from '@/shared/lib/locale';

interface ExploreCitiesProps {
  country: string;
  exploreCities?: any[];
}

interface RegionalTheme {
  bgStart: string;
  bgEnd: string;
  borderColor: string;
  iconBg: string;
  iconColor: string;
}

const REGIONAL_THEMES: Record<string, RegionalTheme> = {
  ahmedabad: { bgStart: '#F0F7FF', bgEnd: '#E6F0FA', borderColor: '#BFDBFE', iconBg: 'bg-blue-50 dark:bg-blue-950/50', iconColor: 'text-[#0066FF] dark:text-blue-400' },
  rajkot: { bgStart: '#FFF5F8', bgEnd: '#FDF2F8', borderColor: '#FBCFE8', iconBg: 'bg-pink-50 dark:bg-pink-950/50', iconColor: 'text-pink-600 dark:text-pink-400' },
  surat: { bgStart: '#F0FDF4', bgEnd: '#E6FBF0', borderColor: '#A7F3D0', iconBg: 'bg-emerald-50 dark:bg-emerald-950/50', iconColor: 'text-emerald-600 dark:text-emerald-400' },
  bhopal: { bgStart: '#FFF7ED', bgEnd: '#FFEDD5', borderColor: '#FED7AA', iconBg: 'bg-orange-50 dark:bg-orange-950/50', iconColor: 'text-orange-600 dark:text-orange-400' },
  chandigarh: { bgStart: '#FFF1F2', bgEnd: '#FFE4E6', borderColor: '#FECDD3', iconBg: 'bg-rose-50 dark:bg-rose-950/50', iconColor: 'text-rose-600 dark:text-rose-400' },
  indore: { bgStart: '#FAF5FF', bgEnd: '#F3E8FF', borderColor: '#E9D5FF', iconBg: 'bg-purple-50 dark:bg-purple-950/50', iconColor: 'text-purple-600 dark:text-purple-400' },
  jaipur: { bgStart: '#F0F9FF', bgEnd: '#E0F2FE', borderColor: '#BAE6FD', iconBg: 'bg-sky-50 dark:bg-sky-950/50', iconColor: 'text-sky-600 dark:text-sky-400' },
  kanpur: { bgStart: '#FFFBEB', bgEnd: '#FEF3C7', borderColor: '#FDE68A', iconBg: 'bg-amber-50 dark:bg-amber-950/50', iconColor: 'text-amber-600 dark:text-amber-400' },
};

const DEFAULT_THEME: RegionalTheme = {
  bgStart: '#F8FAFC',
  bgEnd: '#F1F5F9',
  borderColor: '#E2E8F0',
  iconBg: 'bg-blue-50 dark:bg-blue-950/50',
  iconColor: 'text-[#0066FF] dark:text-blue-400',
};

export default function ExploreCities({ country, exploreCities }: ExploreCitiesProps) {
  const EXPLORE_CITIES =
    exploreCities && exploreCities.length > 0
      ? exploreCities.slice(0, 8).map((c: any) => ({
          name: c.name || 'City',
          state: c.state || 'Special Offers',
          storesCount: Number(c.active_offer_count || 0),
          icon: c.icon || 'location_city',
        }))
      : [];

  if (EXPLORE_CITIES.length === 0) return null;

  return (
    <section
      id="explore-cities"
      className="bg-white dark:bg-card-dark rounded-xl border dark:border-2 border-gray-100 dark:border-white/10 p-3.5 sm:p-5 md:p-6 lg:p-7 shadow-none relative overflow-hidden"
    >
      <div className="relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px] leading-none">explore</span>
            </div>
            <div>
              <h2 className="font-display font-black text-xl sm:text-2xl text-gray-900 dark:text-white tracking-tight leading-tight">
                Explore Regional Offers
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                Browse verified discounts in burgeoning commercial hubs
              </p>
            </div>
          </div>
          <span className="text-[11px] font-extrabold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60 border border-purple-200/60 dark:border-purple-900/40 px-2.5 py-0.5 rounded-full uppercase tracking-wider self-start sm:self-auto">
            Regional Hubs
          </span>
        </div>

        {/* 4-Column Responsive Grid: 2 cols on mobile, 3 on tablet, 4 on desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3.5 md:gap-4">
          {EXPLORE_CITIES.map((city, idx) => {
            const key = city.name.toLowerCase().trim();
            const theme = REGIONAL_THEMES[key] || DEFAULT_THEME;

            return (
              <a
                key={idx}
                href={localeHref(country, '/cities')}
                className="group relative p-3 sm:p-4 rounded-xl border dark:border-2 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 shadow-none hover:shadow-none cursor-pointer select-none bg-[var(--card-bg)] dark:!bg-[#212121]"
                style={{
                  ['--card-bg' as any]: `linear-gradient(180deg, ${theme.bgStart} 0%, ${theme.bgEnd} 100%)`,
                  borderColor: theme.borderColor,
                }}
              >
                {/* Squircle Icon */}
                <div className={`w-11 h-11 sm:w-12 sm:h-12 md:w-13 md:h-13 rounded-xl ${theme.iconBg} flex items-center justify-center mb-2 sm:mb-3 group-hover:scale-105 transition-transform duration-200 border border-black/5 dark:border-white/10 shadow-none`}>
                  <span className={`material-symbols-outlined text-[20px] sm:text-[22px] leading-none ${theme.iconColor}`}>
                    {city.icon || 'location_city'}
                  </span>
                </div>

                {/* City Name */}
                <h3 className="font-display font-black text-xs sm:text-sm text-gray-900 dark:text-white group-hover:text-primary transition-colors truncate max-w-full">
                  {city.name}
                </h3>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
