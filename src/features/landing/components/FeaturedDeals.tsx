'use client';

import React, { useState, useRef, useEffect } from 'react';
import { getCountryId } from '@/shared/lib/countryId';
import { getLandingAll } from '@/features/landing/lib/landingApi';
import { fetchWithRetry } from '@/shared/lib/api';

export interface DealItem {
  icon?: string;
  color?: string;
  bg?: string;
  label: string;
  offer: string;
  desc: string;
  tag: string;
  promoUrl: string;
  dealUrl: string;
  logo?: string;
  category?: string;
}

const PAGE_SIZE = 3;
const MIN_COUNT = 6;

interface CategoryTab {
  name: string;
  icon: string;
  count: number;
}

const TABS: CategoryTab[] = [
  { name: 'Most Used', icon: 'local_fire_department', count: 0 },
  { name: 'Fashion', icon: 'checkroom', count: 0 },
  { name: 'Electronics', icon: 'devices', count: 0 },
  { name: 'Travel', icon: 'flight', count: 0 },
  { name: 'Food', icon: 'restaurant', count: 0 },
  { name: 'Recharge', icon: 'account_balance_wallet', count: 0 },
];
const LOGOS: Record<string, string> = {
  Amazon: '/images/common/stores/amazon_app_logo.svg',
  Flipkart: '/images/common/stores/flipkart_logo.svg',
  Myntra: '/images/common/stores/myntra_com_logo.png',
  Swiggy: '/images/common/stores/swiggy_com_logo.png',
  Ajio: '/images/common/stores/ajio_com_logo.png',
  Nykaa: '/images/common/stores/nykaa_com_logo.png',
  Dominos: '/images/common/stores/dominos_round_logo.svg',
  Zomato: '/images/common/stores/zomato_com_logo.png',
  Meesho: '/images/common/stores/meesho_com_logo.png',
  'H&M': 'https://www.google.com/s2/favicons?domain=hm.com&sz=128',
  Puma: 'https://www.google.com/s2/favicons?domain=puma.com&sz=128',
  Paytm: 'https://www.google.com/s2/favicons?domain=paytm.com&sz=128',
  Samsung: 'https://www.google.com/s2/favicons?domain=samsung.com&sz=128',
  Croma: 'https://www.google.com/s2/favicons?domain=croma.com&sz=128',
  Reliance: 'https://www.google.com/s2/favicons?domain=reliancedigital.in&sz=128',
  MakeMyTrip: 'https://www.google.com/s2/favicons?domain=makemytrip.com&sz=128',
  Goibibo: 'https://www.google.com/s2/favicons?domain=goibibo.com&sz=128',
  Booking: 'https://www.google.com/s2/favicons?domain=booking.com&sz=128',
  Agoda: 'https://www.google.com/s2/favicons?domain=agoda.com&sz=128',
  Cleartrip: 'https://www.google.com/s2/favicons?domain=cleartrip.com&sz=128',
  Yatra: 'https://www.google.com/s2/favicons?domain=yatra.com&sz=128',
  KFC: 'https://www.google.com/s2/favicons?domain=kfc.co.in&sz=128',
  McDonalds: 'https://www.google.com/s2/favicons?domain=mcdonalds.com&sz=128',
  PhonePe: 'https://www.google.com/s2/favicons?domain=phonepe.com&sz=128',
  Airtel: 'https://www.google.com/s2/favicons?domain=airtel.in&sz=128',
  Jio: 'https://www.google.com/s2/favicons?domain=jio.com&sz=128',
  Vi: 'https://www.google.com/s2/favicons?domain=myvi.in&sz=128',
};

interface DealTheme {
  blobColor: string;
  popularBg: string;
  popularText: string;
  footerBg: string;
  btnPrimaryBg: string;
  btnSecondaryText: string;
  offerColor?: string;
}

