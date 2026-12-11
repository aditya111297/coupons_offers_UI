'use client';

import React, { useState } from 'react';
import PageShell from '@/shared/components/layout/PageShell';
import { localeHref } from '@/shared/lib/locale';

interface AffiliateDisclosurePageProps {
  country: string;
}

const LINK_CARDS = [
  {
    icon: 'link',
    title: 'How the Links Work',
    description:
      'Many of the "Get Deal" and "Show Code" buttons on DealQuest carry a special tracking tag. When you click through and shop, the retailer knows the visit came from us.',
  },
  {
    icon: 'payments',
    title: 'When We Earn a Commission',
    description:
      'If your visit results in a qualifying purchase, the retailer or affiliate network pays DealQuest a small commission. You never pay anything extra for using our links.',
  },
];

const FREE_CARDS = [
  {
    icon: 'block',
    title: 'No Clutter, No Ads',
    description:
      'Affiliate commissions replace the need for banner ads and pop-ups, so you get a clean, distraction-free browsing experience.',
  },
  {
    icon: 'travel_explore',
    title: 'Fuels Our Deal-Hunting Team',
    description:
      'Commissions fund the researchers and editors who verify thousands of coupons every single day so you don’t have to.',
  },
  {
    icon: 'gavel',
    title: 'Editorial Independence',
    description:
      'Our editors choose what to feature based on savings value, not commission size. Revenue supports the site — it never dictates the content.',
  },
];

const PARTNER_NETWORKS = [
  'Amazon Associates',
  'Commission Junction',
  'Rakuten Advertising',
  'Impact Radius',
  'ShareASale',
  'AvantLink',
  '500+ more',
];

const EDITORIAL_PROMISE = [
  'We never inflate listed prices to cover affiliate commissions — the price you see is the retailer’s real price.',
  'Commission rates never influence how deals are ranked, sorted, or featured on our homepage or category pages.',
  'We do not track you across the web without your consent — our cookie banner lets you opt out at any time.',
  'Any relationship we have with a store or network is disclosed here and, where relevant, directly on the page.',
];

const FAQS = [
  {
    question: 'Does affiliate revenue cost me anything as a shopper?',
    answer:
      'No. Clicking an affiliate link never changes the price you pay. The commission is paid by the retailer out of their own marketing budget, not added to your checkout total.',
  },
  {
    question: 'Do affiliate links affect which deals rank higher on the site?',
    answer:
      'No. Our ranking algorithm and editorial team prioritize discount size, verification status, and popularity. Commission rates are never a ranking input.',
  },
  {
    question: 'Will an ad-blocker stop affiliate links from working?',
    answer:
      'Some aggressive ad-blockers can strip tracking parameters, which may prevent us from earning a commission on your visit — but it will never prevent you from seeing or using a coupon code.',
  },
  {
    question: 'Are coupons still verified regardless of the commission we earn?',
    answer:
      'Yes. Every coupon, whether it pays us a commission or not, goes through the same verification process before it’s published or kept live on the site.',
  },
  {
    question: 'Is sponsored or paid content labeled differently from regular deals?',
    answer:
      'Yes. Any placement that a brand has paid for directly (separate from standard affiliate commissions) is clearly labeled "Sponsored" or "Promoted" wherever it appears.',
  },
  {
    question: 'How do I opt out of affiliate tracking?',
    answer:
      'You can manage cookie and tracking preferences at any time from our cookie consent banner, or by adjusting your browser’s privacy settings to block third-party cookies.',
  },
];

