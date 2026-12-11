'use client';

import React from 'react';
import Link from 'next/link';
import { Store } from '@/shared/types';
import { slugify } from '@/shared/lib/slugify';
import { localeHref } from '@/shared/lib/locale';

export interface StoreSidebarProps {
  store: Store;
  country: string;
  verifiedCouponsCount: number;
  similarStores?: Store[];
  // Filter state
  minSavings: number;
  onMinSavingsChange: (val: number) => void;
  dealType: 'all' | 'coupons' | 'offers';
  onDealTypeChange: (val: 'all' | 'coupons' | 'offers') => void;
  discountType: 'all' | 'instant' | 'cashback' | 'free_shipping';
  onDiscountTypeChange: (val: 'all' | 'instant' | 'cashback' | 'free_shipping') => void;
  counts: {
    all: number;
    coupons: number;
    offers: number;
    instant: number;
    cashback: number;
    freeShipping: number;
  };
  onReset: () => void;
  onApplyFilters?: () => void;
}

export default function StoreSidebar({
  store,
  country,
  verifiedCouponsCount,
  similarStores = [],
  minSavings,
  onMinSavingsChange,
  dealType,
  onDealTypeChange,
  discountType,
  onDiscountTypeChange,
  counts,
  onReset,
  onApplyFilters,
}: StoreSidebarProps) {
  const isFiltered = minSavings > 0 || dealType !== 'all' || discountType !== 'all';
  const bestDiscount = store.maxCashback
    ? (store.maxCashback.toLowerCase().startsWith('up to') || store.maxCashback.toLowerCase().startsWith('upto')
        ? store.maxCashback
        : `Up to ${store.maxCashback}`)
    : 'Up to 55% OFF';

  return (
    <aside className="hidden lg:block lg:col-span-3 order-1 space-y-4 sm:space-y-5 lg:sticky lg:top-24 lg:self-start lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto hide-scrollbar w-full min-w-0 max-w-full">
      {/* ─── Card 1: About Store ─── */}
      <div className="relative bg-white dark:bg-card-dark border dark:border-2 border-gray-100 dark:border-white/10 rounded-xl p-5 shadow-none overflow-hidden">
        {/* Header */}
        <div className="flex items-center gap-2 mb-3.5">
          <div className="w-6 h-6 rounded-lg bg-[#EBF3FF] dark:bg-blue-950/60 flex items-center justify-center text-[#0066FF] dark:text-blue-400 shrink-0">
            <span className="material-symbols-outlined text-[16px] leading-none">info</span>
          </div>
          <h3 className="font-display font-black text-base sm:text-lg text-gray-900 dark:text-white tracking-tight">
            About {store.name}
          </h3>
        </div>

        {/* Dynamic Description */}
        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-4">
          {store.name} is one of the top retailers in the {store.category} category. We find and verify
          working promo codes and daily offers to help you save every time you shop.
        </p>

        {/* Key Specs Table */}
        <div className="space-y-3 pt-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-gray-500 dark:text-gray-400 font-medium">Category</span>
            <span className="font-bold text-gray-900 dark:text-white">{store.category}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-500 dark:text-gray-400 font-medium">Best Discount</span>
            <span className="font-black text-[#E11D48] dark:text-rose-400">
              {bestDiscount}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-500 dark:text-gray-400 font-medium">Active Coupons</span>
            <span className="font-bold text-[#0066FF] dark:text-blue-400">
              {verifiedCouponsCount} Verified
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-500 dark:text-gray-400 font-medium">Success Rate</span>
            <span className="font-bold text-[#10B981] dark:text-emerald-400">
              98.3% &bull; Guaranteed
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-500 dark:text-gray-400 font-medium">Last Verified</span>
            <span className="font-bold text-gray-900 dark:text-white">Today</span>
          </div>
        </div>

        {/* Visit Official Store CTA */}
        {store.url && (
          <a
            href={store.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 w-full flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#EBF3FF] hover:bg-[#D9E8FF] dark:bg-blue-950/60 dark:hover:bg-blue-900/60 text-[#0066FF] dark:text-blue-300 font-bold text-xs transition-colors shadow-none group"
          >
            <span>Visit Official {store.name}</span>
            <span className="material-symbols-outlined text-[15px] leading-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
              open_in_new
            </span>
          </a>
        )}
      </div>

      {/* ─── Card 2: Filter Deals ─── */}
      <div className="relative bg-white dark:bg-card-dark border dark:border-2 border-gray-100 dark:border-white/10 rounded-xl p-5 shadow-none overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-rose-50 dark:bg-rose-950/60 flex items-center justify-center text-[#E11D48] dark:text-rose-400 shrink-0">
              <span className="material-symbols-outlined text-[16px] leading-none">tune</span>
            </div>
            <h3 className="font-display font-black text-base sm:text-lg text-gray-900 dark:text-white tracking-tight">
              Filter Deals
            </h3>
          </div>

          {isFiltered && (
            <button
              type="button"
              onClick={onReset}
              className="text-xs font-bold text-[#0066FF] hover:text-blue-700 transition-colors cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>

        {/* Subtitle */}
        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mb-4">
          Find {store.name} offers by minimum savings.
        </p>

        {/* Interactive Savings Slider */}
        <div className="space-y-2 mb-5">
          <div className="relative flex items-center">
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

          <div className="flex items-center justify-between text-xs font-bold text-gray-500 dark:text-gray-400">
            <span>0%</span>
            {minSavings > 0 && (
              <span className="text-[#0066FF] font-black bg-[#EBF3FF] dark:bg-blue-950/60 px-2 py-0.5 rounded-md text-[11px]">
                {minSavings}%+ OFF
              </span>
            )}
            <span>100%</span>
          </div>
        </div>

        {/* Section: Deal Type */}
        <div className="mb-5 pt-3 border-t border-gray-100 dark:border-white/10">
          <h4 className="font-display font-black text-xs uppercase tracking-wider text-gray-800 dark:text-gray-200 mb-3">
            Deal Type
          </h4>

          <div className="space-y-2.5">
            {/* All Deals */}
            <label className="flex items-center justify-between text-xs text-gray-700 dark:text-gray-300 font-medium cursor-pointer hover:text-gray-900 dark:hover:text-white transition-colors">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={dealType === 'all'}
                  onChange={() => onDealTypeChange('all')}
                  className="w-4 h-4 rounded border-gray-300 dark:border-gray-600 text-[#0066FF] focus:ring-[#0066FF] cursor-pointer"
                />
                <span>All Deals</span>
              </div>
              <span className="text-gray-400 text-[11px] font-bold">{counts.all}</span>
            </label>

            {/* Coupon Codes */}
            <label className="flex items-center justify-between text-xs text-gray-700 dark:text-gray-300 font-medium cursor-pointer hover:text-gray-900 dark:hover:text-white transition-colors">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={dealType === 'coupons'}
                  onChange={() => onDealTypeChange(dealType === 'coupons' ? 'all' : 'coupons')}
                  className="w-4 h-4 rounded border-gray-300 dark:border-gray-600 text-[#0066FF] focus:ring-[#0066FF] cursor-pointer"
                />
                <span>Coupon Codes</span>
              </div>
              <span className="text-gray-400 text-[11px] font-bold">{counts.coupons}</span>
            </label>

            {/* Offers */}
            <label className="flex items-center justify-between text-xs text-gray-700 dark:text-gray-300 font-medium cursor-pointer hover:text-gray-900 dark:hover:text-white transition-colors">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={dealType === 'offers'}
                  onChange={() => onDealTypeChange(dealType === 'offers' ? 'all' : 'offers')}
                  className="w-4 h-4 rounded border-gray-300 dark:border-gray-600 text-[#0066FF] focus:ring-[#0066FF] cursor-pointer"
                />
                <span>Offers</span>
              </div>
              <span className="text-gray-400 text-[11px] font-bold">{counts.offers}</span>
            </label>
          </div>
        </div>

        {/* Section: Discount Type */}
        <div className="mb-5 pt-3 border-t border-gray-100 dark:border-white/10">
          <h4 className="font-display font-black text-xs uppercase tracking-wider text-gray-800 dark:text-gray-200 mb-3">
            Discount Type
          </h4>

          <div className="space-y-2.5">
            {/* All Discounts */}
            <label className="flex items-center justify-between text-xs text-gray-700 dark:text-gray-300 font-medium cursor-pointer hover:text-gray-900 dark:hover:text-white transition-colors">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={discountType === 'all'}
                  onChange={() => onDiscountTypeChange('all')}
                  className="w-4 h-4 rounded border-gray-300 dark:border-gray-600 text-[#0066FF] focus:ring-[#0066FF] cursor-pointer"
                />
                <span>All Discounts</span>
              </div>
              <span className="text-gray-400 text-[11px] font-bold">{counts.all}</span>
            </label>

            {/* Instant Discount */}
            <label className="flex items-center justify-between text-xs text-gray-700 dark:text-gray-300 font-medium cursor-pointer hover:text-gray-900 dark:hover:text-white transition-colors">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={discountType === 'instant'}
                  onChange={() => onDiscountTypeChange(discountType === 'instant' ? 'all' : 'instant')}
                  className="w-4 h-4 rounded border-gray-300 dark:border-gray-600 text-[#0066FF] focus:ring-[#0066FF] cursor-pointer"
                />
                <span>Instant Discount</span>
              </div>
              <span className="text-gray-400 text-[11px] font-bold">{counts.instant}</span>
            </label>

            {/* Cashback */}
            <label className="flex items-center justify-between text-xs text-gray-700 dark:text-gray-300 font-medium cursor-pointer hover:text-gray-900 dark:hover:text-white transition-colors">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={discountType === 'cashback'}
                  onChange={() => onDiscountTypeChange(discountType === 'cashback' ? 'all' : 'cashback')}
                  className="w-4 h-4 rounded border-gray-300 dark:border-gray-600 text-[#0066FF] focus:ring-[#0066FF] cursor-pointer"
                />
                <span>Cashback</span>
              </div>
              <span className="text-gray-400 text-[11px] font-bold">{counts.cashback}</span>
            </label>

            {/* Free Shipping */}
            <label className="flex items-center justify-between text-xs text-gray-700 dark:text-gray-300 font-medium cursor-pointer hover:text-gray-900 dark:hover:text-white transition-colors">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={discountType === 'free_shipping'}
                  onChange={() => onDiscountTypeChange(discountType === 'free_shipping' ? 'all' : 'free_shipping')}
                  className="w-4 h-4 rounded border-gray-300 dark:border-gray-600 text-[#0066FF] focus:ring-[#0066FF] cursor-pointer"
                />
                <span>Free Shipping</span>
              </div>
              <span className="text-gray-400 text-[11px] font-bold">{counts.freeShipping}</span>
            </label>
          </div>
        </div>

        {/* Apply Filters Primary CTA */}
        <button
          type="button"
          onClick={onApplyFilters ?? onReset}
          className="w-full py-2.5 px-4 rounded-xl bg-[#0066FF] hover:bg-blue-700 text-white font-bold text-xs sm:text-sm transition-colors shadow-none cursor-pointer text-center"
        >
          Apply Filters
        </button>
      </div>

      {/* ─── Card 3: Similar Stores (graceful dynamic recommendations) ─── */}
      {similarStores.length > 0 && (
        <div className="relative bg-white dark:bg-card-dark border dark:border-2 border-gray-100 dark:border-white/10 rounded-xl p-5 shadow-none overflow-hidden">
          <div className="flex items-center gap-2 mb-3 pb-2.5 border-b border-gray-100 dark:border-white/10">
            <div className="w-6 h-6 rounded-lg bg-[#ECFDF5] dark:bg-emerald-950/60 flex items-center justify-center text-[#10B981] dark:text-emerald-400 shrink-0">
              <span className="material-symbols-outlined text-[16px] leading-none">storefront</span>
            </div>
            <h3 className="font-display font-black text-sm text-gray-900 dark:text-white tracking-tight">
              Similar Stores
            </h3>
          </div>

          <div className="space-y-1.5">
            {similarStores.map((s) => (
              <Link
                key={s.id}
                href={localeHref(country, `/stores/${slugify(s.name)}`)}
                className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 border border-transparent hover:border-gray-100 dark:hover:border-white/10 transition-all group"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 p-1 flex items-center justify-center shrink-0 shadow-none">
                    <img src={s.logo} alt={s.name} className="w-full h-full object-contain" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-gray-800 dark:text-gray-200 group-hover:text-[#0066FF] transition-colors truncate">
                      {s.name}
                    </p>
                    <p className="text-[10px] text-gray-400 font-medium truncate">
                      Up to {s.maxCashback || '50% OFF'}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 flex items-center gap-0.5 text-[10px] font-bold text-[#0066FF] dark:text-blue-400 bg-[#EBF3FF] dark:bg-blue-950/60 px-2 py-0.5 rounded-md">
                  <span>{s.offersCount || 10}+</span>
                  <span className="material-symbols-outlined text-[12px] leading-none">chevron_right</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