const BRAND_THEMES: Record<string, DealTheme> = {
  Amazon: {
    blobColor: '#FFE0B2',
    popularBg: '#FFF0E6',
    popularText: '#EA580C',
    footerBg: '#FF5C00',
    btnPrimaryBg: '#C83803',
    btnSecondaryText: '#FF5C00',
  },
  Flipkart: {
    blobColor: '#BBDEFB',
    popularBg: '#E6F0FF',
    popularText: '#0066FF',
    footerBg: '#0066FF',
    btnPrimaryBg: '#0047BA',
    btnSecondaryText: '#0066FF',
  },
  Myntra: {
    blobColor: '#F8BBD0',
    popularBg: '#FDE8F0',
    popularText: '#E91E63',
    footerBg: '#D81B60',
    btnPrimaryBg: '#A31545',
    btnSecondaryText: '#D81B60',
  },
  Swiggy: {
    blobColor: '#FFE0B2',
    popularBg: '#FFF0E6',
    popularText: '#EA580C',
    footerBg: '#FF6B00',
    btnPrimaryBg: '#D45500',
    btnSecondaryText: '#FF6B00',
    offerColor: '#EA580C',
  },
  Paytm: {
    blobColor: '#B3E5FC',
    popularBg: '#E1F3FE',
    popularText: '#0088EA',
    footerBg: '#0088EA',
    btnPrimaryBg: '#0060B6',
    btnSecondaryText: '#0088EA',
    offerColor: '#0066FF',
  },
  Ajio: {
    blobColor: '#D1C4E9',
    popularBg: '#F3E8FF',
    popularText: '#7C3AED',
    footerBg: '#7C3AED',
    btnPrimaryBg: '#5B21B6',
    btnSecondaryText: '#7C3AED',
  },
  Nykaa: {
    blobColor: '#F8BBD0',
    popularBg: '#FDE8F0',
    popularText: '#FC2779',
    footerBg: '#FC2779',
    btnPrimaryBg: '#C2185B',
    btnSecondaryText: '#FC2779',
  },
  Dominos: {
    blobColor: '#FFCDD2',
    popularBg: '#FFEBEE',
    popularText: '#E31837',
    footerBg: '#E31837',
    btnPrimaryBg: '#B71C1C',
    btnSecondaryText: '#E31837',
  },
  Zomato: {
    blobColor: '#FFCDD2',
    popularBg: '#FFEBEE',
    popularText: '#E23744',
    footerBg: '#E23744',
    btnPrimaryBg: '#B71C1C',
    btnSecondaryText: '#E23744',
    offerColor: '#E23744',
  },
  'H&M': {
    blobColor: '#FFCDD2',
    popularBg: '#FFEBEE',
    popularText: '#E50010',
    footerBg: '#E50010',
    btnPrimaryBg: '#B71C1C',
    btnSecondaryText: '#E50010',
  },
  Puma: {
    blobColor: '#E0E0E0',
    popularBg: '#F5F5F5',
    popularText: '#212121',
    footerBg: '#212121',
    btnPrimaryBg: '#000000',
    btnSecondaryText: '#212121',
  },
  Samsung: {
    blobColor: '#C5CAE9',
    popularBg: '#E8EAF6',
    popularText: '#1428A0',
    footerBg: '#1428A0',
    btnPrimaryBg: '#0D1B69',
    btnSecondaryText: '#1428A0',
    offerColor: '#1428A0',
  },
  MakeMyTrip: {
    blobColor: '#FFCDD2',
    popularBg: '#FFEBEE',
    popularText: '#E6191E',
    footerBg: '#E6191E',
    btnPrimaryBg: '#B71C1C',
    btnSecondaryText: '#E6191E',
    offerColor: '#E6191E',
  },
  PhonePe: {
    blobColor: '#E1BEE7',
    popularBg: '#F3E5F5',
    popularText: '#5F259F',
    footerBg: '#5F259F',
    btnPrimaryBg: '#4A148C',
    btnSecondaryText: '#5F259F',
  },
  Jio: {
    blobColor: '#B3E5FC',
    popularBg: '#E3F2FD',
    popularText: '#0080C5',
    footerBg: '#0080C5',
    btnPrimaryBg: '#00588A',
    btnSecondaryText: '#0080C5',
  },
  Airtel: {
    blobColor: '#FFCDD2',
    popularBg: '#FFEBEE',
    popularText: '#E40000',
    footerBg: '#E40000',
    btnPrimaryBg: '#B71C1C',
    btnSecondaryText: '#E40000',
  },
};