export default function AffiliateDisclosurePage({ country }: AffiliateDisclosurePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'Affiliate Disclosure' },
      ]}
    >
      {/* Intro Hero Card */}
      <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-6 md:p-8 shadow-xs mb-8 overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 text-primary text-xs font-bold mb-3">
              <span className="material-symbols-outlined text-[14px] leading-none">verified</span>
              Transparency First
            </div>
            <h1 className="font-display font-black text-2xl md:text-3xl text-gray-900 dark:text-white leading-tight">
              Transparency Is Our Top Priority
            </h1>
            <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
              DealQuest is free to use because of affiliate partnerships with the stores and
              networks we feature. This page explains exactly how that works and what it means
              for you as a shopper.
            </p>
          </div>
          <div className="hidden lg:flex shrink-0 w-24 h-24 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[48px] leading-none">handshake</span>
          </div>
        </div>
      </div>

      {/* What is an Affiliate Link */}
      <section className="mb-8">
        <h2 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white mb-5">
          What Is an Affiliate Link?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {LINK_CARDS.map((card) => (
            <div
              key={card.title}
              className="bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-5"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-3.5">
                <span className="material-symbols-outlined text-[20px] leading-none">{card.icon}</span>
              </div>
              <h3 className="font-display font-bold text-base text-gray-900 dark:text-white mb-1.5">
                {card.title}
              </h3>
              <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it keeps DealQuest free */}
      <section className="mb-8">
        <h2 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white mb-5">
          How It Keeps DealQuest Free
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FREE_CARDS.map((card) => (
            <div
              key={card.title}
              className="bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-5"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-400 mb-3.5">
                <span className="material-symbols-outlined text-[20px] leading-none">{card.icon}</span>
              </div>
              <h3 className="font-display font-bold text-sm text-gray-900 dark:text-white mb-1.5">
                {card.title}
              </h3>
              <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Partner programs */}
      <section className="mb-8">
        <h2 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white mb-2">
          Our Partner Programs
        </h2>
        <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mb-5 max-w-2xl">
          We work with dozens of affiliate networks that connect us to thousands of retailers
          worldwide. A few of the larger networks we participate in:
        </p>
        <div className="flex flex-wrap gap-2.5">
          {PARTNER_NETWORKS.map((network) => (
            <span
              key={network}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                network === '500+ more'
                  ? 'bg-primary/10 border-primary/30 text-primary font-bold'
                  : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300'
              }`}
            >
              {network}
            </span>
          ))}
        </div>
      </section>

      {/* Editorial promise */}
      <section className="mb-8">
        <h2 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white mb-5">
          Our Editorial Promise
        </h2>
        <div className="bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-6 md:p-8">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EDITORIAL_PROMISE.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-[18px] leading-none shrink-0 mt-0.5">
                  check_circle
                </span>
                <span className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-8">
        <h2 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white mb-5">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3 max-w-3xl">
          {FAQS.map((faq, idx) => (
            <div
              key={faq.question}
              className="border border-gray-100 dark:border-white/10 rounded-xl overflow-hidden bg-gray-50/70 dark:bg-gray-800/40 transition-colors"
            >
              <button
                type="button"
                onClick={() => toggleFaq(idx)}
                className="w-full p-4 md:p-5 text-left font-display font-bold text-sm md:text-base text-gray-900 dark:text-white flex items-center justify-between gap-4"
              >
                <span>{faq.question}</span>
                <span
                  className={`material-symbols-outlined text-gray-400 transition-transform shrink-0 text-[18px] leading-none ${
                    openFaq === idx ? 'rotate-180 text-primary' : ''
                  }`}
                >
                  expand_more
                </span>
              </button>
              {openFaq === idx && (
                <div className="px-4 md:px-5 pb-4 md:pb-5 text-sm md:text-base text-gray-600 dark:text-gray-400 border-t border-gray-100 dark:border-white/10 pt-3 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-6 md:p-8 text-center">
        <h2 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white mb-2">
          Still Have Questions?
        </h2>
        <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
          We&apos;re happy to walk through exactly how a specific deal or partnership works.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="mailto:support@dealquest.com"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-blue-700 text-white font-bold text-sm shadow-btn-blue transition-colors"
          >
            <span className="material-symbols-outlined text-[16px] leading-none">mail</span>
            Email Us
          </a>
          <a
            href={localeHref(country, '/privacy')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-primary text-gray-700 dark:text-gray-300 hover:text-primary font-bold text-sm transition-colors"
          >
            <span className="material-symbols-outlined text-[16px] leading-none">privacy_tip</span>
            Read Our Privacy Policy
          </a>
        </div>
      </section>
    </PageShell>
  );
}
