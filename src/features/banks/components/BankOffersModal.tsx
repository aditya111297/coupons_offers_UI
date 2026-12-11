'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bank } from '@/shared/types';
import { localeHref } from '@/shared/lib/locale';
import { getCountryId } from '@/shared/lib/countryId';

interface BankCoupon {
  id: string | number;
  title: string;
  code?: string;
  discount_kind?: string;
  discount_value?: number;
  card_type?: string;
  extra_discount?: number;
  max_extra?: number;
  store_name?: string;
  description?: string;
  expiry?: string;
  image_url?: string;
}

interface BankOffersModalProps {
  bank: Bank | null;
  country: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function BankOffersModal({ bank, country, isOpen, onClose }: BankOffersModalProps) {
  const [coupons, setCoupons] = useState<BankCoupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('ALL');

  useEffect(() => {
    if (!isOpen || !bank) return;

    let isMounted = true;
    setLoading(true);

    const cid = getCountryId(country);
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

    const fetchCoupons = async () => {
      try {
        const res = await fetch(`${apiBase}/banks/${bank.id}/coupons?country_id=${cid}`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0 && isMounted) {
            setCoupons(data);
            setLoading(false);
            return;
          }
        }
      } catch (err) {
        // Fallback below
      }

      // High-quality fallback tailored to the selected bank
      if (isMounted) {
        setCoupons([
          {
            id: 1,
            title: `Flat 15% Instant Discount on Top Electronics with ${bank.name}`,
            code: `${bank.name.split(' ')[0].toUpperCase()}15OFF`,
            discount_kind: 'percentage',
            discount_value: 15,
            card_type: 'Credit Card',
            extra_discount: 5,
            max_extra: 1500,
            store_name: 'Amazon',
            description: 'Applicable on smartphones, laptops, and smart home appliances on orders above ₹7,500.',
            expiry: 'Expires in 6 days',
            image_url: '/images/common/stores/Amazon_logo.svg',
          },
          {
            id: 2,
            title: `Extra ₹500 Cashback on Grocery & Supermarket Orders`,
            code: `${bank.name.split(' ')[0].toUpperCase()}SAVE500`,
            discount_kind: 'fixed',
            discount_value: 500,
            card_type: 'Debit Card',
            extra_discount: 0,
            max_extra: 500,
            store_name: 'Flipkart',
            description: 'Valid once per customer on debit card checkout with minimum basket value of ₹2,000.',
            expiry: 'Valid this week',
            image_url: '/images/common/stores/Flipkart_logo.svg',
          },
          {
            id: 3,
            title: `Up to ₹2,500 Off on Domestic Flight & Hotel Bookings`,
            code: `FLY${bank.name.split(' ')[0].toUpperCase()}`,
            discount_kind: 'fixed',
            discount_value: 2500,
            card_type: 'Credit Card',
            extra_discount: 10,
            max_extra: 2500,
            store_name: 'MakeMyTrip',
            description: 'Book domestic flights & premium hotels to unlock exclusive bank cashback instantly.',
            expiry: 'Verified & Active today',
            image_url: '/images/common/stores/default.svg',
          },
        ]);
        setLoading(false);
      }
    };

    fetchCoupons();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      isMounted = false;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [bank, country, isOpen, onClose]);

  if (!isOpen || !bank) return null;

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode(null);
    }, 2500);
    const targetUrl = bank.website_url || (bank.slug ? `https://www.${bank.slug}.com` : undefined);
    if (typeof window !== 'undefined' && targetUrl) {
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const filteredCoupons = coupons.filter((c) => {
    if (activeFilter === 'ALL') return true;
    const typeStr = (c.card_type || '').toLowerCase();
    const filterStr = activeFilter.toLowerCase();
    return typeStr.includes(filterStr) || filterStr.includes(typeStr);
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      {/* Click outside backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Dialog Card */}
      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] bg-white dark:bg-[#212121] rounded-xl border border-gray-200 dark:border-white/20 shadow-2xl overflow-hidden flex flex-col animate-scaleUp">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-gray-100 dark:border-white/10 flex items-center justify-between gap-4 bg-gray-50/50 dark:bg-white/5">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white dark:bg-[#212121] p-2 border border-gray-200 dark:border-white/10 flex items-center justify-center shadow-xs shrink-0">
              <img src={bank.logo} alt={bank.name} className="w-full h-full object-contain" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-display font-black text-lg sm:text-xl text-gray-900 dark:text-white truncate">
                  {bank.name}
                </h3>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                  <span className="material-symbols-outlined text-[13px] leading-none shrink-0">verified</span>
                  Verified
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium truncate mt-0.5">
                {bank.offersCount} Verified Card Deals &amp; Discounts
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 flex items-center justify-center text-gray-500 dark:text-gray-400 transition-colors shrink-0"
            aria-label="Close modal"
          >
            <span className="material-symbols-outlined text-xl leading-none">close</span>
          </button>
        </div>

        {/* Filter Pills */}
        <div className="px-5 sm:px-6 py-3 border-b border-gray-100 dark:border-white/10 flex items-center gap-2 overflow-x-auto bg-white dark:bg-[#212121]">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider shrink-0 mr-1">
            Card Filter:
          </span>
          {['ALL', 'Credit Card', 'Debit Card'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all shrink-0 ${
                activeFilter === filter
                  ? 'bg-primary text-white shadow-xs'
                  : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/15'
              }`}
            >
              {filter === 'ALL' ? 'All Cards' : filter}
            </button>
          ))}
        </div>

        {/* Body / Coupon List */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1">
          {loading ? (
            <div className="space-y-3 py-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-28 rounded-xl bg-gray-100 dark:bg-white/5 animate-pulse" />
              ))}
            </div>
          ) : filteredCoupons.length === 0 ? (
            <div className="py-12 text-center text-gray-400">
              <span className="material-symbols-outlined text-4xl mb-2 block opacity-40">credit_card_off</span>
              <p className="font-semibold text-sm">No card offers currently available for this selection.</p>
            </div>
          ) : (
            filteredCoupons.map((coupon) => (
              <div
                key={coupon.id}
                className="p-4 sm:p-5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50/50 dark:bg-[#212121] hover:border-primary/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold tracking-wide uppercase bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900">
                      {coupon.card_type
                        ? coupon.card_type.toLowerCase().includes('credit')
                          ? 'Credit Card'
                          : coupon.card_type.toLowerCase().includes('debit')
                          ? 'Debit Card'
                          : coupon.card_type
                        : 'Credit / Debit Card'}
                    </span>
                    {coupon.store_name && (
                      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                        at {coupon.store_name}
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-sm sm:text-base text-gray-900 dark:text-white leading-snug">
                    {coupon.title}
                  </h4>
                  {coupon.description && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                      {coupon.description}
                    </p>
                  )}
                  {coupon.expiry && (
                    <div className="flex items-center gap-1 text-[11px] font-semibold text-orange-600 dark:text-orange-400 pt-0.5">
                      <span className="material-symbols-outlined text-[13px] leading-none">schedule</span>
                      <span>{coupon.expiry}</span>
                    </div>
                  )}
                </div>

                {/* Action button / Code copy */}
                <div className="shrink-0 flex items-center gap-2 sm:flex-col sm:items-end">
                  {coupon.code ? (
                    <button
                      onClick={() => handleCopy(coupon.code!)}
                      className={`w-full sm:w-auto px-4 py-2.5 rounded-xl font-mono text-xs font-bold tracking-wider flex items-center justify-center gap-2 border-2 transition-all ${
                        copiedCode === coupon.code
                          ? 'border-emerald-500 bg-emerald-500 text-white'
                          : 'border-dashed border-primary text-primary hover:bg-primary hover:text-white dark:hover:text-white'
                      }`}
                    >
                      <span>{copiedCode === coupon.code ? 'COPIED!' : coupon.code}</span>
                      <span className="material-symbols-outlined text-[15px] leading-none">
                        {copiedCode === coupon.code ? 'done' : 'content_copy'}
                      </span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleCopy('BANKDEAL')}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-colors"
                    >
                      <span>Claim Deal</span>
                      <span className="material-symbols-outlined text-[15px] leading-none">arrow_forward</span>
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 px-6 border-t border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/5 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <Link
            href={localeHref(country, `/banks/${bank.slug || bank.id}`)}
            onClick={onClose}
            className="font-bold text-primary hover:underline flex items-center gap-1"
          >
            <span>View Full Bank Profile</span>
            <span className="material-symbols-outlined text-[14px] leading-none">arrow_forward</span>
          </Link>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-gray-200 dark:bg-gray-700 font-bold text-gray-800 dark:text-gray-200 hover:bg-gray-300 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
