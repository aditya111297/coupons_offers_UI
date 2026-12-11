'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DEFAULT_COUNTRY, isSupportedCountry } from '@/shared/data/countries';
import { localeHref } from '@/shared/lib/locale';

const QUICK_LINKS = [
  { label: 'Categories', icon: 'category', href: '/categories' },
  { label: 'Stores', icon: 'storefront', href: '/stores' },
  { label: 'Cities', icon: 'location_city', href: '/cities' },
  { label: "Today's Deals", icon: 'bolt', href: '/' },
];

export default function NotFound() {
  const pathname = usePathname();
  const segment = pathname.split('/')[1] ?? '';
  const country = isSupportedCountry(segment) ? segment : DEFAULT_COUNTRY;
  const [query, setQuery] = useState('');

  return (
    <div className="page-container py-16 md:py-24 flex flex-col items-center text-center">
      <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center mb-6 relative">
        <span className="material-symbols-outlined text-5xl md:text-6xl text-primary">sentiment_dissatisfied</span>
        <span className="absolute -top-2 -right-3 bg-secondary text-navy text-xs font-black px-2.5 py-1 rounded-full rotate-6 shadow-sm">
          404
        </span>
      </div>

      <h1 className="font-display font-black text-2xl md:text-3xl text-gray-900 dark:text-white mb-3">
        Oops! That page flew away.
      </h1>
      <p className="text-gray-500 dark:text-gray-400 font-medium max-w-md mb-8">
        The deal you were hunting for doesn&apos;t exist, expired, or took a wrong turn. Let&apos;s get you back on track.
      </p>

      <div className="flex flex-col sm:flex-row items-stretch gap-3 w-full max-w-lg mb-10">
        <Link
          href={localeHref(country, '/')}
          className="px-6 py-3 bg-primary hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-colors shrink-0"
        >
          Go to Homepage
        </Link>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (query.trim()) window.location.href = localeHref(country, '/');
          }}
          className="relative flex-1"
        >
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-[18px] leading-none pointer-events-none">search</span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for deals..."
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-card-dark text-sm text-gray-900 dark:text-white outline-none focus:border-primary"
          />
        </form>
      </div>

      <div className="w-full max-w-2xl border-t border-dashed border-gray-200 dark:border-gray-700 pt-8">
        <p className="text-xs font-extrabold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-4">
          Or try these popular sections
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {QUICK_LINKS.map((link) => (
            <Link
              key={link.label}
              href={localeHref(country, link.href)}
              className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-card-dark hover:border-primary hover:shadow-card transition-all"
            >
              <span className="material-symbols-outlined text-[22px] leading-none text-primary">{link.icon}</span>
              <span className="text-xs font-bold text-gray-700 dark:text-gray-300">{link.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
