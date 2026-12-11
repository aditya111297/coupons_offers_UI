'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

const DEFAULT_LETTERS = [
  'ALL', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J',
  'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V',
  'W', 'X', 'Y', 'Z',
];

interface AlphabetBarProps {
  selectedLetter: string;
  onSelectLetter: (letter: string) => void;
  letters?: string[];
  sticky?: boolean;
}

export default function AlphabetBar({
  selectedLetter,
  onSelectLetter,
  letters = DEFAULT_LETTERS,
  sticky = true,
}: AlphabetBarProps) {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll when mobile sheet is open
  useEffect(() => {
    if (isSheetOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isSheetOpen]);

  // Close sheet on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSheetOpen) {
        setIsSheetOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSheetOpen]);

  const hasAll = letters.some((l) => l.toUpperCase() === 'ALL');
  const alphabetOnly = letters.filter((l) => l.toUpperCase() !== 'ALL');

  return (
    <div className={`mb-4 md:mb-6 z-30 ${sticky ? 'sticky top-16 md:top-20 lg:static' : ''}`}>
      {/* ─────────────────────────────────────────────────────────────
          DESKTOP VIEW: 100% UNCHANGED from original reference design
          ───────────────────────────────────────────────────────────── */}
      <div className="hidden lg:flex items-center bg-white dark:bg-card-dark rounded-xl px-4 py-2.5 shadow-none border border-gray-100 dark:border-white/10 w-full">
        <div className="flex justify-between items-center w-full">
          {letters.map((letter) => {
            const isSelected =
              selectedLetter.toUpperCase() === letter ||
              (letter === 'ALL' && (selectedLetter === 'ALL' || selectedLetter === 'All'));

            return (
              <button
                key={letter}
                type="button"
                data-selected={isSelected ? 'true' : 'false'}
                onClick={() => onSelectLetter(letter)}
                className={`${
                  letter === 'ALL' ? 'px-4' : 'w-7'
                } h-8 flex items-center justify-center font-bold text-xs transition-all rounded-lg cursor-pointer ${
                  isSelected
                    ? 'bg-[#0066FF] text-white shadow-none font-black'
                    : 'text-gray-500 dark:text-gray-400 hover:text-[#0066FF] dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-white/5 font-semibold'
                }`}
              >
                {letter === 'ALL' ? 'ALL' : letter}
              </button>
            );
          })}
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          MOBILE VIEW: Sleek "Filter by Letter" Bar Trigger
          ───────────────────────────────────────────────────────────── */}
      <div className="block lg:hidden">
        <button
          type="button"
          onClick={() => setIsSheetOpen(true)}
          className="w-full bg-white dark:bg-card-dark rounded-xl p-2.5 sm:p-3 shadow-none border border-gray-100 dark:border-white/10 flex items-center justify-between gap-3 text-left transition-all active:scale-[0.99] cursor-pointer group"
          aria-haspopup="dialog"
          aria-expanded={isSheetOpen}
        >
          {/* Left: Icon & Current Letter status */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-[#0066FF] dark:text-blue-400 flex items-center justify-center shrink-0 border border-blue-100 dark:border-blue-900/40 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-[17px] leading-none">sort_by_alpha</span>
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block leading-none">
                Filter by Letter
              </span>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="text-xs sm:text-sm font-black text-gray-900 dark:text-white truncate">
                  {selectedLetter.toUpperCase() === 'ALL'
                    ? 'All Categories'
                    : `Letter "${selectedLetter.toUpperCase()}"`}
                </span>
                <span className="inline-flex items-center justify-center text-[10px] font-black px-2 py-0.5 rounded-md bg-[#0066FF] text-white leading-none">
                  {selectedLetter.toUpperCase()}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Browse A-Z Action Button */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-blue-50 dark:bg-blue-950/50 text-[#0066FF] dark:text-blue-400 border border-blue-200/60 dark:border-blue-900/40 shrink-0 group-hover:bg-[#0066FF] group-hover:text-white transition-colors">
            <span>Browse A–Z</span>
            <span className="material-symbols-outlined text-[15px] leading-none">expand_more</span>
          </div>
        </button>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          MOBILE VIEW: Slide-up Bottom Sheet (Drawer)
          ───────────────────────────────────────────────────────────── */}
      {mounted && isSheetOpen && createPortal(
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-fade-in"
            onClick={() => setIsSheetOpen(false)}
            aria-hidden="true"
          />

          {/* Bottom Drawer Container */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Filter categories by alphabet"
            className="fixed inset-x-0 bottom-0 max-h-[85vh] bg-white dark:bg-card-dark rounded-t-xl border-t border-gray-200 dark:border-white/15 shadow-none flex flex-col overflow-hidden animate-slide-up z-10"
          >
            {/* Top Drag Handle Indicator */}
            <div className="w-12 h-1.5 bg-gray-300 dark:bg-gray-600 rounded-full mx-auto mt-3 mb-1 shrink-0" />

            {/* Sheet Header */}
            <div className="flex items-center justify-between px-5 pt-2 pb-3.5 border-b border-gray-100 dark:border-white/10 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-[#0066FF] dark:text-blue-400 flex items-center justify-center shrink-0 border border-blue-100 dark:border-blue-900/40">
                  <span className="material-symbols-outlined text-[18px] leading-none">sort_by_alpha</span>
                </div>
                <div>
                  <h3 className="font-display font-black text-lg text-gray-900 dark:text-white leading-tight">
                    Browse by Alphabet
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                    Tap a letter to filter categories
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsSheetOpen(false)}
                aria-label="Close alphabet drawer"
                className="w-8 h-8 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px] leading-none">close</span>
              </button>
            </div>

            {/* Letter Grid Scroll Area */}
            <div className="p-4 sm:p-5 overflow-y-auto overscroll-contain max-h-[calc(85vh-90px)]">
              {/* ALL Categories Hero Button */}
              {hasAll && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectLetter('ALL');
                    setIsSheetOpen(false);
                  }}
                  className={`w-full py-3 px-4 rounded-xl font-display font-black text-sm flex items-center justify-between transition-all cursor-pointer mb-3 select-none active:scale-[0.99] ${
                    selectedLetter.toUpperCase() === 'ALL'
                      ? 'bg-[#0066FF] text-white shadow-none'
                      : 'bg-blue-50/70 dark:bg-blue-950/30 text-[#0066FF] dark:text-blue-400 border border-blue-200/60 dark:border-blue-900/40 hover:bg-blue-100/60'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px] leading-none">apps</span>
                    <span>All Categories (A–Z)</span>
                  </div>
                  {selectedLetter.toUpperCase() === 'ALL' && (
                    <span className="material-symbols-outlined text-[16px] leading-none">check_circle</span>
                  )}
                </button>
              )}

              {/* 6-Column Touch-Friendly Letter Grid */}
              <div className="grid grid-cols-6 gap-2 sm:gap-2.5">
                {alphabetOnly.map((letter) => {
                  const isSelected = selectedLetter.toUpperCase() === letter.toUpperCase();
                  return (
                    <button
                      key={letter}
                      type="button"
                      onClick={() => {
                        onSelectLetter(letter);
                        setIsSheetOpen(false);
                      }}
                      className={`h-12 min-h-12 aspect-square rounded-xl font-display font-black text-base flex items-center justify-center transition-all cursor-pointer select-none active:scale-95 ${
                        isSelected
                          ? 'bg-[#0066FF] text-white shadow-md ring-2 ring-[#0066FF]/30'
                          : 'bg-gray-100/80 dark:bg-gray-800/80 text-gray-800 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-[#0066FF] dark:hover:text-blue-400 border border-black/5 dark:border-white/5'
                      }`}
                    >
                      {letter}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