const FALLBACK_PALETTES: DealTheme[] = [
  {
    blobColor: '#BBDEFB',
    popularBg: '#E6F0FF',
    popularText: '#0066FF',
    footerBg: '#0066FF',
    btnPrimaryBg: '#0047BA',
    btnSecondaryText: '#0066FF',
  },
  {
    blobColor: '#A7F3D0',
    popularBg: '#ECFDF5',
    popularText: '#059669',
    footerBg: '#059669',
    btnPrimaryBg: '#047857',
    btnSecondaryText: '#059669',
  },
  {
    blobColor: '#F8BBD0',
    popularBg: '#FDE8F0',
    popularText: '#E91E63',
    footerBg: '#D81B60',
    btnPrimaryBg: '#A31545',
    btnSecondaryText: '#D81B60',
  },
  {
    blobColor: '#D1C4E9',
    popularBg: '#F3E8FF',
    popularText: '#7C3AED',
    footerBg: '#7C3AED',
    btnPrimaryBg: '#5B21B6',
    btnSecondaryText: '#7C3AED',
  },
  {
    blobColor: '#FFCDD2',
    popularBg: '#FFEBEE',
    popularText: '#E23744',
    footerBg: '#E23744',
    btnPrimaryBg: '#B71C1C',
    btnSecondaryText: '#E23744',
  },
  {
    blobColor: '#FFE0B2',
    popularBg: '#FFF0E6',
    popularText: '#EA580C',
    footerBg: '#FF5C00',
    btnPrimaryBg: '#C83803',
    btnSecondaryText: '#FF5C00',
  },
];

const getTheme = (brand: string, index: number = 0): DealTheme => {
  if (BRAND_THEMES[brand]) return BRAND_THEMES[brand];
  const lower = brand.toLowerCase();
  const matchedKey = Object.keys(BRAND_THEMES).find((k) => lower.includes(k.toLowerCase()));
  if (matchedKey) return BRAND_THEMES[matchedKey];
  return FALLBACK_PALETTES[index % FALLBACK_PALETTES.length];
};

const WAVE_PATH =
  'M 0,15 C 10,2 20,2 30,15 C 40,28 50,28 60,15 C 70,2 80,2 90,15 C 100,28 110,28 120,15 C 130,2 140,2 150,15 C 160,28 170,28 180,15 C 190,2 200,2 210,15 C 220,28 230,28 240,15 C 250,2 260,2 270,15 C 280,28 290,28 300,15 C 310,2 320,2 330,15 C 340,28 350,28 360,15 C 370,2 380,2 390,15 C 400,28 410,28 420,15 C 430,2 440,2 450,15 C 460,28 470,28 480,15 C 490,2 500,2 510,15 C 520,28 530,28 540,15 C 550,2 560,2 570,15 C 580,28 590,28 600,15 C 610,2 620,2 630,15 C 640,28 650,28 660,15 C 670,2 680,2 690,15 C 700,28 710,28 720,15 C 730,2 740,2 750,15 C 760,28 770,28 780,15 C 790,2 800,2 810,15 C 820,28 830,28 840,15 C 850,2 860,2 870,15 C 880,28 890,28 900,15 C 910,2 920,2 930,15 C 940,28 950,28 960,15 C 970,2 980,2 990,15 C 1000,28 1010,28 1020,15 C 1030,2 1040,2 1050,15 C 1060,28 1070,28 1080,15 C 1090,2 1100,2 1110,15 C 1120,28 1130,28 1140,15 C 1150,2 1160,2 1170,15 C 1180,28 1190,28 1200,15 L 1200,30 L 0,30 Z';

