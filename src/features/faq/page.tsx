'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import PageShell from '@/shared/components/layout/PageShell';
import { localeHref } from '@/shared/lib/locale';

interface FaqPageProps {
  country: string;
}

interface FaqEntry {
  q: string;
  a: string;
}

interface Topic {
  id: string;
  label: string;
  icon: string;
  faqs: FaqEntry[];
}

const TOPICS: Topic[] = [
  {
    id: 'trending',
    label: 'Trending Now',
    icon: 'trending_up',
    faqs: [
      {
        q: 'Are all the coupons on DealQuest verified?',
        a: 'Yes. Every coupon carries a verified badge once our team or community confirms it works, and codes are re-tested regularly so listings stay accurate.',
      },
      {
        q: 'Is DealQuest free to use?',
        a: 'Completely free. We earn a small commission from partner stores when you shop through our links, at no extra cost to you.',
      },
      {
        q: 'Why did a coupon stop working right after I saw it?',
        a: 'Retailers can end promotions early or cap the number of redemptions. If a code fails, tap "Report" on the coupon so our team can update it fast.',
      },
    ],
  },
  {
    id: 'account',
    label: 'Account Management',
    icon: 'manage_accounts',
    faqs: [
      {
        q: 'Do I need an account to use coupons?',
        a: 'No account is required to browse or copy coupon codes. Creating a free account just lets you save favorite stores and track deals you\'ve used.',
      },
      {
        q: 'How do I change my email or password?',
        a: 'Go to your account settings from the profile menu, where you can update your email, password, and notification preferences at any time.',
      },
      {
        q: 'How do I delete my account?',
        a: 'Visit account settings and select "Delete Account" at the bottom of the page. This permanently removes your saved stores, alerts, and personal data.',
      },
    ],
  },
  {
    id: 'using-coupons',
    label: 'Using Coupons',
    icon: 'confirmation_number',
    faqs: [
      {
        q: 'How do I redeem a coupon code?',
        a: 'Click "Get Code" on any offer, copy the code that appears, and paste it into the promo code field at checkout on the retailer\'s site before paying.',
      },
      {
        q: 'What does a "no code needed" deal mean?',
        a: 'These are automatic discounts — simply click through to the store from DealQuest and the price drop or cashback is already applied at checkout.',
      },
      {
        q: 'Can I combine multiple coupons on one order?',
        a: 'That depends on the retailer\'s policy. Most stores allow only one promo code per order, so check the coupon\'s terms for any stacking restrictions.',
      },
    ],
  },
  {
    id: 'submitting-deals',
    label: 'Submitting Deals',
    icon: 'add_circle',
    faqs: [
      {
        q: 'How do I submit a coupon I found?',
        a: 'Use the "Submit Coupon" button in the site menu, fill in the store, code, and discount details, and our verification team will review it within an hour.',
      },
      {
        q: 'Do I get anything for submitting a working deal?',
        a: 'Top contributors earn badges and appear on our community leaderboard, and we periodically reward the most active deal hunters with exclusive perks.',
      },
      {
        q: 'Why was my submitted coupon rejected?',
        a: 'Submissions are rejected if the code doesn\'t work, duplicates an existing listing, or violates a retailer\'s promotional terms. You\'ll see the reason in your submission history.',
      },
    ],
  },
  {
    id: 'troubleshooting',
    label: 'Troubleshooting',
    icon: 'build',
    faqs: [
      {
        q: 'A coupon code says "invalid" at checkout — what do I do?',
        a: 'Double-check for typos and make sure your cart meets the offer\'s minimum spend or category requirements, then report the code so we can re-verify it.',
      },
      {
        q: 'The site isn\'t loading properly on my phone. What now?',
        a: 'Try clearing your browser cache or updating the DealQuest app to the latest version. If the issue continues, message us with your device and browser details.',
      },
      {
        q: 'I never received my newsletter confirmation email.',
        a: 'Check your spam or promotions folder first. If it\'s still missing after an hour, contact support with the email address you signed up with and we\'ll resend it.',
      },
    ],
  },
];

