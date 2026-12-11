'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import PageShell from '@/shared/components/layout/PageShell';
import { useCountdown } from '@/shared/hooks/useCountdown';
import { localeHref } from '@/shared/lib/locale';

interface ComingSoonPageProps {
  country: string;
}

const CATEGORIES_COMING_SOON = [
  { name: 'Electronics', icon: 'devices' },
  { name: 'Fashion', icon: 'checkroom' },
  { name: 'Travel', icon: 'flight' },
  { name: 'Food', icon: 'restaurant' },
  { name: 'Beauty', icon: 'spa' },
  { name: 'Home & Living', icon: 'chair' },
  { name: 'Gaming', icon: 'sports_esports' },
  { name: 'Health', icon: 'favorite' },
];

const STATS = [
  { icon: 'group', value: '45M+', label: 'Users' },
  { icon: 'storefront', value: '12K+', label: 'Stores' },
  { icon: 'savings', value: '$500M+', label: 'Total Savings' },
  { icon: 'verified', value: '99%', label: 'Verified Deals' },
];

const BUILD_PROGRESS = 78;

export default function ComingSoonPage({ country }: ComingSoonPageProps) {
  const countdown = useCountdown('2026-12-25');

  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNotify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setIsSubmitting(true);
    try {
      const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
      await fetch(BASE_URL + '/notifications/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, country, source: 'coming_soon' }),
      });
    } catch (err) {
      console.warn('Notify subscription error (graceful fallback):', err);
    } finally {
      setIsSubmitting(false);
      setIsSubscribed(true);
    }
  };

  const countdownUnits = countdown
    ? [
        { label: 'Days', value: countdown.days },
        { label: 'Hours', value: countdown.hours },
        { label: 'Min', value: countdown.minutes },
        { label: 'Sec', value: countdown.seconds },
      ]
    : [];

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'Coming Soon' },
      ]}
    >
      <div className="py-8 md:py-14 flex flex-col items-center text-center max-w-4xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 text-primary text-[11px] font-bold uppercase tracking-wider mb-5">
          <span className="material-symbols-outlined text-[13px] leading-none">rocket_launch</span>
          We&apos;re Building Something Epic 🚀
        </span>

        <h1 className="font-display font-black text-2xl md:text-4xl text-gray-900 dark:text-white leading-tight mb-3">
          Coming Soon to DealQuest
        </h1>
        <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-xl mb-8">
          We&apos;re putting the finishing touches on a brand-new DealQuest experience. Here&apos;s
          what&apos;s left on the countdown clock.
        </p>

        {/* Countdown */}
        {countdown && !countdown.expired && (
          <div className="relative grid grid-cols-4 divide-x divide-gray-100 dark:divide-gray-800 bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs mb-8 w-full max-w-md overflow-hidden">
            {countdownUnits.map((unit) => (
              <div key={unit.label} className="text-center py-4 md:py-5">
                <div className="font-display font-black text-2xl md:text-3xl text-gray-900 dark:text-white tabular-nums leading-none mb-1">
                  {String(unit.value).padStart(2, '0')}
                </div>
                <div className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        )}

      {/* Build progress */}
      <div className="w-full max-w-md mb-10">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Page Build Progress
          </span>
          <span className="text-xs font-black text-primary">{BUILD_PROGRESS}%</span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
          <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${BUILD_PROGRESS}%` }} />
        </div>
      </div>

      {/* Notify me */}
      <div className="w-full max-w-md mb-16 md:mb-20">
        {isSubscribed ? (
          <div className="flex items-center gap-3 bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800 rounded-xl p-4 text-left">
            <div className="w-9 h-9 rounded-full bg-green-100 dark:bg-green-900/60 flex items-center justify-center text-green-600 dark:text-green-400 shrink-0">
              <span className="material-symbols-outlined text-[16px] leading-none">check</span>
            </div>
            <p className="text-sm font-bold text-gray-800 dark:text-gray-100">
              You&apos;re on the list! We&apos;ll email you the moment we launch.
            </p>
          </div>
        ) : (
          <form onSubmit={handleNotify} className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-card-dark text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary shadow-sm"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 bg-primary hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-70 shrink-0"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border border-white border-t-transparent rounded-full animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[16px] leading-none">notifications</span>
                  <span>Notify Me</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>

      {/* Categories coming soon */}
      <div className="w-full max-w-4xl mb-16 md:mb-20">
        <h2 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white mb-6">
          Categories Coming Soon
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {CATEGORIES_COMING_SOON.map((cat) => (
            <div
              key={cat.name}
              className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-4 flex flex-col items-center gap-2 overflow-hidden"
            >
              <span className="absolute top-2.5 right-2.5 px-1.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 text-primary text-[9px] font-black uppercase tracking-wider">
                Soon
              </span>
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[18px] leading-none">{cat.icon}</span>
              </div>
              <span className="text-xs md:text-sm font-bold text-gray-800 dark:text-gray-100">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats strip */}
      <div className="w-full max-w-3xl grid grid-cols-2 md:grid-cols-4 gap-4 mb-14 md:mb-16">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-4 text-center overflow-hidden"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-primary mx-auto mb-2">
              <span className="material-symbols-outlined text-[18px] leading-none">{s.icon}</span>
            </div>
            <div className="font-display font-black text-xl md:text-2xl text-gray-900 dark:text-white leading-none">
              {s.value}
            </div>
            <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Closing links */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href={localeHref(country, '/')}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white font-bold text-xs md:text-sm rounded-xl shadow-btn-blue hover:bg-blue-700 transition-colors"
        >
          <span className="material-symbols-outlined text-[16px] leading-none">local_offer</span>
          Browse Live Deals
        </Link>
        <Link
          href={localeHref(country, '/stores')}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 text-gray-800 dark:text-gray-100 font-bold text-xs md:text-sm rounded-xl shadow-xs hover:border-primary/40 transition-colors"
        >
          <span className="material-symbols-outlined text-[16px] leading-none">storefront</span>
          All Stores
        </Link>
      </div>
    </div>
    </PageShell>
  );
}
