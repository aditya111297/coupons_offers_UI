'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { slugify } from '@/shared/lib/slugify';
import { buildAffiliateUrl } from '@/shared/lib/affiliate';
import TelegramPromoBanner from './TelegramPromoBanner';
import { Coupon, Store } from '@/shared/types';
import { useAuth } from '@/shared/context/AuthContext';

interface CouponMainCardProps {
  coupon: Coupon;
  store: Store;
  country?: string;
}

export default function CouponMainCard({ coupon, store, country = 'in' }: CouponMainCardProps) {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<'yes' | 'no' | null>(null);
  const totalSeconds = coupon.redirectDelaySeconds || 6;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [isPaused, setIsPaused] = useState(false);
  const { recordClick } = useAuth();

  // Sync countdown timer if delay is updated from dynamic backend API
  useEffect(() => {
    if (coupon.redirectDelaySeconds && coupon.redirectDelaySeconds > 0) {
      setSecondsLeft(coupon.redirectDelaySeconds);
    }
  }, [coupon.redirectDelaySeconds]);

  const handleCopyCode = async () => {
    if (!coupon.code) return;
    try {
      await navigator.clipboard.writeText(coupon.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }

    recordClick({
      coupon_id: String(coupon.id),
      title: coupon.title,
      store_name: store.name || coupon.storeName,
      store_logo: store.logo || coupon.storeLogo,
      is_coupon: true,
      code: coupon.code,
      discount: coupon.discountPercent ? `${coupon.discountPercent}% OFF` : coupon.badgeTag,
    });

    if (typeof window !== 'undefined' && storeUrl) {
      window.open(storeUrl, '_blank', 'noopener,noreferrer');
    }
  };

  // Helper to highlight discount percentages or keywords in terms
  const formatTermText = (term: string) => {
    // Regex matches discount patterns like "40% OFF", "up to 80% OFF", "@80% OFF", "10% discount", "35% cashback"
    const parts = term.split(/(\b(?:up to\s+)?\d+%\s+(?:OFF|cashback|discount)|@\s*\d+%\s*OFF)/gi);
    return parts.map((part, i) => {
      if (/(\b(?:up to\s+)?\d+%\s+(?:OFF|cashback|discount)|@\s*\d+%\s*OFF)/i.test(part)) {
        return (
          <span key={i} className="text-[#E11D48] dark:text-rose-400 font-semibold">
            {part}
          </span>
        );
      }
      return <React.Fragment key={i}>{part}</React.Fragment>;
    });
  };

  const rawStoreUrl = useMemo(() => {
    if (coupon.affiliateUrl) return coupon.affiliateUrl;
    if (coupon.redirectUrl) return coupon.redirectUrl;
    if (coupon.storeUrl) return coupon.storeUrl;
    if (store.url) return store.url;
    const cleanSlug = (coupon.storeSlug || slugify(store.name || 'amazon')).toLowerCase();
    if (cleanSlug.includes('amazon')) {
      if (country === 'uk') return 'https://www.amazon.co.uk/';
      if (country === 'us') return 'https://www.amazon.com/';
      return 'https://www.amazon.in/';
    }
    if (cleanSlug.includes('flipkart')) return 'https://www.flipkart.com/';
    if (cleanSlug.includes('myntra')) return 'https://www.myntra.com/';
    if (cleanSlug.includes('croma')) return 'https://www.croma.com/';
    if (cleanSlug.includes('samsung')) return 'https://www.samsung.com/in/';
    return `https://www.${cleanSlug}.com`;
  }, [coupon.affiliateUrl, coupon.redirectUrl, coupon.storeUrl, coupon.storeSlug, store.url, store.name, country]);

  // Builds URL carrying coupon code and affiliate tracking tags
  const storeUrl = useMemo(() => {
    const baseTarget = coupon.affiliateUrl || coupon.redirectUrl || rawStoreUrl;
    return buildAffiliateUrl(baseTarget, coupon.code, coupon.storeSlug || store.name, country);
  }, [rawStoreUrl, coupon.affiliateUrl, coupon.redirectUrl, coupon.code, coupon.storeSlug, store.name, country]);

  // Dynamic Countdown and Automatic Store Redirection
  useEffect(() => {
    if (isPaused || secondsLeft <= 0) {
      if (secondsLeft === 0 && typeof window !== 'undefined' && storeUrl) {
        window.location.href = storeUrl;
      }
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (typeof window !== 'undefined' && storeUrl) {
            window.location.href = storeUrl;
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPaused, secondsLeft, storeUrl]);

  const handleRedirectNow = () => {
    recordClick({
      coupon_id: String(coupon.id),
      title: coupon.title,
      store_name: store.name || coupon.storeName,
      store_logo: store.logo || coupon.storeLogo,
      is_coupon: Boolean(coupon.code),
      code: coupon.code || '',
      discount: coupon.discountPercent ? `${coupon.discountPercent}% OFF` : coupon.badgeTag,
    });

    if (typeof window !== 'undefined' && storeUrl) {
      window.location.href = storeUrl;
    }
  };

  const handleTogglePause = () => {
    setIsPaused((p) => !p);
  };
  const storeLogoSrc =
    store.name.toLowerCase() === 'amazon' || coupon.storeName.toLowerCase() === 'amazon'
      ? '/images/common/stores/amazon_in_circle.svg'
      : store.logo || coupon.storeLogo || '/images/common/stores/default.svg';

  return (
    <div className="bg-white dark:bg-[#212121] rounded-xl border dark:border-2 border-gray-100 dark:border-white/10 shadow-none p-5 sm:p-7 md:p-8">
      {/* ─── 1. Header Row (Title, Subtitle, Store Logo) ─── */}
      <div className="flex items-start justify-between gap-4 pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 flex-1 min-w-0">
          {/* Main Event / Badge Title */}
          <div className="shrink-0">
            <h2 className="font-display font-black text-lg sm:text-xl md:text-2xl text-gray-900 dark:text-white tracking-tight uppercase leading-tight max-w-[170px] sm:max-w-none">
              {coupon.badgeTag ? (
                coupon.badgeTag.includes(' ') ? (
                  <>
                    <span className="block">{coupon.badgeTag.split(' ').slice(0, 2).join(' ')}</span>
                    <span className="block">{coupon.badgeTag.split(' ').slice(2).join(' ')}</span>
                  </>
                ) : (
                  coupon.badgeTag
                )
              ) : (
                <>
                  <span className="block">GREAT INDIAN</span>
                  <span className="block">FESTIVAL</span>
                </>
              )}
            </h2>
          </div>

          {/* Vertical Divider Line */}
          <div className="hidden sm:block w-[1px] h-10 bg-gray-200 dark:bg-gray-700 shrink-0" />

          {/* Offer Title & Details */}
          <div className="flex-1 min-w-0">
            <h1 className="font-sans font-medium text-xs sm:text-sm md:text-base text-gray-700 dark:text-gray-200 leading-snug">
              {coupon.title}
            </h1>
          </div>
        </div>

        {/* Store Logo Circle */}
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#131921] border border-gray-200 dark:border-white/10 shadow-none flex items-center justify-center p-1.5 shrink-0 overflow-hidden">
          <img
            src={storeLogoSrc}
            alt={store.name}
            className="w-full h-full object-contain"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/images/common/stores/default.svg';
            }}
          />
        </div>
      </div>

      {/* ─── 2. Offer Activation Box Section ─── */}
      <div className="mt-2 mb-4">
        {/* ─── 30-Second Auto-Redirect Status Banner ─── */}
        <div className="mb-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-[#212121] dark:to-[#212121] border border-blue-200/80 dark:border-blue-700/50 rounded-xl p-4 sm:p-5 shadow-none dark:shadow-none">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-primary text-[22px] animate-spin">
                  sync
                </span>
              </div>
              <div>
                <div className="font-display font-bold text-sm sm:text-base text-gray-900 dark:text-white flex items-center gap-2">
                  <span>Redirecting to {store.name}</span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-mono font-black bg-primary text-white shadow-none">
                    {secondsLeft}s
                  </span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  {isPaused
                    ? 'Redirect paused. Click "Go Now" to proceed to the store.'
                    : `Redirecting in ${secondsLeft}s with coupon & affiliate tags applied...`}
                </p>
              </div>
            </div>

            {/* Quick Action Controls */}
            <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
              <button
                type="button"
                onClick={handleTogglePause}
                className="px-3.5 py-1.5 rounded-xl text-xs font-bold border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 transition-colors cursor-pointer"
              >
                {isPaused ? 'Resume' : 'Pause'}
              </button>
              <button
                type="button"
                onClick={handleRedirectNow}
                className="px-4 py-1.5 rounded-xl text-xs font-bold bg-primary hover:bg-blue-700 text-white flex items-center gap-1 shadow-none transition-colors cursor-pointer active:scale-95"
              >
                <span>Go Now</span>
                <span className="material-symbols-outlined text-[15px] leading-none">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Animated Dynamic Progress Bar */}
          <div className="w-full bg-blue-100 dark:bg-blue-900/40 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-primary h-1.5 rounded-full transition-all duration-1000 ease-linear"
              style={{ width: `${Math.min(100, Math.max(0, ((totalSeconds - secondsLeft) / totalSeconds) * 100))}%` }}
            />
          </div>
        </div>

        <p className="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
          Your Offer Has Been Activated On The Website Already
        </p>

        {/* Big Dashed Activation Container */}
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl bg-gray-50/60 dark:bg-white/[0.02] py-6 sm:py-7 px-4 text-center">
          {coupon.code ? (
            <div className="flex flex-col items-center justify-center gap-2.5">
              <span className="font-display font-black text-xl sm:text-2xl md:text-3xl text-gray-900 dark:text-white tracking-wider uppercase">
                OFFER ACTIVATED
              </span>
              <div className="inline-flex items-center gap-2 bg-white dark:bg-[#212121] border border-gray-200 dark:border-gray-700 px-4 py-2 rounded-xl shadow-none mt-1">
                <span className="font-mono font-black text-base sm:text-lg text-primary select-all">
                  {coupon.code}
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[14px]">
                    {copied ? 'check' : 'content_copy'}
                  </span>
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-3">
              <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-[#0B192C] dark:text-white tracking-wider uppercase">
                OFFER ACTIVATED
              </h3>
              <button
                type="button"
                onClick={handleRedirectNow}
                className="inline-flex items-center gap-2 bg-primary hover:bg-blue-700 text-white font-extrabold text-xs sm:text-sm px-6 py-2.5 rounded-xl transition-all shadow-none cursor-pointer active:scale-95"
              >
                <span>Shop Deal on {store.name}</span>
                <span className="material-symbols-outlined text-[16px]">open_in_new</span>
              </button>
            </div>
          )}
        </div>

        {/* Go to Store Link */}
        <div className="text-center mt-3">
          <a
            href={storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-xs sm:text-sm text-primary hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
          >
            <span>Go To {store.name} Website</span>
            <span className="material-symbols-outlined text-[15px] leading-none" aria-hidden="true">
              open_in_new
            </span>
          </a>
        </div>
      </div>

      {/* ─── 3. Dynamic Metadata Row (Verified, Eligibility, Valid Till) ─── */}
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300 py-3.5 border-y border-gray-100 dark:border-white/10 my-4">
        {/* Verification Status */}
        <div className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
          <span className="material-symbols-outlined text-[16px] leading-none text-emerald-600 dark:text-emerald-400">
            verified
          </span>
          <span>Verified</span>
        </div>

        {/* Bank Partner Offer */}
        {coupon.bank && (
          <div className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-semibold">
            <span className="material-symbols-outlined text-[16px] leading-none text-blue-600 dark:text-blue-400">
              account_balance
            </span>
            <span>{coupon.bank} Offer</span>
          </div>
        )}

        {/* User Eligibility */}
        <div className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-300">
          <span className="material-symbols-outlined text-[16px] leading-none text-gray-400 dark:text-gray-500">
            person
          </span>
          <span>{coupon.userEligibility || 'All Users'}</span>
        </div>

        {/* Validity Date */}
        <div className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-300">
          <span className="material-symbols-outlined text-[16px] leading-none text-gray-400 dark:text-gray-500">
            schedule
          </span>
          <span>Valid Till: {coupon.expiryDate || 'Nov 30, 2026 (MON)'}</span>
        </div>
      </div>

      {/* ─── 4. Promotional Banner Section (Telegram) ─── */}
      <div className="my-5">
        <TelegramPromoBanner />
      </div>

      {/* ─── 5. Terms & Conditions ("T&C's") Section ─── */}
      <div className="mt-7 pt-2">
        <h3 className="font-display font-black text-base sm:text-lg text-gray-900 dark:text-white">
          T&amp;C&apos;s
        </h3>
        <p className="font-sans font-bold text-xs sm:text-sm text-gray-800 dark:text-gray-200 mt-1 mb-3">
          {coupon.id === 'amazon-great-indian-festival'
            ? 'Amazon Great Indian Festival | Diwali Edition'
            : coupon.title}
        </p>

        {coupon.terms && coupon.terms.length > 0 ? (
          <ol className="space-y-2.5 text-xs sm:text-[13px] text-gray-600 dark:text-gray-300 leading-relaxed list-none">
            {coupon.terms.map((term, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="font-semibold text-gray-800 dark:text-gray-200 shrink-0">
                  {idx + 1}.
                </span>
                <span className="flex-1">{formatTermText(term)}</span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            Standard store terms and conditions apply. Limited to valid checkout sessions.
          </p>
        )}
      </div>

      {/* ─── 6. Feedback Section (Did the coupon work? Yes / No) ─── */}
      <div className="mt-8 pt-5 border-t border-gray-100 dark:border-white/10 flex flex-col sm:flex-row items-center justify-center gap-3">
        <span className="font-semibold text-xs sm:text-sm text-gray-700 dark:text-gray-300">
          Did the coupon work?
        </span>

        {feedback === null ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFeedback('yes')}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200 hover:border-emerald-500 hover:text-emerald-600 dark:hover:border-emerald-500 dark:hover:text-emerald-400 transition-colors shadow-none cursor-pointer select-none"
            >
              <span className="material-symbols-outlined text-[15px] leading-none text-emerald-600 dark:text-emerald-400">
                thumb_up
              </span>
              <span>Yes</span>
            </button>

            <button
              type="button"
              onClick={() => setFeedback('no')}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200 hover:border-rose-500 hover:text-rose-600 dark:hover:border-rose-500 dark:hover:text-rose-400 transition-colors shadow-none cursor-pointer select-none"
            >
              <span className="material-symbols-outlined text-[15px] leading-none text-rose-500">
                thumb_down
              </span>
              <span>No</span>
            </button>
          </div>
        ) : (
          <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg border border-emerald-200/60 dark:border-emerald-900/40">
            <span className="material-symbols-outlined text-[15px]">check_circle</span>
            <span>
              {feedback === 'yes'
                ? 'Thanks for your feedback! Glad this deal saved you money.'
                : 'Thanks for letting us know! Our review team has been notified.'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
