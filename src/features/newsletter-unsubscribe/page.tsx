'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import PageShell from '@/shared/components/layout/PageShell';
import { localeHref } from '@/shared/lib/locale';

interface NewsletterUnsubscribePageProps {
  country: string;
}

const SUBSCRIBED_EMAIL = 'jane.doe@email.com';

const REASONS = [
  { id: 'too-many', label: 'Too many emails' },
  { id: 'not-relevant', label: 'Not relevant to me' },
  { id: 'never-signed-up', label: 'I never signed up for this' },
  { id: 'spam', label: 'Feels like spam' },
  { id: 'other', label: 'Other' },
];

const STILL_RECEIVE = [
  { icon: 'receipt_long', label: 'Order confirmations' },
  { icon: 'security', label: 'Security alerts' },
  { icon: 'support_agent', label: 'Support replies' },
];

const PERKS = [
  { icon: 'bolt', title: 'Flash Deal Alerts', description: 'Be first in line the second a lightning deal goes live.' },
  { icon: 'sell', title: 'Exclusive Coupon Codes', description: 'Subscriber-only codes you won’t find anywhere else on the site.' },
  { icon: 'trending_down', title: 'Price Drop Tracking', description: 'Get notified the moment a wishlisted item drops in price.' },
  { icon: 'calendar_month', title: 'Weekly Savings Digest', description: 'A curated Sunday roundup of the week’s best verified deals.' },
];

interface Preference {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
}

const INITIAL_PREFERENCES: Preference[] = [
  { id: 'flash', label: 'Flash & Lightning Deals', description: 'Time-sensitive alerts for deals ending soon.', enabled: true },
  { id: 'codes', label: 'Exclusive Coupon Codes', description: 'Subscriber-only promo codes.', enabled: true },
  { id: 'digest', label: 'Weekly Savings Digest', description: 'One email every Sunday with top picks.', enabled: true },
  { id: 'price-drops', label: 'Price Drop Alerts', description: 'Notified when a saved item gets cheaper.', enabled: false },
  { id: 'festivals', label: 'Festival & Sale Announcements', description: 'Heads-up before major seasonal sales.', enabled: true },
];

function ToggleSwitch({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={onToggle}
      className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
        enabled ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
          enabled ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );
}

