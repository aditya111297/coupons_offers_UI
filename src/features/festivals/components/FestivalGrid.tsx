'use client';

import React, { useState } from 'react';
import FestivalCard from './FestivalCard';

import { Festival } from '@/shared/types';

interface FestivalGridProps {
  country: string;
  festivals?: Festival[];
  loading?: boolean;
}

const INITIAL_VISIBLE_COUNT = 6;

export default function FestivalGrid({ country, festivals: propFestivals, loading }: FestivalGridProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const festivals = propFestivals ?? [];

  const displayedFestivals = isExpanded ? festivals : festivals.slice(0, INITIAL_VISIBLE_COUNT);

  const handleToggleExpand = () => {
    if (isExpanded) {
      setIsExpanded(false);
      const el = document.getElementById('festival-directory');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      setIsExpanded(true);
    }
  };

  return (
    <section id="festival-directory" className="space-y-6">
      {/* ─── Header Matching Reference Image Exactly ─── */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-black text-2xl md:text-3xl lg:text-[34px] text-gray-900 dark:text-white tracking-tight leading-tight">
            Upcoming &amp; Ongoing <span className="text-[#FF5500]">Sales</span>
          </h2>
          {/* Accent capsule line and dot indicator */}
          <div className="flex items-center gap-1.5 mt-2">
            <div className="w-8 h-1 rounded-full bg-[#FF5500]" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#FF5500]" />
          </div>
        </div>

        {/* Right Event Count Pill */}
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-orange-200/90 dark:border-orange-900/60 bg-orange-50/50 dark:bg-orange-950/30 text-gray-800 dark:text-gray-200 font-bold text-xs select-none shrink-0">
          <span className="material-symbols-outlined text-[#FF5500] text-[13px] leading-none">
            calendar_today
          </span>
          <span>{festivals.length} events</span>
        </div>
      </div>

      {/* ─── 2-Column Responsive Festival Ticket Grid ─── */}
      {loading && festivals.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-48 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 animate-pulse" />
          ))}
        </div>
      ) : displayedFestivals.length > 0 ? (
        <div id="festival-grid" className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {displayedFestivals.map((festival) => (
            <FestivalCard key={festival.id} festival={festival} country={country} />
          ))}
        </div>
      ) : (
        <div className="py-12 text-center text-sm text-gray-500 dark:text-gray-400">
          No active festival sales found.
        </div>
      )}

      {/* ─── See More / See Less Toggle Button (for >6 events) ─── */}
      {festivals.length > INITIAL_VISIBLE_COUNT && (
        <div className="mt-6 pt-2 flex items-center justify-center">
          <button
            type="button"
            onClick={handleToggleExpand}
            className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-white dark:bg-card-dark text-[#FF5500] dark:text-orange-400 border border-orange-200/80 dark:border-orange-900/50 hover:bg-orange-50 dark:hover:bg-orange-950/40 hover:border-[#FF5500] shadow-none hover:shadow-none transition-all cursor-pointer select-none"
          >
            <span>{isExpanded ? 'See Less' : 'See More'}</span>
            <span
              className={`material-symbols-outlined text-[16px] leading-none transition-transform duration-200 ${
                isExpanded ? 'rotate-180' : 'group-hover:translate-y-0.5'
              }`}
            >
              keyboard_arrow_down
            </span>
          </button>
        </div>
      )}
    </section>
  );
}
