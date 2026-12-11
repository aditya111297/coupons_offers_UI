'use client';

import React from 'react';
import Link from 'next/link';
import { CategoryItem } from '@/shared/types';
import { slugify } from '@/shared/lib/slugify';
import { localeHref } from '@/shared/lib/locale';

interface CategoryTheme {
  bgStart: string;
  bgEnd: string;
  borderColor: string;
  darkBgStart: string;
  darkBgEnd: string;
  darkBorderColor: string;
  accentColor: string;
}

function getCategoryTheme(colorClass?: string, name?: string): CategoryTheme {
  const c = (colorClass || '').toLowerCase();
  const n = (name || '').toLowerCase();

  if (c.includes('blue') || c.includes('sky') || n.includes('electronics') || n.includes('mobile') || n.includes('computer') || n.includes('camera')) {
    return {
      bgStart: '#F0F7FF',
      bgEnd: '#E6F0FA',
      borderColor: '#BFDBFE',
      darkBgStart: '#212121',
      darkBgEnd: '#212121',
      darkBorderColor: '#2C5082',
      accentColor: '#0066FF',
    };
  }
  if (c.includes('pink') || c.includes('rose') || n.includes('fashion') || n.includes('beauty') || n.includes('makeup') || n.includes('apparel') || n.includes('women')) {
    return {
      bgStart: '#FFF5F8',
      bgEnd: '#FDF2F8',
      borderColor: '#FBCFE8',
      darkBgStart: '#212121',
      darkBgEnd: '#212121',
      darkBorderColor: '#752D4E',
      accentColor: '#E91E63',
    };
  }
  if (c.includes('green') || c.includes('emerald') || c.includes('teal') || n.includes('grocery') || n.includes('health') || n.includes('ayurveda') || n.includes('organic') || n.includes('garden')) {
    return {
      bgStart: '#F0FDF4',
      bgEnd: '#E6FBF0',
      borderColor: '#A7F3D0',
      darkBgStart: '#212121',
      darkBgEnd: '#212121',
      darkBorderColor: '#256641',
      accentColor: '#10B981',
    };
  }
  if (c.includes('orange') || c.includes('amber') || n.includes('home') || n.includes('food') || n.includes('dining') || n.includes('kitchen') || n.includes('furniture')) {
    return {
      bgStart: '#FFF7ED',
      bgEnd: '#FFEDD5',
      borderColor: '#FED7AA',
      darkBgStart: '#212121',
      darkBgEnd: '#212121',
      darkBorderColor: '#75421D',
      accentColor: '#FF5500',
    };
  }
  if (c.includes('purple') || c.includes('indigo') || n.includes('game') || n.includes('book') || n.includes('fragrance') || n.includes('music')) {
    return {
      bgStart: '#FAF5FF',
      bgEnd: '#F3E8FF',
      borderColor: '#E9D5FF',
      darkBgStart: '#212121',
      darkBgEnd: '#212121',
      darkBorderColor: '#553787',
      accentColor: '#7C3AED',
    };
  }
  if (c.includes('yellow') || n.includes('baby') || n.includes('jewel') || n.includes('toy')) {
    return {
      bgStart: '#FEFCE8',
      bgEnd: '#FEF9C3',
      borderColor: '#FEF08A',
      darkBgStart: '#212121',
      darkBgEnd: '#212121',
      darkBorderColor: '#75551D',
      accentColor: '#D97706',
    };
  }
  return {
    bgStart: '#F8FAFC',
    bgEnd: '#F1F5F9',
    borderColor: '#E2E8F0',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#384E69',
    accentColor: '#0066FF',
  };
}

function resolveIconColor(colorClass?: string) {
  if (!colorClass) return 'text-[#0066FF] dark:text-blue-400';
  if (colorClass.includes('text-white')) return 'text-gray-900 dark:text-white';
  if (colorClass.includes('text-gray-') || colorClass.includes('text-slate-') || colorClass.includes('text-zinc-')) {
    return `${colorClass} dark:text-gray-200`;
  }
  return colorClass;
}

