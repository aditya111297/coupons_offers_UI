'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { localeHref } from '@/shared/lib/locale';
import { getCountryId } from '@/shared/lib/countryId';
import { getLandingAll } from '@/features/landing/lib/landingApi';
import { fetchWithRetry } from '@/shared/lib/api';

interface OfferItem {
  logo: string;
  deal: string;
  desc: string;
}

interface CollectionTheme {
  columnBg: string;
  darkColumnBg: string;
  columnBorder: string;
  darkColumnBorder: string;
  cardBorder: string;
  darkCardBorder: string;
  badgeBg: string;
  accentHex: string;
}

interface CollectionItem {
  icon: string;
  title: string;
  badge: string;
  url: string;
  theme: CollectionTheme;
  offers: OfferItem[];
}

const COUPON_CARD_PATH =
  'M 0,7 A 7 7 0 0 0 7 0 L 63 0 A 7 7 0 0 0 77 0 L 253 0 A 7 7 0 0 0 260 7 L 260 69 A 7 7 0 0 0 253 76 L 77 76 A 7 7 0 0 0 63 76 L 7 76 A 7 7 0 0 0 0 69 L 0 7 Z';

const COLLECTION_THEMES: CollectionTheme[] = [
  {
    columnBg: '#F0F7FF',
    darkColumnBg: '#212121',
    columnBorder: '#D4E7FE',
    darkColumnBorder: '#2C5082',
    cardBorder: '#D2E6FF',
    darkCardBorder: '#38659E',
    badgeBg: 'bg-[#0066FF]',
    accentHex: '#0066FF',
  },
  {
    columnBg: '#FFF0F4',
    darkColumnBg: '#212121',
    columnBorder: '#FCD5E0',
    darkColumnBorder: '#752D4E',
    cardBorder: '#FCD4DF',
    darkCardBorder: '#943963',
    badgeBg: 'bg-[#FF3366]',
    accentHex: '#FF3366',
  },
  {
    columnBg: '#FFF5EC',
    darkColumnBg: '#212121',
    columnBorder: '#FCE2CF',
    darkColumnBorder: '#75421D',
    cardBorder: '#FCE0CC',
    darkCardBorder: '#945325',
    badgeBg: 'bg-[#FF5500]',
    accentHex: '#FF5500',
  },
  {
    columnBg: '#F0FAF3',
    darkColumnBg: '#212121',
    columnBorder: '#D0EFDB',
    darkColumnBorder: '#256641',
    cardBorder: '#CEEEDB',
    darkCardBorder: '#308555',
    badgeBg: 'bg-[#00A859]',
    accentHex: '#00A859',
  },
];

const mapCollection = (raw: any, fallbackTheme?: CollectionTheme): CollectionItem => {
  const theme: CollectionTheme = {
    columnBg: raw.theme?.columnBg || raw.column_bg || fallbackTheme?.columnBg || '#F0F7FF',
    darkColumnBg: '#212121',
    columnBorder: raw.theme?.columnBorder || raw.column_border || fallbackTheme?.columnBorder || '#D4E7FE',
    darkColumnBorder: raw.theme?.darkColumnBorder || raw.dark_column_border || fallbackTheme?.darkColumnBorder || '#1F3856',
    cardBorder: raw.theme?.cardBorder || raw.card_border || fallbackTheme?.cardBorder || '#D2E6FF',
    darkCardBorder: raw.theme?.darkCardBorder || raw.dark_card_border || fallbackTheme?.darkCardBorder || '#244169',
    badgeBg: raw.theme?.badgeBg || raw.badge_bg || fallbackTheme?.badgeBg || 'bg-[#0066FF]',
    accentHex: raw.theme?.accentHex || raw.accent_hex || fallbackTheme?.accentHex || '#0066FF',
  };

  const rawOffers = Array.isArray(raw.offers) ? raw.offers : [];
  const offers: OfferItem[] = rawOffers.map((o: any) => ({
    logo: o.logo || o.logo_url || o.image || '/images/common/stores/Amazon_logo.svg',
    deal: o.deal || o.deal_text || o.title || 'FLAT 50% OFF',
    desc: o.desc || o.description || '',
  }));

  return {
    icon: raw.icon || 'checkroom',
    title: raw.title || 'Curated Collection',
    badge: raw.badge || 'POPULAR',
    url: raw.url || (raw.category_slug ? `/categories/${raw.category_slug}` : '/categories'),
    theme,
    offers,
  };
};

