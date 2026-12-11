'use client';

import React, { useMemo } from 'react';
import { Bank } from '@/shared/types';
import BankCard from './BankCard';

interface BankDirectoryProps {
  country: string;
  selectedLetter: string;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  banks?: Bank[];
  loading?: boolean;
  onSelectBank?: (bank: Bank) => void;
}

export default function BankDirectory({
  country,
  selectedLetter,
  searchQuery,
  setSearchQuery,
  banks,
  loading = false,
  onSelectBank,
}: BankDirectoryProps) {
  const sourceBanks = banks ?? [];

  const filtered = useMemo(() => {
    let result = sourceBanks;
    if (selectedLetter === '#') {
      result = result.filter((b) => !/^[A-Z]/i.test(b.name));
    } else if (selectedLetter !== 'ALL' && selectedLetter !== 'All') {
      result = result.filter((b) => b.name.charAt(0).toUpperCase() === selectedLetter.toUpperCase());
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((b) => b.name.toLowerCase().includes(q));
    }
    return [...result].sort((a, b) => a.name.localeCompare(b.name));
  }, [sourceBanks, selectedLetter, searchQuery]);

  return (
    <section
      id="bank-directory"
      className="bg-white dark:bg-card-dark rounded-xl border border-gray-100 dark:border-white/10 p-5 sm:p-6 md:p-8 shadow-none relative overflow-hidden mb-4 md:mb-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-100 dark:border-gray-700 relative z-10">
        <div>
          <h2 className="font-display font-bold text-2xl md:text-3xl text-gray-900 dark:text-white tracking-tight">
            {searchQuery
              ? `Search Results for "${searchQuery}"`
              : selectedLetter === 'ALL' || selectedLetter === 'All'
              ? 'All Banks'
              : `Banks: ${selectedLetter}`}
          </h2>
          <span className="text-xs md:text-sm font-bold text-gray-500 dark:text-gray-400 mt-0.5 block">
            {loading ? 'Refreshing partners...' : `${filtered.length} ${filtered.length === 1 ? 'bank' : 'banks'} found`}
          </span>
        </div>

        <div className="relative w-full sm:w-64">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[18px] leading-none pointer-events-none select-none">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search banks..."
            className="w-full pl-9 pr-8 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm font-medium text-gray-900 dark:text-white placeholder:text-gray-400 outline-none focus:border-primary focus:bg-white dark:focus:bg-card-dark transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-white p-0.5 cursor-pointer"
              aria-label="Clear search"
            >
              <span className="material-symbols-outlined text-[15px] leading-none">close</span>
            </button>
          )}
        </div>
      </div>

      {loading && filtered.length === 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-48 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 animate-pulse"
            />
          ))}
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {filtered.map((bank) => (
            <BankCard
              key={bank.id}
              bank={bank}
              country={country}
              onSelect={onSelectBank}
            />
          ))}
        </div>
      ) : (
        <div className="py-16 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
            <span className="material-symbols-outlined text-[30px] leading-none text-gray-400">search_off</span>
          </div>
          <h3 className="font-display font-bold text-xl text-gray-800 dark:text-white mb-1">No Banks Found</h3>
          <p className="text-xs text-gray-500 max-w-sm">
            Try browsing all banks or adjusting your search term.
          </p>
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-3 px-4 py-1.5 text-xs font-bold text-primary hover:text-blue-700 transition-colors cursor-pointer"
            >
              Clear Search
            </button>
          )}
        </div>
      )}
    </section>
  );
}
