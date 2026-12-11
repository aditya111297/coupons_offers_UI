'use client';

import React from 'react';
import Link from 'next/link';
import { CategoryItem, Store } from '@/shared/types';
import ListingFilters from '@/shared/components/listing/ListingFilters';
import { slugify } from '@/shared/lib/slugify';
import { localeHref } from '@/shared/lib/locale';

interface CategorySidebarProps {
  category: CategoryItem;
  country: string;
  relevantStores: Store[];
  similarCategories: CategoryItem[];
  selectedStores: string[];
  onToggleStore: (slug: string) => void;
  selectedDiscount: number | undefined;
  onSelectDiscount: (discount?: number) => void;
  onClearAll: () => void;
}

export default function CategorySidebar({
  category,
  country,
  relevantStores,
  similarCategories,
  selectedStores,
  onToggleStore,
  selectedDiscount,
  onSelectDiscount,
  onClearAll,
}: CategorySidebarProps) {
  return (
    <aside className="lg:col-span-3 order-1 space-y-6 lg:sticky lg:top-28 lg:self-start lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto hide-scrollbar">
      <ListingFilters
        storeOptions={relevantStores.map((s) => ({ name: s.name, slug: slugify(s.name) }))}
        selectedStores={selectedStores}
        onToggleStore={onToggleStore}
        selectedDiscount={selectedDiscount}
        onSelectDiscount={onSelectDiscount}
        bankOptions={['HDFC Bank', 'SBI', 'Axis Bank']}
        onClearAll={onClearAll}
      />

      {relevantStores.length > 0 && (
        <div className="relative bg-white dark:bg-card-dark border dark:border-2 border-gray-100 dark:border-white/10 rounded-xl p-5 shadow-xs overflow-hidden">
          <h3 className="font-display font-bold text-sm text-gray-900 dark:text-white mb-3">
            Top Stores in {category.name}
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {relevantStores.slice(0, 6).map((store) => (
              <Link
                key={store.id}
                href={localeHref(country, `/stores/${slugify(store.name)}`)}
                className="aspect-square rounded-xl bg-white border border-gray-100 dark:border-white/10 p-2 flex items-center justify-center hover:border-primary transition-colors"
              >
                <img src={store.logo} alt={store.name} className="w-full h-full object-contain" />
              </Link>
            ))}
          </div>
        </div>
      )}

      {similarCategories.length > 0 && (
        <div className="relative bg-white dark:bg-card-dark border dark:border-2 border-gray-100 dark:border-white/10 rounded-xl p-5 shadow-xs overflow-hidden">
          <h3 className="font-display font-bold text-sm text-gray-900 dark:text-white mb-3">Similar Categories</h3>
          <div className="space-y-1.5">
            {similarCategories.map((c) => (
              <Link
                key={c.name}
                href={localeHref(country, `/categories/${slugify(c.name)}`)}
                className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group"
              >
                <span className={`material-symbols-outlined text-[18px] leading-none ${c.iconColor}`}>{c.icon}</span>
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 group-hover:text-primary transition-colors">
                  {c.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
