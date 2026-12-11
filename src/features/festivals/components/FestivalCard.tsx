'use client';

import React, { useState } from 'react';
import { Festival } from '@/shared/types';
import { useCountdown } from '@/shared/hooks/useCountdown';
import FestivalNotifyModal from './FestivalNotifyModal';

interface FestivalCardProps {
  festival: Festival;
  country?: string;
}

// Mathematically derived ticket coupon path (viewBox 0 0 500 310):
// - 4 convex corners: radius 18
// - 6 scallops on upper side: radius 5.5, span 11
// - 1 large notch at divider y=220: radius 18, span 36
// - 1 scallop on lower side: radius 5.5, span 11
const TOKEN_PATH = [
  'M 18,0',
  'L 482,0',
  'A 18 18 0 0 1 500,18',
  'L 500,34 A 5.5 5.5 0 0 0 500,45',
  'L 500,62 A 5.5 5.5 0 0 0 500,73',
  'L 500,90 A 5.5 5.5 0 0 0 500,101',
  'L 500,118 A 5.5 5.5 0 0 0 500,129',
  'L 500,146 A 5.5 5.5 0 0 0 500,157',
  'L 500,174 A 5.5 5.5 0 0 0 500,185',
  'L 500,202',
  'A 18 18 0 0 0 500,238',
  'L 500,256 A 5.5 5.5 0 0 0 500,267',
  'L 500,292',
  'A 18 18 0 0 1 482,310',
  'L 18,310',
  'A 18 18 0 0 1 0,292',
  'L 0,267 A 5.5 5.5 0 0 0 0,256',
  'L 0,238',
  'A 18 18 0 0 0 0,202',
  'L 0,185 A 5.5 5.5 0 0 0 0,174',
  'L 0,157 A 5.5 5.5 0 0 0 0,146',
  'L 0,129 A 5.5 5.5 0 0 0 0,118',
  'L 0,101 A 5.5 5.5 0 0 0 0,90',
  'L 0,73 A 5.5 5.5 0 0 0 0,62',
  'L 0,45 A 5.5 5.5 0 0 0 0,34',
  'L 0,18',
  'A 18 18 0 0 1 18,0',
  'Z',
].join(' ');

interface FestivalTheme {
  bgStart: string;
  bgMiddle?: string;
  bgEnd: string;
  borderColor: string;
  shadowColor: string;
  dateBadgeClass: string;
  offersBadgeClass: string;
  titleClass: string;
  taglineClass: string;
  discountClass: string;
  chevronClass: string;
  numberClass: string;
  artwork?: string;
}

