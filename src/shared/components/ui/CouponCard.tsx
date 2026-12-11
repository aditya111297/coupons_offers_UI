'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Coupon } from '@/shared/types';
import { localeHref } from '@/shared/lib/locale';
import { getStores } from '@/features/stores/data/stores';
import { slugify } from '@/shared/lib/slugify';
import { buildAffiliateUrl } from '@/shared/lib/affiliate';
import { useAuth } from '@/shared/context/AuthContext';

interface CouponCardProps {
  coupon: Coupon;
  country: string;
  hideStoreLink?: boolean;
}

interface ThemeStyles {
  cardBorder: string;
  notchStroke: string;
  stubBg: string;
  stubText: string;
  chipBg: string;
  chipBorder: string;
  chipText: string;
  btnBg: string;
  btnHover: string;
  btnBorder: string;
  btnText: string;
  codeBg: string;
  codeText: string;
  codeBorder: string;
  accentHex: string;
}

const THEMES: Record<string, ThemeStyles> = {
  rose: {
    cardBorder: 'border-[#FEE2E2] dark:border-[#5E2232]',
    notchStroke: 'text-[#FEE2E2] dark:text-[#5E2232]',
    stubBg: 'bg-[#FFF0F3] dark:bg-[#212121]',
    stubText: 'text-[#E11D48] dark:text-rose-400',
    chipBg: 'bg-[#FFE4E8] dark:bg-[#471E2D]',
    chipBorder: 'border border-[#FECDD3] dark:border-[#7A2E4B]',
    chipText: 'text-[#E11D48] dark:text-rose-300',
    btnBg: 'bg-[#E11D48]',
    btnHover: 'hover:bg-[#BE123C]',
    btnBorder: 'border-[#E11D48]',
    btnText: 'text-white',
    codeBg: 'bg-white dark:bg-[#212121]',
    codeText: 'text-[#E11D48] dark:text-rose-300',
    codeBorder: 'border-[#FECDD3] dark:border-[#7A2E4B]',
    accentHex: '#E11D48',
  },
  blue: {
    cardBorder: 'border-[#DBEAFE] dark:border-[#223F68]',
    notchStroke: 'text-[#DBEAFE] dark:text-[#223F68]',
    stubBg: 'bg-[#F0F7FF] dark:bg-[#212121]',
    stubText: 'text-[#0066FF] dark:text-blue-400',
    chipBg: 'bg-[#E0EFFF] dark:bg-[#1E3456]',
    chipBorder: 'border border-[#BFDBFE] dark:border-[#2D4D7C]',
    chipText: 'text-[#0066FF] dark:text-blue-300',
    btnBg: 'bg-[#0066FF]',
    btnHover: 'hover:bg-blue-700',
    btnBorder: 'border-[#0066FF]',
    btnText: 'text-white',
    codeBg: 'bg-white dark:bg-[#212121]',
    codeText: 'text-[#0066FF] dark:text-blue-300',
    codeBorder: 'border-[#BFDBFE] dark:border-[#2D4D7C]',
    accentHex: '#0066FF',
  },
  amber: {
    cardBorder: 'border-[#FED7AA] dark:border-[#5A3319]',
    notchStroke: 'text-[#FED7AA] dark:text-[#5A3319]',
    stubBg: 'bg-[#FFF7ED] dark:bg-[#212121]',
    stubText: 'text-[#EA580C] dark:text-amber-400',
    chipBg: 'bg-[#FFEDD5] dark:bg-[#442816]',
    chipBorder: 'border border-[#FED7AA] dark:border-[#6E3C1B]',
    chipText: 'text-[#EA580C] dark:text-amber-300',
    btnBg: 'bg-[#F59E0B]',
    btnHover: 'hover:bg-amber-600',
    btnBorder: 'border-[#F59E0B]',
    btnText: 'text-slate-950 font-black',
    codeBg: 'bg-white dark:bg-[#212121]',
    codeText: 'text-[#EA580C] dark:text-amber-300',
    codeBorder: 'border-[#FED7AA] dark:border-[#6E3C1B]',
    accentHex: '#EA580C',
  },
  purple: {
    cardBorder: 'border-[#E9D5FF] dark:border-[#422B68]',
    notchStroke: 'text-[#E9D5FF] dark:text-[#422B68]',
    stubBg: 'bg-[#F5F3FF] dark:bg-[#212121]',
    stubText: 'text-[#7C3AED] dark:text-purple-400',
    chipBg: 'bg-[#EDE9FE] dark:bg-[#312352]',
    chipBorder: 'border border-[#DDD6FE] dark:border-[#553888]',
    chipText: 'text-[#7C3AED] dark:text-purple-300',
    btnBg: 'bg-[#7C3AED]',
    btnHover: 'hover:bg-purple-700',
    btnBorder: 'border-[#7C3AED]',
    btnText: 'text-white',
    codeBg: 'bg-white dark:bg-[#212121]',
    codeText: 'text-[#7C3AED] dark:text-purple-300',
    codeBorder: 'border-[#DDD6FE] dark:border-[#553888]',
    accentHex: '#7C3AED',
  },
  emerald: {
    cardBorder: 'border-[#A7F3D0] dark:border-[#1E4D34]',
    notchStroke: 'text-[#A7F3D0] dark:text-[#1E4D34]',
    stubBg: 'bg-[#ECFDF5] dark:bg-[#212121]',
    stubText: 'text-[#059669] dark:text-emerald-400',
    chipBg: 'bg-[#D1FAE5] dark:bg-[#1A3B2A]',
    chipBorder: 'border border-[#A7F3D0] dark:border-[#285E40]',
    chipText: 'text-[#059669] dark:text-emerald-300',
    btnBg: 'bg-[#059669]',
    btnHover: 'hover:bg-emerald-700',
    btnBorder: 'border-[#059669]',
    btnText: 'text-white',
    codeBg: 'bg-white dark:bg-[#212121]',
    codeText: 'text-[#059669] dark:text-emerald-300',
    codeBorder: 'border-[#A7F3D0] dark:border-[#285E40]',
    accentHex: '#059669',
  },
  coral: {
    cardBorder: 'border-[#FEE2E2] dark:border-[#5E2232]',
    notchStroke: 'text-[#FEE2E2] dark:text-[#5E2232]',
    stubBg: 'bg-[#FFF0F3] dark:bg-[#212121]',
    stubText: 'text-[#E11D48] dark:text-rose-400',
    chipBg: 'bg-[#FFE4E8] dark:bg-[#471E2D]',
    chipBorder: 'border border-[#FECDD3] dark:border-[#7A2E4B]',
    chipText: 'text-[#E11D48] dark:text-rose-300',
    btnBg: 'bg-[#E11D48]',
    btnHover: 'hover:bg-[#BE123C]',
    btnBorder: 'border-[#E11D48]',
    btnText: 'text-white',
    codeBg: 'bg-white dark:bg-[#212121]',
    codeText: 'text-[#E11D48] dark:text-rose-300',
    codeBorder: 'border-[#FECDD3] dark:border-[#7A2E4B]',
    accentHex: '#E11D48',
  },
};

