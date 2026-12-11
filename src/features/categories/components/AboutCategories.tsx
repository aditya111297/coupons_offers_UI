'use client';

import React, { useState } from 'react';
import { FAQ_ITEMS } from '@/features/categories/data/faq';

export default function AboutCategories() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section
      id="about-categories"
      className="bg-white dark:bg-card-dark rounded-xl border dark:border-2 border-gray-100 dark:border-white/10 p-5 sm:p-6 md:p-7 shadow-none relative overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-100 dark:border-gray-800 relative z-10">
        <div className="w-10 h-10 bg-blue-50 dark:bg-blue-950/40 rounded-xl flex items-center justify-center border border-blue-100 dark:border-blue-900/40 text-[#0066FF] dark:text-blue-400 shrink-0">
          <span className="material-symbols-outlined icon-20 text-[20px] leading-none">info</span>
        </div>
        <div>
          <h2 className="font-display font-black text-xl sm:text-2xl text-gray-900 dark:text-white tracking-tight leading-tight">
            About Our Categories
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
            Learn how we organize, verify, and deliver category discounts
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-start">
        {/* Left Column: Descriptive text */}
        <div className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed space-y-3.5">
          <p>
            Welcome to the <strong className="text-gray-900 dark:text-white font-bold">DealQuest Category Hub</strong>. Every smart purchase starts with a category! We track live coupons and exclusive offers across <span className="text-[#0066FF] font-bold">50+ shopping categories</span>.
          </p>
          <p>
            From the latest smartphone launches and PC gaming rigs to everyday grocery essentials, beauty serums, and flight bookings, we ensure you always find the best discount before completing checkout.
          </p>

          <h3 className="font-display font-black text-base text-gray-900 dark:text-white pt-2 flex items-center gap-2">
            <span className="material-symbols-outlined text-[#0066FF] text-[18px] leading-none">tips_and_updates</span>
            Why Shop by Category?
          </h3>
          <ul className="space-y-2.5">
            <li className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-[#10B981] text-[16px] leading-none shrink-0 mt-0.5">check_circle</span>
              <span><strong className="text-gray-900 dark:text-white">Category-Wise Comparison:</strong> Compare promotions across multiple competing retailers to secure maximum discount value.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-[#10B981] text-[16px] leading-none shrink-0 mt-0.5">check_circle</span>
              <span><strong className="text-gray-900 dark:text-white">Instant Code Verification:</strong> Tested daily with real shopper feedback to guarantee working promo vouchers.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-[#10B981] text-[16px] leading-none shrink-0 mt-0.5">check_circle</span>
              <span><strong className="text-gray-900 dark:text-white">Bank &amp; Wallet Offers:</strong> Extra cashback on credit cards, UPI, and instant EMI payments.</span>
            </li>
          </ul>
        </div>

        {/* Right Column: FAQ Accordion */}
        <div className="space-y-2.5">
          <h3 className="font-display font-black text-base text-gray-900 dark:text-white mb-3">
            Frequently Asked Questions
          </h3>
          {FAQ_ITEMS.map((faq, idx) => (
            <div
              key={idx}
              className="border border-gray-100 dark:border-white/10 rounded-xl overflow-hidden bg-gray-50/70 dark:bg-gray-800/40 transition-all"
            >
              <button
                type="button"
                onClick={() => toggleFaq(idx)}
                className="w-full p-3.5 text-left font-display font-bold text-xs sm:text-sm text-gray-900 dark:text-white flex items-center justify-between gap-3 cursor-pointer hover:bg-gray-100/60 dark:hover:bg-gray-700/40 transition-colors"
              >
                <span>{faq.question}</span>
                <span
                  className={`material-symbols-outlined text-gray-400 text-[18px] leading-none transition-transform duration-200 shrink-0 ${
                    openFaq === idx ? 'rotate-180 text-[#0066FF]' : ''
                  }`}
                >
                  expand_more
                </span>
              </button>
              {openFaq === idx && (
                <div className="px-3.5 pb-3.5 text-xs text-gray-500 dark:text-gray-400 border-t border-gray-200/60 dark:border-gray-700/60 pt-2.5 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
