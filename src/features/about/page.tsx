'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import PageShell from '@/shared/components/layout/PageShell';
import { localeHref } from '@/shared/lib/locale';
import { getCountry } from '@/shared/data/countries';

interface AboutPageProps {
  country: string;
}

const HOW_WE_SAVE = [
  {
    icon: 'verified',
    title: 'Verified Coupons',
    desc: 'Every code on DealQuest is tested by our team before it goes live, and re-checked daily so you never waste time on an expired offer.',
  },
  {
    icon: 'auto_awesome',
    title: 'AI-Powered Deals',
    desc: 'Our recommendation engine learns what you shop for and surfaces the offers most likely to save you money, ranked by real value, not guesswork.',
  },
  {
    icon: 'schedule',
    title: '24/7 Deal Hunting',
    desc: 'A round-the-clock team of deal hunters and crawlers scours thousands of stores so new discounts land on the site the moment they drop.',
  },
];

const TIMELINE = [
  {
    year: '2013',
    icon: 'rocket_launch',
    title: 'DealQuest is founded',
    text: 'Started in a small Bengaluru office with one mission: make online savings effortless for everyday shoppers.',
  },
  {
    year: '2015',
    icon: 'public',
    title: 'National expansion',
    text: 'Grew from a handful of retail partners to a nationwide network, crossing 500 brand partnerships in under two years.',
  },
  {
    year: '2020',
    icon: 'phone_iphone',
    title: 'Mobile app launch',
    text: 'Brought verified coupons and cashback tracking to iOS and Android, putting savings in every shopper’s pocket.',
  },
  {
    year: 'Now',
    icon: 'bolt',
    title: 'A savings platform millions trust',
    text: 'Today we power daily deals across categories, cities, banks, and festivals for a fast-growing community of smart shoppers.',
  },
];

const CORE_VALUES = [
  {
    icon: 'verified_user',
    title: 'Authenticity',
    text: 'We only publish offers we’ve verified ourselves — no fake discounts, no inflated "original" prices.',
  },
  {
    icon: 'favorite',
    title: 'User-First',
    text: 'Every feature we ship starts with one question: does this genuinely help someone save money and time?',
  },
  {
    icon: 'bolt',
    title: 'Tech Innovation',
    text: 'From AI deal ranking to real-time price tracking, we invest in technology that keeps savings ahead of the curve.',
  },
  {
    icon: 'emoji_events',
    title: 'Impact',
    text: 'We measure success in rupees saved, hours returned, and communities supported — not just clicks.',
  },
];

const PRESS_MENTIONS = ['Business Daily', 'Tech Now Weekly', 'StartUp Circuit', 'Retail Pulse'];

const NGO_PARTNERS = ['Meals for All', 'Green Earth Trust', 'Bright Futures'];

const SUBSCRIBE_CATEGORIES = ['Fashion', 'Electronics', 'Travel', 'Food'];

