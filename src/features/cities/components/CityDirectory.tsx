'use client';

import React, { useState, useMemo, useEffect } from 'react';
import CityCard from '@/shared/components/ui/CityCard';

import { City } from '@/shared/types';

interface CityDirectoryProps {
  country: string;
  selectedLetter: string;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onSelectLetter?: (letter: string) => void;
  cities?: City[];
  loading?: boolean;
}

const INITIAL_VISIBLE_COUNT = 6;

export default function CityDirectory({
  country,
  selectedLetter,
  searchQuery,
  setSearchQuery,
  onSelectLetter,
  cities,
  loading = false,
}: CityDirectoryProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Reset expanded state whenever user changes filter or search
  useEffect(() => {
    setIsExpanded(false);
  }, [selectedLetter, searchQuery]);

  const filtered = useMemo(() => {
    let result = cities ?? [];

    // Filter by letter
    if (selectedLetter === '#') {
      result = result.filter((c) => !/^[A-Z]/i.test(c.name));
    } else if (selectedLetter !== 'ALL' && selectedLetter !== 'All') {
      result = result.filter((c) => c.name.charAt(0).toUpperCase() === selectedLetter.toUpperCase());
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.sub.toLowerCase().includes(q)
      );
    }

    return [...result].sort((a, b) => a.name.localeCompare(b.name));
  }, [cities, selectedLetter, searchQuery]);

  const displayedCities = useMemo(() => {
    if (isExpanded) return filtered;
    return filtered.slice(0, INITIAL_VISIBLE_COUNT);
  }, [filtered, isExpanded]);

  const displayTitle = useMemo(() => {
    if (searchQuery) return `Search Results for "${searchQuery}"`;
    if (selectedLetter === 'ALL' || selectedLetter === 'All') return 'All Cities';
    return `Cities: ${selectedLetter}`;
  }, [selectedLetter, searchQuery]);

  const handleToggleExpand = () => {
    if (isExpanded) {
      setIsExpanded(false);
      const el = document.getElementById('city-directory');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      setIsExpanded(true);
    }
  };

  return (
    <section
      id="city-directory"
      className="bg-white dark:bg-card-dark rounded-xl border border-gray-100 dark:border-white/10 p-3.5 sm:p-5 md:p-6 lg:p-7 shadow-none relative overflow-hidden"
    >
      {/* Header Row: Title & Search Input */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 pb-4 border-b border-gray-100 dark:border-gray-800 relative z-10">
        <div>
          <h2 id="city-dir-title" className="font-display font-black text-2xl md:text-3xl text-gray-900 dark:text-white tracking-tight leading-tight">
            {displayTitle}
          </h2>
          <span id="city-dir-count" className="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400 mt-0.5 block">
            {loading ? 'Loading cities...' : `${filtered.length} ${filtered.length === 1 ? 'city' : 'cities'} found`}
          </span>
        </div>

        {/* Search Input matching Stores, Categories & Banks pages */}
        <div className="relative w-full sm:w-64">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[18px] leading-none pointer-events-none select-none">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search a city..."
            className="w-full pl-9 pr-8 py-2 rounded-xl border border-gray-200/80 dark:border-gray-700 bg-gray-50/70 dark:bg-gray-800/60 text-xs sm:text-sm font-medium text-gray-900 dark:text-white placeholder:text-gray-400 outline-none focus:border-[#0066FF] focus:bg-white dark:focus:bg-card-dark transition-all"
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

      {/* Cities Grid (Initial 6 cards, expanded on "See More") */}
      {loading && displayedCities.length === 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-2.5 sm:gap-3.5 md:gap-4">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="h-24 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 animate-pulse" />
          ))}
        </div>
      ) : displayedCities.length > 0 ? (
        <>
          <div
            id="city-grid"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-2.5 sm:gap-3.5 md:gap-4"
          >
            {displayedCities.map((city, idx) => (
              <CityCard key={idx} city={city} country={country} />
            ))}
          </div>

          {/* See More / See Less Button */}
          {filtered.length > INITIAL_VISIBLE_COUNT && (
            <div className="mt-6 pt-2 flex items-center justify-center">
              <button
                type="button"
                onClick={handleToggleExpand}
                className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-white dark:bg-card-dark text-[#0066FF] dark:text-blue-400 border border-blue-200/80 dark:border-blue-900/50 hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:border-[#0066FF] shadow-none hover:shadow-none transition-all cursor-pointer select-none"
              >
                <span>{isExpanded ? 'See Less' : 'See More'}</span>
                <span
                  className={`material-symbols-outlined text-[18px] leading-none transition-transform duration-200 ${
                    isExpanded ? 'rotate-180' : 'group-hover:translate-y-0.5'
                  }`}
                >
                  keyboard_arrow_down
                </span>
              </button>
            </div>
          )}
        </>
      ) : (
        /* Empty State */
        <div id="no-results" className="py-16 flex flex-col items-center justify-center text-center">
          <div className="w-14 h-14 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-3">
            <span className="material-symbols-outlined text-[26px] leading-none text-gray-400">search_off</span>
          </div>
          <h3 className="font-display font-black text-lg text-gray-800 dark:text-white mb-1">
            No Cities Found
          </h3>
          <p className="text-xs text-gray-400 max-w-sm">
            {selectedLetter !== 'ALL' && selectedLetter !== 'All'
              ? `There are currently no cities listed starting with "${selectedLetter}". Try another letter or view all cities.`
              : 'We could not find any cities matching your search query. Try adjusting your search term.'}
          </p>
          <div className="mt-3 flex items-center justify-center gap-2 flex-wrap">
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="px-4 py-1.5 text-xs font-bold text-[#0066FF] hover:text-blue-700 transition-colors cursor-pointer"
              >
                Clear Search
              </button>
            )}
            {selectedLetter !== 'ALL' && selectedLetter !== 'All' && onSelectLetter && (
              <button
                type="button"
                onClick={() => onSelectLetter('ALL')}
                className="px-4 py-1.5 text-xs font-bold text-[#0066FF] hover:text-blue-700 transition-colors cursor-pointer"
              >
                View All Cities
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
