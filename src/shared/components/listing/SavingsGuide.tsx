'use client';

import React, { useState } from 'react';

interface SavingsGuideProps {
  subjectName: string;
}

type GuideTab = 'overview' | 'tips' | 'faq';

const TABS: { key: GuideTab; label: string; icon: string }[] = [
  { key: 'overview', label: 'Overview', icon: 'auto_stories' },
  { key: 'tips', label: 'Pro Tips', icon: 'tips_and_updates' },
  { key: 'faq', label: 'FAQ', icon: 'help' },
];

const FAQ_ITEMS = [
  {
    q: 'How do I use a coupon code?',
    a: 'Click "SHOW CODE" to reveal and copy the promo code to your clipboard. Then visit the store, add items to your cart, and paste the code into the promo code box at checkout before payment.',
  },
  {
    q: 'Why did a coupon code not work?',
    a: 'Coupons may have brand exclusions, minimum purchase thresholds, or have reached their redemption quota. Try another verified coupon from our list — we update offers every day.',
  },
  {
    q: 'Can I combine multiple coupons?',
    a: 'Most retailers allow only one promo code per transaction. However, you can often stack a storewide promo code with eligible bank or credit card discounts for extra savings.',
  },
];

export default function SavingsGuide({ subjectName }: SavingsGuideProps) {
  const [tab, setTab] = useState<GuideTab>('overview');

  return (
    <div className="relative overflow-hidden bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-6 md:p-7 shadow-xs">
      <div className="flex items-center gap-2.5 mb-5 pb-3.5 border-b border-gray-100 dark:border-white/10">
        <div className="w-8 h-8 rounded-full bg-[#EBF3FF] dark:bg-blue-950/60 flex items-center justify-center text-[#0066FF] dark:text-blue-400 shrink-0">
          <span className="material-symbols-outlined text-[19px] leading-none">tips_and_updates</span>
        </div>
        <h2 className="font-display font-black text-xl text-gray-900 dark:text-white tracking-tight">
          {subjectName} Savings Guide
        </h2>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 dark:bg-gray-800/80 rounded-xl p-1 w-fit mb-5">
        {TABS.map(({ key, label, icon }) => {
          const isActive = tab === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                isActive
                  ? 'bg-white dark:bg-card-dark text-[#0066FF] shadow-2xs'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <span className="material-symbols-outlined text-sm leading-none">{icon}</span>
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Overview Tab Content */}
      {tab === 'overview' && (
        <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed space-y-3">
          <p>
            Looking for the highest discount on {subjectName}? We hand-test each coupon code daily and track all
            ongoing flash sales, bank partnerships, and seasonal promotions.
          </p>
          <p>
            All codes tagged <strong className="text-emerald-600 dark:text-emerald-400">Verified</strong> have been
            confirmed working by our deal editors within the past 24 hours. Codes marked{' '}
            <strong className="text-amber-600 dark:text-amber-400">Exclusive</strong> are special rates arranged
            directly with the retailer.
          </p>
        </div>
      )}

      {/* Pro Tips Tab Content */}
      {tab === 'tips' && (
        <ul className="space-y-2.5 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
          <li className="flex items-start gap-2.5 p-3 rounded-xl bg-gray-50/70 dark:bg-white/5 border border-gray-100 dark:border-white/5">
            <span className="material-symbols-outlined text-[#0066FF] text-[18px] leading-none shrink-0 mt-0.5">
              layers
            </span>
            <span>
              <strong>Stack Bank Offers:</strong> Check if an eligible bank credit or debit card offer is active to earn
              an additional 10% instant discount on top of your coupon code.
            </span>
          </li>
          <li className="flex items-start gap-2.5 p-3 rounded-xl bg-gray-50/70 dark:bg-white/5 border border-gray-100 dark:border-white/5">
            <span className="material-symbols-outlined text-[#0066FF] text-[18px] leading-none shrink-0 mt-0.5">
              timer
            </span>
            <span>
              <strong>Watch Ending Soon Deals:</strong> Expiring promo codes frequently offer the highest percentages off
              clearance lines and seasonal categories.
            </span>
          </li>
          <li className="flex items-start gap-2.5 p-3 rounded-xl bg-gray-50/70 dark:bg-white/5 border border-gray-100 dark:border-white/5">
            <span className="material-symbols-outlined text-[#0066FF] text-[18px] leading-none shrink-0 mt-0.5">
              shopping_cart_checkout
            </span>
            <span>
              <strong>First-Time Shopper Discounts:</strong> New customer promo codes usually have lower cart minimums and
              guarantee instant flat savings.
            </span>
          </li>
        </ul>
      )}

      {/* FAQ Tab Content */}
      {tab === 'faq' && (
        <div className="space-y-2">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.q}
              className="group border border-gray-100 dark:border-white/10 rounded-xl p-3.5 bg-gray-50/50 dark:bg-white/5 transition-colors"
            >
              <summary className="flex items-center justify-between cursor-pointer list-none font-bold text-xs sm:text-sm text-gray-800 dark:text-white select-none">
                <span>{item.q}</span>
                <span className="material-symbols-outlined text-base leading-none group-open:rotate-180 transition-transform text-gray-400">
                  expand_more
                </span>
              </summary>
              <p className="mt-2.5 text-xs text-gray-500 dark:text-gray-400 leading-relaxed pt-2 border-t border-gray-100 dark:border-white/5">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}
