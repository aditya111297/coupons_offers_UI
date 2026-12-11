'use client';

import React from 'react';
import Link from 'next/link';
import { Bank } from '@/shared/types';
import { localeHref } from '@/shared/lib/locale';
import StarRating from '@/shared/components/ui/StarRating';

interface BankDetailHeroProps {
  bank: Bank;
  country?: string;
  activeOffersCount: number;
  rating: string;
  reviews: string;
  subscribed: boolean;
  onToggleSubscribe: () => void;
  favorited: boolean;
  onToggleFavorite: () => void;
}

export default function BankDetailHero({
  bank,
  country = 'in',
  activeOffersCount,
  rating,
  reviews,
  subscribed,
  onToggleSubscribe,
  favorited,
  onToggleFavorite,
}: BankDetailHeroProps) {
  return (
    <div className="relative overflow-hidden bg-white dark:bg-card-dark border dark:border-2 border-gray-100 dark:border-white/10 rounded-xl p-4 md:p-6 shadow-xs mb-6">
      <div className="relative flex flex-col sm:flex-row sm:items-center gap-3 md:gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-start sm:items-center gap-3 md:gap-4">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-white dark:bg-card-dark p-2 flex items-center justify-center shrink-0 border border-gray-200 dark:border-white/10 shadow-xs">
              <img
                src={bank.logo}
                alt={bank.name}
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="font-display font-black text-xl md:text-3xl text-gray-900 dark:text-white mb-0.5 truncate">
                <span className="text-[#0066FF]">{bank.name}</span> Card Offers &amp; Deals
              </h1>
              <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 font-medium truncate">
                Instant discounts, cashback &amp; EMI deals on {bank.name} credit and debit cards.
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span className="inline-flex items-center gap-1.5 bg-[#EBF3FF] dark:bg-blue-950/50 border border-[#D0E2FF] dark:border-blue-900/60 text-[#0066FF] dark:text-blue-400 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-2xs">
                  <span className="material-symbols-outlined text-[13px] leading-none shrink-0">credit_card</span>
                  <span>{activeOffersCount} Active Offers</span>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-400 text-[11px] font-bold px-2.5 py-1 rounded-lg border border-green-200/70 dark:border-green-800/40">
                  <span className="material-symbols-outlined text-[13px] leading-none shrink-0">verified</span>
                  <span>Verified Partner</span>
                </span>
                {bank.maxCashback && (
                  <span className="inline-flex items-center gap-1.5 bg-orange-50 dark:bg-orange-950/30 text-orange-700 dark:text-orange-400 text-[11px] font-bold px-2.5 py-1 rounded-lg border border-orange-200/70 dark:border-orange-800/40">
                    <span className="material-symbols-outlined text-[13px] leading-none shrink-0">percent</span>
                    <span>{bank.maxCashback}</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start sm:items-end gap-2 shrink-0 w-full sm:w-auto">
          <StarRating rating={rating} reviews={reviews} />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleSubscribe}
              className={`px-4 py-2 rounded-xl font-bold text-xs md:text-sm transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap ${
                subscribed
                  ? 'bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800'
                  : 'bg-primary hover:bg-blue-700 text-white shadow-btn-blue'
              }`}
            >
              <span className="material-symbols-outlined text-[15px] leading-none">{subscribed ? 'check' : 'notifications'}</span>
              {subscribed ? 'Subscribed' : 'Get Alerts'}
            </button>
            <button
              type="button"
              onClick={onToggleFavorite}
              className={`w-9 h-9 md:w-10 md:h-10 rounded-xl border flex items-center justify-center transition-colors shrink-0 ${
                favorited
                  ? 'border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 text-red-500'
                  : 'border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:border-primary hover:text-primary'
              }`}
              aria-label="Favorite this bank"
            >
              <span className="material-symbols-outlined text-[17px] leading-none">{favorited ? 'favorite' : 'favorite_border'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined') {
                  if (navigator.share) {
                    navigator.share({ title: `${bank.name} Offers`, url: window.location.href }).catch(() => {});
                  } else {
                    navigator.clipboard.writeText(window.location.href);
                  }
                }
              }}
              className="w-9 h-9 md:w-10 md:h-10 rounded-xl border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:border-primary hover:text-primary flex items-center justify-center transition-colors shrink-0"
              aria-label="Share this bank"
            >
              <span className="material-symbols-outlined text-[17px] leading-none">share</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
