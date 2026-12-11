'use client';

import React from 'react';
import { ListingTab } from '@/shared/components/listing/ListingSortBar';

export interface TagOption {
  key: string;
  label: string;
}

export interface MobileFilterBarProps {
  tab: ListingTab;
  onTabChange: (tab: ListingTab) => void;
  counts: { all: number; coupons: number; offers: number };
  onOpenFilterDrawer: () => void;
  activeFiltersCount: number;
  availableTags: TagOption[];
  selectedTag: string;
  onSelectTag: (tag: string) => void;
}

export default function MobileFilterBar({
  tab,
  onTabChange,
  counts,
  onOpenFilterDrawer,
  activeFiltersCount,
  availableTags,
  selectedTag,
  onSelectTag,
}: MobileFilterBarProps) {
  return (
    <div className="lg:hidden space-y-3 mb-5">
      {/* ─── Row 1: Segmented Pill Tab Bar + Circular Blue Filter Trigger (Inspired by Reference Image 1) ─── */}
      <div className="flex items-center justify-between gap-3">
        {/* Segmented Pill Tabs */}
        <div className="flex-1 bg-gray-100/90 dark:bg-card-dark p-1 rounded-xl border border-gray-200/60 dark:border-white/10 flex items-center shadow-2xs">
          {/* All Tab */}
          <button
            type="button"
            onClick={() => onTabChange('all')}
            className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              tab === 'all'
                ? 'bg-white dark:bg-card-dark text-[#0066FF] dark:text-blue-400 shadow-xs border border-gray-100/80 dark:border-white/10'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <span>All</span>
            <span
              className={`text-[11px] font-black ${
                tab === 'all' ? 'text-[#0066FF] dark:text-blue-400' : 'text-gray-400'
              }`}
            >
              ({counts.all})
            </span>
          </button>

          {/* Offers Tab */}
          <button
            type="button"
            onClick={() => onTabChange('offers')}
            className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              tab === 'offers'
                ? 'bg-white dark:bg-card-dark text-[#0066FF] dark:text-blue-400 shadow-xs border border-gray-100/80 dark:border-white/10'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <span>Offers</span>
            <span
              className={`text-[11px] font-black ${
                tab === 'offers' ? 'text-[#0066FF] dark:text-blue-400' : 'text-gray-400'
              }`}
            >
              ({counts.offers})
            </span>
          </button>

          {/* Coupons Tab */}
          <button
            type="button"
            onClick={() => onTabChange('coupons')}
            className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              tab === 'coupons'
                ? 'bg-white dark:bg-card-dark text-[#0066FF] dark:text-blue-400 shadow-xs border border-gray-100/80 dark:border-white/10'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <span>Coupons</span>
            <span
              className={`text-[11px] font-black ${
                tab === 'coupons' ? 'text-[#0066FF] dark:text-blue-400' : 'text-gray-400'
              }`}
            >
              ({counts.coupons})
            </span>
          </button>
        </div>

        {/* Blue Filter Button (Standardized to rounded-xl) */}
        <button
          type="button"
          onClick={onOpenFilterDrawer}
          className="relative w-11 h-11 rounded-xl bg-[#0066FF] hover:bg-blue-700 active:scale-95 text-white flex items-center justify-center shadow-none transition-all shrink-0 cursor-pointer"
          aria-label="Open filter options"
        >
          <span className="material-symbols-outlined text-[21px] leading-none">tune</span>
          {activeFiltersCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-lg bg-rose-500 text-white text-[10px] font-black border-2 border-white dark:border-gray-900 flex items-center justify-center shadow-none">
              {activeFiltersCount}
            </span>
          )}
        </button>
      </div>

      {/* ─── Row 2: Sort By Tags Horizontal Scroll Bar (Inspired by Reference Image 1) ─── */}
      {availableTags.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar py-1 -mx-1 px-1">
          <span className="text-xs font-bold text-gray-500 dark:text-gray-400 whitespace-nowrap shrink-0">
            Sort By Tags:
          </span>

          {availableTags.map((t) => {
            const isActive = selectedTag === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => onSelectTag(t.key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#0066FF] text-white shadow-xs'
                    : 'bg-gray-100/90 dark:bg-card-dark text-gray-700 dark:text-gray-300 hover:bg-gray-200/80 dark:hover:bg-white/10 border border-gray-200/60 dark:border-white/10'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
