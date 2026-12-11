'use client';

import React, { useState, useEffect } from 'react';

export default function ScrollButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2">
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="w-10 h-10 rounded-xl bg-white dark:bg-card-dark text-gray-800 dark:text-white border border-gray-200 dark:border-gray-600 shadow-none hover:bg-amber-400 hover:text-black flex items-center justify-center transition-all cursor-pointer"
          title="Scroll to top"
          aria-label="Scroll to top"
        >
          <span className="material-symbols-outlined text-[18px] leading-none">arrow_upward</span>
        </button>
      )}
    </div>
  );
}