function getFestivalTheme(festival: Festival): FestivalTheme {
  const id = festival.id.toLowerCase();

  switch (id) {
    case 'diwali':
      return {
        bgStart: '#FF6A00',
        bgMiddle: '#FF5000',
        bgEnd: '#E63900',
        borderColor: '#FF6B00',
        shadowColor: 'rgba(255, 107, 0, 0.25)',
        dateBadgeClass: 'bg-[#FFEFE8] text-[#EA580C]',
        offersBadgeClass: 'bg-[#881A1A] text-white border-white/60',
        titleClass: 'text-white',
        taglineClass: 'text-white/95',
        discountClass: 'bg-white text-[#EA2B00]',
        chevronClass: 'text-white',
        numberClass: 'text-[#B91C1C] dark:text-orange-400',
        artwork: '/images/countries/in/festivals/diwali-diya-clean.png',
      };
    case 'holi':
      return {
        bgStart: '#FDF2F8',
        bgMiddle: '#FCE7F3',
        bgEnd: '#F472B6',
        borderColor: '#F472B6',
        shadowColor: 'rgba(244, 114, 182, 0.25)',
        dateBadgeClass: 'bg-[#FCE7F3] text-[#BE185D]',
        offersBadgeClass: 'bg-[#581C87] text-white border-white/60',
        titleClass: 'text-[#4A044E] dark:text-white',
        taglineClass: 'text-[#701A75] dark:text-pink-100',
        discountClass: 'bg-white text-[#BE185D]',
        chevronClass: 'text-[#4A044E] dark:text-white',
        numberClass: 'text-[#4A044E] dark:text-pink-300',
        artwork: '/images/countries/in/festivals/holi-powder-final.png',
      };
    case 'raksha-bandhan':
      return {
        bgStart: '#FFFBEB',
        bgMiddle: '#FDE68A',
        bgEnd: '#F59E0B',
        borderColor: '#F59E0B',
        shadowColor: 'rgba(245, 158, 11, 0.25)',
        dateBadgeClass: 'bg-[#FEF3C7] text-[#B45309]',
        offersBadgeClass: 'bg-[#78350F] text-white border-white/60',
        titleClass: 'text-[#78350F] dark:text-white',
        taglineClass: 'text-[#92400E] dark:text-amber-100',
        discountClass: 'bg-white text-[#B45309]',
        chevronClass: 'text-[#78350F] dark:text-white',
        numberClass: 'text-[#92400E] dark:text-amber-400',
        artwork: '/images/countries/in/festivals/raksha-bandhan.svg',
      };
    case 'independence-day':
      return {
        bgStart: '#F0FDF4',
        bgMiddle: '#BBF7D0',
        bgEnd: '#10B981',
        borderColor: '#10B981',
        shadowColor: 'rgba(16, 185, 129, 0.25)',
        dateBadgeClass: 'bg-[#DCFCE7] text-[#15803D]',
        offersBadgeClass: 'bg-[#14532D] text-white border-white/60',
        titleClass: 'text-[#14532D] dark:text-white',
        taglineClass: 'text-[#166534] dark:text-emerald-100',
        discountClass: 'bg-white text-[#15803D]',
        chevronClass: 'text-[#14532D] dark:text-white',
        numberClass: 'text-[#14532D] dark:text-emerald-400',
        artwork: '/images/countries/in/festivals/independence-day.svg',
      };
    case 'republic-day':
      return {
        bgStart: '#EFF6FF',
        bgMiddle: '#BFDBFE',
        bgEnd: '#3B82F6',
        borderColor: '#3B82F6',
        shadowColor: 'rgba(59, 130, 246, 0.25)',
        dateBadgeClass: 'bg-[#DBEAFE] text-[#1D4ED8]',
        offersBadgeClass: 'bg-[#1E3A8A] text-white border-white/60',
        titleClass: 'text-[#1E3A8A] dark:text-white',
        taglineClass: 'text-[#1E40AF] dark:text-blue-100',
        discountClass: 'bg-white text-[#1D4ED8]',
        chevronClass: 'text-[#1E3A8A] dark:text-white',
        numberClass: 'text-[#1E3A8A] dark:text-blue-400',
        artwork: '/images/countries/in/festivals/republic-day.svg',
      };
    case 'eid':
      return {
        bgStart: '#ECFDF5',
        bgMiddle: '#A7F3D0',
        bgEnd: '#059669',
        borderColor: '#059669',
        shadowColor: 'rgba(5, 150, 105, 0.25)',
        dateBadgeClass: 'bg-[#D1FAE5] text-[#047857]',
        offersBadgeClass: 'bg-[#064E3B] text-white border-white/60',
        titleClass: 'text-[#064E3B] dark:text-white',
        taglineClass: 'text-[#047857] dark:text-emerald-100',
        discountClass: 'bg-white text-[#047857]',
        chevronClass: 'text-[#064E3B] dark:text-white',
        numberClass: 'text-[#064E3B] dark:text-emerald-400',
        artwork: '/images/countries/in/festivals/eid.svg',
      };
    case 'dussehra-navratri':
      return {
        bgStart: '#FFF7ED',
        bgMiddle: '#FED7AA',
        bgEnd: '#F97316',
        borderColor: '#F97316',
        shadowColor: 'rgba(249, 115, 22, 0.25)',
        dateBadgeClass: 'bg-[#FFEDD5] text-[#C2410C]',
        offersBadgeClass: 'bg-[#7C2D12] text-white border-white/60',
        titleClass: 'text-[#7C2D12] dark:text-white',
        taglineClass: 'text-[#9A3412] dark:text-orange-100',
        discountClass: 'bg-white text-[#EA580C]',
        chevronClass: 'text-[#7C2D12] dark:text-white',
        numberClass: 'text-[#9A3412] dark:text-orange-400',
        artwork: '/images/countries/in/festivals/diwali.svg',
      };
    case 'new-year-in':
      return {
        bgStart: '#EEF2FF',
        bgMiddle: '#C7D2FE',
        bgEnd: '#6366F1',
        borderColor: '#6366F1',
        shadowColor: 'rgba(99, 102, 241, 0.25)',
        dateBadgeClass: 'bg-[#E0E7FF] text-[#4338CA]',
        offersBadgeClass: 'bg-[#312E81] text-white border-white/60',
        titleClass: 'text-[#312E81] dark:text-white',
        taglineClass: 'text-[#3730A3] dark:text-indigo-100',
        discountClass: 'bg-white text-[#4F46E5]',
        chevronClass: 'text-[#312E81] dark:text-white',
        numberClass: 'text-[#312E81] dark:text-indigo-400',
        artwork: '/images/countries/in/festivals/holi.svg',
      };
    case 'black-friday':
      return {
        bgStart: '#27272A',
        bgMiddle: '#18181B',
        bgEnd: '#09090B',
        borderColor: '#EF4444',
        shadowColor: 'rgba(239, 68, 68, 0.25)',
        dateBadgeClass: 'bg-zinc-800 text-red-400',
        offersBadgeClass: 'bg-red-950 text-white border-red-500/60',
        titleClass: 'text-white',
        taglineClass: 'text-zinc-300',
        discountClass: 'bg-red-600 text-white',
        chevronClass: 'text-white',
        numberClass: 'text-red-500 dark:text-red-400',
      };
    case 'cyber-monday':
      return {
        bgStart: '#1E1B4B',
        bgMiddle: '#312E81',
        bgEnd: '#4338CA',
        borderColor: '#6366F1',
        shadowColor: 'rgba(99, 102, 241, 0.25)',
        dateBadgeClass: 'bg-indigo-950 text-indigo-300',
        offersBadgeClass: 'bg-indigo-900 text-white border-indigo-400/60',
        titleClass: 'text-white',
        taglineClass: 'text-indigo-200',
        discountClass: 'bg-white text-indigo-600',
        chevronClass: 'text-white',
        numberClass: 'text-indigo-600 dark:text-indigo-400',
      };
    default:
      return {
        bgStart: '#FF6A00',
        bgMiddle: '#FF5000',
        bgEnd: '#E63900',
        borderColor: '#FF6B00',
        shadowColor: 'rgba(255, 107, 0, 0.25)',
        dateBadgeClass: 'bg-[#FFEFE8] text-[#EA580C]',
        offersBadgeClass: 'bg-[#881A1A] text-white border-white/60',
        titleClass: 'text-white',
        taglineClass: 'text-white/95',
        discountClass: 'bg-white text-[#EA2B00]',
        chevronClass: 'text-white',
        numberClass: 'text-[#B91C1C] dark:text-orange-400',
        artwork: '/images/countries/in/festivals/diwali-diya-clean.png',
      };
  }
}

