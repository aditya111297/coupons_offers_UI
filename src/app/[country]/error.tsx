'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DEFAULT_COUNTRY, isSupportedCountry } from '@/shared/data/countries';
import { localeHref } from '@/shared/lib/locale';

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const pathname = usePathname();
  const segment = pathname.split('/')[1] ?? '';
  const country = isSupportedCountry(segment) ? segment : DEFAULT_COUNTRY;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="page-container py-16 md:py-24 flex flex-col items-center text-center">
      <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-red-50 dark:bg-red-950/30 flex items-center justify-center mb-6 relative">
        <span className="material-symbols-outlined text-5xl md:text-6xl text-red-500 animate-[spin_4s_linear_infinite]">settings</span>
        <span className="absolute -top-2 -right-3 bg-gray-900 text-white text-xs font-black px-2.5 py-1 rounded-full -rotate-6 shadow-sm">
          500
        </span>
      </div>

      <h1 className="font-display font-black text-2xl md:text-3xl text-gray-900 dark:text-white mb-3">
        Something went wrong
      </h1>
      <p className="text-gray-500 dark:text-gray-400 font-medium max-w-md mb-2">
        An unexpected error interrupted this page. Our team has been notified — please try again in a moment.
      </p>
      {error.digest && (
        <p className="text-xs text-gray-400 dark:text-gray-600 font-mono mb-8">Reference: {error.digest}</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-lg mb-10">
        <div className="p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-card-dark">
          <span className="material-symbols-outlined text-green-500 text-[18px] leading-none">check_circle</span>
          <p className="text-xs font-bold text-gray-600 dark:text-gray-300 mt-1">Server</p>
        </div>
        <div className="p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-card-dark">
          <span className="material-symbols-outlined text-amber-500 text-[18px] leading-none">warning</span>
          <p className="text-xs font-bold text-gray-600 dark:text-gray-300 mt-1">This Page</p>
        </div>
        <div className="p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-card-dark">
          <span className="material-symbols-outlined text-green-500 text-[18px] leading-none">check_circle</span>
          <p className="text-xs font-bold text-gray-600 dark:text-gray-300 mt-1">API</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={reset}
          className="px-6 py-3 bg-primary hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-colors"
        >
          Try Again
        </button>
        <Link
          href={localeHref(country, '/')}
          className="px-6 py-3 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-bold text-sm rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          Go to Homepage
        </Link>
        <Link
          href={localeHref(country, '/contact')}
          className="px-6 py-3 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-bold text-sm rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          Contact Support
        </Link>
      </div>
    </div>
  );
}
