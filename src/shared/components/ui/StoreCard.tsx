import React from 'react';
import Link from 'next/link';
import { Store } from '@/shared/types';
import { slugify } from '@/shared/lib/slugify';
import { localeHref } from '@/shared/lib/locale';

interface StoreTheme {
  bgStart: string;
  bgEnd: string;
  borderColor: string;
  darkBgStart: string;
  darkBgEnd: string;
  darkBorderColor: string;
  discountColor: string;
}

const STORE_THEMES: Record<string, StoreTheme> = {
  amazon: {
    bgStart: '#FFFDF7',
    bgEnd: '#FFF7ED',
    borderColor: '#FED7AA',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#75421D',
    discountColor: '#FF5500',
  },
  flipkart: {
    bgStart: '#F0F7FF',
    bgEnd: '#E6F0FA',
    borderColor: '#BFDBFE',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#2C5082',
    discountColor: '#0066FF',
  },
  myntra: {
    bgStart: '#FFF5F8',
    bgEnd: '#FDF2F8',
    borderColor: '#FBCFE8',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#752D4E',
    discountColor: '#E91E63',
  },
  nykaa: {
    bgStart: '#FFF5F7',
    bgEnd: '#FFF1F2',
    borderColor: '#FECDD3',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#75263F',
    discountColor: '#E91E63',
  },
  ajio: {
    bgStart: '#F0F9FF',
    bgEnd: '#E0F2FE',
    borderColor: '#BAE6FD',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#26557A',
    discountColor: '#0284C7',
  },
  dell: {
    bgStart: '#EFF6FF',
    bgEnd: '#DBEAFE',
    borderColor: '#BFDBFE',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#2C5082',
    discountColor: '#0076CE',
  },
  swiggy: {
    bgStart: '#FFF7ED',
    bgEnd: '#FFEDD5',
    borderColor: '#FED7AA',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#75421D',
    discountColor: '#FC8019',
  },
  zomato: {
    bgStart: '#FFF1F2',
    bgEnd: '#FFE4E6',
    borderColor: '#FECDD3',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#782631',
    discountColor: '#E23744',
  },
  uber: {
    bgStart: '#F8FAFC',
    bgEnd: '#F1F5F9',
    borderColor: '#CBD5E1',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#455369',
    discountColor: '#111827',
  },
  microsoft: {
    bgStart: '#F0F9FF',
    bgEnd: '#E0F2FE',
    borderColor: '#BAE6FD',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#26557A',
    discountColor: '#00A4EF',
  },
  makemytrip: {
    bgStart: '#FFF1F2',
    bgEnd: '#FFE4E6',
    borderColor: '#FECDD3',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#782631',
    discountColor: '#EB2026',
  },
  bookmyshow: {
    bgStart: '#FAF5FF',
    bgEnd: '#F3E8FF',
    borderColor: '#E9D5FF',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#553787',
    discountColor: '#7C3AED',
  },
  meesho: {
    bgStart: '#FDF2F8',
    bgEnd: '#FCE7F3',
    borderColor: '#FBCFE8',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#752D4E',
    discountColor: '#DB2777',
  },
  walmart: {
    bgStart: '#EFF6FF',
    bgEnd: '#DBEAFE',
    borderColor: '#BFDBFE',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#2C5082',
    discountColor: '#0071DC',
  },
  target: {
    bgStart: '#FFF1F2',
    bgEnd: '#FFE4E6',
    borderColor: '#FECDD3',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#782631',
    discountColor: '#CC0000',
  },
  bestbuy: {
    bgStart: '#FFFDF7',
    bgEnd: '#FFF7ED',
    borderColor: '#FED7AA',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#75551D',
    discountColor: '#0046BE',
  },
  nike: {
    bgStart: '#F8FAFC',
    bgEnd: '#F1F5F9',
    borderColor: '#CBD5E1',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#455369',
    discountColor: '#111827',
  },
  starbucks: {
    bgStart: '#F0FDF4',
    bgEnd: '#DCFCE7',
    borderColor: '#BBF7D0',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#256641',
    discountColor: '#006241',
  },
};

