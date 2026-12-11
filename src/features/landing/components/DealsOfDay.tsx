'use client';

import React, { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { localeHref } from '@/shared/lib/locale';
import { getCountryId } from '@/shared/lib/countryId';
import { getLandingAll } from '@/features/landing/lib/landingApi';
import { fetchWithRetry } from '@/shared/lib/api';

export interface DealProduct {
  badge: string;
  image: string;
  brand: string;
  name: string;
  price: string;
  original: string;
  url: string;
}

interface DealsOfDayProps {
  country?: string;
  isFullPage?: boolean;
}

interface DealTheme {
  borderColor: string;
  underWaveColor?: string;
  renderLogo: () => React.ReactNode;
}

const BRAND_THEMES: Record<string, DealTheme> = {
  Converse: {
    borderColor: 'border-red-100 dark:border-red-700/50',
    renderLogo: () => (
      <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white shadow-none">
        <span className="material-symbols-outlined material-symbols-filled text-base leading-none">star</span>
      </div>
    ),
  },
  Boat: {
    borderColor: 'border-cyan-100 dark:border-cyan-700/50',
    renderLogo: () => (
      <div className="w-8 h-8 rounded-xl bg-[#E50914] flex items-center justify-center p-1 text-white shadow-none">
        <img
          src="https://www.google.com/s2/favicons?domain=boat-lifestyle.com&sz=128"
          alt="Boat"
          className="w-5 h-5 object-contain rounded"
          onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
      </div>
    ),
  },
  'Dot & Key': {
    borderColor: 'border-amber-100/90 dark:border-amber-700/50',
    underWaveColor: '#F3D5C0',
    renderLogo: () => (
      <div className="w-8 h-8 rounded-xl bg-[#FCE4EC] flex items-center justify-center p-1 shadow-none">
        <img
          src="https://www.google.com/s2/favicons?domain=dotandkey.com&sz=128"
          alt="Dot & Key"
          className="w-5 h-5 object-contain rounded"
          onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
      </div>
    ),
  },
  Myntra: {
    borderColor: 'border-blue-100 dark:border-blue-700/50',
    underWaveColor: '#D4ECFA',
    renderLogo: () => (
      <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center p-0.5 shadow-none">
        <img
          src="/images/common/stores/myntra_com_logo.png"
          alt="Myntra"
          className="w-full h-full object-contain"
          onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
      </div>
    ),
  },
  Sony: {
    borderColor: 'border-slate-200/80 dark:border-slate-700/60',
    renderLogo: () => (
      <div className="w-8 h-8 rounded-xl bg-black flex items-center justify-center p-1 text-white font-black text-[9px] tracking-tighter shadow-none">
        SONY
      </div>
    ),
  },
  Fossil: {
    borderColor: 'border-amber-200/80 dark:border-amber-700/50',
    renderLogo: () => (
      <div className="w-8 h-8 rounded-xl bg-[#FFF8E1] flex items-center justify-center p-1 shadow-none">
        <img
          src="https://www.google.com/s2/favicons?domain=fossil.com&sz=128"
          alt="Fossil"
          className="w-5 h-5 object-contain"
          onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
      </div>
    ),
  },
  Clinique: {
    borderColor: 'border-emerald-200/80 dark:border-emerald-700/50',
    underWaveColor: '#D1FAE5',
    renderLogo: () => (
      <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center p-1 shadow-none">
        <img
          src="https://www.google.com/s2/favicons?domain=clinique.in&sz=128"
          alt="Clinique"
          className="w-5 h-5 object-contain"
          onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
      </div>
    ),
  },
  'Ray-Ban': {
    borderColor: 'border-red-200/80 dark:border-red-700/50',
    renderLogo: () => (
      <div className="w-8 h-8 rounded-xl bg-red-600 flex items-center justify-center p-1 text-white font-black text-[9px] shadow-none">
        RB
      </div>
    ),
  },
};

const DEFAULT_THEME: DealTheme = {
  borderColor: 'border-gray-200 dark:border-white/20',
  renderLogo: () => (
    <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-white shadow-none">
      <span className="material-symbols-outlined text-sm leading-none">local_offer</span>
    </div>
  ),
};

const getTheme = (brand: string): DealTheme => {
  if (BRAND_THEMES[brand]) return BRAND_THEMES[brand];
  return {
    borderColor: 'border-slate-200 dark:border-white/20',
    renderLogo: () => (
      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-black text-[11px] shadow-none uppercase">
        {brand ? brand.slice(0, 2) : 'DQ'}
      </div>
    ),
  };
};

export const DealsOfDay: React.FC<DealsOfDayProps> = ({ country: propCountry, isFullPage = false }) => {
  const pathname = usePathname();
  const country = propCountry || (pathname ? pathname.split('/')[1] : '') || 'in';
  const [products, setProducts] = useState<DealProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setProducts([]);
    const fetchDeals = async () => {
      try {
        const cid = getCountryId(country);
        const allData = await getLandingAll(cid);
        let rawItems = Array.isArray(allData?.deals_of_day) ? allData.deals_of_day : null;
        if (!rawItems) {
          const res = await fetchWithRetry(
            `/landing-manager/deals_of_day?country_id=${cid}&include_inactive=false`,
            { cache: 'no-store' }
          );
          if (!res.ok) return;
          const json = await res.json();
          rawItems = Array.isArray(json.data) ? json.data : [];
        }

        if (isMounted) {
          const currencySymbol = country.toLowerCase() === 'in' ? '₹' : country.toLowerCase() === 'uk' ? '£' : '$';
          const mapped: DealProduct[] = rawItems.map((it: any) => {
            const brandName = it.brand || it.brand_name || 'Brand';
            const titleName = it.title || it.product_name || it.name || 'Special Deal';
            const badgeText = it.badge || it.discount || (it.discountPercent ? `${it.discountPercent}% OFF` : 'DEAL');

            const rawPrice = it.price ?? it.salePrice ?? it.deal_price;
            const rawOriginal = it.original ?? it.originalPrice ?? it.original_price;

            const formatPriceStr = (val: any) => {
              if (val === undefined || val === null || val === '') return '';
              const s = String(val).trim();
              if (s.startsWith('$') || s.startsWith('₹') || s.startsWith('£') || s.startsWith('€')) return s;
              const n = Number(s.replace(/[^0-9.]/g, ''));
              return isNaN(n) ? s : `${currencySymbol}${n.toLocaleString()}`;
            };

            return {
              brand: brandName,
              name: titleName,
              badge: badgeText,
              price: formatPriceStr(rawPrice) || `${currencySymbol}999`,
              original: formatPriceStr(rawOriginal) || `${currencySymbol}1,999`,
              image: it.image || it.product_image_url || it.image_url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
              url: it.dealUrl || it.url || it.affiliate_url || '#',
            };
          });

          setProducts(mapped);
        }
      } catch {
        // Keep empty when backend request fails
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchDeals();
    return () => {
      isMounted = false;
    };
  }, [country]);

  const displayedProducts = isFullPage ? products : products.slice(0, 4);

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
    if (isPaused || isFullPage || products.length === 0) return;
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
  }, [isPaused, isFullPage, products.length]);

  return (
    <section id="todays-deals" className={isFullPage ? 'relative' : 'landing-section relative scroll-mt-24'}>
      <div className="w-full px-4 py-5 md:px-6 md:py-6 bg-white dark:bg-card-dark rounded-xl overflow-hidden shadow-none border border-gray-100 dark:border-white/10 relative">
        {/* Section Header: Fixed so title never breaks awkwardly on mobile */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center items-start mb-6 gap-3 sm:gap-4 relative z-10">
          <h2 className="font-display font-black text-xl sm:text-2xl md:text-3xl text-gray-900 dark:text-white flex items-center gap-2 sm:gap-2.5 flex-wrap">
            <span className="material-symbols-outlined text-[#FF5500] icon-24 sm:icon-26 leading-none shrink-0">
              local_fire_department
            </span>
            <span className="text-primary underline decoration-primary decoration-4 underline-offset-4">Deals</span>
            <span>Of The Day</span>
          </h2>
          {!isFullPage && (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                href={localeHref(country, '/deals-of-the-day')}
                className="group bg-primary hover:bg-blue-700 text-white font-extrabold text-xs md:text-sm px-5 py-2.5 sm:px-6 sm:py-2.5 md:px-7 md:py-3 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-none hover:shadow-none shrink-0 whitespace-nowrap"
              >
                <span>View More Deals</span>
                <span className="material-symbols-outlined text-[15px] leading-none transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </Link>
            </div>
          )}
        </div>

        {/* Deals Cards Grid */}
        <div
          ref={scrollRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className={
            isFullPage
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6'
              : 'flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible pb-3 sm:pb-0 hide-scrollbar snap-x snap-mandatory px-0.5'
          }
          id="dealsOfDayGrid"
        >
          {loading && displayedProducts.length === 0
            ? [1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="h-80 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 animate-pulse"
                />
              ))
            : displayedProducts.length === 0
            ? (
              <div className="col-span-full py-10 text-center text-sm text-gray-500 dark:text-gray-400">
                No deals of the day available right now.
              </div>
              )
            : displayedProducts.map((product, idx) => {
            const theme = getTheme(product.brand);
            return (
              <div
                key={idx}
                className={
                  isFullPage
                    ? `w-full bg-white dark:bg-[#212121] rounded-xl overflow-hidden hover:-translate-y-1.5 transition-all duration-300 h-full flex flex-col justify-between border dark:border-2 ${theme.borderColor} shadow-none hover:shadow-none relative group`
                    : `w-[84vw] min-w-[220px] max-w-[calc(100vw-44px)] sm:min-w-0 sm:w-auto sm:max-w-none shrink-0 sm:shrink snap-center bg-white dark:bg-[#212121] rounded-xl overflow-hidden hover:-translate-y-1.5 transition-all duration-300 h-full flex flex-col justify-between border dark:border-2 ${theme.borderColor} shadow-none hover:shadow-none relative group`
                }
              >
                {/* Top Image Section */}
                <div className="relative w-full h-52 sm:h-56 bg-gray-100 dark:bg-neutral-800">
                  <img
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={product.image}
                  />

                  {/* Pastel Mint Discount Badge */}
                  <div className="absolute top-3.5 left-3.5 bg-[#B2F5EA] text-gray-900 font-extrabold text-[11px] px-2.5 py-0.5 rounded-md shadow-none tracking-wider z-10 pointer-events-none">
                    {product.badge}
                  </div>

                  {/* Optional Under-Wave Layer */}
                  {theme.underWaveColor && (
                    <div className="absolute -bottom-px left-0 w-full overflow-hidden leading-none pointer-events-none z-10">
                      <svg
                        viewBox="0 0 500 60"
                        preserveAspectRatio="none"
                        className="w-full h-11 block"
                        style={{ fill: theme.underWaveColor }}
                      >
                        <path d="M 0,10 Q 140,30 280,14 T 500,20 L 500,60 L 0,60 Z" />
                      </svg>
                    </div>
                  )}

                  {/* Primary Wavy Transition to Card Body */}
                  <div className="absolute -bottom-px left-0 w-full overflow-hidden leading-none pointer-events-none z-10">
                    <svg
                      viewBox="0 0 500 60"
                      preserveAspectRatio="none"
                      className="w-full h-11 block text-white dark:text-[#212121] fill-current"
                    >
                      <path d="M 0,22 Q 130,42 270,22 T 500,28 L 500,60 L 0,60 Z" />
                    </svg>
                  </div>

                  {/* Floating Brand Squircle Logo */}
                  <div className="absolute -bottom-5 right-4 w-12 h-12 bg-white dark:bg-[#212121] rounded-xl shadow-none p-1.5 flex items-center justify-center z-20 border border-gray-100 dark:border-white/10 group-hover:scale-110 transition-transform duration-300">
                    {theme.renderLogo()}
                  </div>
                </div>

                {/* Bottom Content Section */}
                <div className="p-4 pt-5 flex-grow flex flex-col justify-between relative z-10 bg-white dark:bg-card-dark">
                  <div className="mb-4">
                    {/* Price Row */}
                    <div className="flex items-baseline mb-1">
                      <span className="font-display font-black text-2xl text-gray-900 dark:text-white leading-none">
                        {product.price}
                      </span>
                      <span className="text-sm font-semibold text-gray-400 dark:text-gray-500 line-through ml-2">
                        {product.original}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 truncate" title={product.name}>
                      {product.name}
                    </h3>
                  </div>

                  {/* CTA Grab Deal Button */}
                  <button
                    onClick={() => window.open(product.url, '_blank')}
                    className="w-full bg-black hover:bg-neutral-800 dark:bg-white dark:hover:bg-gray-100 dark:text-gray-950 text-white rounded-xl py-3 px-4 font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-none hover:shadow-none cursor-pointer mt-auto"
                  >
                    <span>Grab Deal</span>
                    <span className="material-symbols-outlined text-[15px] leading-none">open_in_new</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Navigation Arrows & View More Deals Button at the bottom */}
        {!isFullPage && (
          <div className="flex sm:hidden flex-col items-center gap-3 mt-4 relative z-10">
            {/* Arrows */}
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => scroll('left')}
                className="w-8 h-8 rounded-full bg-white dark:bg-card-dark border border-gray-200 dark:border-white/15 text-gray-700 dark:text-gray-200 flex items-center justify-center shadow-none hover:bg-gray-50 dark:hover:bg-neutral-800 active:scale-95 transition-all cursor-pointer"
                aria-label="Previous Deal"
              >
                <span className="material-symbols-outlined text-[17px] leading-none">chevron_left</span>
              </button>
              <button
                onClick={() => scroll('right')}
                className="w-8 h-8 rounded-full bg-white dark:bg-card-dark border border-gray-200 dark:border-white/15 text-gray-700 dark:text-gray-200 flex items-center justify-center shadow-none hover:bg-gray-50 dark:hover:bg-neutral-800 active:scale-95 transition-all cursor-pointer"
                aria-label="Next Deal"
              >
                <span className="material-symbols-outlined text-[17px] leading-none">chevron_right</span>
              </button>
            </div>

            {/* View More Deals Button */}
            <Link
              href={localeHref(country, '/deals-of-the-day')}
              className="w-full justify-center group bg-primary hover:bg-blue-700 text-white font-extrabold text-xs py-2.5 px-5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-none active:scale-95 text-center"
            >
              <span>View More Deals</span>
              <span className="material-symbols-outlined text-[15px] leading-none">arrow_forward</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
