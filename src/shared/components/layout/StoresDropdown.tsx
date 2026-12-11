'use client';

import React from 'react';
import Link from 'next/link';
import { getFeaturedStores } from '@/shared/data/featuredStores';
import { localeHref } from '@/shared/lib/locale';
import { slugify } from '@/shared/lib/slugify';

interface StoresDropdownProps {
  country: string;
  onClose?: () => void;
  onSelectStoreSection?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export default function StoresDropdown({
  country,
  onClose,
  onSelectStoreSection,
  onMouseEnter,
  onMouseLeave,
}: StoresDropdownProps) {
  const stores = getFeaturedStores(country);

  const goToDirectory = () => {
    if (onSelectStoreSection) onSelectStoreSection();
    if (onClose) onClose();
  };

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="stores-dropdown-menu absolute top-full left-0 mt-2 w-[min(640px,calc(100vw-2rem))] bg-white dark:bg-card-dark rounded-xl shadow-2xl border border-gray-100 dark:border-white/25 p-6 z-50 transition-all duration-200 before:absolute before:-top-3 before:inset-x-0 before:h-3 before:content-['']"
    >
      <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-700">
        <div>
          <h4 className="font-extrabold text-base text-gray-900 dark:text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-amber-500 text-[18px] leading-none">storefront</span>
            Popular Partner Stores
          </h4>
          <p className="text-xs text-gray-400 font-semibold mt-1">
            Verified coupons and promo codes for 1,200+ top retailers
          </p>
        </div>
        <Link
          href={localeHref(country, '/stores')}
          onClick={goToDirectory}
          className="text-sm font-bold text-primary hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-colors flex items-center gap-1 cursor-pointer bg-blue-50 dark:bg-blue-950/60 px-3.5 py-2 rounded-lg shrink-0"
        >
          <span>All Stores</span>
          <span className="material-symbols-outlined text-[15px] leading-none">arrow_forward</span>
        </Link>
      </div>

      {/* Grid of Stores */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 py-5">
        {stores.map((store) => (
          <Link
            key={store.id}
            href={localeHref(country, `/stores/${slugify(store.name)}`)}
            onClick={onClose}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/80 border border-gray-100 dark:border-gray-800 transition-all hover:border-primary/40 hover:-translate-y-0.5 group shadow-xs cursor-pointer"
          >
            <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center p-1.5 border border-gray-100 dark:border-gray-600 shrink-0 shadow-2xs">
              <img src={store.logo} alt={store.name} className="w-full h-full object-contain rounded" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="font-bold text-sm text-gray-800 dark:text-gray-200 group-hover:text-primary transition-colors truncate block">
                {store.name}
              </span>
              <span className="text-xs text-gray-400 font-semibold block truncate">
                {store.couponsCount ?? 0} Coupons · {store.offersCount} Offers
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Footer Banner */}
      <div className="pt-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between gap-3">
        <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
          Missing your favorite store? Let us know.
        </span>
        <Link
          href={localeHref(country, '/stores')}
          onClick={goToDirectory}
          className="text-sm font-extrabold text-primary hover:text-blue-700 flex items-center gap-1 shrink-0"
        >
          <span>Explore Store Directory</span>
          <span className="material-symbols-outlined text-[15px] leading-none">chevron_right</span>
        </Link>
      </div>
    </div>
  );
}
