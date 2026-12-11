'use client';

import React from 'react';
import Link from 'next/link';
import { Bank } from '@/shared/types';
import { slugify } from '@/shared/lib/slugify';
import { localeHref } from '@/shared/lib/locale';

interface BankTheme {
  bgStart: string;
  bgEnd: string;
  borderColor: string;
  dashColor: string;
  statColor: string;
  badgeBg: string;
  badgeText: string;
  // dark mode
  darkBgStart: string;
  darkBgEnd: string;
  darkBorderColor: string;
  darkDashColor: string;
  darkStatColor: string;
}

const BANK_THEMES: Record<string, BankTheme> = {
  axis: {
    bgStart: '#FFF0F5',
    bgEnd: '#FFE4EE',
    borderColor: '#FBCFE8',
    dashColor: '#F472B6',
    statColor: '#E11D48',
    badgeBg: '#FFE4EE',
    badgeText: '#BE123C',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#752D4E',
    darkDashColor: '#A83A6F',
    darkStatColor: '#FB7185',
  },
  hdfc: {
    bgStart: '#F0F7FF',
    bgEnd: '#E6F0FA',
    borderColor: '#BFDBFE',
    dashColor: '#60A5FA',
    statColor: '#0066FF',
    badgeBg: '#DBEAFE',
    badgeText: '#1D4ED8',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#2C5082',
    darkDashColor: '#3B82F6',
    darkStatColor: '#60A5FA',
  },
  icici: {
    bgStart: '#FFF8ED',
    bgEnd: '#FFEDD5',
    borderColor: '#FDBA74',
    dashColor: '#FB923C',
    statColor: '#EA580C',
    badgeBg: '#FFEDD5',
    badgeText: '#C2410C',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#75421D',
    darkDashColor: '#EA580C',
    darkStatColor: '#FB923C',
  },
  kotak: {
    bgStart: '#FFF1F2',
    bgEnd: '#FFE4E6',
    borderColor: '#FECDD3',
    dashColor: '#FB7185',
    statColor: '#E11D48',
    badgeBg: '#FFE4E6',
    badgeText: '#BE123C',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#782631',
    darkDashColor: '#DC2626',
    darkStatColor: '#F87171',
  },
  sbi: {
    bgStart: '#F0FDF4',
    bgEnd: '#E6FBF0',
    borderColor: '#A7F3D0',
    dashColor: '#34D399',
    statColor: '#059669',
    badgeBg: '#D1FAE5',
    badgeText: '#047857',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#256641',
    darkDashColor: '#16A34A',
    darkStatColor: '#4ADE80',
  },
  yes: {
    bgStart: '#F5F3FF',
    bgEnd: '#EDE9FE',
    borderColor: '#DDD6FE',
    dashColor: '#818CF8',
    statColor: '#4338CA',
    badgeBg: '#EDE9FE',
    badgeText: '#4338CA',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#553787',
    darkDashColor: '#7C3AED',
    darkStatColor: '#A78BFA',
  },
};

const DEFAULT_THEME: BankTheme = {
  bgStart: '#F0F7FF',
  bgEnd: '#E6F0FA',
  borderColor: '#BFDBFE',
  dashColor: '#60A5FA',
  statColor: '#0066FF',
  badgeBg: '#DBEAFE',
  badgeText: '#1D4ED8',
  darkBgStart: '#212121',
  darkBgEnd: '#212121',
  darkBorderColor: '#2C5082',
  darkDashColor: '#3B82F6',
  darkStatColor: '#60A5FA',
};

function getBankTheme(bankId: string, bankName: string): BankTheme {
  const normId = bankId.toLowerCase().replace(/[^a-z0-9]/g, '');
  const normName = bankName.toLowerCase().replace(/[^a-z0-9]/g, '');

  for (const [key, theme] of Object.entries(BANK_THEMES)) {
    const cleanKey = key.replace(/[^a-z0-9]/g, '');
    if (normId.includes(cleanKey) || normName.includes(cleanKey)) {
      return theme;
    }
  }
  return DEFAULT_THEME;
}

function parseDiscount(cashbackStr: string) {
  if (!cashbackStr) return { value: '10%', label: 'Instant Discount' };

  const match = cashbackStr.match(/^(\d+%\s*(?:OFF)?|\$\d+)\s*(.*)$/i);
  if (match) {
    return {
      value: match[1].trim(),
      label: match[2].trim() || 'Instant Discount',
    };
  }

  const parts = cashbackStr.split(' ');
  if (parts.length > 1) {
    return {
      value: parts[0],
      label: parts.slice(1).join(' '),
    };
  }

  return { value: cashbackStr, label: 'Instant Discount' };
}

interface BankCardProps {
  bank: Bank;
  country: string;
  onSelect?: (bank: Bank) => void;
}