export default function AboutPage({ country }: AboutPageProps) {
  const { currencySymbol } = getCountry(country);
  const savingsValue = currencySymbol === '$' ? '$52M+' : `${currencySymbol}438Cr+`;

  const [email, setEmail] = useState('');
  const [categories, setCategories] = useState<string[]>(['Fashion']);
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const toggleCategory = (cat: string) => {
    setCategories((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]));
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setIsSubscribing(true);
    try {
      const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
      await fetch(BASE_URL + '/notifications/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, country, source: 'about_page' }),
      });
    } catch (err) {
      console.warn('Newsletter subscription error (graceful fallback):', err);
    } finally {
      setIsSubscribing(false);
      setIsSubscribed(true);
    }
  };

  const stats = [
    { icon: 'group', value: '45M+', label: 'Subscribers' },
    { icon: 'handshake', value: '4.5K+', label: 'Brand Partners' },
    { icon: 'calendar_month', value: '10+', label: 'Years Strong' },
    { icon: 'payments', value: savingsValue, label: 'Total Savings' },
  ];

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'About Us' },
      ]}
    >
      {/* ─── Standard Hero Card ─── */}
      <div className="relative overflow-hidden bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-5 md:px-7 md:py-6 shadow-xs mb-5 lg:mb-6">
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            {/* Title with accent */}
            <h1 className="font-display font-black text-2xl md:text-3xl tracking-tight leading-tight mb-1 text-gray-900 dark:text-white">
              <span className="text-[#0066FF]">About DealQuest: </span>
              <span>Our Mission &amp; Legacy</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xs md:text-sm text-gray-600 dark:text-gray-300 font-medium max-w-xl">
              For over a decade, DealQuest has turned every online purchase into a smarter, cheaper one for millions of shoppers.
            </p>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex items-center gap-1 bg-[#EBF3FF] dark:bg-blue-950/50 border border-[#D0E2FF] dark:border-blue-900/60 text-[#0066FF] dark:text-blue-400 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
              <span className="material-symbols-outlined text-[12px] leading-none">calendar_month</span>
              <span>10+ Years</span>
            </div>
            <div className="inline-flex items-center gap-1 bg-[#ECFDF5] dark:bg-emerald-950/50 border border-[#A7F3D0] dark:border-emerald-900/60 text-[#10B981] dark:text-emerald-400 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
              <span className="material-symbols-outlined text-[12px] leading-none">group</span>
              <span>45M+ Users</span>
            </div>
            <div className="inline-flex items-center gap-1 bg-[#FFF4ED] dark:bg-orange-950/50 border border-[#FFD8C2] dark:border-orange-900/60 text-[#FF5500] dark:text-orange-400 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
              <span className="material-symbols-outlined text-[12px] leading-none">handshake</span>
              <span>4.5K+ Brands</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Intro */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-16 md:mb-20">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 text-primary text-[11px] font-bold uppercase tracking-wider mb-4">
            <span className="material-symbols-outlined text-[13px] leading-none">info</span>
            About DealQuest
          </span>
          <h2 className="font-display font-black text-2xl md:text-3xl text-gray-900 dark:text-white leading-tight mb-4">
            Our Story &amp; Growth
          </h2>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl">
            For over a decade, DealQuest has been on a single-minded quest: turn every online
            purchase into a smarter, cheaper one. What started as a small coupon board has grown
            into a savings platform trusted by millions of shoppers across the country.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-4 md:p-5 flex flex-col items-start gap-1.5 overflow-hidden"
            >
              <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[18px] leading-none">{s.icon}</span>
              </div>
              <span className="font-display font-black text-xl md:text-2xl text-gray-900 dark:text-white leading-none">
                {s.value}
              </span>
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* How We Save */}
      <section className="mb-16 md:mb-24">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-gray-900 dark:text-white mb-3">
            How We Save You Money
          </h2>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400">
            Three pillars power every deal you see on DealQuest.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOW_WE_SAVE.map((item) => (
            <div
              key={item.title}
              className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-5 md:p-6 hover:border-primary/40 transition-all overflow-hidden"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-3.5">
                <span className="material-symbols-outlined text-[20px] leading-none">{item.icon}</span>
              </div>
              <h3 className="font-display font-black text-base md:text-lg text-gray-900 dark:text-white mb-1.5">
                {item.title}
              </h3>
              <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section className="mb-16 md:mb-24">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-gray-900 dark:text-white mb-3">
            Our Story
          </h2>
        </div>

        <blockquote className="relative bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900 rounded-xl md:rounded-xl p-6 md:p-8 mb-12 max-w-3xl mx-auto text-center">
          <span className="material-symbols-outlined text-primary text-[28px] leading-none mb-2 inline-block">
            format_quote
          </span>
          <p className="font-display font-bold text-lg md:text-xl text-gray-900 dark:text-white leading-snug">
            &ldquo;We didn&apos;t set out to build a coupon site. We set out to make sure nobody ever
            pays full price for something that&apos;s on sale five clicks away.&rdquo;
          </p>
        </blockquote>

        <div className="relative max-w-2xl mx-auto">
          <div className="absolute left-5 top-2 bottom-2 w-px bg-gray-200 dark:bg-gray-700" aria-hidden="true" />
          <div className="space-y-10">
            {TIMELINE.map((item) => (
              <div key={item.year} className="relative flex gap-5 pl-0">
                <div className="relative z-10 shrink-0 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-btn-blue">
                  <span className="material-symbols-outlined text-[17px] leading-none">{item.icon}</span>
                </div>
                <div className="pt-1">
                  <span className="text-xs font-black uppercase tracking-widest text-primary">
                    {item.year}
                  </span>
                  <h3 className="font-display font-bold text-base md:text-lg text-gray-900 dark:text-white mt-1 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="mb-16 md:mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <blockquote className="bg-navy dark:bg-gray-900 rounded-xl md:rounded-xl p-6 md:p-8 text-white border border-gray-800">
            <span className="material-symbols-outlined text-secondary text-[28px] leading-none mb-3 inline-block">
              flag
            </span>
            <p className="font-display font-bold text-xl md:text-2xl leading-snug mb-3">Our Mission</p>
            <p className="text-sm md:text-base text-gray-300 leading-relaxed">
              To make honest, verified savings accessible to every shopper, everywhere — no
              fine print, no fake discounts, just real value delivered fast.
            </p>
          </blockquote>

          <div className="grid grid-cols-2 gap-4">
            {CORE_VALUES.map((v) => (
              <div
                key={v.title}
                className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-4 md:p-5 shadow-xs overflow-hidden"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-primary mb-2.5">
                  <span className="material-symbols-outlined text-[17px] leading-none">{v.icon}</span>
                </div>
                <h3 className="font-display font-black text-sm md:text-base text-gray-900 dark:text-white mb-1">
                  {v.title}
                </h3>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {v.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="mb-16 md:mb-24">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-gray-900 dark:text-white mb-3">
            Leadership
          </h2>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400">
            The team steering DealQuest&apos;s mission forward.
          </p>
        </div>

        {/* Featured CEO card */}
        <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-6 md:p-8 mb-6 flex flex-col sm:flex-row items-center sm:items-start gap-6 overflow-hidden">
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-primary to-blue-700 text-white flex items-center justify-center font-display font-black text-2xl md:text-3xl shrink-0 shadow-btn-blue">
            AR
          </div>
          <div className="text-center sm:text-left">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] md:text-[11px] font-black uppercase tracking-wider mb-2">
              Chief Executive Officer
            </span>
            <h3 className="font-display font-black text-xl md:text-2xl text-gray-900 dark:text-white mb-2">
              Aditya Rao
            </h3>
            <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl">
              Aditya founded DealQuest after spending years watching great discounts get buried in
              inboxes and forums. He leads the company&apos;s vision to make verified savings a
              default part of shopping online, not an afterthought.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-6 text-center overflow-hidden">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center font-display font-black text-lg mx-auto mb-3">
              PN
            </div>
            <span className="inline-block text-[11px] font-black uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">
              Chief Technology Officer
            </span>
            <h3 className="font-display font-black text-base text-gray-900 dark:text-white mb-1">
              Priya Nair
            </h3>
            <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Leads engineering and the AI deal-ranking systems that power personalized savings.
            </p>
          </div>

          <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-6 text-center overflow-hidden">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent to-rose-600 text-white flex items-center justify-center font-display font-black text-lg mx-auto mb-3">
              KV
            </div>
            <span className="inline-block text-[11px] font-black uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">
              Head of Product
            </span>
            <h3 className="font-display font-black text-base text-gray-900 dark:text-white mb-1">
              Karan Verma
            </h3>
            <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Shapes the shopper experience, from deal discovery to one-tap coupon claims.
            </p>
          </div>

          <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-6 overflow-hidden">
            <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-primary mb-3">
              <span className="material-symbols-outlined text-[17px] leading-none">newspaper</span>
            </div>
            <h3 className="font-display font-black text-base text-gray-900 dark:text-white mb-3">
              Media Recognition
            </h3>
            <div className="flex flex-wrap gap-2">
              {PRESS_MENTIONS.map((p) => (
                <span
                  key={p}
                  className="px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 text-[11px] font-bold text-gray-600 dark:text-gray-300"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Social Impact */}
      <section className="mb-16 md:mb-24">
        <div className="bg-green-50 dark:bg-green-950/20 border border-green-100 dark:border-green-900 rounded-xl md:rounded-xl p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-success/10 dark:bg-green-900/40 flex items-center justify-center text-success">
              <span className="material-symbols-outlined text-[20px] leading-none">volunteer_activism</span>
            </div>
            <h2 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white">
              Social Impact
            </h2>
          </div>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-5 max-w-2xl">
            A share of DealQuest&apos;s revenue goes directly to causes that matter, through
            long-term partnerships with grassroots organizations.
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {NGO_PARTNERS.map((ngo) => (
              <span
                key={ngo}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-card-dark border border-green-200 dark:border-green-800 text-sm font-bold text-gray-700 dark:text-gray-200"
              >
                <span className="material-symbols-outlined text-success text-[14px] leading-none">eco</span>
                {ngo}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4 max-w-md">
            <div>
              <span className="font-display font-black text-2xl text-gray-900 dark:text-white block">
                12,000+
              </span>
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                Meals funded
              </span>
            </div>
            <div>
              <span className="font-display font-black text-2xl text-gray-900 dark:text-white block">
                50+ tons
              </span>
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                E-waste recycled
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter + Contact info */}
      <section className="mb-16 md:mb-24 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-6 md:p-8 overflow-hidden">
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-primary mb-3">
            <span className="material-symbols-outlined text-[20px] leading-none">mail</span>
          </div>
          <h3 className="font-display font-bold text-lg md:text-xl text-gray-900 dark:text-white mb-1">
            Get the Best Deals in Your Inbox
          </h3>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mb-4">
            Pick your favorite categories and we&apos;ll send only the offers worth your time.
          </p>

          {isSubscribed ? (
            <div className="flex items-center gap-3 bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800 rounded-xl p-4">
              <div className="w-9 h-9 rounded-full bg-green-100 dark:bg-green-900/60 flex items-center justify-center text-green-600 dark:text-green-400 shrink-0">
                <span className="material-symbols-outlined text-[16px] leading-none">check</span>
              </div>
              <p className="text-sm font-bold text-gray-800 dark:text-gray-100">
                You&apos;re subscribed! Watch your inbox for the next round of deals.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="space-y-4">
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary"
              />
              <div className="flex flex-wrap gap-2">
                {SUBSCRIBE_CATEGORIES.map((cat) => {
                  const active = categories.includes(cat);
                  return (
                    <button
                      type="button"
                      key={cat}
                      onClick={() => toggleCategory(cat)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                        active
                          ? 'bg-primary text-white border-primary'
                          : 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
              <button
                type="submit"
                disabled={isSubscribing}
                className="w-full sm:w-auto px-6 py-2.5 bg-primary hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isSubscribing ? (
                  <>
                    <span className="w-4 h-4 border border-white border-t-transparent rounded-full animate-spin" />
                    <span>Subscribing...</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-[16px] leading-none">send</span>
                    <span>Subscribe</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-6 md:p-8 overflow-hidden">
          <h3 className="font-display font-bold text-lg md:text-xl text-gray-900 dark:text-white mb-4">
            Contact Information
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700">
              <span className="material-symbols-outlined text-primary text-[18px] leading-none shrink-0">location_on</span>
              <div>
                <span className="block text-xs font-black uppercase tracking-wider text-gray-400 dark:text-gray-500">
                  Address
                </span>
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                  4th Floor, Prestige Tech Park, Bengaluru, Karnataka 560103, India
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700">
              <span className="material-symbols-outlined text-primary text-[18px] leading-none shrink-0">mail</span>
              <div>
                <span className="block text-xs font-black uppercase tracking-wider text-gray-400 dark:text-gray-500">
                  Email
                </span>
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                  hello@dealquest.com
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700">
              <span className="material-symbols-outlined text-primary text-[18px] leading-none shrink-0">call</span>
              <div>
                <span className="block text-xs font-black uppercase tracking-wider text-gray-400 dark:text-gray-500">
                  Phone
                </span>
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                  +91 80-4567-8901
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-gradient-to-br from-primary to-blue-700 rounded-xl md:rounded-xl p-8 md:p-12 text-center text-white">
        <h2 className="font-display font-black text-2xl md:text-3xl mb-3">Join Our Journey</h2>
        <p className="text-sm md:text-base text-blue-100 max-w-xl mx-auto mb-6">
          Millions of shoppers already save with DealQuest every day. Come find out how much
          you&apos;ve been leaving on the table.
        </p>
        <Link
          href={localeHref(country, '/')}
          className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary font-bold text-sm rounded-xl shadow-md hover:bg-blue-50 transition-colors"
        >
          <span className="material-symbols-outlined text-[16px] leading-none">home</span>
          Explore Today&apos;s Deals
        </Link>
      </section>
    </PageShell>
  );
}