export default function CouponCard({ coupon, country, hideStoreLink = false }: CouponCardProps) {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [helpfulCount, setHelpfulCount] = useState(coupon.likes);
  const [hasVoted, setHasVoted] = useState(false);

  const theme: ThemeStyles = THEMES[coupon.colorTheme ?? 'blue'] ?? THEMES.blue;

  // Close expanded panel on Escape key press
  useEffect(() => {
    if (!isExpanded) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsExpanded(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isExpanded]);

  const destinationUrl = useMemo(() => {
    if (coupon.storeUrl) return coupon.storeUrl;
    try {
      const stores = getStores(country || 'in');
      const matched = stores.find(
        (s) =>
          (s.slug && s.slug === coupon.storeSlug) ||
          slugify(s.name) === coupon.storeSlug ||
          s.id.endsWith(coupon.storeSlug)
      );
      if (matched?.url) return matched.url;
    } catch {
      // ignore
    }
    const cleanSlug = coupon.storeSlug || slugify(coupon.storeName || 'amazon');
    if (cleanSlug.includes('amazon')) {
      if (country === 'in') return 'https://www.amazon.in/';
      if (country === 'uk') return 'https://www.amazon.co.uk/';
      return 'https://www.amazon.com/';
    }
    if (cleanSlug.includes('flipkart')) return 'https://www.flipkart.com/';
    if (cleanSlug.includes('myntra')) return 'https://www.myntra.com/';
    if (cleanSlug.includes('nykaa')) return 'https://www.nykaa.com/';
    if (cleanSlug.includes('ajio')) return 'https://www.ajio.com/';
    if (cleanSlug.includes('dell')) return 'https://www.dell.com/';
    if (cleanSlug.includes('swiggy')) return 'https://www.swiggy.com/';
    if (cleanSlug.includes('zomato')) return 'https://www.zomato.com/';
    if (cleanSlug.includes('dominos')) return country === 'in' ? 'https://www.dominos.co.in/' : 'https://www.dominos.com/';
    if (cleanSlug.includes('walmart')) return 'https://www.walmart.com/';
    if (cleanSlug.includes('target')) return 'https://www.target.com/';
    if (cleanSlug.includes('bestbuy')) return 'https://www.bestbuy.com/';
    if (cleanSlug.includes('croma')) return 'https://www.croma.com/';
    if (cleanSlug.includes('samsung')) return 'https://www.samsung.com/in/';
    const base = `https://www.${cleanSlug}.com`;
    return buildAffiliateUrl(base, coupon.code, coupon.storeSlug, country);
  }, [coupon, country]);

  const openStoreUrl = () => {
    if (typeof window !== 'undefined' && destinationUrl) {
      window.open(destinationUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const router = useRouter();
  const { recordClick } = useAuth();

  const handleRevealAndCopy = async (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setRevealed(true);
    if (coupon.code) {
      try {
        await navigator.clipboard.writeText(coupon.code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } catch {
        setCopied(false);
      }
    }
    // Record click activity to user stats (Coupons Used + Clicks)
    recordClick({
      coupon_id: String(coupon.id),
      title: coupon.title,
      store_name: coupon.storeName,
      store_logo: coupon.storeLogo,
      is_coupon: true,
      code: coupon.code,
      discount: coupon.discountPercent ? `${coupon.discountPercent}% OFF` : (coupon.badgeTag || 'Special Discount'),
    });
    // Navigate to dedicated coupon details page which runs the timer to the store
    router.push(localeHref(country, `/coupons/${coupon.id}`));
  };

  const handleActivateDeal = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setRevealed(true);
    // Record click activity to user stats (Offers Used + Clicks)
    recordClick({
      coupon_id: String(coupon.id),
      title: coupon.title,
      store_name: coupon.storeName,
      store_logo: coupon.storeLogo,
      is_coupon: false,
      code: '',
      discount: coupon.discountPercent ? `${coupon.discountPercent}% OFF` : (coupon.badgeTag || 'Special Discount'),
    });
    // Navigate to dedicated coupon details page which runs the timer to the store
    router.push(localeHref(country, `/coupons/${coupon.id}`));
  };

  const handleHelpfulClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasVoted) return;
    setHelpfulCount((prev) => prev + 1);
    setHasVoted(true);
  };

  const maskedCodeSuffix = coupon.code ? coupon.code.slice(-1) : '3';

  return (
    <div className="w-full">
      {/* ─── Main Coupon Ticket Card ─── */}
      <div
        className={`relative w-full rounded-xl border dark:border-2 ${theme.cardBorder} bg-white dark:bg-[#212121] transition-colors duration-150 shadow-none dark:shadow-none`}
      >
        {/* Top Inward Semicircular Cutout Notch */}
        <div className="absolute -top-[1.5px] left-[88px] sm:left-[110px] -translate-x-1/2 pointer-events-none z-20 w-[26px] h-[14px]">
          <svg width="26" height="14" viewBox="-13 -2 26 14" fill="none" className="overflow-visible block">
            {/* Mask fill matching page background to seamlessly cover the card's outer top border */}
            <path
              d="M -12,-3 L -12,0 A 12,12 0 0,0 12,0 L 12,-3 Z"
              className="fill-[#F7F7F8] dark:fill-[#212121]"
            />
            {/* Continuous inward curved border stroke merging with outer card border */}
            <path
              d="M -12,0 A 12,12 0 0,0 12,0"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
              className={`${theme.notchStroke} dark:[stroke-width:2]`}
            />
          </svg>
        </div>

        {/* Bottom Inward Semicircular Cutout Notch */}
        <div className="absolute -bottom-[1.5px] left-[88px] sm:left-[110px] -translate-x-1/2 pointer-events-none z-20 w-[26px] h-[14px]">
          <svg width="26" height="14" viewBox="-13 -12 26 14" fill="none" className="overflow-visible block">
            {/* Mask fill matching page background to seamlessly cover bottom border */}
            <path
              d="M -12,3 L -12,0 A 12,12 0 0,1 12,0 L 12,3 Z"
              className="fill-[#F7F7F8] dark:fill-[#212121]"
            />
            {/* Continuous inward curved border stroke merging with outer card border */}
            <path
              d="M -12,0 A 12,12 0 0,1 12,0"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
              className={`${theme.notchStroke} dark:[stroke-width:2]`}
            />
          </svg>
        </div>

        {/* Vertical dashed perforation connecting the top notch directly to the bottom notch */}
        <div className="absolute top-3 bottom-3 left-[88px] sm:left-[110px] -translate-x-[0.5px] border-r border-dashed border-gray-200 dark:border-white/10 pointer-events-none z-10" />

        {/* Main Upper Row */}
        <div className="flex items-stretch min-h-[135px]">
          {/* Left Voucher Stub: Discount Token with Dynamic Theme Pastel Background */}
          <div
            className={`w-[88px] sm:w-[110px] shrink-0 p-2 sm:p-4 flex flex-col items-center justify-center text-center ${theme.stubBg} rounded-l-xl`}
          >
              <div className="flex flex-col items-center justify-center leading-none">
                {coupon.discountPercent > 0 ? (
                  <>
                    <span
                      className={`font-display font-black text-xl sm:text-2xl md:text-[26px] ${theme.stubText} tracking-tight`}
                    >
                      {coupon.discountPercent}%
                    </span>
                    <span
                      className={`font-display font-black text-[10px] sm:text-xs ${theme.stubText} tracking-wider uppercase mt-1`}
                    >
                      OFF
                    </span>
                  </>
                ) : (
                  <>
                    <span
                      className={`font-display font-black text-sm sm:text-lg ${theme.stubText} uppercase tracking-tight`}
                    >
                      {coupon.tier || 'SPECIAL'}
                    </span>
                    <span
                      className={`font-display font-black text-[9px] sm:text-[11px] ${theme.stubText} tracking-wider uppercase mt-1`}
                    >
                      DEAL
                    </span>
                  </>
                )}
              </div>

              {/* Voucher Token Chip */}
              <span
                className={`mt-2 sm:mt-2.5 inline-flex items-center gap-1 text-[8px] sm:text-[9px] font-black uppercase tracking-wider px-1.5 sm:px-2 py-0.5 rounded-md ${theme.chipBg} ${theme.chipBorder} ${theme.chipText}`}
              >
                <span className="material-symbols-outlined icon-10 leading-none">
                  {coupon.isCoupon ? 'confirmation_number' : 'local_offer'}
                </span>
                <span>{coupon.isCoupon ? 'COUPON' : 'DEAL'}</span>
              </span>
            </div>

            {/* Right Main Ticket Section */}
            <div className="flex-1 min-w-0 flex flex-col justify-between bg-white dark:bg-card-dark rounded-r-xl">
              {/* Upper Row: Offer Details (Left) + CTA Split Button (Right) */}
              <div className="flex-1 p-3.5 sm:p-5 pb-2.5 sm:pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                {/* Offer Details */}
                <div className="flex-1 min-w-0">
                  {/* Badges Row - Standardized to rounded-lg with clear icon sizes */}
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-2">
                    {/* 100% Verified Badge */}
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-0.5 rounded-lg border border-emerald-100 dark:border-emerald-900/40">
                      <span className="material-symbols-outlined icon-13 leading-none shrink-0">verified</span>
                      <span>100% Verified</span>
                    </span>

                    {/* Bank / E-Banking Partner Badge */}
                    {coupon.bank && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/40 px-2.5 py-0.5 rounded-lg border border-blue-200/70 dark:border-blue-800/40">
                        <span className="material-symbols-outlined icon-13 leading-none shrink-0">account_balance</span>
                        <span>{coupon.bank}</span>
                      </span>
                    )}

                    {/* Exclusive Tier Badge */}
                    {coupon.tier === 'EXCLUSIVE' && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 px-2.5 py-0.5 rounded-lg border border-rose-200/70 dark:border-rose-800/40">
                        <span className="material-symbols-outlined icon-13 leading-none shrink-0">workspace_premium</span>
                        <span>Exclusive</span>
                      </span>
                    )}

                    {/* Featured Tier Badge */}
                    {coupon.tier === 'FEATURED' && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/40 px-2.5 py-0.5 rounded-lg border border-purple-200/70 dark:border-purple-800/40">
                        <span className="material-symbols-outlined icon-13 leading-none shrink-0">star</span>
                        <span>Featured</span>
                      </span>
                    )}

                    {/* Hot Deal Badge */}
                    {coupon.isHotDeal && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/40 px-2.5 py-0.5 rounded-lg border border-sky-200/70 dark:border-sky-800/40">
                        <span className="material-symbols-outlined icon-13 leading-none shrink-0">local_fire_department</span>
                        <span>HOT DEAL</span>
                      </span>
                    )}

                    {/* Sale Badge */}
                    {coupon.isSale && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 px-2.5 py-0.5 rounded-lg border border-rose-200/70 dark:border-rose-800/40">
                        <span className="material-symbols-outlined icon-13 leading-none shrink-0">check_circle</span>
                        <span>SALE</span>
                      </span>
                    )}
                  </div>

                  {/* Offer Headline */}
                  <h3 className="font-display font-bold text-base sm:text-[17px] text-gray-900 dark:text-white leading-snug line-clamp-2">
                    <Link
                      href={localeHref(country, `/coupons/${coupon.id}`)}
                      className="hover:text-primary transition-colors line-clamp-2"
                      title={coupon.title || 'View full coupon details'}
                    >
                      {coupon.title}
                    </Link>
                  </h3>

                  {/* Offer Description */}
                  <p
                    className="mt-1 text-xs sm:text-[13px] text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2"
                    title={coupon.description}
                  >
                    {coupon.description}
                  </p>
                </div>

                {/* Right Column: CTA Split Button */}
                <div className="shrink-0 flex items-center justify-start sm:justify-end self-stretch sm:self-center my-auto">
                  {coupon.isCoupon ? (
                    <div className="w-full sm:w-auto flex items-center justify-center sm:justify-end">
                      {!revealed ? (
                        <div
                          role="button"
                          tabIndex={0}
                          onClick={handleRevealAndCopy}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleRevealAndCopy();
                            }
                          }}
                          className={`w-full sm:w-auto flex items-stretch h-10 sm:h-11 rounded-xl overflow-hidden border-2 ${theme.btnBorder} cursor-pointer transition-all hover:opacity-95 active:scale-[0.99]`}
                          title="Click to reveal and copy code"
                        >
                          <div
                            className={`${theme.btnBg} ${theme.btnHover} ${theme.btnText} font-black text-xs sm:text-[13px] px-3.5 sm:px-4 flex-1 sm:flex-initial flex items-center justify-center gap-1.5 transition-colors uppercase tracking-wider whitespace-nowrap`}
                          >
                            <span className="material-symbols-outlined text-[15px] leading-none">notifications_active</span>
                            <span>SHOW CODE</span>
                          </div>
                          <div
                            className={`${theme.codeBg} border-l-2 border-dashed ${theme.codeBorder} px-3 shrink-0 flex items-center justify-center font-mono font-black text-xs sm:text-sm ${theme.codeText} select-none`}
                          >
                            &bull;&bull;&bull;{maskedCodeSuffix}
                          </div>
                        </div>
                      ) : (
                        <div className="w-full sm:w-auto flex items-stretch h-10 sm:h-11 rounded-xl overflow-hidden border-2 border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50">
                          <div className="px-3.5 flex-1 sm:flex-initial flex items-center justify-center font-mono font-black text-sm text-emerald-800 dark:text-emerald-300 select-all">
                            {coupon.code}
                          </div>
                          <button
                            type="button"
                            onClick={handleRevealAndCopy}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 shrink-0 flex items-center gap-1 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[13px] leading-none">
                              {copied ? 'check' : 'content_copy'}
                            </span>
                            <span>{copied ? 'COPIED!' : 'COPY'}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={handleActivateDeal}
                      className={`w-full sm:w-auto h-10 sm:h-11 ${theme.btnBg} ${theme.btnHover} ${theme.btnText} font-black text-xs sm:text-[13px] px-5 sm:px-6 rounded-xl flex items-center justify-center gap-1.5 transition-all uppercase tracking-wider whitespace-nowrap cursor-pointer hover:opacity-95 active:scale-[0.99]`}
                    >
                      <span>{revealed ? 'DEAL ACTIVATED!' : 'ACTIVATE DEAL'}</span>
                      <span className="material-symbols-outlined text-[15px] leading-none">
                        {revealed ? 'check' : 'arrow_forward'}
                      </span>
                    </button>
                  )}
                </div>
              </div>

              {/* Lower Section: Horizontal Divider Line with Social Proof (Left) & Terms & Details (Right, aligned under CTA) */}
              <div className="px-3.5 sm:px-5 py-2.5 sm:py-3 border-t border-gray-100 dark:border-white/10 flex items-center justify-between gap-2 sm:gap-3 flex-wrap sm:flex-nowrap text-xs">
                {/* Left: Hand Tested & Works Rating */}
                <div className="flex items-center gap-1.5 sm:gap-2.5 text-gray-500 dark:text-gray-400 min-w-0">
                  <span className="flex items-center gap-1 text-[11px] sm:text-xs whitespace-nowrap">
                    <span className="material-symbols-outlined icon-13 sm:icon-14 leading-none text-[#10B981] shrink-0">
                      check_circle
                    </span>
                    <span>Hand tested today</span>
                  </span>
                  <span>&middot;</span>
                  <button
                    type="button"
                    onClick={handleHelpfulClick}
                    className={`inline-flex items-center gap-1 text-[11px] sm:text-xs transition-colors cursor-pointer whitespace-nowrap ${
                      hasVoted
                        ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                        : 'text-gray-500 dark:text-gray-400 hover:text-[#0066FF]'
                    }`}
                  >
                    <span className="material-symbols-outlined icon-13 leading-none shrink-0">
                      {hasVoted ? 'thumb_up' : 'thumb_up_off_alt'}
                    </span>
                    <span>Works ({helpfulCount.toLocaleString()})</span>
                  </button>
                </div>

                {/* Right: Terms & Details Button - Positioned exactly under SHOW CODE button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsExpanded((prev) => !prev);
                  }}
                  aria-expanded={isExpanded}
                  className="text-[11px] sm:text-xs font-normal text-gray-500 dark:text-gray-400 hover:text-primary inline-flex items-center gap-1 cursor-pointer ml-auto transition-colors group shrink-0 whitespace-nowrap"
                >
                  <span>Terms &amp; Details</span>
                  <span
                    className={`material-symbols-outlined text-[16px] leading-none text-gray-400 group-hover:text-primary transition-transform duration-300 ${
                      isExpanded ? 'rotate-180 text-primary' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* ─── Category-Detail context bottom footer strip ─── */}
          {!hideStoreLink && (
            <div className="border-t border-gray-100 dark:border-white/10 bg-gray-50/70 dark:bg-slate-900/50 px-4 py-2.5 flex items-center justify-between rounded-b-xl">
              <Link
                href={localeHref(country, `/stores/${coupon.storeSlug}`)}
                className="h-8 bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-lg px-2.5 py-1 flex items-center justify-center shadow-none hover:border-[#0066FF] transition-colors shrink-0"
              >
                <img src={coupon.storeLogo} alt={coupon.storeName} className="h-full w-auto max-w-[80px] object-contain" />
              </Link>

              <Link
                href={localeHref(country, `/stores/${coupon.storeSlug}`)}
                className="text-xs sm:text-sm font-bold text-[#0066FF] hover:text-blue-700 transition-colors flex items-center gap-1"
              >
                <span>View All {coupon.storeName} Offers</span>
                <span className="material-symbols-outlined text-[15px] leading-none">open_in_new</span>
              </Link>
            </div>
          )}
        </div>

        {/* ─── Expandable Details Panel with 3D Flip Animation ─── */}
        <div
          className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isExpanded ? 'grid-rows-[1fr] mt-3 sm:mt-4' : 'grid-rows-[0fr] mt-0'
          }`}
          style={{ perspective: 1200 }}
        >
          <div className="overflow-hidden">
            <div
              style={{
                transformOrigin: 'top center',
                transform: isExpanded ? 'rotateX(0deg) translateY(0)' : 'rotateX(-20deg) translateY(-10px)',
                opacity: isExpanded ? 1 : 0,
                transition: 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1), opacity 400ms ease',
              }}
              className="rounded-xl border border-gray-200 dark:border-white/10 p-4 sm:p-6 md:p-8 bg-white dark:bg-[#212121] shadow-none"
            >
              {/* Header Block */}
              <div className="mb-4 sm:mb-6">
                <h4 className="font-display font-black text-lg sm:text-xl md:text-2xl text-gray-900 dark:text-white tracking-tight">
                  {coupon.storeName} Offer Details
                </h4>
                <p className="font-bold text-xs sm:text-sm md:text-base text-gray-800 dark:text-gray-200 mt-1 leading-snug">
                  {coupon.title}
                </p>
              </div>

              {/* Section 1: Terms & Conditions */}
              <div className="mb-4 sm:mb-6">
                <h5 className="font-display font-bold text-xs sm:text-sm md:text-base text-gray-900 dark:text-white mb-2 sm:mb-3">
                  Terms &amp; Conditions
                </h5>
                <ul className="space-y-2 sm:space-y-2.5">
                  {(coupon.terms && coupon.terms.length > 0
                    ? coupon.terms
                    : [
                        'Applicable on minimum order of ₹499',
                        'Valid for both new and existing shoppers',
                        'Coupon code must be applied at checkout',
                        'Cannot be combined with another promotional voucher',
                      ]
                  ).map((term, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-gray-600 dark:text-gray-300">
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                        style={{ backgroundColor: theme.accentHex }}
                      />
                      <span className="leading-relaxed">{term}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Section 2: How to Redeem this Offer */}
              <div className="mb-4 sm:mb-6">
                <h5 className="font-display font-bold text-xs sm:text-sm md:text-base text-gray-900 dark:text-white mb-2 sm:mb-3">
                  How to Redeem this Offer
                </h5>
                <div className="space-y-2.5 sm:space-y-3">
                  {[
                    `Click "${coupon.isCoupon ? 'SHOW CODE' : 'ACTIVATE DEAL'}" to copy your discount code to clipboard.`,
                    `Shop on the official ${coupon.storeName} store and add eligible items to your cart.`,
                    `Paste the promo code at checkout in the promo/voucher box.`,
                    `The discount will be deducted automatically from your cart total.`,
                  ].map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs sm:text-[13px] text-gray-600 dark:text-gray-300">
                      <span
                        className="w-5 h-5 rounded-lg flex items-center justify-center text-[11px] font-black shrink-0 mt-0.5"
                        style={{
                          color: theme.accentHex,
                          backgroundColor: `${theme.accentHex}15`,
                        }}
                      >
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed pt-0.5">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons Row - Exactly side-by-side matching Reference Image 2 */}
              <div className="flex items-center gap-2 sm:gap-3 pt-2">
                <Link
                  href={localeHref(country, `/coupons/${coupon.id}`)}
                  className="flex-1 h-10 sm:h-11 rounded-xl border-2 px-2.5 sm:px-5 font-bold text-xs sm:text-[13px] inline-flex items-center justify-center gap-1 sm:gap-2 transition-all hover:bg-gray-50 dark:hover:bg-white/5 active:scale-[0.99] text-center"
                  style={{
                    borderColor: theme.accentHex,
                    color: theme.accentHex,
                    backgroundColor: 'transparent',
                  }}
                >
                  <span className="truncate">
                    <span className="hidden sm:inline">View Full </span>Offer Details<span className="hidden sm:inline"> Page</span>
                  </span>
                  <span className="material-symbols-outlined text-[15px] sm:text-[16px] leading-none shrink-0">arrow_outward</span>
                </Link>

                {destinationUrl && (
                  <button
                    type="button"
                    onClick={openStoreUrl}
                    className="flex-1 h-10 sm:h-11 rounded-xl px-2.5 sm:px-5 font-bold text-xs sm:text-[13px] text-white inline-flex items-center justify-center gap-1 sm:gap-2 transition-all hover:opacity-95 active:scale-[0.99] cursor-pointer text-center"
                    style={{
                      backgroundColor: theme.accentHex,
                    }}
                  >
                    <span className="truncate">
                      Visit <span className="hidden sm:inline">{coupon.storeName} </span>Store
                    </span>
                    <span className="material-symbols-outlined text-[15px] sm:text-[16px] leading-none shrink-0">arrow_outward</span>
                  </button>
                )}
              </div>

              {/* Disclaimer Footer */}
              <p className="mt-3 text-[11px] sm:text-xs text-gray-500 dark:text-gray-400">
                Offer details are subject to {coupon.storeName}&apos;s terms and eligible products.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }
