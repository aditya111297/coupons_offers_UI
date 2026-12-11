'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { localeHref } from '@/shared/lib/locale';
import { getCountryId } from '@/shared/lib/countryId';
import { fetchWithRetry } from '@/shared/lib/api';

interface OfferTheme {
  cardBg: string;
  cardBorder: string;
  titleColor: string;
  dashedBorder: string;
  svgFill: string;
  svgStroke: string;
  btnBorder: string;
  btnText: string;
  btnHover: string;
}

interface OfferCard {
  id: number;
  brand: string;
  type: 'image' | 'icon';
  logo?: string;
  logoAlt?: string;
  icon?: string;
  title: string;
  desc: string;
  ctaText: string;
  ctaIcon: string;
  url: string;
  theme: OfferTheme;
}

const OFFER_THEMES: OfferTheme[] = [
  {
    cardBg: 'bg-[#F0F7FF] dark:bg-[#212121]',
    cardBorder: 'border-[#D4E7FE] dark:border-[#2C5082]',
    titleColor: 'text-[#0066FF] dark:text-[#60A5FA]',
    dashedBorder: 'border-[#93C5FD] dark:border-[#3B6BAE]',
    svgFill: 'fill-[#F0F7FF] dark:fill-[#212121]',
    svgStroke: 'stroke-[#D4E7FE] dark:stroke-[#2C5082]',
    btnBorder: 'border-[#0066FF] dark:border-[#60A5FA]',
    btnText: 'text-[#0066FF] dark:text-[#60A5FA]',
    btnHover:
      'hover:bg-[#0066FF] hover:text-white dark:hover:bg-[#60A5FA] dark:hover:text-gray-950',
  },
  {
    cardBg: 'bg-[#FFF0F4] dark:bg-[#212121]',
    cardBorder: 'border-[#FCD5E0] dark:border-[#752D4E]',
    titleColor: 'text-[#FF2D55] dark:text-[#FB7185]',
    dashedBorder: 'border-[#FDA4AF] dark:border-[#9E3965]',
    svgFill: 'fill-[#FFF0F4] dark:fill-[#212121]',
    svgStroke: 'stroke-[#FCD5E0] dark:stroke-[#752D4E]',
    btnBorder: 'border-[#FF2D55] dark:border-[#FB7185]',
    btnText: 'text-[#FF2D55] dark:text-[#FB7185]',
    btnHover:
      'hover:bg-[#FF2D55] hover:text-white dark:hover:bg-[#FB7185] dark:hover:text-gray-950',
  },
  {
    cardBg: 'bg-[#F0F9FF] dark:bg-[#212121]',
    cardBorder: 'border-[#BAE6FD] dark:border-[#26557A]',
    titleColor: 'text-[#0088FF] dark:text-[#38BDF8]',
    dashedBorder: 'border-[#7DD3FC] dark:border-[#3372A3]',
    svgFill: 'fill-[#F0F9FF] dark:fill-[#212121]',
    svgStroke: 'stroke-[#BAE6FD] dark:stroke-[#26557A]',
    btnBorder: 'border-[#0088FF] dark:border-[#38BDF8]',
    btnText: 'text-[#0088FF] dark:text-[#38BDF8]',
    btnHover:
      'hover:bg-[#0088FF] hover:text-white dark:hover:bg-[#38BDF8] dark:hover:text-gray-950',
  },
  {
    cardBg: 'bg-[#F0FAF3] dark:bg-[#212121]',
    cardBorder: 'border-[#D0EFDB] dark:border-[#256641]',
    titleColor: 'text-[#00A859] dark:text-[#4ADE80]',
    dashedBorder: 'border-[#86EFAC] dark:border-[#2E8052]',
    svgFill: 'fill-[#F0FAF3] dark:fill-[#212121]',
    svgStroke: 'stroke-[#D0EFDB] dark:stroke-[#256641]',
    btnBorder: 'border-[#00A859] dark:border-[#4ADE80]',
    btnText: 'text-[#00A859] dark:text-[#4ADE80]',
    btnHover:
      'hover:bg-[#00A859] hover:text-white dark:hover:bg-[#4ADE80] dark:hover:text-gray-950',
  },
];

interface TrendingOffersProps {
  country?: string;
}

export const TrendingOffers: React.FC<TrendingOffersProps> = ({ country = 'in' }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [offers, setOffers] = useState<OfferCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setOffers([]);
    const cid = getCountryId(country);
    fetchWithRetry(`/trending-offers?country_id=${cid}`, { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch trending offers');
        return res.json();
      })
      .then((data) => {
        if (!isMounted) return;
        const items = Array.isArray(data) ? data : data.offers || [];
        const mapped: OfferCard[] = items.map((item: any, idx: number) => ({
          id: item.id || idx + 1,
          brand: item.brand || item.store_name || 'Featured Offer',
          type: item.logo || item.image_url ? 'image' : 'icon',
          logo: item.logo || item.image_url,
          logoAlt: item.brand || item.store_name || 'Offer',
          icon: item.icon || 'local_offer',
          title: item.title || '',
          desc: item.desc || item.description || '',
          ctaText: item.ctaText || item.cta_text || 'Grab Deal',
          ctaIcon: 'arrow_forward',
          url: item.url || item.affiliate_url || '#',
          theme: OFFER_THEMES[idx % OFFER_THEMES.length],
        }));
        setOffers(mapped);
      })
      .catch(() => {
        // Keep empty on failure
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [country]);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const scrollAmount = container.clientWidth * 0.85;
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      if (!scrollRef.current) return;
      const container = scrollRef.current;
      if (container.scrollWidth > container.clientWidth + 10) {
        if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 15) {
          container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          container.scrollBy({ left: container.clientWidth * 0.85, behavior: 'smooth' });
        }
      }
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section id="trending-offers" className="landing-section relative overflow-hidden scroll-mt-24">
      <div
        ref={scrollRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 overflow-x-auto sm:overflow-visible pb-3 sm:pb-0 hide-scrollbar snap-x snap-mandatory px-0.5 relative z-10"
      >
        {loading && offers.length === 0
          ? [1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-64 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 animate-pulse"
              />
            ))
          : offers.length === 0
          ? (
            <div className="col-span-full py-10 text-center text-sm text-gray-500 dark:text-gray-400 bg-white dark:bg-card-dark rounded-xl border border-gray-100 dark:border-white/10">
              No trending offers available right now.
            </div>
            )
          : offers.map((offer) => {
          const { theme } = offer;
          return (
            <div
              key={offer.id}
              className="w-[86vw] min-w-[240px] max-w-[calc(100vw-36px)] sm:min-w-0 sm:w-auto sm:max-w-none shrink-0 sm:shrink snap-center transition-transform duration-300 hover:-translate-y-1.5 flex flex-col justify-between h-full shadow-none hover:shadow-none dark:shadow-none"
            >
              {/* 1. Upper Card Section */}
              <div
                className={`w-full rounded-t-xl ${theme.cardBg} border-t border-l border-r dark:border-t-2 dark:border-l-2 dark:border-r-2 ${theme.cardBorder} p-5 pb-3.5 flex flex-col shrink-0`}
              >
                {/* Top Row: Logo/Icon, Brand Name, Verified Rosette Badge */}
                <div className="flex items-center justify-between gap-3 mb-3.5 h-12 shrink-0">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="w-12 h-12 bg-white dark:bg-[#212121] rounded-xl shadow-none border border-gray-100 dark:border-white/10 flex items-center justify-center p-2 shrink-0">
                      {offer.type === 'image' && offer.logo ? (
                        <img
                          src={offer.logo}
                          alt={offer.logoAlt || offer.brand}
                          className="w-full h-full object-contain dark:brightness-0 dark:invert transition-all"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              '/images/common/stores/Amazon_logo.svg';
                          }}
                        />
                      ) : (
                        <span
                          className={`material-symbols-outlined text-[22px] ${theme.titleColor} select-none leading-none`}
                        >
                          {offer.icon || 'flight'}
                        </span>
                      )}
                    </div>
                    <span className="font-extrabold text-base md:text-lg text-gray-900 dark:text-white truncate">
                      {offer.brand}
                    </span>
                  </div>

                  {/* Verified Rosette Badge */}
                  <div
                    className="relative inline-flex items-center justify-center w-5 h-5 shrink-0"
                    title="Verified Discount"
                  >
                    <div className="w-[7px] h-[7px] bg-white rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                    <span className="material-symbols-outlined material-symbols-filled text-emerald-600 icon-20 relative z-10 select-none leading-none">
                      verified
                    </span>
                  </div>
                </div>

                {/* Offer Content */}
                <div className="flex flex-col">
                  <div className="h-[52px] md:h-[60px] flex items-start mb-2 overflow-hidden shrink-0">
                    <h3
                      className={`font-display font-black text-xl md:text-2xl leading-[1.2] line-clamp-2 ${theme.titleColor}`}
                      title={offer.title}
                    >
                      {offer.title}
                    </h3>
                  </div>
                  <div className="h-[38px] md:h-[44px] flex items-start overflow-hidden shrink-0">
                    <p
                      className="text-gray-600 dark:text-gray-300 font-medium text-xs md:text-sm leading-relaxed line-clamp-2"
                      title={offer.desc}
                    >
                      {offer.desc}
                    </p>
                  </div>
                </div>
              </div>

              {/* 2. Middle Divider Row with Clean Cutout Curves & Dashed Perforation */}
              <div className="relative w-full h-[28px] flex items-center shrink-0">
                {/* Left Notch: Clean Inward Arc with NO line across the mouth */}
                <svg
                  className="absolute left-0 top-0 w-[14px] h-[28px] overflow-visible pointer-events-none z-10"
                  viewBox="0 0 14 28"
                  width="14"
                  height="28"
                >
                  <path
                    d="M 0 0 A 14 14 0 0 1 0 28 L 14 28 L 14 0 Z"
                    className={theme.svgFill}
                  />
                  <path
                    d="M 0 0 A 14 14 0 0 1 0 28"
                    fill="none"
                    className={`${theme.svgStroke} dark:[stroke-width:2]`}
                    strokeWidth="1"
                  />
                </svg>

                {/* Center Card Background Fill between Notches */}
                <div className={`absolute inset-0 mx-[13px] ${theme.cardBg}`} />

                {/* Perforation Dashed Line */}
                <div className="w-full px-8 relative z-10">
                  <div className={`w-full border-t border-dashed ${theme.dashedBorder}`} />
                </div>

                {/* Right Notch: Clean Inward Arc with NO line across the mouth */}
                <svg
                  className="absolute right-0 top-0 w-[14px] h-[28px] overflow-visible pointer-events-none z-10"
                  viewBox="0 0 14 28"
                  width="14"
                  height="28"
                >
                  <path
                    d="M 14 0 A 14 14 0 0 0 14 28 L 0 28 L 0 0 Z"
                    className={theme.svgFill}
                  />
                  <path
                    d="M 14 0 A 14 14 0 0 0 14 28"
                    fill="none"
                    className={`${theme.svgStroke} dark:[stroke-width:2]`}
                    strokeWidth="1"
                  />
                </svg>
              </div>

              {/* 3. Lower Card Section */}
              <div
                className={`w-full rounded-b-xl ${theme.cardBg} border-b border-l border-r dark:border-b-2 dark:border-l-2 dark:border-r-2 ${theme.cardBorder} p-5 pt-1.5 flex-1 flex flex-col justify-end`}
              >
                <Link
                  href={localeHref(country, offer.url)}
                  className={`w-full h-11 md:h-12 px-4 rounded-xl border-2 ${theme.btnBorder} ${theme.btnText} ${theme.btnHover} font-bold text-sm md:text-base flex items-center justify-center gap-2 transition-all duration-200 shadow-none hover:shadow-none cursor-pointer`}
                >
                  <span className="truncate">{offer.ctaText}</span>
                  <span className="material-symbols-outlined text-[16px] md:text-[18px] leading-none select-none shrink-0">
                    {offer.ctaIcon}
                  </span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Navigation Arrows at the bottom of the cards */}
      <div className="flex sm:hidden items-center justify-center gap-2 mt-4 relative z-10">
        <button
          onClick={() => scroll('left')}
          className="w-8 h-8 rounded-full bg-white dark:bg-card-dark border border-gray-200 dark:border-white/15 text-gray-700 dark:text-gray-200 flex items-center justify-center shadow-none hover:bg-gray-50 dark:hover:bg-neutral-800 active:scale-95 transition-all cursor-pointer"
          aria-label="Previous Offer"
        >
          <span className="material-symbols-outlined text-[17px] leading-none">chevron_left</span>
        </button>
        <button
          onClick={() => scroll('right')}
          className="w-8 h-8 rounded-full bg-white dark:bg-card-dark border border-gray-200 dark:border-white/15 text-gray-700 dark:text-gray-200 flex items-center justify-center shadow-none hover:bg-gray-50 dark:hover:bg-neutral-800 active:scale-95 transition-all cursor-pointer"
          aria-label="Next Offer"
        >
          <span className="material-symbols-outlined text-[17px] leading-none">chevron_right</span>
        </button>
      </div>
    </section>
  );
};