export const FeaturedDeals: React.FC<{ country?: string }> = ({ country = 'in' }) => {
  const [dealsData, setDealsData] = useState<Record<string, DealItem[]>>({});
  const [categoryTabs, setCategoryTabs] = useState<CategoryTab[]>(TABS);
  const [activeTab, setActiveTab] = useState('Most Used');
  const [visibleCount, setVisibleCount] = useState(MIN_COUNT);
  const [loading, setLoading] = useState(true);
  const tabsScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setDealsData({});
    const fetchDeals = async () => {
      try {
        const cid = getCountryId(country);
        const allData = await getLandingAll(cid);
        let rawItems = Array.isArray(allData?.todays_top_offers) ? allData.todays_top_offers : null;
        if (!rawItems) {
          const res = await fetchWithRetry(
            `/landing-manager/todays_top_offers?country_id=${cid}&include_inactive=false`,
            { cache: 'no-store' }
          );
          if (!res.ok) return;
          const json = await res.json();
          rawItems = Array.isArray(json.data) ? json.data : [];
        }

        if (rawItems.length > 0 && isMounted) {
          const grouped: Record<string, DealItem[]> = {
            'Most Used': [],
            Fashion: [],
            Electronics: [],
            Travel: [],
            Food: [],
            Recharge: [],
          };

          rawItems.forEach((it: any) => {
            const brand = it.brand || it.label || it.title || 'Brand';
            const category = it.category || 'Most Used';
            const dealItem: DealItem = {
              icon: it.icon || 'local_offer',
              color: it.color || '#2563EB',
              bg: it.bg || '#EFF6FF',
              label: brand,
              offer: it.offer || it.title || 'Special Offer',
              desc: it.desc || it.description || '',
              tag: it.tag || category,
              promoUrl: it.promoUrl || it.url || '#',
              dealUrl: it.dealUrl || it.url || '#',
              logo: it.logo || it.image || it.image_url || LOGOS[brand],
              category: category,
            };

            if (grouped[category]) {
              grouped[category].push(dealItem);
            } else {
              grouped[category] = [dealItem];
            }

            if (category !== 'Most Used' && (it.is_popular || it.category === 'Most Used')) {
              grouped['Most Used'].push(dealItem);
            }
          });

          if (grouped['Most Used'].length === 0) {
            const allOther = Object.keys(grouped)
              .filter((k) => k !== 'Most Used')
              .flatMap((k) => grouped[k]);
            grouped['Most Used'] = allOther.slice(0, 6);
          }

          setDealsData(grouped);

          setCategoryTabs((prevTabs) =>
            prevTabs.map((tab) => ({
              ...tab,
              count: grouped[tab.name]?.length ?? 0,
            }))
          );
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

  const allDeals = dealsData[activeTab] || [];
  const visibleDeals = allDeals.slice(0, visibleCount);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setVisibleCount(MIN_COUNT);
  };

  const scrollTabs = (direction: 'left' | 'right') => {
    if (!tabsScrollRef.current) return;
    const amount = 160;
    tabsScrollRef.current.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

  return (
    <section className="landing-section relative">
      <div className="w-full px-4 py-6 md:px-6 bg-white dark:bg-card-dark rounded-xl overflow-hidden shadow-none border border-gray-100 dark:border-white/10 relative">
        {/* Title & Carousel Controls */}
        <div className="relative mb-6 text-center z-10">
          {/* Centered Heading */}
          <div className="flex justify-center items-center gap-2 mb-1.5">
            <span className="w-8 h-0.5 bg-primary/40 rounded-full"></span>
            <span className="text-primary font-bold uppercase tracking-widest text-xs">Featured Deals</span>
            <span className="w-8 h-0.5 bg-primary/40 rounded-full"></span>
          </div>
          <h2 className="font-display font-black text-2xl md:text-4xl text-gray-900 dark:text-white leading-tight">
            {"Today's Top "}
            <span className="relative inline-block text-[#FF5500]">
              Coupons & Offers
            </span>
          </h2>

        </div>

        {/* Category Tabs: Horizontally scrollable slider with arrow controls on mobile, centered on desktop */}
        <div className="w-full mb-6">
          <div className="flex items-center gap-1.5 sm:justify-center max-w-4xl mx-auto px-0.5">
            {/* Left Scroll Arrow (Mobile) */}
            <button
              type="button"
              onClick={() => scrollTabs('left')}
              className="sm:hidden w-8 h-8 rounded-xl bg-white dark:bg-card-dark border border-gray-200 dark:border-white/15 text-gray-700 dark:text-gray-200 flex items-center justify-center shadow-none hover:bg-gray-50 dark:hover:bg-neutral-800 active:scale-95 transition-all cursor-pointer shrink-0"
              aria-label="Previous Categories"
            >
              <span className="material-symbols-outlined text-[17px] leading-none">chevron_left</span>
            </button>

            {/* Scrollable Tabs Track */}
            <div
              ref={tabsScrollRef}
              className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto sm:overflow-visible hide-scrollbar scroll-smooth py-1 px-0.5 flex-1 sm:flex-initial sm:justify-center"
            >
              {categoryTabs.map((tab) => {
                const isActive = activeTab === tab.name;
                return (
                  <button
                    key={tab.name}
                    onClick={() => handleTabChange(tab.name)}
                    className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap cursor-pointer border shadow-none active:scale-95 group shrink-0 ${
                      isActive
                        ? 'bg-[#0055FF] text-white border-[#0055FF]'
                        : 'bg-white dark:bg-card-dark text-gray-700 dark:text-gray-200 border-gray-200 dark:border-gray-700 hover:border-primary hover:text-primary'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-[16px] leading-none transition-colors ${
                        isActive
                          ? 'text-white'
                          : 'text-gray-500 dark:text-gray-400 group-hover:text-primary'
                      }`}
                    >
                      {tab.icon}
                    </span>
                    <span>{tab.name}</span>
                    <span
                      className={`ml-0.5 px-2 py-0.5 rounded-lg text-[11px] font-extrabold transition-colors leading-tight ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 group-hover:bg-blue-50 dark:group-hover:bg-blue-950/60 group-hover:text-primary'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Scroll Arrow (Mobile) */}
            <button
              type="button"
              onClick={() => scrollTabs('right')}
              className="sm:hidden w-8 h-8 rounded-xl bg-white dark:bg-card-dark border border-gray-200 dark:border-white/15 text-gray-700 dark:text-gray-200 flex items-center justify-center shadow-none hover:bg-gray-50 dark:hover:bg-neutral-800 active:scale-95 transition-all cursor-pointer shrink-0"
              aria-label="Next Categories"
            >
              <span className="material-symbols-outlined text-[17px] leading-none">chevron_right</span>
            </button>
          </div>
        </div>

        {/* Deal Cards Grid: Responsive Grid Layout for all screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mt-5">
          {loading && visibleDeals.length === 0
            ? [1, 2, 3, 4, 5, 6].map((n) => (
                <div
                  key={n}
                  className="h-52 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 animate-pulse"
                />
              ))
            : visibleDeals.length === 0
            ? (
              <div className="col-span-full py-10 text-center text-sm text-gray-500 dark:text-gray-400">
                No offers available in this category right now.
              </div>
              )
            : visibleDeals.map((deal, idx) => {
            const theme = getTheme(deal.label, idx);
            return (
              <div
                key={idx}
                className="w-full bg-white dark:bg-[#212121] border dark:border-2 border-gray-100 dark:border-white/15 rounded-xl hover:-translate-y-1 transition-all duration-300 relative group flex flex-col justify-between overflow-hidden shadow-none hover:shadow-none"
              >
                {/* Decorative Soft Corner Color Blob */}
                <div
                  className="absolute top-0 right-0 w-16 h-16 rounded-bl-[60px] opacity-40 dark:opacity-35 pointer-events-none transition-transform group-hover:scale-110"
                  style={{ backgroundColor: theme.blobColor }}
                />

                {/* Top-Right Verified Rosette Badge */}
                <div
                  className="absolute top-3.5 right-3.5 z-10 flex items-center justify-center"
                  title="Verified Deal"
                >
                  <div className="relative inline-flex items-center justify-center w-5 h-5">
                    <div className="w-[7px] h-[7px] bg-white rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                    <span className="material-symbols-outlined material-symbols-filled text-emerald-600 icon-20 relative z-10 select-none leading-none">
                      verified
                    </span>
                  </div>
                </div>

                {/* Upper Content Area */}
                <div className="p-5 pb-3 relative z-10">
                  {/* Brand Logo & Offer Details */}
                  <div className="flex items-start gap-3.5 mb-1">
                    {/* Brand Logo Box */}
                    <div className="w-16 h-16 shrink-0 rounded-xl bg-white dark:bg-neutral-800/80 p-2.5 flex items-center justify-center border border-gray-100 dark:border-white/5 shadow-none">
                      <img
                        src={deal.logo || LOGOS[deal.label] || '/images/common/stores/default.svg'}
                        alt={deal.label}
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/images/common/stores/default.svg';
                        }}
                      />
                    </div>

                    {/* Text Column */}
                    <div className="flex-1 min-w-0 pr-8">
                      <div className="text-[11px] font-extrabold text-gray-500 dark:text-gray-400 tracking-wider uppercase mb-0.5">
                        {deal.tag}
                      </div>
                      <h3
                        className="font-display font-black text-xl md:text-2xl leading-tight mb-1 truncate"
                        style={{ color: theme.offerColor || undefined }}
                      >
                        <span className={theme.offerColor ? '' : 'text-gray-900 dark:text-white'}>
                          {deal.offer}
                        </span>
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed line-clamp-1">
                        {deal.desc}
                      </p>
                    </div>
                  </div>

                  {/* Metadata Row: Popular & Timer */}
                  <div className="flex items-center justify-between text-xs font-bold py-2 px-0.5">
                    {/* Popular pill with brand-matched theme */}
                    <div
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-gray-50 dark:bg-gray-800/80 border border-gray-100 dark:border-gray-700"
                      style={{ color: theme.popularText }}
                    >
                      <span className="material-symbols-outlined text-[12px] leading-none">auto_awesome</span>
                      <span>Popular</span>
                    </div>

                    {/* Timer */}
                    <div className="inline-flex items-center gap-1 text-xs font-bold text-orange-500 dark:text-orange-400">
                      <span className="material-symbols-outlined text-[13px] leading-none">timer</span>
                      <span>2 days left</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Colored Scalloped Footer */}
                <div className="relative mt-auto w-full pt-3" style={{ backgroundColor: theme.footerBg }}>
                  {/* Wavy scalloped top edge */}
                  <div className="absolute -top-2.5 left-0 w-full h-3 overflow-hidden pointer-events-none leading-none">
                    <svg viewBox="0 0 1200 30" preserveAspectRatio="none" className="w-full h-full block">
                      <path d={WAVE_PATH} fill={theme.footerBg} />
                    </svg>
                  </div>

                  {/* Buttons inside colored footer */}
                  <div className="px-3 sm:px-4 pb-4 pt-1 flex items-center gap-2 relative z-10">
                    <button
                      onClick={() => window.open(deal.promoUrl, '_blank')}
                      className="flex-[1.3] min-w-0 py-2.5 px-2 sm:px-3 rounded-xl font-extrabold text-[11px] sm:text-xs text-white flex items-center justify-center gap-1 sm:gap-1.5 shadow-none transition-all hover:brightness-110 active:scale-95 whitespace-nowrap cursor-pointer"
                      style={{ backgroundColor: theme.btnPrimaryBg }}
                    >
                      <span className="truncate">See All Promo Codes</span>
                      <span className="material-symbols-outlined text-xs sm:text-sm leading-none shrink-0">open_in_new</span>
                    </button>
                    <button
                      onClick={() => window.open(deal.dealUrl, '_blank')}
                      className="flex-1 min-w-0 py-2.5 px-2 sm:px-3 rounded-xl font-extrabold text-[11px] sm:text-xs bg-white dark:bg-card-dark dark:hover:bg-neutral-800 flex items-center justify-center gap-1 sm:gap-1.5 shadow-none transition-all hover:bg-gray-50 active:scale-95 whitespace-nowrap cursor-pointer"
                      style={{ color: theme.btnSecondaryText }}
                    >
                      <span className="truncate">Show Code</span>
                      <span className="material-symbols-outlined text-xs sm:text-sm leading-none shrink-0">visibility</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Load More / Show Less */}
        <div className="mt-8 flex justify-center gap-3 flex-wrap">
          <button
            onClick={() => setVisibleCount((c) => Math.min(c + PAGE_SIZE, allDeals.length))}
            disabled={visibleCount >= allDeals.length}
            className="group flex items-center gap-2 px-7 py-2.5 bg-white dark:bg-card-dark border border-gray-200 dark:border-gray-700 rounded-xl font-bold text-xs text-gray-800 dark:text-white tracking-wide hover:border-primary hover:text-primary transition-all duration-300 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shadow-none hover:shadow-none"
          >
            <span>View More Coupons & Offers</span>
            <span className="material-symbols-outlined transition-transform group-hover:translate-x-1 text-[15px] leading-none">arrow_forward</span>
          </button>
          {visibleCount > MIN_COUNT && (
            <button
              onClick={() => setVisibleCount(MIN_COUNT)}
              className="group flex items-center gap-2 px-7 py-2.5 bg-white dark:bg-card-dark border border-gray-200 dark:border-gray-700 rounded-xl font-bold text-xs text-gray-800 dark:text-white tracking-wide hover:border-primary hover:text-primary transition-all duration-300 cursor-pointer shadow-none hover:shadow-none"
            >
              <span>Show Less</span>
              <span className="material-symbols-outlined text-[16px] leading-none">expand_less</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
