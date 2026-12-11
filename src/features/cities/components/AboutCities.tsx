'use client';

import React, { useState } from 'react';

const FAQ_ITEMS = [
  {
    question: 'How do city-specific coupons and promo codes work?',
    answer:
      'City-specific coupons are tailored discounts provided by national and regional retailers for shoppers within specific metropolitan and municipal zones. These include local food delivery discounts, regional ride-sharing promotions, in-store shopping vouchers, and city-exclusive electronics sales.',
  },
  {
    question: 'Can I redeem city coupons online or only in physical stores?',
    answer:
      'Many city vouchers can be applied online during digital checkout by matching your delivery pin code or city location. Additionally, select partner stores offer barcode or alphanumeric promo codes that you can present directly at checkout in local physical stores.',
  },
  {
    question: 'Are regional bank discounts and cashback valid across all cities?',
    answer:
      'Most bank credit and debit card instant discounts are valid nationwide, but certain banking partners feature special dining, grocery, or festive cashback bonuses for specific regional hubs (e.g. Mumbai, Delhi-NCR, Bangalore, Hyderabad).',
  },
  {
    question: 'How frequently are city-exclusive deals refreshed?',
    answer:
      'Our team verifies and updates regional discounts daily. We validate voucher expiration dates and test promo code redemption rates to ensure you always have access to 100% active and working savings.',
  },
];

export default function AboutCities() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section
      id="about-cities"
      className="bg-white dark:bg-card-dark rounded-xl border dark:border-2 border-gray-100 dark:border-white/10 p-5 sm:p-6 md:p-7 shadow-none relative overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-100 dark:border-gray-800 relative z-10">
        <div className="w-10 h-10 bg-blue-50 dark:bg-blue-950/40 rounded-xl flex items-center justify-center border border-blue-100 dark:border-blue-900/40 text-[#0066FF] dark:text-blue-400 shrink-0">
          <span className="material-symbols-outlined text-[20px] leading-none">info</span>
        </div>
        <div>
          <h2 className="font-display font-black text-xl sm:text-2xl text-gray-900 dark:text-white tracking-tight leading-tight">
            About Our City Deals
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
            Learn how we organize, verify, and deliver hyper-local regional discounts
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-start">
        {/* Left Column: Descriptive text */}
        <div className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed space-y-3.5">
          <p>
            Welcome to the <strong className="text-gray-900 dark:text-white font-bold">DealQuest City Hub</strong>. Smart shopping starts right in your hometown! We curate verified discounts, flash deals, and partner vouchers across <span className="text-[#0066FF] font-bold">50+ major cities</span>.
          </p>
          <p>
            From metro food deliveries and weekend entertainment passes to local apparel outlets and regional electronics sales, we make sure you get the maximum value on every neighborhood purchase.
          </p>

          <h3 className="font-display font-black text-base text-gray-900 dark:text-white pt-2 flex items-center gap-2">
            <span className="material-symbols-outlined text-[#0066FF] text-[18px] leading-none">tips_and_updates</span>
            Why Shop by City?
          </h3>
          <ul className="space-y-2.5">
            <li className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-[#10B981] text-[16px] leading-none shrink-0 mt-0.5">check_circle</span>
              <span><strong className="text-gray-900 dark:text-white">Hyper-Local Savings:</strong> Access discounts negotiated specifically for your city and regional merchant networks.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-[#10B981] text-[16px] leading-none shrink-0 mt-0.5">check_circle</span>
              <span><strong className="text-gray-900 dark:text-white">Online &amp; In-Store Codes:</strong> Seamlessly redeem promo codes online or present vouchers at partner retail locations.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-[#10B981] text-[16px] leading-none shrink-0 mt-0.5">check_circle</span>
              <span><strong className="text-gray-900 dark:text-white">Regional Bank &amp; Wallet Offers:</strong> Extra cashback on credit cards, UPI, and instant EMI payment methods.</span>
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
