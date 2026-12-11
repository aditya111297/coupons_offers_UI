'use client';

import React, { useState } from 'react';
import { newsletterData } from '@/features/landing/data/newsletter';

const TRUST_BADGES = [
  {
    icon: 'verified_user',
    label: 'Verified Coupons Only',
    iconColor: 'text-[#0066FF]',
  },
  {
    icon: 'block',
    label: 'No Spam',
    iconColor: 'text-orange-500',
  },
  {
    icon: 'notifications_active',
    label: 'Unsubscribe Anytime',
    iconColor: 'text-emerald-500',
  },
];

export const Newsletter: React.FC<{ country?: string }> = ({ country = 'in' }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
      await fetch(BASE_URL + '/notifications/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, country: country || 'in', source: 'newsletter_section' }),
      });
    } catch (err) {
      console.warn('Newsletter section submission error (graceful fallback):', err);
    } finally {
      setSubmitted(true);
    }
  };

  return (
    <section id="newsletter" className="landing-section relative pt-6 sm:pt-8 lg:pt-12">
      <div className="relative w-full">
        {/* Main Card Container */}
        <div className="relative bg-white dark:bg-card-dark rounded-xl border border-gray-100 dark:border-white/10 shadow-[0_10px_35px_rgba(0,0,0,0.04)] dark:shadow-[0_10px_35px_rgba(0,0,0,0.25)] overflow-hidden">
          {/* Desktop Curved Blue Backdrop with Dotted Perforation Line */}
          <div className="hidden lg:block absolute inset-0 pointer-events-none">
            <svg
              viewBox="0 0 1000 500"
              preserveAspectRatio="none"
              className="w-full h-full"
            >
              {/* Blue Curved Right Area */}
              <path
                d="M 540 0 C 542 90, 562 175, 588 245 C 562 315, 542 400, 540 500 L 1000 500 L 1000 0 Z"
                className="fill-[#7FB3FC] dark:fill-[#1e3a6a]"
              />
              {/* Subtle Dotted Coupon Tear Line */}
              <path
                d="M 540 0 C 542 90, 562 175, 588 245 C 562 315, 542 400, 540 500"
                fill="none"
                stroke="white"
                strokeOpacity="0.45"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
            </svg>
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row items-stretch justify-between">
            {/* Left Content Column */}
            <div className="w-full lg:w-[54%] xl:w-[52%] p-6 sm:p-8 md:p-10 lg:p-11 xl:p-13 text-left flex flex-col justify-center">
              {/* Exclusive Savings Badge */}
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#EBF4FF] dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/50 mb-3.5 self-start">
                <span className="material-symbols-outlined icon-12 text-[#0066FF] leading-none select-none">
                  local_offer
                </span>
                <span className="text-[#0066FF] font-black text-[11px] tracking-wider uppercase leading-none">
                  {newsletterData.badge}
                </span>
              </div>

              {/* Headline */}
              <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-[34px] xl:text-[38px] text-gray-950 dark:text-white leading-[1.18] tracking-tight mb-2.5">
                Never Miss A <span className="text-[#0066FF]">Verified Deal</span> Again
              </h2>

              {/* Subtitle */}
              <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm md:text-[14.5px] font-normal leading-relaxed max-w-lg mb-6">
                {newsletterData.subtitle}
              </p>

              {/* Subscription Form */}
              {submitted ? (
                <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-xl text-emerald-700 dark:text-emerald-300 text-sm font-semibold flex items-center gap-2 max-w-md">
                  <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-[18px] leading-none">
                    check_circle
                  </span>
                  <span>🎉 Thank you for subscribing! Check your inbox for exclusive savings.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-2 sm:gap-0 sm:items-center bg-white dark:bg-neutral-900/90 border border-gray-200 dark:border-white/15 rounded-xl p-1.5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] focus-within:border-[#0066FF] focus-within:ring-2 focus-within:ring-blue-100 dark:focus-within:ring-blue-900/30 transition-all max-w-[500px] w-full"
                >
                  <div className="flex items-center flex-1 min-w-0 pl-2.5">
                    <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 text-[18px] leading-none pr-2 select-none">
                      mail
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={newsletterData.placeholder}
                      className="w-full bg-transparent py-2.5 text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-[#0066FF] hover:bg-blue-600 active:scale-95 text-white font-bold text-xs sm:text-sm px-5 sm:px-6 py-3 rounded-xl flex items-center justify-center gap-1.5 shrink-0 transition-all shadow-sm cursor-pointer whitespace-nowrap"
                  >
                    <span>{newsletterData.buttonText}</span>
                    <span className="material-symbols-outlined text-[15px] leading-none select-none">
                      arrow_forward
                    </span>
                  </button>
                </form>
              )}

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 mt-6 text-xs text-gray-600 dark:text-gray-300 font-medium">
                {TRUST_BADGES.map((badge, idx) => (
                  <React.Fragment key={idx}>
                    <div className="flex items-center gap-1.5">
                      <span className={`material-symbols-outlined text-[15px] ${badge.iconColor} leading-none select-none`}>
                        {badge.icon}
                      </span>
                      <span className="text-[12px] sm:text-[13px] font-medium text-gray-600 dark:text-gray-300">
                        {badge.label}
                      </span>
                    </div>
                    {idx < TRUST_BADGES.length - 1 && (
                      <div className="h-3.5 w-px bg-gray-200 dark:bg-white/15 hidden sm:block" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Desktop Right Column Spacer */}
            <div className="hidden lg:block lg:w-[46%] xl:w-[48%] min-h-[360px] pointer-events-none" />

            {/* Mobile/Tablet Bottom Section */}
            <div className="lg:hidden w-full bg-[#7FB3FC] dark:bg-[#1e3a6a] relative pt-8 pb-0 px-4 flex justify-center overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-px border-t border-dashed border-white/50" />
              <img
                src="/images/common/newsletter/women-notice.png"
                alt="Never Miss A Verified Deal"
                className="w-full max-w-[280px] sm:max-w-[340px] h-auto object-contain select-none pointer-events-none drop-shadow-md"
              />
            </div>
          </div>
        </div>

        {/* Desktop 3D Floating Pop-out Character */}
        <div className="hidden lg:flex absolute -top-10 xl:-top-14 bottom-0 right-4 lg:right-6 xl:right-12 2xl:right-16 w-[42%] xl:w-[39%] max-w-[460px] xl:max-w-[500px] pointer-events-none z-20 items-end justify-center">
          <img
            src="/images/common/newsletter/women-notice.png"
            alt="Never Miss A Verified Deal"
            className="h-full w-auto max-w-full object-contain object-bottom select-none drop-shadow-[0_20px_35px_rgba(0,0,0,0.12)]"
          />
        </div>
      </div>
    </section>
  );
};
