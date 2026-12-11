'use client';

import React, { useMemo, useState } from 'react';

export interface FilterOption {
  name: string;
  slug: string;
  count?: number;
}

interface ListingFiltersProps {
  storeOptions?: FilterOption[];
  selectedStores?: string[];
  onToggleStore?: (slug: string) => void;

  categoryOptions?: FilterOption[];
  selectedCategories?: string[];
  onToggleCategory?: (slug: string) => void;

  bankOptions?: string[];
  selectedBank?: string;
  onSelectBank?: (bank: string | undefined) => void;

  selectedDiscount?: number;
  onSelectDiscount?: (min: number | undefined) => void;

  onClearAll: () => void;
}

const DISCOUNT_BUCKETS = [10, 20, 40, 60];
const VISIBLE_LIMIT = 4;

interface FilterItem {
  key: string;
  label: string;
  checked: boolean;
  onChange: () => void;
  type: 'checkbox' | 'radio';
}

function FilterSection({
  title,
  icon,
  items,
  searchTerm,
}: {
  title: string;
  icon: string;
  items: FilterItem[];
  searchTerm: string;
}) {
  const [expanded, setExpanded] = useState(true);
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    if (!searchTerm.trim()) return items;
    const q = searchTerm.toLowerCase();
    return items.filter((i) => i.label.toLowerCase().includes(q));
  }, [items, searchTerm]);

  const visible = showAll ? filtered : filtered.slice(0, VISIBLE_LIMIT);
  const hasMore = filtered.length > VISIBLE_LIMIT;

  if (filtered.length === 0) return null;

  return (
    <div className="border-b border-gray-100 dark:border-gray-700 py-2 last:border-0">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg bg-blue-50/60 dark:bg-blue-950/20 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-colors"
      >
        <span className="flex items-center gap-1.5 font-bold text-sm text-primary">
          <span className="material-symbols-outlined text-[16px] leading-none">{icon}</span>
          {title}
        </span>
        <span className={`material-symbols-outlined text-[16px] leading-none text-primary transition-transform ${expanded ? 'rotate-180' : ''}`}>
          expand_more
        </span>
      </button>

      {expanded && (
        <div className="mt-2 space-y-2 px-1">
          {visible.map((item) => (
            <label key={item.key} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 cursor-pointer">
              <input
                type={item.type}
                name={item.type === 'radio' ? title : undefined}
                checked={item.checked}
                onChange={item.onChange}
                className={item.type === 'radio' ? 'w-4 h-4 accent-primary' : 'w-4 h-4 rounded accent-primary'}
              />
              <span className="flex-1">{item.label}</span>
            </label>
          ))}

          {hasMore && (
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="w-full flex items-center justify-center gap-1 py-1.5 rounded-lg bg-gray-50 dark:bg-gray-800 text-xs font-bold text-primary hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              {showAll ? 'Show less' : 'Show more'}
              <span className={`material-symbols-outlined text-[14px] leading-none transition-transform ${showAll ? 'rotate-180' : ''}`}>
                expand_more
              </span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function ListingFilters({
  storeOptions,
  selectedStores = [],
  onToggleStore,
  categoryOptions,
  selectedCategories = [],
  onToggleCategory,
  bankOptions,
  selectedBank,
  onSelectBank,
  selectedDiscount,
  onSelectDiscount,
  onClearAll,
}: ListingFiltersProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const storeItems: FilterItem[] | undefined = storeOptions?.map((opt) => ({
    key: opt.slug,
    label: opt.name,
    checked: selectedStores.includes(opt.slug),
    onChange: () => onToggleStore?.(opt.slug),
    type: 'checkbox' as const,
  }));

  const categoryItems: FilterItem[] | undefined = categoryOptions?.map((opt) => ({
    key: opt.slug,
    label: opt.name,
    checked: selectedCategories.includes(opt.slug),
    onChange: () => onToggleCategory?.(opt.slug),
    type: 'checkbox' as const,
  }));

  const bankItems: FilterItem[] | undefined = bankOptions && [
    {
      key: '__any__',
      label: 'Any Bank',
      checked: !selectedBank,
      onChange: () => onSelectBank?.(undefined),
      type: 'radio' as const,
    },
    ...bankOptions.map((bank) => ({
      key: bank,
      label: bank,
      checked: selectedBank === bank,
      onChange: () => onSelectBank?.(bank),
      type: 'radio' as const,
    })),
  ];

  const discountItems: FilterItem[] = DISCOUNT_BUCKETS.map((min) => ({
    key: String(min),
    label: `${min}% and above`,
    checked: selectedDiscount === min,
    onChange: () => onSelectDiscount?.(selectedDiscount === min ? undefined : min),
    type: 'checkbox' as const,
  }));

  return (
    <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-5 shadow-xs overflow-hidden">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white flex items-center gap-1.5">
          <span className="material-symbols-outlined text-[18px] leading-none">tune</span>
          Filters
        </h3>
        <button type="button" onClick={onClearAll} className="text-xs font-bold text-primary hover:text-blue-700 transition-colors">
          Clear all
        </button>
      </div>

      <div className="relative mb-3">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[16px] leading-none">
          search
        </span>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search Filters"
          className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm font-medium text-gray-900 dark:text-white placeholder:text-gray-400 outline-none focus:border-primary focus:bg-white dark:focus:bg-card-dark transition-colors"
        />
      </div>

      {storeItems && storeItems.length > 0 && (
        <FilterSection title="Stores" icon="storefront" items={storeItems} searchTerm={searchTerm} />
      )}
      {categoryItems && categoryItems.length > 0 && (
        <FilterSection title="Categories" icon="category" items={categoryItems} searchTerm={searchTerm} />
      )}
      {bankItems && bankItems.length > 0 && (
        <FilterSection title="Bank / Wallet" icon="account_balance" items={bankItems} searchTerm="" />
      )}
      <FilterSection title="Discount %" icon="percent" items={discountItems} searchTerm="" />
    </div>
  );
}
