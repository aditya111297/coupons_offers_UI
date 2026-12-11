'use client';

import React from 'react';

export type ListingTab = 'all' | 'coupons' | 'offers';
export type ListingSort = 'newest' | 'popularity' | 'ending-soon' | 'discount';

interface ListingSortBarProps {
  tab: ListingTab;
  onTabChange: (tab: ListingTab) => void;
  counts: { all: number; coupons: number; offers: number };
  sort: ListingSort;
  onSortChange: (sort: ListingSort) => void;
  hideMobileStickyBar?: boolean;
  hideMobileSort?: boolean;
}

const TABS: { key: ListingTab; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'coupons', label: 'Coupons' },
  { key: 'offers', label: 'Offers' },
];

const SORT_OPTIONS: { key: ListingSort; label: string }[] = [
  { key: 'newest', label: 'Newest First' },
  { key: 'popularity', label: 'Popularity' },
  { key: 'ending-soon', label: 'Ending Soon' },
  { key: 'discount', label: 'Discount %' },
];

function SortSelect({
  sort,
  onSortChange,
  className = '',
}: Pick<ListingSortBarProps, 'sort' | 'onSortChange'> & { className?: string }) {
  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value as ListingSort)}
        aria-label="Sort offers"
        className="appearance-none pl-3.5 pr-8 py-2 rounded-xl border border-gray-100 dark:border-white/10 bg-white dark:bg-card-dark text-xs font-bold text-gray-700 dark:text-gray-200 outline-none focus:border-[#0066FF] shadow-none cursor-pointer hover:border-gray-200 dark:hover:border-white/20 transition-colors"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.key} value={opt.key} className="bg-white dark:bg-card-dark text-gray-900 dark:text-white">
            Sort: {opt.label}
          </option>
        ))}
      </select>
      <span className="material-symbols-outlined text-[16px] leading-none text-gray-400 absolute right-2.5 pointer-events-none">
        expand_more
      </span>
    </div>
  );
}

function TabGroup({
  tab,
  onTabChange,
  counts,
  fullWidth = false,
}: Pick<ListingSortBarProps, 'tab' | 'onTabChange' | 'counts'> & { fullWidth?: boolean }) {
  return (
    <div className={`flex gap-2 items-center ${fullWidth ? 'w-full' : ''}`}>
      {TABS.map(({ key, label }) => {
        const isActive = tab === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onTabChange(key)}
            className={`${fullWidth ? 'flex-1' : ''} px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
              isActive
                ? 'bg-white dark:bg-card-dark text-[#0066FF] border border-[#0066FF] shadow-none'
                : 'bg-gray-100/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 hover:bg-gray-200/60 dark:hover:bg-gray-700/60 border border-transparent'
            }`}
          >
            <span>{label}</span>
            <span
              className={`text-[11px] font-black px-2 py-0.5 rounded-md transition-colors ${
                isActive
                  ? 'bg-[#0066FF] text-white'
                  : 'bg-gray-200/80 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
              }`}
            >
              {counts[key]}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function ListingSortBar({
  tab,
  onTabChange,
  counts,
  sort,
  onSortChange,
  hideMobileStickyBar = false,
  hideMobileSort = false,
}: ListingSortBarProps) {
  return (
    <>
      {/* Desktop / tablet: sticky top bar with tabs + sort together */}
      <div className="hidden md:flex sticky top-24 z-20 bg-white/95 dark:bg-card-dark/95 backdrop-blur border border-gray-100 dark:border-white/10 rounded-xl p-2 items-center justify-between gap-3 shadow-none">
        <TabGroup tab={tab} onTabChange={onTabChange} counts={counts} />
        <SortSelect sort={sort} onSortChange={onSortChange} />
      </div>

      {/* Mobile: sort control sits inline above the list (not sticky) */}
      {!hideMobileSort && (
        <div className="md:hidden flex justify-end">
          <SortSelect sort={sort} onSortChange={onSortChange} />
        </div>
      )}

      {/* Mobile: All/Coupons/Offers pinned to the bottom of the screen for thumb reach */}
      {!hideMobileStickyBar && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-card-dark/95 backdrop-blur border-t border-gray-100 dark:border-white/10 shadow-none px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          <TabGroup tab={tab} onTabChange={onTabChange} counts={counts} fullWidth />
        </div>
      )}
    </>
  );
}
