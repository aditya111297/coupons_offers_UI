'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import PageShell from '@/shared/components/layout/PageShell';
import { localeHref } from '@/shared/lib/locale';

interface SubmitDealPageProps {
  country: string;
}

const CATEGORIES = [
  'Electronics & Gadgets',
  'Fashion & Apparel',
  'Home & Kitchen',
  'Travel & Hotels',
  'Beauty & Personal Care',
  'Food & Dining',
];

const STORE_SUGGESTIONS = ['Amazon', 'Best Buy', 'Walmart', 'Target'];

const REVIEW_STEPS = [
  { icon: 'upload_file', title: 'Submitted', desc: 'Your deal lands in our review queue instantly.' },
  { icon: 'fact_check', title: 'Verified by our team', desc: 'A moderator checks the link, code, and details.' },
  { icon: 'celebration', title: 'Published', desc: 'Live on DealQuest for thousands of shoppers to use.' },
];

const PRO_TIPS = [
  'Link directly to the product or deal page, not just the store’s homepage.',
  'Double-check the coupon code actually works at checkout before submitting.',
  'Add the expiry date if you know it — deals with dates get approved faster.',
];

export default function SubmitDealPage({ country }: SubmitDealPageProps) {
  const [dealUrl, setDealUrl] = useState('');
  const [storeName, setStoreName] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [dealTitle, setDealTitle] = useState('');
  const [hasCoupon, setHasCoupon] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [priceDiscount, setPriceDiscount] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [description, setDescription] = useState('');
  const [fileName, setFileName] = useState('');
  const [yourName, setYourName] = useState('');
  const [yourEmail, setYourEmail] = useState('');

  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileName(file ? file.name : '');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dealUrl.trim() || !storeName.trim() || !dealTitle.trim() || !description.trim()) {
      setError('Please fill in all required fields marked with *.');
      return;
    }
    setError('');
    setIsSubmitting(true);
    try {
      const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
      await fetch(BASE_URL + '/coupons/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deal_url: dealUrl,
          store_name: storeName,
          category,
          deal_title: dealTitle,
          has_coupon: hasCoupon,
          coupon_code: couponCode,
          price_discount: priceDiscount,
          expiry_date: expiryDate,
          description,
          your_name: yourName,
          your_email: yourEmail,
          country,
        }),
      });
    } catch (err) {
      console.warn('Deal submission error (graceful fallback):', err);
    } finally {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setDealUrl('');
    setStoreName('');
    setCategory(CATEGORIES[0]);
    setDealTitle('');
    setHasCoupon(false);
    setCouponCode('');
    setPriceDiscount('');
    setExpiryDate('');
    setDescription('');
    setFileName('');
    setYourName('');
    setYourEmail('');
    setIsSubmitted(false);
  };

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'Submit a Deal' },
      ]}
    >
      {/* ─── Standard Hero Card ─── */}
      <div className="relative overflow-hidden bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-5 md:px-7 md:py-6 shadow-xs mb-5 lg:mb-6">
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            {/* Title with accent */}
            <h1 className="font-display font-black text-2xl md:text-3xl tracking-tight leading-tight mb-1 text-gray-900 dark:text-white">
              <span className="text-[#0066FF]">Community: </span>
              <span>Submit a Coupon or Deal</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xs md:text-sm text-gray-600 dark:text-gray-300 font-medium max-w-xl">
              Found a great deal? Share it with the community. Our team verifies every submission before it goes live, so shoppers only ever see offers that actually work.
            </p>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex items-center gap-1 bg-[#EBF3FF] dark:bg-blue-950/50 border border-[#D0E2FF] dark:border-blue-900/60 text-[#0066FF] dark:text-blue-400 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
              <span className="material-symbols-outlined text-[12px] leading-none">verified_user</span>
              <span>Human Verified</span>
            </div>
            <div className="inline-flex items-center gap-1 bg-[#ECFDF5] dark:bg-emerald-950/50 border border-[#A7F3D0] dark:border-emerald-900/60 text-[#10B981] dark:text-emerald-400 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
              <span className="material-symbols-outlined text-[12px] leading-none">schedule</span>
              <span>2-4 Hr Review</span>
            </div>
            <div className="inline-flex items-center gap-1 bg-[#FFF4ED] dark:bg-orange-950/50 border border-[#FFD8C2] dark:border-orange-900/60 text-[#FF5500] dark:text-orange-400 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
              <span className="material-symbols-outlined text-[12px] leading-none">stars</span>
              <span>Community Perks</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-2 relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-6 md:p-8 overflow-hidden">
          {isSubmitted ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-950/60 border border-green-500 rounded-full flex items-center justify-center mx-auto text-green-600 dark:text-green-400 animate-bounce">
                <span className="material-symbols-outlined text-[28px] leading-none">check</span>
              </div>
              <h2 className="font-display font-extrabold text-2xl text-gray-900 dark:text-white">
                Thanks for Sharing!
              </h2>
              <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 max-w-md mx-auto font-medium">
                Your deal for <span className="font-bold text-primary">{storeName}</span> has been
                submitted. Our team reviews submissions within a few hours.
              </p>
              <div className="pt-2">
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 bg-primary text-white font-bold text-sm rounded-xl hover:bg-blue-700 transition-all shadow-md"
                >
                  Submit Another Deal
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="p-3 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-xs font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-[15px] leading-none">error</span>
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Deal Link / URL *
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://store.com/product/deal"
                  value={dealUrl}
                  onChange={(e) => setDealUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Store / Merchant *
                  </label>
                  <input
                    type="text"
                    required
                    list="store-suggestions"
                    placeholder="e.g. Amazon, Best Buy"
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary"
                  />
                  <datalist id="store-suggestions">
                    {STORE_SUGGESTIONS.map((s) => (
                      <option key={s} value={s} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Category *
                  </label>
                  <select
                    required
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary cursor-pointer"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Deal Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Flat 40% Off Wireless Headphones"
                  value={dealTitle}
                  onChange={(e) => setDealTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary"
                />
              </div>

              <div className="p-4 bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-xl">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-gray-800 dark:text-gray-100">
                    Do you have a Coupon Code?
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={hasCoupon}
                    onClick={() => setHasCoupon((v) => !v)}
                    className={`relative w-12 h-6 rounded-full transition-colors shrink-0 ${
                      hasCoupon ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                        hasCoupon ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
                {hasCoupon && (
                  <div className="mt-3">
                    <input
                      type="text"
                      placeholder="e.g. SAVE40"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      className="w-full px-3.5 py-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-mono font-bold text-gray-900 dark:text-white outline-none focus:border-primary uppercase tracking-wider"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Price / Discount (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Flat 40% Off, $50 Cashback"
                    value={priceDiscount}
                    onChange={(e) => setPriceDiscount(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Expiration Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    className="w-full px-3 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Description & Details *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell shoppers what makes this deal worth it — terms, minimum spend, exclusions, etc."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Deal Image (Optional)
                </label>
                <label
                  htmlFor="deal-image"
                  className="flex flex-col items-center justify-center gap-2 w-full py-8 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl cursor-pointer hover:border-primary hover:bg-blue-50/40 dark:hover:bg-blue-950/20 transition-colors text-center"
                >
                  <span className="material-symbols-outlined text-[22px] leading-none text-gray-400 dark:text-gray-500">
                    upload_file
                  </span>
                  <span className="text-sm font-bold text-gray-600 dark:text-gray-300">
                    {fileName ? fileName : 'Click to upload a screenshot or product image'}
                  </span>
                  <span className="text-xs font-medium text-gray-400 dark:text-gray-500">PNG or JPG, up to 5MB</span>
                  <input id="deal-image" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Your Name (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Alex Johnson"
                    value={yourName}
                    onChange={(e) => setYourName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Your Email (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={yourEmail}
                    onChange={(e) => setYourEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-semibold text-gray-900 dark:text-white outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-primary hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border border-white border-t-transparent rounded-full animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-[16px] leading-none">send</span>
                      <span>Submit Deal</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-5 md:p-6 overflow-hidden">
            <h3 className="font-display font-black text-lg text-gray-900 dark:text-white mb-4">Review Process</h3>
            <div className="relative space-y-5">
              <div className="absolute left-4 top-2 bottom-2 w-px bg-gray-200 dark:bg-gray-700" aria-hidden="true" />
              {REVIEW_STEPS.map((s, idx) => (
                <div key={s.title} className="relative flex gap-3.5">
                  <div className="relative z-10 shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-black shadow-xs">
                    {idx + 1}
                  </div>
                  <div className="pt-0.5">
                    <h4 className="font-display font-bold text-sm text-gray-900 dark:text-white flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[15px] leading-none text-primary">{s.icon}</span>
                      {s.title}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 rounded-xl p-5 md:p-6 shadow-xs overflow-hidden">
            <h3 className="font-display font-black text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[18px] leading-none">lightbulb</span>
              Pro Tips for Approval
            </h3>
            <ul className="space-y-3">
              {PRO_TIPS.map((tip) => (
                <li key={tip} className="flex items-start gap-2 text-xs md:text-sm text-gray-700 dark:text-gray-300 font-medium">
                  <span className="material-symbols-outlined text-success text-[15px] leading-none mt-0.5 shrink-0">check_circle</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href={localeHref(country, '/stores')}
            className="flex items-center justify-between gap-2 bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl shadow-xs p-5 hover:border-primary/40 transition-all group"
          >
            <span className="text-xs md:text-sm font-bold text-gray-800 dark:text-gray-100">Browse stores for inspiration</span>
            <span className="material-symbols-outlined text-primary group-hover:translate-x-0.5 transition-transform text-[15px] leading-none">
              arrow_forward
            </span>
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