// Coupon ticket cutout path: 300x88 viewBox, 16px corner radius, 9px centered notches on left & right
const TICKET_PATH =
  'M 16,0 L 284,0 A 16,16 0 0 1 300,16 L 300,35 A 9,9 0 0 0 300,53 L 300,72 A 16,16 0 0 1 284,88 L 16,88 A 16,16 0 0 1 0,72 L 0,53 A 9,9 0 0 0 0,35 L 0,16 A 16,16 0 0 1 16,0 Z';

interface CategoryListCardProps {
  category: CategoryItem;
  country: string;
}

export default function CategoryListCard({ category, country }: CategoryListCardProps) {
  const theme = getCategoryTheme(category.color, category.name);
  const cleanId = slugify(category.name);
  const gradId = `cat-ticket-grad-${cleanId}`;
  const darkGradId = `cat-ticket-grad-dark-${cleanId}`;

  return (
    <Link
      href={
        category.href && category.href !== '#'
          ? (category.href.startsWith('http') ? category.href : localeHref(country, category.href))
          : localeHref(country, `/categories/${cleanId}`)
      }
      className="group relative h-[82px] sm:h-[88px] md:h-[90px] w-full flex items-center transition-all duration-300 hover:-translate-y-1 shadow-none hover:shadow-none active:scale-[0.99] select-none cursor-pointer"
      title={category.name}
    >
      {/* Coupon Ticket SVG Background with left & right notches */}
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

        {/* Light mode coupon ticket */}
        <path
          d={TICKET_PATH}
          fill={`url(#${gradId})`}
          stroke={theme.borderColor}
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
          className="dark:hidden transition-colors"
        />

        {/* Dark mode coupon ticket */}
        <path
          d={TICKET_PATH}
          fill={`url(#${darkGradId})`}
          stroke={theme.darkBorderColor}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          className="hidden dark:block transition-colors"
        />
      </svg>

      {/* Coupon Card Content */}
      <div className="relative z-10 w-full h-full flex items-center pl-3 sm:pl-3.5 md:pl-4 pr-2 sm:pr-3 py-2 gap-2 sm:gap-2.5 min-w-0">
        {/* Category Icon Box in squircle */}
        <div className="w-10 h-10 min-w-10 min-h-10 sm:w-11 sm:h-11 sm:min-w-11 md:w-12 md:h-12 md:min-w-12 aspect-square rounded-xl bg-white/90 dark:bg-card-dark p-1.5 sm:p-2 shadow-none border border-black/[0.08] dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300 overflow-hidden">
          {category.icon && (category.icon.includes('/') || category.icon.includes('.')) ? (
            <img
              src={category.icon}
              alt={category.name}
              className="w-full h-full object-contain aspect-square select-none"
            />
          ) : (
            <span className={`material-symbols-outlined icon-22 sm:icon-24 md:icon-26 ${resolveIconColor(category.iconColor)} text-[22px] sm:text-[24px] md:text-[26px] leading-none select-none`}>
              {category.icon}
            </span>
          )}
        </div>

        {/* Category Info */}
        <div className="flex-1 min-w-0 flex flex-col justify-center leading-tight">
          <span className="font-extrabold text-xs sm:text-sm text-gray-900 dark:text-white truncate block group-hover:text-primary transition-colors">
            {category.name}
          </span>
          <span className="text-[10px] sm:text-[11px] font-medium text-gray-500 dark:text-gray-400 block mt-0.5 truncate">
            {category.sub}
          </span>
          <span
            className="text-[10px] sm:text-[11px] font-bold block mt-0.5 truncate"
            style={{ color: theme.accentColor }}
          >
            {category.dealsCount || 'Active Deals'}
          </span>
        </div>

        {/* Right Arrow Chip: shown on tablet and desktop */}
        <div className="hidden sm:flex w-6 h-6 rounded-full bg-white/70 dark:bg-white/10 items-center justify-center text-gray-400 group-hover:text-primary group-hover:bg-white dark:group-hover:bg-white/20 transition-all shrink-0">
          <span className="material-symbols-outlined icon-14 text-[14px] leading-none group-hover:translate-x-0.5 transition-transform">
            chevron_right
          </span>
        </div>
      </div>
    </Link>
  );
}