const DEFAULT_THEME: StoreTheme = {
  bgStart: '#F8FAFC',
  bgEnd: '#F1F5F9',
  borderColor: '#E2E8F0',
  darkBgStart: '#212121',
  darkBgEnd: '#212121',
  darkBorderColor: '#384E69',
  discountColor: '#0066FF',
};

// Ticket cutout path: 300x88 viewBox, 16px corner radius, 9px centered notches on left & right
const TICKET_PATH =
  'M 16,0 L 284,0 A 16,16 0 0 1 300,16 L 300,35 A 9,9 0 0 0 300,53 L 300,72 A 16,16 0 0 1 284,88 L 16,88 A 16,16 0 0 1 0,72 L 0,53 A 9,9 0 0 0 0,35 L 0,16 A 16,16 0 0 1 16,0 Z';

interface StoreCardProps {
  store: Store;
  country: string;
}

export const StoreCard: React.FC<StoreCardProps> = ({ store, country }) => {
  const brandKey = store.name.toLowerCase().replace(/[^a-z]/g, '');
  const theme = STORE_THEMES[brandKey] || DEFAULT_THEME;
  const gradId = `ticket-grad-${store.id}`;
  const darkGradId = `ticket-grad-dark-${store.id}`;

  return (
    <Link
      href={localeHref(country, `/stores/${slugify(store.name)}`)}
      className="group relative h-[82px] sm:h-[88px] md:h-[90px] w-full flex items-center transition-all duration-300 hover:-translate-y-1 shadow-none hover:shadow-none dark:shadow-none dark:hover:shadow-none active:scale-[0.99] select-none cursor-pointer"
      title={`${store.name} - ${store.maxCashback}`}
    >
      {/* Ticket SVG Background with left & right notches */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
        viewBox="0 0 300 88"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={theme.bgStart} />
            <stop offset="100%" stopColor={theme.bgEnd} />
          </linearGradient>
          <linearGradient id={darkGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={theme.darkBgStart} />
            <stop offset="100%" stopColor={theme.darkBgEnd} />
          </linearGradient>
        </defs>

        {/* Light mode ticket */}
        <path
          d={TICKET_PATH}
          fill={`url(#${gradId})`}
          stroke={theme.borderColor}
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
          className="dark:hidden transition-colors"
        />

        {/* Dark mode ticket */}
        <path
          d={TICKET_PATH}
          fill={`url(#${darkGradId})`}
          stroke={theme.darkBorderColor}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          className="hidden dark:block transition-colors"
        />
      </svg>

      {/* Ticket Card Content */}
      <div className="relative z-10 w-full h-full flex items-center pl-3 sm:pl-3.5 md:pl-4 pr-2.5 sm:pr-3.5 md:pr-4 py-2 gap-2 sm:gap-2.5 md:gap-3 min-w-0">
        {/* Store Logo Box */}
        <div className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-xl bg-white dark:bg-card-dark p-1 sm:p-1.5 shadow-none border border-black/[0.08] dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
          <img
            src={store.logo}
            alt={store.name}
            className="w-full h-full object-contain"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
        </div>

        {/* Store Info */}
        <div className="flex-1 min-w-0 flex flex-col justify-center leading-tight">
          <span className="font-extrabold text-xs sm:text-sm text-gray-900 dark:text-white truncate block group-hover:text-primary transition-colors leading-tight">
            {store.name}
          </span>
          <span
            className="font-black text-[11px] sm:text-xs md:text-sm tracking-tight block mt-0.5 leading-tight truncate"
            style={{ color: theme.discountColor }}
          >
            {store.maxCashback}
          </span>
          <span className="text-[10px] sm:text-[11px] font-medium text-gray-500 dark:text-gray-400 block mt-0.5 truncate leading-tight">
            {store.offersCount} Active Deals
          </span>
        </div>
      </div>
    </Link>
  );
};
