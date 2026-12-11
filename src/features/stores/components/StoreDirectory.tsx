'use client';

import React, { useMemo } from 'react';
import { StoreCard } from '@/shared/components/ui/StoreCard';
import { Store } from '@/shared/types';

interface StoreDirectoryProps {
  country: string;
  selectedLetter: string;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  stores?: Store[];
  loading?: boolean;
}

export default function StoreDirectory({ country, selectedLetter, searchQuery, setSearchQuery, stores, loading = false }: StoreDirectoryProps) {
  const filtered = useMemo(() => {
    const all = stores ?? [];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const res = all.filter(
        (s) => s.name.toLowerCase().includes(q) || (s.category && s.category.toLowerCase().includes(q))
      );
      return [...res].sort((a, b) => a.name.localeCompare(b.name));
    }

    if (selectedLetter !== 'ALL' && selectedLetter !== 'All') {
      const res = all.filter((s) => s.name.charAt(0).toUpperCase() === selectedLetter.toUpperCase());
      return [...res].sort((a, b) => a.name.localeCompare(b.name));
    }

    // Default "ALL" view: show in API order
    return all;
  }, [stores, selectedLetter, searchQuery]);

  return (
    <section
      id="store-directory"
      className="bg-white dark:bg-card-dark rounded-xl border border-gray-100 dark:border-white/10 p-3.5 sm:p-5 md:p-6 lg:p-7 shadow-none relative overflow-hidden mb-6"
    >
      {/* Header Row: Title & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div>
          <h2 className="font-display font-black text-2xl md:text-3xl text-gray-900 dark:text-white tracking-tight">
            {searchQuery
              ? `Search Results for "${searchQuery}"`
              : selectedLetter === 'ALL' || selectedLetter === 'All'
              ? 'All Stores'
              : `Stores: ${selectedLetter}`}
          </h2>
          <span className="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400 mt-0.5 block">
            {loading ? 'Loading stores...' : `${filtered.length} ${filtered.length === 1 ? 'store' : 'stores'} found`}
          </span>
        </div>

        {/* Search Input matching reference design */}
        <div className="relative w-full sm:w-64">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[17px] leading-none pointer-events-none select-none">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search stores..."
            className="w-full pl-9 pr-8 py-2 rounded-xl border border-gray-200/80 dark:border-gray-700 bg-gray-50/70 dark:bg-gray-800/60 text-xs sm:text-sm font-medium text-gray-900 dark:text-white placeholder:text-gray-400 outline-none focus:border-[#0066FF] focus:bg-white dark:focus:bg-card-dark transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-white p-0.5 cursor-pointer"
              aria-label="Clear search"
            >
              <span className="material-symbols-outlined text-[14px] leading-none">close</span>
            </button>
          )}
        </div>
      </div>

      {/* Stores Grid: 2 columns on mobile, 3 columns on tablet, 4 on desktop */}
      {loading && filtered.length === 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-3.5 md:gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div key={n} className="h-36 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 animate-pulse" />
          ))}
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-3.5 md:gap-4">
          {filtered.map((store) => (
            <StoreCard key={store.id} store={store} country={country} />
          ))}
        </div>
      ) : (
        <div className="py-16 flex flex-col items-center justify-center text-center">
          <div className="w-14 h-14 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-3">
            <span className="material-symbols-outlined text-[24px] leading-none text-gray-400">search_off</span>
          </div>
          <h3 className="font-display font-black text-lg text-gray-800 dark:text-white mb-1">
            No Stores Found
          </h3>
          <p className="text-xs text-gray-400 max-w-sm">
            Try searching for a different brand name or clear your filters to view all partner stores.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="mt-3 px-4 py-1.5 text-xs font-bold text-[#0066FF] hover:text-blue-700 transition-colors cursor-pointer"
          >
            Clear Search
          </button>
        </div>
      )}
    </section>
  );
}
