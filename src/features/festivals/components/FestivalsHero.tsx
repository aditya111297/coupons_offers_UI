'use client';

import React from 'react';
import Link from 'next/link';
import { localeHref } from '@/shared/lib/locale';

interface FestivalsHeroProps {
  country?: string;
  totalFestivals?: number;
}

export default function FestivalsHero({ country = 'in', totalFestivals = 8 }: FestivalsHeroProps) {
  return (
    <div className="relative overflow-hidden bg-white dark:bg-card-dark border dark:border-2 border-gray-100 dark:border-white/10 rounded-xl p-5 md:px-7 md:py-6 shadow-xs mb-5 lg:mb-6">
      <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          {/* Title with accent */}
          <h1 className="font-display font-black text-2xl md:text-3xl tracking-tight leading-tight mb-1 text-gray-900 dark:text-white">
            <span className="text-[#0066FF]">{totalFestivals}+</span>
            <span> Major Festival &amp; Seasonal Sales</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xs md:text-sm text-gray-600 dark:text-gray-300 font-medium max-w-xl">
            Hand-verified festive coupon codes, early bird flash discounts, and bank card bonuses across top retail events.
          </p>
        </div>

        {/* Feature Badges matching modern design system */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* Live Sales Badge */}
          <div className="inline-flex items-center gap-1.5 bg-[#EBF3FF] dark:bg-blue-950/50 border border-[#D0E2FF] dark:border-blue-900/60 text-[#0066FF] dark:text-blue-400 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-2xs">
            <span className="material-symbols-outlined text-[13px] leading-none shrink-0">celebration</span>
            <span>{totalFestivals}+ Live Events</span>
          </div>

          {/* Deals Badge */}
          <div className="inline-flex items-center gap-1.5 bg-[#FFF4ED] dark:bg-orange-950/50 border border-[#FFD8C2] dark:border-orange-900/60 text-[#FF5500] dark:text-orange-400 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-2xs">
            <span className="material-symbols-outlined text-[13px] leading-none shrink-0">local_offer</span>
            <span>25,000+ Deals</span>
          </div>

          {/* Max Discount Badge */}
          <div className="inline-flex items-center gap-1.5 bg-[#ECFDF5] dark:bg-emerald-950/50 border border-[#A7F3D0] dark:border-emerald-900/60 text-[#10B981] dark:text-emerald-400 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-2xs">
            <span className="material-symbols-outlined text-[13px] leading-none shrink-0">percent</span>
            <span>Up to 80% OFF</span>
          </div>
        </div>
      </div>
    </div>
  );
}
