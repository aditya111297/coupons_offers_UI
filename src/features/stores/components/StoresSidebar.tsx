'use client';

import React from 'react';
import Link from 'next/link';
import { localeHref } from '@/shared/lib/locale';

interface StoresSidebarProps {
  country: string;
}

export default function StoresSidebar({ country }: StoresSidebarProps) {
  const links = [
    {
      label: 'See All Festivals',
      icon: 'card_giftcard',
      href: localeHref(country, '/festivals'),
      active: false,
    },
    {
      label: 'See All Stores',
      icon: 'storefront',
      href: localeHref(country, '/stores'),
      active: true,
    },
    {
      label: 'See All Categories',
      icon: 'grid_view',
      href: localeHref(country, '/categories'),
      active: false,
    },
    {
      label: 'See All Banks',
      icon: 'account_balance',
      href: localeHref(country, '/banks'),
      active: false,
    },
    {
      label: 'See All Cities',
      icon: 'location_on',
      href: localeHref(country, '/cities'),
      active: false,
    },
  ];

  return (
    <aside className="lg:col-span-3 order-1 lg:order-1 lg:sticky lg:top-24 lg:self-start lg:z-20 w-full min-w-0 max-w-full">
      <div className="relative bg-white dark:bg-card-dark border dark:border-2 border-gray-100 dark:border-white/10 rounded-xl p-4 sm:p-5 md:p-6 shadow-xs overflow-hidden w-full min-w-0 max-w-full">
        {/* Header: Explore */}
        <div className="flex items-center gap-2.5 mb-3.5 sm:mb-5 pb-2.5 sm:pb-3.5 border-b border-gray-100 dark:border-white/10">
          <div className="w-8 h-8 rounded-full bg-[#EBF3FF] dark:bg-blue-950/60 flex items-center justify-center text-[#0066FF] dark:text-blue-400 shrink-0">
            <span className="material-symbols-outlined text-[19px] leading-none">explore</span>
          </div>
          <h3 className="font-display font-black text-lg sm:text-xl text-gray-900 dark:text-white tracking-tight">
            Explore
          </h3>
        </div>

        {/* Navigation items */}
        <nav className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible hide-scrollbar gap-1.5 lg:gap-1.5 pb-2 lg:pb-0 w-full min-w-0 max-w-full">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap shrink-0 transition-all ${
                link.active
                  ? 'bg-[#EBF3FF] dark:bg-blue-950/60 text-[#0066FF] dark:text-blue-400 border-l-[3px] border-[#0066FF] shadow-2xs'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-[#0066FF] dark:hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`material-symbols-outlined text-[18px] leading-none ${link.active ? 'text-[#0066FF] dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}>
                  {link.icon}
                </span>
                <span>{link.label}</span>
              </div>
              {link.active && (
                <span className="material-symbols-outlined text-[16px] text-[#0066FF] dark:text-blue-400 leading-none">
                  chevron_right
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* Bottom Promo Banner: Don't miss the Flash Sale! */}
        <div className="hidden lg:block mt-6 pt-5 border-t border-gray-100 dark:border-white/10">
          <Link
            href={localeHref(country, '/#todays-deals')}
            className="block relative overflow-hidden bg-gradient-to-br from-[#FFF6E7] via-[#FFF1DA] to-[#FFE9C8] dark:from-amber-950/40 dark:via-amber-900/30 dark:to-orange-950/40 border dark:border-2 border-amber-200/70 dark:border-amber-800/40 rounded-xl p-5 text-center group transition-all duration-300 shadow-none hover:shadow-none hover:-translate-y-0.5"
          >
            {/* Decorative Confetti / Shapes */}
            <div className="absolute top-2 left-3 w-1.5 h-3 bg-amber-400/50 rounded-full rotate-45 pointer-events-none" />
            <div className="absolute top-4 right-3 w-2 h-2 bg-orange-400/50 rounded-full pointer-events-none" />
            <div className="absolute bottom-3 left-4 w-2 h-2 bg-amber-400/40 rotate-12 pointer-events-none" />
            <div className="absolute bottom-2 right-4 w-1.5 h-3 bg-orange-400/50 rounded-full -rotate-45 pointer-events-none" />

            {/* Lightning bolt */}
            <div className="w-8 h-8 mx-auto mb-1 flex items-center justify-center text-[#F59E0B] group-hover:scale-110 transition-transform duration-300">
              <span className="material-symbols-outlined text-[20px] leading-none">bolt</span>
            </div>

            {/* Title & Subtitle */}
            <h4 className="font-display font-black text-gray-900 dark:text-white text-sm sm:text-base leading-tight">
              Don&apos;t miss the Flash Sale!
            </h4>
            <p className="text-[11px] sm:text-xs text-amber-950/70 dark:text-amber-200/70 font-medium mt-1">
              Limited time deals on top brands.
            </p>
          </Link>
        </div>
      </div>
    </aside>
  );
}
