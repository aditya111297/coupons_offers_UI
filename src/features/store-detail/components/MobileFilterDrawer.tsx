'use client';

import React, { useEffect } from 'react';
import { Store } from '@/shared/types';
import { ListingSort } from '@/shared/components/listing/ListingSortBar';

export interface MobileFilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  store: Store;
  minSavings: number;
  onMinSavingsChange: (val: number) => void;
  dealType: 'all' | 'coupons' | 'offers';
  onDealTypeChange: (val: 'all' | 'coupons' | 'offers') => void;
  discountType: 'all' | 'instant' | 'cashback' | 'free_shipping';
  onDiscountTypeChange: (val: 'all' | 'instant' | 'cashback' | 'free_shipping') => void;
  sort: ListingSort;
  onSortChange: (sort: ListingSort) => void;
  searchQuery: string;
  onSearchQueryChange: (q: string) => void;
  counts: {
    all: number;
    coupons: number;
    offers: number;
    instant: number;
    cashback: number;
    freeShipping: number;
  };
  matchingCouponsCount: number;
  onReset: () => void;
}

export default function MobileFilterDrawer({
  isOpen,
  onClose,
  store,
  minSavings,
  onMinSavingsChange,
  dealType,
  onDealTypeChange,
  discountType,
  onDiscountTypeChange,
  sort,
  onSortChange,
  searchQuery,
  onSearchQueryChange,
  counts,
  matchingCouponsCount,
  onReset,
}: MobileFilterDrawerProps) {
  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isFiltered = minSavings > 0 || dealType !== 'all' || discountType !== 'all' || searchQuery.trim().length > 0;
  const bestDiscount = store.maxCashback
    ? (store.maxCashback.toLowerCase().startsWith('up to') || store.maxCashback.toLowerCase().startsWith('upto')
        ? store.maxCashback
        : `Up to ${store.maxCashback}`)
    : 'Up to 55% OFF';

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over Bottom Sheet */}
      <div className="relative w-full max-h-[85vh] bg-white dark:bg-card-dark rounded-t-xl border-t dark:border-2 border-gray-200 dark:border-white/10 shadow-none flex flex-col z-10 overflow-hidden animate-in slide-in-from-bottom duration-300">
        {/* Top Handle Pill */}
        <div className="pt-3 pb-1 flex justify-center shrink-0">
          <div className="w-12 h-1.5 bg-gray-300 dark:bg-gray-600 rounded-full" />
        </div>

        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100 dark:border-white/10 shrink-0">
          <div className="flex items-center gap-2">
            <h2 className="font-display font-black text-lg text-gray-900 dark:text-white tracking-tight">
              Filters
            </h2>
            {isFiltered && (
              <span className="text-[11px] font-bold text-[#0066FF] dark:text-blue-400 bg-[#EBF3FF] dark:bg-blue-950/60 px-2 py-0.5 rounded-md">
                Active
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close filters"
          >
            <span className="material-symbols-outlined text-[18px] leading-none">close</span>
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5 hide-scrollbar">
          {/* 1. Search Filters Input (Inspired by reference Image 2) */}
          <div className="relative">
            <span className="material-symbols-outlined text-[18px] leading-none text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder="Search filters or deals..."
              className="w-full pl-9 pr-9 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 text-xs font-semibold text-gray-800 dark:text-gray-200 placeholder-gray-400 outline-none focus:border-[#0066FF] focus:bg-white dark:focus:bg-card-dark transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchQueryChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                <span className="material-symbols-outlined text-[16px] leading-none">close</span>
              </button>
            )}
          </div>

          {/* 2. Minimum Savings (Slider + Quick Pills) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-display font-black text-xs uppercase tracking-wider text-gray-800 dark:text-gray-200">
                Minimum Savings
              </span>
              <span className="text-[#0066FF] dark:text-blue-400 text-xs font-black bg-[#EBF3FF] dark:bg-blue-950/60 px-2 py-0.5 rounded-md">
                {minSavings > 0 ? `${minSavings}%+ OFF` : 'Any Discount'}
              </span>
            </div>

            {/* Quick Savings Chips */}
            <div className="grid grid-cols-5 gap-1.5">
              {[0, 10, 25, 50, 70].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => onMinSavingsChange(val)}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                    minSavings === val
                      ? 'bg-[#0066FF] text-white shadow-xs'
                      : 'bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/10'
                  }`}
                >
                  {val === 0 ? 'Any' : `${val}%+`}
                </button>
              ))}
            </div>

            {/* Range Slider */}
            <div className="relative pt-1 flex items-center">
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={minSavings}
                onChange={(e) => onMinSavingsChange(Number(e.target.value))}
                aria-label="Filter by minimum savings percentage"
                className="w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-[#0066FF] [--slider-empty:#E5E7EB] dark:[--slider-empty:#374151]"
                style={{
                  background: `linear-gradient(to right, #0066FF 0%, #0066FF ${minSavings}%, var(--slider-empty) ${minSavings}%, var(--slider-empty) 100%)`,
                }}
              />
            </div>
          </div>

          {/* 3. Deal Type */}
          <div className="pt-3 border-t border-gray-100 dark:border-white/10 space-y-2.5">
            <span className="font-display font-black text-xs uppercase tracking-wider text-gray-800 dark:text-gray-200 block">
              Deal Type
            </span>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => onDealTypeChange('all')}
                className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                  dealType === 'all'
                    ? 'border-[#0066FF] bg-[#EBF3FF]/60 dark:bg-blue-950/40 text-[#0066FF] dark:text-blue-300 shadow-2xs'
                    : 'border-gray-200 dark:border-white/10 bg-white dark:bg-card-dark text-gray-700 dark:text-gray-300'
                }`}
              >
                <span className="text-xs font-bold">All Deals</span>
                <span className="text-[11px] font-medium text-gray-400 mt-1">{counts.all} active</span>
              </button>

              <button
                type="button"
                onClick={() => onDealTypeChange('coupons')}
                className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                  dealType === 'coupons'
                    ? 'border-[#0066FF] bg-[#EBF3FF]/60 dark:bg-blue-950/40 text-[#0066FF] dark:text-blue-300 shadow-2xs'
                    : 'border-gray-200 dark:border-white/10 bg-white dark:bg-card-dark text-gray-700 dark:text-gray-300'
                }`}
              >
                <span className="text-xs font-bold">Coupons</span>
                <span className="text-[11px] font-medium text-gray-400 mt-1">{counts.coupons} active</span>
              </button>

              <button
                type="button"
                onClick={() => onDealTypeChange('offers')}
                className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                  dealType === 'offers'
                    ? 'border-[#0066FF] bg-[#EBF3FF]/60 dark:bg-blue-950/40 text-[#0066FF] dark:text-blue-300 shadow-2xs'
                    : 'border-gray-200 dark:border-white/10 bg-white dark:bg-card-dark text-gray-700 dark:text-gray-300'
                }`}
              >
                <span className="text-xs font-bold">Offers</span>
                <span className="text-[11px] font-medium text-gray-400 mt-1">{counts.offers} active</span>
              </button>
            </div>
          </div>

          {/* 4. Discount Type */}
          <div className="pt-3 border-t border-gray-100 dark:border-white/10 space-y-2.5">
            <span className="font-display font-black text-xs uppercase tracking-wider text-gray-800 dark:text-gray-200 block">
              Discount Type
            </span>

            <div className="grid grid-cols-2 gap-2">
              {[
                { key: 'all', label: 'All Discounts', count: counts.all },
                { key: 'instant', label: 'Instant Discount', count: counts.instant },
                { key: 'cashback', label: 'Cashback', count: counts.cashback },
                { key: 'free_shipping', label: 'Free Shipping', count: counts.freeShipping },
              ].map((item) => {
                const isSelected = discountType === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() =>
                      onDiscountTypeChange(
                        isSelected && item.key !== 'all' ? 'all' : (item.key as any)
                      )
                    }
                    className={`p-2.5 rounded-xl border text-left transition-all flex items-center justify-between ${
                      isSelected
                        ? 'border-[#0066FF] bg-[#EBF3FF]/60 dark:bg-blue-950/40 text-[#0066FF] dark:text-blue-300'
                        : 'border-gray-200 dark:border-white/10 bg-white dark:bg-card-dark text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <span className="text-xs font-bold">{item.label}</span>
                    <span className="text-[10px] font-bold text-gray-400 ml-1">({item.count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5. Sort By */}
          <div className="pt-3 border-t border-gray-100 dark:border-white/10 space-y-2.5">
            <span className="font-display font-black text-xs uppercase tracking-wider text-gray-800 dark:text-gray-200 block">
              Sort By
            </span>

            <div className="grid grid-cols-2 gap-2">
              {[
                { key: 'newest', label: 'Newest First' },
                { key: 'popularity', label: 'Popularity' },
                { key: 'ending-soon', label: 'Ending Soon' },
                { key: 'discount', label: 'Highest Discount %' },
              ].map((item) => {
                const isSelected = sort === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => onSortChange(item.key as ListingSort)}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all text-center ${
                      isSelected
                        ? 'border-[#0066FF] bg-[#0066FF] text-white shadow-2xs'
                        : 'border-gray-200 dark:border-white/10 bg-white dark:bg-card-dark text-gray-700 dark:text-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 6. Coupons Info / About Store (Inspired by Image 2) */}
          <div className="pt-3 border-t border-gray-100 dark:border-white/10">
            <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-3.5 border border-gray-100 dark:border-white/10 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-gray-700 dark:text-gray-300">
                  Coupons Info
                </span>
                <span className="text-[11px] font-bold text-[#10B981] dark:text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                  Verified Today
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1">
                <div className="bg-white dark:bg-card-dark p-2 rounded-xl text-center border border-gray-100 dark:border-white/5">
                  <span className="block text-[10px] text-gray-400 font-medium">Verified</span>
                  <span className="text-xs font-black text-[#0066FF] dark:text-blue-400">{counts.coupons} Deals</span>
                </div>
                <div className="bg-white dark:bg-card-dark p-2 rounded-xl text-center border border-gray-100 dark:border-white/5">
                  <span className="block text-[10px] text-gray-400 font-medium">Success Rate</span>
                  <span className="text-xs font-black text-[#10B981] dark:text-emerald-400">98.3%</span>
                </div>
                <div className="bg-white dark:bg-card-dark p-2 rounded-xl text-center border border-gray-100 dark:border-white/5">
                  <span className="block text-[10px] text-gray-400 font-medium">Max Savings</span>
                  <span className="text-xs font-black text-[#E11D48] dark:text-rose-400">{bestDiscount}</span>
                </div>
              </div>

              {store.url && (
                <a
                  href={store.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white dark:bg-card-dark border border-gray-200 dark:border-white/10 text-xs font-bold text-[#0066FF] dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-colors"
                >
                  <span>Visit Official {store.name}</span>
                  <span className="material-symbols-outlined text-[13px] leading-none">open_in_new</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Sticky Action Footer */}
        <div className="p-4 bg-white/95 dark:bg-card-dark/95 border-t border-gray-100 dark:border-white/10 flex items-center gap-3 shrink-0 shadow-lg">
          <button
            type="button"
            onClick={onReset}
            className="py-2.5 px-4 rounded-xl border border-gray-200 dark:border-gray-700 text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 px-4 rounded-xl bg-[#0066FF] hover:bg-blue-700 text-white font-bold text-xs sm:text-sm text-center shadow-md transition-colors cursor-pointer"
          >
            Apply Filters ({matchingCouponsCount} {matchingCouponsCount === 1 ? 'Offer' : 'Offers'})
          </button>
        </div>
      </div>
    </div>
  );
}
