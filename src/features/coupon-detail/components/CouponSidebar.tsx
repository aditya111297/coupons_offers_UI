'use client';

import React from 'react';
import Link from 'next/link';
import { Coupon } from '@/shared/types';
import { localeHref } from '@/shared/lib/locale';

interface CouponSidebarProps {
  relatedCoupons: Coupon[];
  country: string;
}

export default function CouponSidebar({ relatedCoupons, country }: CouponSidebarProps) {
  return (
    <aside aria-label="Related Coupons Sidebar" className="space-y-4">
      {/* ─── Header: DealQuest Related Coupons ─── */}
      <div>
        <h3 className="font-display font-bold text-base sm:text-lg text-gray-900 dark:text-white leading-tight">
          DealQuest Related Coupons
        </h3>
        <div className="w-full h-[2px] bg-gray-100 dark:bg-gray-800 rounded-full mt-2 relative">
          <div className="w-12 h-[2px] bg-primary rounded-full absolute left-0 top-0" />
        </div>
      </div>

      {/* ─── Related Coupon Cards Stack ─── */}
      <div className="space-y-3.5">
        {relatedCoupons.map((item) => (
          <Link
            key={item.id}
            href={localeHref(country, `/coupons/${item.id}`)}
            className="block group bg-white dark:bg-[#212121] rounded-xl border dark:border-2 border-gray-100 dark:border-white/10 p-4 shadow-none hover:shadow-none hover:border-primary/40 dark:hover:border-primary/50 transition-all cursor-pointer"
          >
            {/* Store Logo Row */}
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="h-6 flex items-center">
                <img
                  src={item.storeLogo || '/images/common/stores/default.svg'}
                  alt={item.storeName}
                  className="max-h-5 w-auto max-w-[85px] object-contain filter brightness-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/common/stores/default.svg';
                  }}
                />
              </div>
              {item.isCoupon && (
                <span className="text-[10px] font-bold text-primary bg-blue-50 dark:bg-blue-950/50 px-2 py-0.5 rounded-md uppercase tracking-wider">
                  Coupon
                </span>
              )}
            </div>

            {/* Discount Header Tag (e.g. FLAT 35% OFF, STUDENTS SPECIAL) */}
            <div className="font-display font-black text-xs sm:text-sm text-[#0066FF] dark:text-blue-400 uppercase tracking-tight">
              {item.badgeTag || `FLAT ${item.discountPercent}% OFF`}
            </div>

            {/* Title & Short Description */}
            <p className="text-xs font-semibold text-gray-800 dark:text-gray-200 line-clamp-2 mt-1 leading-snug group-hover:text-[#0066FF] dark:group-hover:text-blue-400 transition-colors">
              {item.title}
            </p>

            {/* Social Proof: Uses Today */}
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-500 dark:text-gray-400 mt-2.5 pt-2 border-t border-gray-50 dark:border-white/5">
              <span className="material-symbols-outlined text-[13px] leading-none text-gray-400 dark:text-gray-500">
                visibility
              </span>
              <span>{item.usesToday || 55} Uses Today</span>
            </div>
          </Link>
        ))}
      </div>

      {/* ─── Google Preferred Source Widget ─── */}
      <a
        href="https://news.google.com"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3.5 bg-white dark:bg-[#212121] rounded-xl border border-gray-100 dark:border-white/10 p-3.5 sm:p-4 shadow-none hover:shadow-none hover:border-gray-200 dark:hover:border-white/20 transition-all cursor-pointer group"
      >
        {/* Google Multicolor "G" Logo */}
        <div className="w-8 h-8 rounded-full bg-white dark:bg-gray-800 shadow-none border border-gray-100 dark:border-white/10 flex items-center justify-center shrink-0">
          <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.65v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.14z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.97 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
            />
          </svg>
        </div>

        {/* Callout Text */}
        <div className="flex-1 min-w-0">
          <p className="font-display font-bold text-xs sm:text-[13px] text-gray-900 dark:text-white leading-tight group-hover:text-primary transition-colors">
            Add as a preferred source on Google
          </p>
        </div>

        <span className="material-symbols-outlined text-[16px] text-gray-400 group-hover:text-primary transition-colors shrink-0">
          open_in_new
        </span>
      </a>
    </aside>
  );
}
