'use client';

import React from 'react';
import Link from 'next/link';
import { localeHref } from '@/shared/lib/locale';

interface StoresHeroProps {
  country?: string;
  totalStores: number;
}

export default function StoresHero({ country = 'in', totalStores }: StoresHeroProps) {
  return (
    <div className="relative overflow-hidden bg-white dark:bg-card-dark border dark:border-2 border-gray-100 dark:border-white/10 rounded-xl p-5 md:px-7 md:py-6 shadow-xs mb-6">
      <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          {/* Title: 10+ in blue, Partner Stores in dark text */}
          <h1 className="font-display font-black text-2xl md:text-3xl tracking-tight leading-tight mb-1">
            <span className="text-[#0066FF]">10+</span>
            <span className="text-gray-900 dark:text-white"> Partner Stores</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xs md:text-sm text-gray-600 dark:text-gray-300 font-medium">
            Verified coupons and cashback offers from the retailers you shop at every day.
          </p>
        </div>

        {/* Feature Badges matching reference design */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* 10+ Stores Badge */}
          <div className="inline-flex items-center gap-1.5 bg-[#EBF3FF] dark:bg-blue-950/50 border border-[#D0E2FF] dark:border-blue-900/60 text-[#0066FF] dark:text-blue-400 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-2xs">
            <span className="material-symbols-outlined text-[13px] leading-none shrink-0">storefront</span>
            <span>10+ Stores</span>
          </div>

          {/* 1,200+ Coupons Badge */}
          <div className="inline-flex items-center gap-1.5 bg-[#FFF4ED] dark:bg-orange-950/50 border border-[#FFD8C2] dark:border-orange-900/60 text-[#FF5500] dark:text-orange-400 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-2xs">
            <span className="material-symbols-outlined text-[13px] leading-none shrink-0">local_offer</span>
            <span>1,200+ Coupons</span>
          </div>

          {/* 100% Verified Badge */}
          <div className="inline-flex items-center gap-1.5 bg-[#ECFDF5] dark:bg-emerald-950/50 border border-[#A7F3D0] dark:border-emerald-900/60 text-[#10B981] dark:text-emerald-400 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-2xs">
            <span className="material-symbols-outlined text-[13px] leading-none shrink-0">verified</span>
            <span>100% Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
}
