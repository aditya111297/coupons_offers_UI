'use client';

import React from 'react';
import Link from 'next/link';
import { SidebarLink } from '@/shared/types';

interface DirectorySidebarProps {
  title?: string;
  links: SidebarLink[];
  promoText?: string;
  promoHref?: string;
}

export default function DirectorySidebar({
  title = 'Explore',
  links,
  promoText = "Don't miss the Flash Sales!",
  promoHref = '#',
}: DirectorySidebarProps) {
  return (
    <aside className="lg:col-span-3 order-1 lg:order-1 lg:sticky lg:top-36 lg:self-start lg:z-20 w-full min-w-0 max-w-full">
      <div className="relative bg-white dark:bg-card-dark border dark:border-2 border-gray-100 dark:border-white/10 rounded-xl p-4 sm:p-5 lg:p-6 shadow-none overflow-hidden w-full min-w-0 max-w-full">
        <h3 className="font-display font-black text-xl sm:text-2xl mb-3 sm:mb-5 border-b-2 border-gray-100 dark:border-gray-700 pb-2.5 sm:pb-3 text-gray-900 dark:text-white flex items-center gap-2.5">
          <span className="material-symbols-outlined icon-20 sm:icon-22 text-primary text-[20px] sm:text-[22px] leading-none shrink-0">explore</span>
          <span>{title}</span>
        </h3>

        <nav className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible hide-scrollbar gap-2 lg:gap-0 lg:space-y-2 pb-2 lg:pb-0 w-full min-w-0 max-w-full">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href ?? link.targetId}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap shrink-0 transition-all ${
                link.active
                  ? 'text-primary bg-primary/10 border-l-4 border-primary'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100/80 dark:hover:bg-gray-700/50 hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined icon-18 text-[18px] leading-none shrink-0">{link.icon}</span>
              <span>{link.label}</span>
              {link.badge && (
                <span className="ml-auto text-[10px] font-black uppercase tracking-wider bg-primary/10 text-primary px-1.5 py-0.5 rounded-md">
                  {link.badge}
                </span>
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block mt-6 pt-6 border-t-2 border-gray-100 dark:border-gray-700">
          <div className="relative overflow-hidden bg-gradient-to-br from-[#f59e0b] via-[#fbbf24] to-[#d97706] rounded-xl p-5 text-center shadow-none text-gray-900">
            <span className="material-symbols-outlined icon-28 text-[28px] leading-none text-gray-900 mb-2 block">flash_on</span>
            <p className="font-black text-gray-900 text-sm leading-tight mb-3">{promoText}</p>
            <Link
              href={promoHref}
              className="block w-full bg-black text-white text-xs font-bold py-2.5 rounded-xl hover:bg-gray-900 transition-colors shadow-none"
            >
              Check Now
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