export default function FaqPage({ country }: FaqPageProps) {
  const [activeTopicId, setActiveTopicId] = useState(TOPICS[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [openKey, setOpenKey] = useState<string | null>(null);

  const activeTopic = TOPICS.find((t) => t.id === activeTopicId) ?? TOPICS[0];
  const trimmedQuery = searchQuery.trim().toLowerCase();
  const isSearching = trimmedQuery.length > 0;

  const searchResults = useMemo(() => {
    if (!isSearching) return [];
    const results: { topic: Topic; faq: FaqEntry; idx: number }[] = [];
    TOPICS.forEach((topic) => {
      topic.faqs.forEach((faq, idx) => {
        if (faq.q.toLowerCase().includes(trimmedQuery)) {
          results.push({ topic, faq, idx });
        }
      });
    });
    return results;
  }, [isSearching, trimmedQuery]);

  const handleSelectTopic = (id: string) => {
    setActiveTopicId(id);
    setOpenKey(null);
  };

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'FAQ' },
      ]}
    >
      {/* ─── Standard Hero Card ─── */}
      <div className="relative overflow-hidden bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-5 md:px-7 md:py-6 shadow-xs mb-5 lg:mb-6">
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            {/* Title with accent */}
            <h1 className="font-display font-black text-2xl md:text-3xl tracking-tight leading-tight mb-1 text-gray-900 dark:text-white">
              <span className="text-[#0066FF]">Help Center: </span>
              <span>Frequently Asked Questions</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xs md:text-sm text-gray-600 dark:text-gray-300 font-medium max-w-xl">
              Search our knowledge base or browse by topic — answers for coupon redemption, account settings, and deal submission.
            </p>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex items-center gap-1 bg-[#EBF3FF] dark:bg-blue-950/50 border border-[#D0E2FF] dark:border-blue-900/60 text-[#0066FF] dark:text-blue-400 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
              <span className="material-symbols-outlined text-[12px] leading-none">library_books</span>
              <span>{TOPICS.length} Topics</span>
            </div>
            <div className="inline-flex items-center gap-1 bg-[#ECFDF5] dark:bg-emerald-950/50 border border-[#A7F3D0] dark:border-emerald-900/60 text-[#10B981] dark:text-emerald-400 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
              <span className="material-symbols-outlined text-[12px] leading-none">verified</span>
              <span>Updated Weekly</span>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-2xl mx-auto mb-8">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 text-[18px] leading-none pointer-events-none">
          search
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search questions, e.g. 'redeem a coupon', 'refund', 'verification'"
          className="w-full pl-12 pr-4 py-3 bg-white dark:bg-card-dark border border-gray-200 dark:border-white/10 rounded-xl shadow-xs text-xs md:text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
        />
      </div>

      {/* Topics + Q&As */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16 md:mb-20">
        <aside className="lg:col-span-4 xl:col-span-3">
          <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-3 lg:sticky lg:top-24 overflow-hidden">
            <span className="block px-3 py-2 text-[11px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500">
              Browse by Topic
            </span>
            <div className="space-y-1">
              {TOPICS.map((topic) => {
                const active = topic.id === activeTopicId && !isSearching;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => handleSelectTopic(topic.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs md:text-sm font-bold text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-primary text-white shadow-btn-blue'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px] leading-none">{topic.icon}</span>
                    {topic.label}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        <div className="lg:col-span-8 xl:col-span-9 min-w-0">
          {isSearching ? (
            <>
              <h2 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white mb-4">
                {searchResults.length > 0
                  ? `${searchResults.length} result${searchResults.length === 1 ? '' : 's'} for "${searchQuery.trim()}"`
                  : `No results for "${searchQuery.trim()}"`}
              </h2>
              {searchResults.length === 0 && (
                <div className="bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-8 text-center">
                  <span className="material-symbols-outlined text-gray-300 dark:text-gray-600 text-[32px] leading-none mb-2 inline-block">
                    search_off
                  </span>
                  <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">
                    Try a different keyword, or browse a topic from the sidebar instead.
                  </p>
                </div>
              )}
              <div className="space-y-3">
                {searchResults.map(({ topic, faq, idx }) => {
                  const key = `search-${topic.id}-${idx}`;
                  const isOpen = openKey === key;
                  return (
                    <div
                      key={key}
                      className="bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenKey(isOpen ? null : key)}
                        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <div className="min-w-0">
                          <span className="inline-flex items-center gap-1 mb-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 text-primary text-[10px] font-black uppercase tracking-wider">
                            <span className="material-symbols-outlined text-[12px] leading-none">{topic.icon}</span>
                            {topic.label}
                          </span>
                          <p className="font-display font-bold text-sm md:text-base text-gray-900 dark:text-white">
                            {faq.q}
                          </p>
                        </div>
                        <span
                          className={`material-symbols-outlined text-gray-400 dark:text-gray-500 shrink-0 transition-transform duration-200 text-[18px] leading-none ${
                            isOpen ? 'rotate-180 text-primary' : ''
                          }`}
                        >
                          expand_more
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4">
                          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">{faq.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <h2 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px] leading-none">{activeTopic.icon}</span>
                {activeTopic.label}
              </h2>
              <div className="space-y-3">
                {activeTopic.faqs.map((faq, idx) => {
                  const key = `${activeTopic.id}-${idx}`;
                  const isOpen = openKey === key;
                  return (
                    <div
                      key={key}
                      className="bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenKey(isOpen ? null : key)}
                        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                      >
                        <span className="font-display font-bold text-sm md:text-base text-gray-900 dark:text-white">
                          {faq.q}
                        </span>
                        <span
                          className={`material-symbols-outlined text-gray-400 dark:text-gray-500 shrink-0 transition-transform duration-200 text-[18px] leading-none ${
                            isOpen ? 'rotate-180 text-primary' : ''
                          }`}
                        >
                          expand_more
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4">
                          <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{faq.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Support footer */}
      <section className="relative overflow-hidden bg-gradient-to-r from-primary to-blue-700 rounded-xl p-7 md:p-10 text-center text-white shadow-xs">
        <h2 className="font-display font-black text-2xl md:text-3xl mb-2">
          Still Haven&apos;t Found What You&apos;re Looking For?
        </h2>
        <p className="text-xs md:text-sm text-blue-100 max-w-xl mx-auto mb-6">
          Our support team is happy to help with anything the FAQ didn&apos;t cover.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href={localeHref(country, '/contact')}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-white text-primary font-bold text-xs md:text-sm rounded-xl shadow-btn-blue hover:bg-blue-50 transition-colors"
          >
            <span className="material-symbols-outlined text-[15px] leading-none">mail</span>
            <span>Contact Support</span>
          </Link>
          <button
            type="button"
            disabled
            aria-disabled="true"
            title="Live chat is coming soon"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-white/15 text-white/70 font-bold text-xs md:text-sm rounded-xl border border-white/30 cursor-not-allowed select-none"
          >
            <span className="material-symbols-outlined text-[15px] leading-none">chat</span>
            <span>Live Chat (Coming Soon)</span>
          </button>
        </div>
      </section>
    </PageShell>
  );
}