interface DealCollectionsProps {
  country?: string;
}

export const DealCollections: React.FC<DealCollectionsProps> = ({ country = 'in' }) => {
  const [collections, setCollections] = useState<CollectionItem[]>([]);
  const [loading, setLoading] = useState(true);

  const cid = getCountryId(country);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setCollections([]);

    const fetchCollections = async () => {
      try {
        const allData = await getLandingAll(cid);
        let rawList = Array.isArray(allData?.deal_collections) ? allData.deal_collections : null;
        if (!rawList) {
          const res = await fetchWithRetry(`/deal-collections?country_id=${cid}&limit=4`, {
            cache: 'no-store',
          });
          if (!res.ok) return;
          const json = await res.json();
          rawList = Array.isArray(json.collections)
            ? json.collections
            : Array.isArray(json.data)
            ? json.data
            : [];
        }

        if (isMounted) {
          const mapped: CollectionItem[] = rawList.map((item: any, idx: number) =>
            mapCollection(item, COLLECTION_THEMES[idx % COLLECTION_THEMES.length])
          );
          setCollections(mapped);
        }
      } catch {
        // Keep empty when backend request fails
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchCollections();

    return () => {
      isMounted = false;
    };
  }, [cid]);

  return (
    <section id="sales" className="landing-section relative scroll-mt-24">
      <div className="w-full px-5 py-6 md:px-7 md:py-7 bg-white dark:bg-card-dark rounded-xl overflow-hidden shadow-none border border-gray-100 dark:border-white/10 relative">
        {/* Section Header */}
        <div className="mb-5 relative z-10">
          <h2 className="font-display font-black text-2xl md:text-3xl text-gray-900 dark:text-white flex items-center gap-2">
            DealQuest{' '}
            <span className="text-[#0066FF] relative inline-block pb-1">
              Collections
              <span className="absolute bottom-0 left-0 w-full h-[3.5px] bg-[#FF7A00] rounded-full" />
            </span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium text-xs md:text-sm mt-1">
            Grouped savings for every lifestyle and occasion.
          </p>
        </div>

        {/* 4-Column Collections Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 relative z-10">
          {loading && collections.length === 0
            ? [1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="h-80 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 animate-pulse"
                />
              ))
            : collections.length === 0
            ? (
              <div className="col-span-full py-10 text-center text-sm text-gray-500 dark:text-gray-400">
                No deal collections available right now.
              </div>
              )
            : collections.map((col, idx) => (
            <div
              key={idx}
              className="rounded-xl p-4 flex flex-col h-full gap-3 transition-all duration-300 hover:-translate-y-1 shadow-none hover:shadow-none dark:shadow-none dark:hover:shadow-none border dark:border-2 bg-[var(--col-bg)] dark:bg-[#212121] border-[var(--col-border)] dark:border-[var(--col-dark-border)]"
              style={
                {
                  '--col-bg': col.theme.columnBg,
                  '--col-dark-bg': '#212121',
                  '--col-border': col.theme.columnBorder,
                  '--col-dark-border': col.theme.darkColumnBorder,
                } as React.CSSProperties
              }
            >
              {/* Top Collection Header */}
              <div className="flex items-center gap-3.5 pt-1 px-1">
                <div className="w-11 h-11 bg-white dark:bg-[#212121] rounded-xl border border-gray-100 dark:border-white/10 shadow-none dark:shadow-none flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-gray-900 dark:text-white text-[20px] select-none leading-none">
                    {col.icon}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-black text-lg md:text-xl text-gray-950 dark:text-white leading-tight truncate">
                    {col.title}
                  </h3>
                  <span
                    className={`${col.theme.badgeBg} text-white text-[10px] md:text-[11px] font-bold px-2.5 py-0.5 rounded-md inline-block mt-1 leading-normal`}
                  >
                    {col.badge}
                  </span>
                </div>
              </div>

              {/* 3 Ticket-Style Offers Stacked */}
              <div className="flex flex-col gap-2.5 my-1">
                {col.offers.map((offer, oIdx) => (
                  <div
                    key={oIdx}
                    className="relative w-full h-[66px] sm:h-[68px] md:h-[70px] flex items-center group/coupon cursor-pointer transition-transform duration-200 hover:scale-[1.01]"
                    style={
                      {
                        '--coupon-border': col.theme.cardBorder,
                        '--coupon-dark-border': col.theme.darkCardBorder,
                      } as React.CSSProperties
                    }
                  >
                    {/* SVG Vector Background with Top & Bottom Arc Cutouts */}
                    <svg
                      className="absolute inset-0 w-full h-full pointer-events-none"
                      viewBox="0 0 260 76"
                      preserveAspectRatio="none"
                    >
                      <path
                        d={COUPON_CARD_PATH}
                        className="fill-white dark:fill-[#212121] stroke-[var(--coupon-border)] dark:stroke-[var(--coupon-dark-border)] transition-colors dark:hidden"
                        strokeWidth="1.2"
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        d={COUPON_CARD_PATH}
                        className="fill-white dark:fill-[#212121] stroke-[var(--coupon-border)] dark:stroke-[var(--coupon-dark-border)] transition-colors hidden dark:block"
                        strokeWidth="2"
                        vectorEffect="non-scaling-stroke"
                      />
                      <line
                        x1="70"
                        y1="7"
                        x2="70"
                        y2="69"
                        className="stroke-[var(--coupon-border)] dark:stroke-[var(--coupon-dark-border)] transition-colors"
                        strokeWidth="1.2"
                        strokeDasharray="2.5 3"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>

                    {/* Card Content Layout */}
                    <div className="relative z-10 w-full h-full flex items-center">
                      {/* Left Logo Stub (27% width perfectly aligns with cutouts at X=70) */}
                      <div className="w-[27%] shrink-0 h-full flex items-center justify-center">
                        <div className="w-[48px] h-[48px] bg-white dark:bg-[#212121] rounded-xl border border-gray-100 dark:border-white/10 flex items-center justify-center p-2 shadow-none dark:shadow-none group-hover/coupon:scale-105 transition-transform overflow-hidden">
                          <img
                            alt="Brand Logo"
                            className="w-full h-full object-contain"
                            src={offer.logo}
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = '/images/common/stores/Amazon_logo.svg';
                            }}
                          />
                        </div>
                      </div>

                      {/* Right Details */}
                      <div className="flex-1 min-w-0 pl-3.5 pr-2.5 py-1.5 flex flex-col justify-center">
                        <h4
                          className="font-display font-black text-[13px] md:text-[14px] leading-tight uppercase line-clamp-2"
                          style={{ color: col.theme.accentHex }}
                          title={offer.deal}
                        >
                          {offer.deal}
                        </h4>
                        <p className="text-[11px] md:text-xs font-medium text-gray-500 dark:text-gray-400 truncate mt-0.5 leading-none">
                          {offer.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Unlock Collection Button */}
              {col.url && col.url.startsWith('http') ? (
                <a
                  href={col.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full mt-auto py-2.5 md:py-3 px-4 bg-white dark:bg-[#212121] rounded-xl border-2 border-dashed flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 shadow-none hover:shadow-none dark:shadow-none dark:hover:shadow-none active:scale-[0.99] font-bold text-xs md:text-sm tracking-wide text-center"
                  style={{
                    borderColor: col.theme.accentHex,
                    color: col.theme.accentHex,
                  }}
                >
                  <span>Unlock Collection</span>
                  <span className="material-symbols-outlined text-[15px] leading-none select-none">
                    lock_open
                  </span>
                </a>
              ) : (
                <Link
                  href={localeHref(country, col.url || '/categories')}
                  className="w-full mt-auto py-2.5 md:py-3 px-4 bg-white dark:bg-[#212121] rounded-xl border-2 border-dashed flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 shadow-none hover:shadow-none dark:shadow-none dark:hover:shadow-none active:scale-[0.99] font-bold text-xs md:text-sm tracking-wide text-center"
                  style={{
                    borderColor: col.theme.accentHex,
                    color: col.theme.accentHex,
                  }}
                >
                  <span>Unlock Collection</span>
                  <span className="material-symbols-outlined text-[15px] leading-none select-none">
                    lock
                  </span>
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
