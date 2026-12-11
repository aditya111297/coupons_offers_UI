'use client';

import React from 'react';
import Link from 'next/link';

interface DecorativeIcon {
  icon: string;
  bg: string;
  color: string;
}

interface AccountEmptyStateProps {
  icon: string;
  badgeIcon: string;
  iconBg: string;
  iconColor: string;
  badgeBg: string;
  badgeColor: string;
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  decorativeIcons?: DecorativeIcon[];
}

export default function AccountEmptyState({
  icon,
  badgeIcon,
  iconBg,
  iconColor,
  badgeBg,
  badgeColor,
  heading,
  description,
  ctaLabel,
  ctaHref,
  decorativeIcons,
}: AccountEmptyStateProps) {
  return (
    <div className="relative bg-white dark:bg-card-dark border border-dashed border-gray-200/90 dark:border-white/10 rounded-xl p-8 md:p-14 text-center shadow-xs overflow-hidden">
      <div className="relative w-24 h-24 md:w-28 md:h-28 mx-auto mb-6">
        <div className={`w-full h-full rounded-full flex items-center justify-center ${iconBg}`}>
          <span className={`material-symbols-outlined text-4xl md:text-5xl leading-none ${iconColor}`}>{icon}</span>
        </div>
        <div
          className={`absolute -bottom-1 -right-1 w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center border-4 border-white dark:border-card-dark ${badgeBg}`}
        >
          <span className={`material-symbols-outlined text-[15px] md:text-[17px] leading-none ${badgeColor}`}>{badgeIcon}</span>
        </div>
      </div>

      <h3 className="font-display font-bold text-lg md:text-xl text-gray-900 dark:text-white mb-2">{heading}</h3>
      <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-6">{description}</p>

      <Link
        href={ctaHref}
        className="inline-flex items-center gap-2 bg-primary text-white font-bold text-sm px-6 py-3 rounded-xl shadow-btn-blue hover:bg-blue-700 hover:-translate-y-0.5 transition-all"
      >
        {ctaLabel}
        <span className="material-symbols-outlined text-[15px] leading-none">arrow_forward</span>
      </Link>

      {decorativeIcons && decorativeIcons.length > 0 && (
        <div className="flex items-center justify-center gap-4 mt-10">
          {decorativeIcons.map((item) => (
            <span
              key={item.icon}
              className={`w-11 h-11 rounded-full flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 cursor-default ${item.bg}`}
            >
              <span className={`material-symbols-outlined text-[18px] leading-none ${item.color}`}>{item.icon}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