export default function FestivalCard({ festival, country = 'in' }: FestivalCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const countdown = useCountdown(festival.targetDate);

  const theme = getFestivalTheme(festival);
  const clipId = `ticket-clip-${festival.id}`;
  const gradId = `ticket-grad-${festival.id}`;

  return (
    <>
      <div className="flex flex-col w-full select-none">
        {/* ─── Vector Coupon Ticket Card ─── */}
        <div
          className="group relative w-full aspect-[500/310] transition-transform duration-300 hover:-translate-y-1"
        >
          {/* SVG Ticket Silhouette, Layers, Divider & Border */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
            viewBox="0 0 500 310"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <clipPath id={clipId}>
                <path d={TOKEN_PATH} />
              </clipPath>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={theme.bgStart} />
                {theme.bgMiddle && <stop offset="50%" stopColor={theme.bgMiddle} />}
                <stop offset="100%" stopColor={theme.bgEnd} />
              </linearGradient>
            </defs>

            {/* Ticket Fill Layers (Clipped by exact scalloped token path) */}
            <g clipPath={`url(#${clipId})`}>
              {/* Upper Radiant Festive Banner */}
              <rect x="0" y="0" width="500" height="220" fill={`url(#${gradId})`} />

              {/* White Countdown Section */}
              <rect x="0" y="220" width="500" height="90" fill="#FFFFFF" className="dark:fill-[#212121]" />

              {/* Perforated Dashed Line between the two large notches at y=220 */}
              <line
                x1="18"
                y1="220"
                x2="482"
                y2="220"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeDasharray="6 5"
                strokeOpacity="0.85"
              />
            </g>

            {/* Outer Border Stroke along the scalloped coupon boundary */}
            <path
              d={TOKEN_PATH}
              fill="none"
              stroke={theme.borderColor}
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* ─── HTML Content Overlay ─── */}
          <div className="relative z-10 w-full h-full flex flex-col justify-between pointer-events-none">
            {/* Upper Banner Section (occupies exactly 71% of height, down to y=220) */}
            <div className="relative w-full h-[71%] px-5 sm:px-6 md:px-7 pt-4 pb-3 flex flex-col justify-between overflow-hidden">
              {/* Top Badges Row */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span
                  className={`text-[10px] sm:text-[11px] font-black tracking-wider uppercase px-2.5 py-0.5 rounded-md shadow-none ${theme.dateBadgeClass}`}
                >
                  {festival.dateLabel}
                </span>

                {/* Offers Badge with dashed border */}
                <span
                  className={`text-[10px] sm:text-[11px] font-black tracking-wider uppercase px-2.5 py-0.5 rounded-md border border-dashed shadow-none ${theme.offersBadgeClass}`}
                >
                  {festival.offersCount.toLocaleString()} OFFERS
                </span>
              </div>

              {/* Title & Tagline */}
              <div className="relative z-10 my-auto w-full pr-2">
                <h3
                  className={`font-display font-black text-2xl sm:text-3xl md:text-[32px] tracking-tight leading-tight line-clamp-2 ${theme.titleClass}`}
                  title={festival.name}
                >
                  {festival.name}
                </h3>
                <p
                  className={`text-xs sm:text-[13px] font-semibold mt-1 leading-snug line-clamp-1 ${theme.taglineClass}`}
                >
                  {festival.tagline}
                </p>
              </div>

              {/* Bottom Row inside Upper Section: Discount Pill & Modal Trigger Chevron */}
              <div className="relative z-10 flex items-center justify-between pt-0.5">
                {/* Discount Pill */}
                <span
                  className={`inline-block font-black text-xs sm:text-[13px] px-3 py-1 rounded-lg shadow-none ${theme.discountClass}`}
                >
                  {festival.discount}
                </span>

                {/* Modal Trigger Chevron Button */}
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="pointer-events-auto p-1 cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95"
                  aria-label={`Open ${festival.name} sale notification and details`}
                  title={`Get notified & view categories for ${festival.name}`}
                >
                  <span
                    className={`material-symbols-outlined text-[18px] sm:text-[20px] font-bold leading-none transition-transform duration-300 ${
                      theme.chevronClass
                    } hover:translate-y-0.5`}
                  >
                    expand_more
                  </span>
                </button>
              </div>
            </div>

            {/* Lower Countdown Section (occupies exactly 29% of height, y=220 to 310) */}
            <div className="relative w-full h-[29%] flex items-center px-4 sm:px-6 md:px-7 pb-1.5 sm:pb-2">
              <div className="w-full grid grid-cols-4 divide-x divide-dashed divide-gray-200 dark:divide-gray-700 text-center">
                {[
                  { label: 'DAYS', value: countdown ? countdown.days : 0 },
                  { label: 'HRS', value: countdown ? countdown.hours : 0 },
                  { label: 'MIN', value: countdown ? countdown.minutes : 0 },
                  { label: 'SEC', value: countdown ? countdown.seconds : 0 },
                ].map((unit) => (
                  <div key={unit.label} className="px-1 flex flex-col items-center justify-center">
                    <span
                      className={`font-display font-black text-xl sm:text-2xl md:text-3xl tabular-nums leading-none ${theme.numberClass}`}
                    >
                      {String(unit.value).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] sm:text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mt-1">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Clean, Minimal & Responsive Modal Popup ─── */}
      <FestivalNotifyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        festival={festival}
        country={country}
      />
    </>
  );
}
