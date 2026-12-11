'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Store } from '@/shared/types';
import { localeHref } from '@/shared/lib/locale';

interface StoreDetailHeroProps {
  store: Store;
  country?: string;
  activeOffersCount: number;
  reviews: string;
  subscribed: boolean;
  onToggleSubscribe: () => void;
  favorited: boolean;
  onToggleFavorite: () => void;
}

export default function StoreDetailHero({
  store,
  country = 'in',
  activeOffersCount,
  reviews,
  subscribed,
  onToggleSubscribe,
  favorited,
  onToggleFavorite,
}: StoreDetailHeroProps) {
  const [copiedLink, setCopiedLink] = useState(false);

  const handleShare = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    if (!url) return;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${store.name} Coupons & Promo Codes`,
          text: `Check out the latest verified coupons and deals for ${store.name}!`,
          url,
        });
        return;
      } catch {
        // Fall back to clipboard copy if user dismissed native share
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  const storeRating = (store.rating ?? 4.6).toFixed(1);
  const displayMaxDiscount = store.maxCashback
    ? (store.maxCashback.toLowerCase().startsWith('up to') || store.maxCashback.toLowerCase().startsWith('upto')
        ? store.maxCashback
        : `Upto ${store.maxCashback}`)
    : 'Upto 55% OFF';

  return (
    <div className="relative overflow-hidden bg-white dark:bg-card-dark border dark:border-2 border-gray-100 dark:border-white/10 rounded-xl p-5 md:px-8 md:py-7 shadow-none mb-6">
      {/* Soft Sky Blue Atmospheric Background Gradient & Delivery Graphic on the Right */}
      <div className="absolute top-0 right-0 w-full sm:w-[480px] h-full pointer-events-none overflow-hidden select-none">
        <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full bg-gradient-to-br from-blue-200/50 via-sky-100/40 to-transparent blur-2xl" />
        
        {/* Decorative 3D Delivery Packages Stack (mirrors reference image e-commerce box packaging) */}
        <div className="absolute right-0 bottom-0 top-0 w-64 hidden xl:flex items-center justify-end opacity-90 transition-opacity">
          <svg width="240" height="170" viewBox="0 0 240 170" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform translate-x-4">
            <defs>
              <linearGradient id="boxFront" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#DF9E67" />
                <stop offset="100%" stopColor="#C9844C" />
              </linearGradient>
              <linearGradient id="boxSide" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#B37039" />
                <stop offset="100%" stopColor="#9C5D2A" />
              </linearGradient>
              <linearGradient id="boxTop" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F5BE8F" />
                <stop offset="100%" stopColor="#E2A672" />
              </linearGradient>
              <linearGradient id="tape" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3B2616" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#24170D" stopOpacity="0.85" />
              </linearGradient>
            </defs>

            {/* Back Cardboard Box */}
            <g transform="translate(100, 20)">
              {/* Top face */}
              <polygon points="40,0 80,18 40,36 0,18" fill="url(#boxTop)" />
              {/* Front face */}
              <polygon points="0,18 40,36 40,105 0,87" fill="url(#boxFront)" />
              {/* Side face */}
              <polygon points="40,36 80,18 80,87 40,105" fill="url(#boxSide)" />
              {/* Tape */}
              <polygon points="18,9 26,13 26,92 18,88" fill="url(#tape)" />
              {/* Smile / Arrow imprint */}
              <path d="M10,50 Q22,64 32,53" stroke="#24170D" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.6" />
              <polygon points="32,50 35,55 30,56" fill="#24170D" opacity="0.6" />
            </g>

            {/* Main Front Cardboard Box */}
            <g transform="translate(30, 45)">
              {/* Top face */}
              <polygon points="55,0 110,24 55,48 0,24" fill="url(#boxTop)" />
              {/* Front face */}
              <polygon points="0,24 55,48 55,115 0,91" fill="url(#boxFront)" />
              {/* Side face */}
              <polygon points="55,48 110,24 110,91 55,115" fill="url(#boxSide)" />
              {/* Packing Tape */}
              <polygon points="25,12 35,16 35,99 25,95" fill="url(#tape)" />
              {/* Smile curve motif */}
              <path d="M12,62 Q28,80 44,66" stroke="#24170D" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
              <polygon points="44,62 48,68 41,70" fill="#24170D" opacity="0.7" />
              {/* Shipping barcode / label */}
              <rect x="68" y="44" width="26" height="16" rx="2" fill="white" opacity="0.9" transform="skewY(-12)" />
              <line x1="72" y1="48" x2="90" y2="48" stroke="#333" strokeWidth="1.5" transform="skewY(-12)" />
              <line x1="72" y1="52" x2="86" y2="52" stroke="#333" strokeWidth="1" transform="skewY(-12)" />
            </g>
          </svg>
        </div>
      </div>

      {/* Main Hero Header Row */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        {/* Left Side: Squircle Logo + Brand Details */}
        <div className="flex items-start sm:items-center gap-3.5 sm:gap-5 min-w-0">
          {/* Modern Store Logo Squircle */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-xl bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 p-2.5 sm:p-3 md:p-4 shadow-none flex items-center justify-center shrink-0">
            <img
              src={store.logo}
              alt={store.name}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Titles & Trust Badges */}
          <div className="flex-1 min-w-0">
            <h1 className="font-display font-black text-xl sm:text-2xl md:text-3xl tracking-tight leading-tight text-gray-900 dark:text-white mb-1.5 break-words">
              <span className="text-[#0066FF]">{store.name}</span> Coupons &amp; Promo Codes
            </h1>

            <p className="text-xs sm:text-[13px] text-gray-500 dark:text-gray-400 font-medium leading-relaxed mb-3 max-w-2xl">
              Verified coupons, discounts &amp; promo codes for {store.name}. Hand-tested daily - Everything you need to save more while shopping at {store.name}.
            </p>

            {/* Feature / Trust Badges */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Active Offers Badge */}
              <div className="inline-flex items-center gap-1.5 bg-[#EBF3FF] dark:bg-blue-950/50 border border-[#D0E2FF] dark:border-blue-900/60 text-[#0066FF] dark:text-blue-400 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-none">
                <span className="material-symbols-outlined text-[14px] leading-none shrink-0">info</span>
                <span>Active Offers</span>
              </div>

              {/* 100% Verified Badge */}
              <div className="inline-flex items-center gap-1.5 bg-[#ECFDF5] dark:bg-emerald-950/50 border border-[#A7F3D0] dark:border-emerald-900/60 text-[#10B981] dark:text-emerald-400 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-none">
                <span className="material-symbols-outlined text-[14px] leading-none shrink-0">verified</span>
                <span>100% Verified Today</span>
              </div>

              {/* Max Discount Badge with Heart Icon */}
              <div className="inline-flex items-center gap-1.5 bg-[#FFF0F3] dark:bg-rose-950/50 border border-[#FECDD3] dark:border-rose-900/60 text-[#E11D48] dark:text-rose-400 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-none">
                <span className="material-symbols-outlined text-[14px] leading-none shrink-0">favorite</span>
                <span>{displayMaxDiscount}</span>
              </div>

              {/* Star Rating Badge */}
              <div className="inline-flex items-center gap-1 bg-amber-50 dark:bg-amber-950/40 border border-amber-200/70 dark:border-amber-800/50 text-amber-800 dark:text-amber-300 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-none">
                <span className="material-symbols-outlined text-[14px] leading-none shrink-0 text-amber-500 fill-1">star</span>
                <span>{storeRating}</span>
                <span className="text-amber-600/70 dark:text-amber-400/60 font-medium">({reviews})</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Quick Action Buttons */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-gray-100 dark:border-white/10">
          {/* Direct Store Link */}
          {store.url && (
            <a
              href={store.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 bg-[#EBF3FF] hover:bg-[#D9E8FF] dark:bg-blue-950/60 dark:hover:bg-blue-900/60 text-[#0066FF] dark:text-blue-300 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all shadow-none whitespace-nowrap group"
            >
              <span>Visit {store.name}</span>
              <span className="material-symbols-outlined text-[16px] leading-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                open_in_new
              </span>
            </a>
          )}

          {/* Subscribe / Alerts Button */}
          <button
            type="button"
            onClick={onToggleSubscribe}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 whitespace-nowrap shadow-none ${
              subscribed
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                : 'bg-[#0066FF] hover:bg-blue-700 text-white'
            }`}
          >
            <span className="material-symbols-outlined text-[17px] leading-none">
              {subscribed ? 'check' : 'notifications'}
            </span>
            <span>{subscribed ? 'Subscribed' : 'Get Alerts'}</span>
          </button>

          {/* Share Button (Standardized to rounded-xl) */}
          <div className="relative">
            <button
              type="button"
              onClick={handleShare}
              className="w-10 h-10 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-card-dark text-gray-600 dark:text-gray-300 hover:text-[#0066FF] hover:border-[#0066FF]/40 shadow-none flex items-center justify-center transition-all shrink-0 cursor-pointer"
              aria-label="Share this store"
            >
              <span className="material-symbols-outlined text-[18px] leading-none">share</span>
            </button>
            {copiedLink && (
              <div className="absolute -bottom-8 right-0 bg-gray-900 text-white text-[10px] font-bold px-2 py-1 rounded-lg shadow-none whitespace-nowrap pointer-events-none animate-in fade-in z-30">
                Link copied!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