export default function NewsletterUnsubscribePage({ country }: NewsletterUnsubscribePageProps) {
  const [isUnsubscribed, setIsUnsubscribed] = useState(false);
  const [reason, setReason] = useState('too-many');
  const [otherReason, setOtherReason] = useState('');
  const [switchedToDigest, setSwitchedToDigest] = useState(false);

  const [preferences, setPreferences] = useState<Preference[]>(INITIAL_PREFERENCES);
  const [preferencesSaved, setPreferencesSaved] = useState(false);

  const togglePreference = (id: string) => {
    setPreferences((prev) =>
      prev.map((pref) => (pref.id === id ? { ...pref, enabled: !pref.enabled } : pref))
    );
    setPreferencesSaved(false);
  };

  const handleSavePreferences = () => {
    setPreferencesSaved(true);
    setTimeout(() => setPreferencesSaved(false), 2500);
  };

  const handleSwitchToDigest = () => {
    setSwitchedToDigest(true);
  };

  const handleConfirmUnsubscribe = () => {
    setIsUnsubscribed(true);
  };

  const handleResubscribe = () => {
    setIsUnsubscribed(false);
    setReason('too-many');
    setOtherReason('');
    setSwitchedToDigest(false);
  };

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'Newsletter Unsubscribe' },
      ]}
    >
      {/* Hero Header Card */}
      <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-6 md:p-8 shadow-xs mb-8 overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 text-primary text-xs font-bold mb-3">
              <span className="material-symbols-outlined text-[14px] leading-none">unsubscribe</span>
              Email Preferences
            </div>
            <h1 className="font-display font-black text-2xl md:text-3xl text-gray-900 dark:text-white leading-tight">
              Manage Your Newsletter
            </h1>
            <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
              We&apos;re sorry to see you go. Fine-tune your deal alerts, adjust delivery frequency, or confirm your unsubscribe request below.
            </p>
          </div>
          <div className="hidden lg:flex shrink-0 w-24 h-24 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[48px] leading-none">mail_lock</span>
          </div>
        </div>
      </div>

      <div className="relative max-w-2xl bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-6 md:p-8 mb-8 overflow-hidden">
        {isUnsubscribed ? (
          <div className="text-center py-4 space-y-5">
            <div className="w-14 h-14 bg-green-100 dark:bg-green-950/60 border border-green-500/40 rounded-full flex items-center justify-center mx-auto text-green-600 dark:text-green-400">
              <span className="material-symbols-outlined text-[28px] leading-none">check</span>
            </div>
            <div>
              <h2 className="font-display font-extrabold text-2xl text-gray-900 dark:text-white mb-2">
                You&apos;ve Been Removed
              </h2>
              <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 max-w-sm mx-auto leading-relaxed">
                <span className="font-bold text-gray-900 dark:text-white">{SUBSCRIBED_EMAIL}</span> will
                no longer receive marketing emails, deal alerts, or the weekly digest from DealQuest.
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-white/10 rounded-xl p-4 text-left max-w-sm mx-auto">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                You&apos;ll still receive
              </p>
              <ul className="space-y-1.5">
                {STILL_RECEIVE.map((item) => (
                  <li key={item.label} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 font-semibold">
                    <span className="material-symbols-outlined text-primary text-[16px] leading-none">{item.icon}</span>
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href={localeHref(country, '/')}
                className="w-full sm:w-auto px-6 py-2.5 bg-primary hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-btn-blue transition-colors text-center"
              >
                Back to DealQuest
              </Link>
              <button
                type="button"
                onClick={handleResubscribe}
                className="w-full sm:w-auto px-6 py-2.5 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-primary text-gray-700 dark:text-gray-300 hover:text-primary font-bold text-sm rounded-xl transition-colors"
              >
                Actually, Resubscribe Me
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-gray-800">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-[20px] leading-none">mail</span>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Currently subscribed as
                </p>
                <p className="font-display font-bold text-base text-gray-900 dark:text-white">
                  {SUBSCRIBED_EMAIL}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-display font-bold text-base text-gray-900 dark:text-white mb-3">
                Why are you leaving?
              </h3>
              <div className="space-y-2">
                {REASONS.map((r) => (
                  <label
                    key={r.id}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl border cursor-pointer transition-colors ${
                      reason === r.id
                        ? 'border-primary bg-primary/5 dark:bg-primary/10'
                        : 'border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="unsubscribe-reason"
                      value={r.id}
                      checked={reason === r.id}
                      onChange={() => setReason(r.id)}
                      className="w-4 h-4 text-primary focus:ring-primary border-gray-300 dark:border-gray-600 shrink-0"
                    />
                    <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">{r.label}</span>
                  </label>
                ))}
              </div>
              {reason === 'other' && (
                <textarea
                  rows={3}
                  placeholder="Tell us a bit more..."
                  value={otherReason}
                  onChange={(e) => setOtherReason(e.target.value)}
                  className="mt-3 w-full px-3.5 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary resize-none"
                />
              )}
            </div>

            <div className="bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40 rounded-xl p-5">
              {switchedToDigest ? (
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
                  <span className="material-symbols-outlined text-[18px] leading-none">check_circle</span>
                  Switched to weekly digest! You&apos;ll hear from us just once a week.
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-[18px] leading-none">lightbulb</span>
                    <h4 className="font-display font-bold text-sm text-emerald-800 dark:text-emerald-300">
                      Not ready to say goodbye?
                    </h4>
                  </div>
                  <p className="text-xs text-emerald-800/90 dark:text-emerald-300/90 leading-relaxed mb-3">
                    Instead of unsubscribing completely, switch to our once-a-week digest — the
                    best deals only, without the daily inbox noise.
                  </p>
                  <button
                    type="button"
                    onClick={handleSwitchToDigest}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
                  >
                    Switch to Weekly Digest Instead
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleConfirmUnsubscribe}
                className="w-full sm:w-auto px-6 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm rounded-xl shadow-xs transition-colors"
              >
                Confirm Unsubscribe
              </button>
              <Link
                href={localeHref(country, '/')}
                className="w-full sm:w-auto px-6 py-2.5 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-primary text-gray-700 dark:text-gray-300 hover:text-primary font-bold text-sm rounded-xl transition-colors text-center"
              >
                Keep My Subscription
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* What you're missing */}
      <section className="mb-8">
        <h2 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white mb-5">
          What You&apos;re Missing
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PERKS.map((perk) => (
            <div
              key={perk.title}
              className="bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-5"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900/40 flex items-center justify-center text-primary mb-3.5">
                <span className="material-symbols-outlined text-[20px] leading-none">{perk.icon}</span>
              </div>
              <h3 className="font-display font-bold text-sm text-gray-900 dark:text-white mb-1.5">
                {perk.title}
              </h3>
              <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {perk.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Manage preferences */}
      <section className="mb-8">
        <h2 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white mb-5">
          Manage Preferences
        </h2>
        <div className="max-w-2xl bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-6 md:p-8">
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mb-5">
            Prefer to fine-tune instead of unsubscribing entirely? Toggle exactly what you want to hear about.
          </p>
          <div className="space-y-4">
            {preferences.map((pref) => (
              <div key={pref.id} className="flex items-center justify-between gap-4 py-2 border-b border-gray-100 dark:border-gray-800 last:border-b-0 last:pb-0">
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{pref.label}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{pref.description}</p>
                </div>
                <ToggleSwitch enabled={pref.enabled} onToggle={() => togglePreference(pref.id)} />
              </div>
            ))}
          </div>
          <div className="pt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={handleSavePreferences}
              className="px-6 py-2.5 bg-primary hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-btn-blue transition-colors flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[16px] leading-none">save</span>
              Save My Preferences
            </button>
            {preferencesSaved && (
              <span className="flex items-center gap-1.5 text-sm font-bold text-green-600 dark:text-green-400">
                <span className="material-symbols-outlined text-[16px] leading-none">check_circle</span>
                Saved!
              </span>
            )}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