export default function BankCard({ bank, country, onSelect }: BankCardProps) {
  const theme = getBankTheme(bank.id, bank.name);
  const { value: discountValue, label: discountLabel } = parseDiscount(bank.maxCashback);

  // Navigation link to bank detail page
  const bankHref = localeHref(country, `/banks/${bank.slug || bank.id}`);

  const handleClick = (e: React.MouseEvent) => {
    if (onSelect) {
      onSelect(bank);
    }
  };

  return (
    <Link
      href={bankHref}
      onClick={handleClick}
      className="group relative rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-none dark:hover:shadow-none flex flex-col justify-between cursor-pointer select-none shadow-none dark:shadow-none"
      style={{
        ['--bg-start' as any]: theme.bgStart,
        ['--bg-end' as any]: theme.bgEnd,
        ['--border-col' as any]: theme.borderColor,
        ['--dash-col' as any]: theme.dashColor,
        ['--stat-col' as any]: theme.statColor,
        ['--dark-bg-start' as any]: theme.darkBgStart,
        ['--dark-bg-end' as any]: theme.darkBgEnd,
        ['--dark-border-col' as any]: theme.darkBorderColor,
        ['--dark-dash-col' as any]: theme.darkDashColor,
        ['--dark-stat-col' as any]: theme.darkStatColor,
      }}
    >
      {/* Featured pill positioned as an overlay in the TOP-RIGHT corner */}
      {bank.featured && (
        <span
          className="absolute top-2 sm:top-2.5 right-2.5 sm:right-3.5 z-30 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider px-2 sm:px-2.5 py-0.5 rounded-md shadow-none"
          style={{
            backgroundColor: theme.badgeBg,
            color: theme.badgeText,
          }}
        >
          Featured
        </span>
      )}

      {/* 1. UPPER SECTION: Logo + Bank Name */}
      <div
        className="relative z-10 px-3.5 sm:px-4 pt-3.5 sm:pt-4 pb-1.5 flex items-center gap-2.5 sm:gap-3 w-full pr-16 sm:pr-4 rounded-t-xl border-t-[1.5px] border-l-[1.5px] border-r-[1.5px] dark:border-t-2 dark:border-l-2 dark:border-r-2 border-[var(--border-col)] dark:border-[var(--dark-border-col)] bg-[var(--bg-start)] dark:bg-[#212121] transition-colors"
      >
        {/* Logo container: scaled down to 40x40 on mobile for balanced proportion, 56x56 on desktop */}
        <div className="w-10 h-10 sm:w-14 sm:h-14 min-w-10 min-h-10 sm:min-w-14 sm:min-h-14 rounded-xl sm:rounded-xl bg-white dark:bg-card-dark p-1.5 sm:p-2 shadow-2xs sm:shadow-sm border border-black/5 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
          <img
            src={bank.logo}
            alt={bank.name}
            className="w-full h-full object-contain"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
        </div>

        {/* Bank Name */}
        <div className="h-[36px] sm:h-[42px] flex items-center min-w-0 flex-1">
          <h4
            className="font-display font-bold text-gray-900 dark:text-white text-[13px] sm:text-[14px] leading-snug group-hover:opacity-90 transition-opacity line-clamp-2"
            title={bank.name}
          >
            {bank.name}
          </h4>
        </div>
      </div>

      {/* 2. MIDDLE PERFORATED TICKET DIVIDER: Left Notch + Dashed Line + Right Notch */}
      <div className="relative flex items-center w-full h-[24px] -my-px shrink-0 z-20">
        {/* Left Notch SVG */}
        <svg
          className="absolute left-0 top-0 w-[12px] h-[24px] overflow-visible pointer-events-none z-10"
          viewBox="0 0 12 24"
          width="12"
          height="24"
        >
          {/* Card background fill inside the card (to the right of the arc) */}
          <path
            d="M 0 0 A 12 12 0 0 1 0 24 L 12 24 L 12 0 Z"
            fill="var(--bg-start)"
            className="dark:hidden"
          />
          <path
            d="M 0 0 A 12 12 0 0 1 0 24 L 12 24 L 12 0 Z"
            fill="#212121"
            className="hidden dark:block"
          />
          {/* Inward notch curved border stroke */}
          <path
            d="M 0 0 A 12 12 0 0 1 0 24"
            fill="none"
            stroke="var(--border-col)"
            strokeWidth="1.5"
            className="dark:hidden"
          />
          <path
            d="M 0 0 A 12 12 0 0 1 0 24"
            fill="none"
            stroke="var(--dark-border-col)"
            strokeWidth="2"
            className="hidden dark:block"
          />
        </svg>

        {/* Center Card Background Fill between Notches */}
        <div
          className="absolute -top-px -bottom-px inset-x-0 mx-[11px] bg-[var(--bg-start)] dark:bg-[#212121]"
        />

        {/* Dashed line connecting notches */}
        <div className="w-full px-4 relative z-10">
          <div
            className="w-full border-t border-dashed dark:hidden"
            style={{ borderColor: 'var(--dash-col)' }}
          />
          <div
            className="w-full border-t border-dashed hidden dark:block"
            style={{ borderColor: 'var(--dark-dash-col)' }}
          />
        </div>

        {/* Right Notch SVG */}
        <svg
          className="absolute right-0 top-0 w-[12px] h-[24px] overflow-visible pointer-events-none z-10"
          viewBox="0 0 12 24"
          width="12"
          height="24"
        >
          {/* Card background fill inside the card (to the left of the arc) */}
          <path
            d="M 12 0 A 12 12 0 0 0 12 24 L 0 24 L 0 0 Z"
            fill="var(--bg-start)"
            className="dark:hidden"
          />
          <path
            d="M 12 0 A 12 12 0 0 0 12 24 L 0 24 L 0 0 Z"
            fill="#212121"
            className="hidden dark:block"
          />
          {/* Inward notch curved border stroke */}
          <path
            d="M 12 0 A 12 12 0 0 0 12 24"
            fill="none"
            stroke="var(--border-col)"
            strokeWidth="1.5"
            className="dark:hidden"
          />
          <path
            d="M 12 0 A 12 12 0 0 0 12 24"
            fill="none"
            stroke="var(--dark-border-col)"
            strokeWidth="2"
            className="hidden dark:block"
          />
        </svg>
      </div>

      {/* 3. LOWER SECTION: Stats + Buttons */}
      <div
        className="relative z-10 w-full flex-1 flex flex-col justify-between rounded-b-xl border-b-[1.5px] border-l-[1.5px] border-r-[1.5px] dark:border-b-2 dark:border-l-2 dark:border-r-2 border-[var(--border-col)] dark:border-[var(--dark-border-col)] bg-gradient-to-b from-[var(--bg-start)] to-[var(--bg-end)] dark:from-[#212121] dark:to-[#212121] transition-colors overflow-hidden"
      >
        {/* STATS SECTION: 2 columns with properly styled DOTTED divider between the values */}
        <div className="relative z-10 flex items-center justify-between py-1.5 sm:py-2 px-3 sm:px-4 text-center">
          {/* Left Stat */}
          <div className="flex-1 flex flex-col items-center justify-center min-w-0">
            <span
              className="text-xl sm:text-[26px] font-black tracking-tight leading-none dark:hidden"
              style={{ color: 'var(--stat-col)' }}
            >
              {discountValue}
            </span>
            <span
              className="text-xl sm:text-[26px] font-black tracking-tight leading-none hidden dark:block"
              style={{ color: 'var(--dark-stat-col)' }}
            >
              {discountValue}
            </span>
            <span className="text-[10px] sm:text-[11px] text-gray-500 dark:text-gray-400 font-medium mt-0.5 sm:mt-1 truncate max-w-full">
              {discountLabel}
            </span>
          </div>

          {/* Properly styled DOTTED divider between the values */}
          <div
            className="h-6 sm:h-8 border-r-2 border-dotted mx-1.5 sm:mx-2 shrink-0 dark:hidden"
            style={{ borderColor: 'var(--dash-col)' }}
          />
          <div
            className="h-6 sm:h-8 border-r-2 border-dotted mx-1.5 sm:mx-2 shrink-0 hidden dark:block"
            style={{ borderColor: 'var(--dark-dash-col)' }}
          />

          {/* Right Stat */}
          <div className="flex-1 flex flex-col items-center justify-center min-w-0">
            <span
              className="text-xl sm:text-[26px] font-black tracking-tight leading-none dark:hidden"
              style={{ color: 'var(--stat-col)' }}
            >
              {bank.offersCount}
            </span>
            <span
              className="text-xl sm:text-[26px] font-black tracking-tight leading-none hidden dark:block"
              style={{ color: 'var(--dark-stat-col)' }}
            >
              {bank.offersCount}
            </span>
            <span className="text-[10px] sm:text-[11px] text-gray-500 dark:text-gray-400 font-medium mt-0.5 sm:mt-1 truncate max-w-full">
              Active Offers
            </span>
          </div>
        </div>

        {/* BOTTOM SECTION: Full-width container matching reference card */}
        <div className="relative z-10 w-full bg-white dark:bg-card-dark rounded-b-xl py-2.5 sm:py-3 px-3 sm:px-4 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 border-t border-black/5 dark:border-white/5 mt-0.5 sm:mt-1">
          {/* Buttons styled using the card border color */}
          {bank.cardTypes.map((type) => (
            <span
              key={type}
              className="text-[9px] sm:text-[10px] font-semibold px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-md text-gray-800 dark:text-white shadow-none transition-colors dark:hidden"
              style={{
                backgroundColor: 'var(--border-col)',
                border: '1px solid var(--border-col)',
              }}
            >
              {type}
            </span>
          ))}
          {bank.cardTypes.map((type) => (
            <span
              key={type}
              className="text-[9px] sm:text-[10px] font-semibold px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-md text-white shadow-none transition-colors hidden dark:inline-block"
              style={{
                backgroundColor: 'var(--dark-border-col)',
                border: '1px solid var(--dark-border-col)',
              }}
            >
              {type}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
