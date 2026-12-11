'use client';

import React, { useState } from 'react';

const FAQ_ITEMS = [
  {
    question: 'When do festival sales typically start and how long do they last?',
    answer:
      'Major festival sales (such as Diwali Dhamaka, Black Friday, and Independence Day) typically kick off 3 to 7 days before the main holiday date, with VIP or Prime early access often opening 24 hours prior. Flash sales usually run for 4 to 6 days or until promotional inventories are exhausted.',
  },
  {
    question: 'Can festival coupon codes be combined with bank credit/debit card offers?',
    answer:
      'Yes! One of the biggest advantages of festive shopping is deal stacking. In most stores, you can apply an instant store coupon code or brand voucher at checkout, and then receive an additional 10% to 15% instant discount or cashback when paying with partner bank credit or debit cards.',
  },
  {
    question: 'How do I ensure I do not miss limited-time flash deals and early bird sales?',
    answer:
      'Use the "Remind Me" alert option on any of our upcoming festival cards to receive real-time email reminders right before deals go live. You can also bookmark this festivals page to check our live verified countdown tracker.',
  },
  {
    question: 'Are festive discount codes applicable to high-value items like electronics and smartphones?',
    answer:
      'Absolutely. Festive events feature the year’s highest discounts on smartphones, 4K Smart TVs, laptops, and home appliances. Retailers also bundle free gifts, exchange bonuses on old devices, and no-cost EMI options during these peak sale windows.',
  },
];

export default function AboutFestivals() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section
      id="about-festivals"
      className="bg-white dark:bg-card-dark rounded-xl border dark:border-2 border-gray-100 dark:border-white/10 p-5 sm:p-6 md:p-7 shadow-xs relative overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-100 dark:border-gray-800 relative z-10">
        <div className="w-10 h-10 bg-blue-50 dark:bg-blue-950/40 rounded-xl flex items-center justify-center border border-blue-100 dark:border-blue-900/40 text-[#0066FF] dark:text-blue-400 shrink-0">
          <span className="material-symbols-outlined text-[18px] leading-none">info</span>
        </div>
        <div>
          <h2 className="font-display font-black text-xl sm:text-2xl text-gray-900 dark:text-white tracking-tight leading-tight">
            About Our Festival Sales
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
            Learn how to maximize savings with hand-verified promo codes and bank stackable discounts
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-start">
        {/* Left Column: Descriptive text */}
        <div className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed space-y-3.5">
          <p>
            Welcome to the <strong className="text-gray-900 dark:text-white font-bold">DealQuest Festival Hub</strong>. Festival seasons are the grandest shopping periods of the entire year, offering massive savings, exclusive brand launches, and storewide clearance deals.
          </p>
          <p>
            Whether you are preparing for family gatherings, upgrading home tech, buying festive jewelry, or booking holiday flights, our team verifies and indexes every active voucher to help you save maximum money.
          </p>

          <h3 className="font-display font-black text-base text-gray-900 dark:text-white pt-2 flex items-center gap-2">
            <span className="material-symbols-outlined text-[#0066FF] text-[16px] leading-none">tips_and_updates</span>
            Why Shop During Festival Sales?
          </h3>
          <ul className="space-y-2.5">
            <li className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-[#10B981] text-[15px] leading-none shrink-0 mt-0.5">check_circle</span>
              <span><strong className="text-gray-900 dark:text-white">Peak Annual Discounts:</strong> Access the deepest price slashes of up to 80% OFF across premium electronics, fashion, and home goods.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-[#10B981] text-[15px] leading-none shrink-0 mt-0.5">check_circle</span>
              <span><strong className="text-gray-900 dark:text-white">Stackable Bank Bonuses:</strong> Combine merchant coupon codes with instant credit card discounts and no-cost EMI incentives.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-[#10B981] text-[15px] leading-none shrink-0 mt-0.5">check_circle</span>
              <span><strong className="text-gray-900 dark:text-white">Live Countdown &amp; Alerts:</strong> Track active and upcoming sale dates with real-time countdown clocks and instant email alerts.</span>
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
                  className={`material-symbols-outlined text-gray-400 dark:text-gray-300 text-[18px] leading-none transition-transform duration-200 shrink-0 ${
                    openFaq === idx ? 'rotate-180 text-[#0066FF]' : ''
                  }`}
                >
                  keyboard_arrow_down
                </span>
              </button>
              {openFaq === idx && (
                <div className="p-3.5 pt-0 text-xs sm:text-sm text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-800/80 leading-relaxed animate-fade-in">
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
