'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Home,
  Store,
  LayoutGrid,
  Landmark,
  MapPin,
  PartyPopper,
  Zap,
  PlusCircle,
  Tag,
  User,
  LogIn,
  ChevronDown,
  X,
  Sun,
  Moon,
} from 'lucide-react';
import { getFeaturedStores } from '@/shared/data/featuredStores';
import { localeHref } from '@/shared/lib/locale';
import { slugify } from '@/shared/lib/slugify';

interface MobileMenuProps {
  country: string;
  isOpen: boolean;
  onClose: () => void;
  onOpenSubmitCoupon?: () => void;
  onOpenLogin?: () => void;
  onScrollToSection?: (sectionId: string) => void;
  isDark?: boolean;
  onToggleTheme?: () => void;
}

export default function MobileMenu({
  country,
  isOpen,
  onClose,
  onOpenSubmitCoupon,
  onOpenLogin,
  onScrollToSection,
  isDark = false,
  onToggleTheme,
}: MobileMenuProps) {
  const [storesOpen, setStoresOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const stores = getFeaturedStores(country).slice(0, 4);

  if (!isOpen) return null;

  const handleAction = (callback?: () => void) => {
    onClose();
    if (callback) callback();
  };

  const handleScroll = (sectionId: string) => {
    onClose();
    if (onScrollToSection) {
      onScrollToSection(sectionId);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] lg:hidden flex">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" onClick={onClose} />

      <div className="relative ml-auto w-full sm:w-[380px] max-w-full bg-white dark:bg-card-dark h-full shadow-2xl flex flex-col z-10 overflow-hidden">
        <div className="bg-primary px-5 py-4 flex items-center justify-between shrink-0 shadow-md sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="bg-secondary w-10 h-10 rounded-full flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-black font-black text-[18px] leading-none">star</span>
            </div>
            <span className="font-display font-black text-2xl text-white tracking-tight">DealQuest!</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 flex-1 flex flex-col overflow-y-auto pb-8">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-muted dark:text-gray-400 block mb-3 px-1">
              NAVIGATE
            </span>

            <div className="space-y-1">
              <Link
                href={localeHref(country, '/')}
                onClick={onClose}
                className="flex items-center gap-3.5 px-2 py-2.5 rounded-xl font-extrabold text-base text-gray-900 dark:text-white hover:text-primary transition-colors cursor-pointer"
              >
                <Home className="w-5 h-5 stroke-[2.5] text-gray-900 dark:text-white shrink-0" />
                <span>Home</span>
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() => setStoresOpen(!storesOpen)}
                  className="w-full flex items-center justify-between px-2 py-2.5 rounded-xl font-extrabold text-base text-gray-900 dark:text-white hover:text-primary transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <Store className="w-5 h-5 stroke-[2.5] text-gray-900 dark:text-white shrink-0" />
                    <span>Stores</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 stroke-[2.5] text-gray-700 dark:text-gray-300 transition-transform duration-200 ${
                      storesOpen ? 'rotate-180 text-primary' : ''
                    }`}
                  />
                </button>
                {storesOpen && (
                  <div className="mx-2 my-2 p-2.5 space-y-2 bg-gray-50 dark:bg-gray-800/80 rounded-xl border border-gray-200/80 dark:border-white/10 shadow-xs">
                    <Link
                      href={localeHref(country, '/stores')}
                      onClick={onClose}
                      className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider text-primary bg-primary/10 hover:bg-primary hover:text-white transition-all group"
                    >
                      <span>Browse All Stores</span>
                      <span className="text-base transition-transform group-hover:translate-x-1">&rarr;</span>
                    </Link>
                    <div className="space-y-1 pt-1">
                      {stores.map((store) => (
                        <Link
                          key={store.id}
                          href={localeHref(country, `/stores/${slugify(store.name)}`)}
                          onClick={onClose}
                          className="flex items-center justify-between p-2 rounded-xl hover:bg-white dark:hover:bg-gray-700/80 border border-transparent hover:border-gray-200 dark:hover:border-white/10 transition-all group cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-white p-1 border border-gray-200 dark:border-gray-700 flex items-center justify-center shrink-0 shadow-2xs">
                              <img src={store.logo} alt={store.name} className="w-full h-full object-contain" />
                            </div>
                            <span className="font-bold text-sm text-gray-800 dark:text-gray-200 group-hover:text-primary transition-colors truncate">
                              {store.name}
                            </span>
                          </div>
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-primary border border-blue-100 dark:border-blue-900/40 shrink-0">
                            {store.couponsCount ?? 0} Offers
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setCategoriesOpen(!categoriesOpen)}
                  className="w-full flex items-center justify-between px-2 py-2.5 rounded-xl font-extrabold text-base text-gray-900 dark:text-white hover:text-primary transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <LayoutGrid className="w-5 h-5 stroke-[2.5] text-gray-900 dark:text-white shrink-0" />
                    <span>Browse</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 stroke-[2.5] text-gray-700 dark:text-gray-300 transition-transform duration-200 ${
                      categoriesOpen ? 'rotate-180 text-primary' : ''
                    }`}
                  />
                </button>
                {categoriesOpen && (
                  <div className="mx-2 my-2 p-2.5 space-y-2 bg-gray-50 dark:bg-gray-800/80 rounded-xl border border-gray-200/80 dark:border-white/10 shadow-xs">
                    <Link
                      href={localeHref(country, '/categories')}
                      onClick={onClose}
                      className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider text-primary bg-primary/10 hover:bg-primary hover:text-white transition-all group"
                    >
                      <span>Browse All Categories</span>
                      <span className="text-base transition-transform group-hover:translate-x-1">&rarr;</span>
                    </Link>
                    <div className="space-y-1 pt-1">
                      {[
                        { name: 'Banks', icon: 'account_balance', href: '/banks' },
                        { name: 'Cities', icon: 'location_city', href: '/cities' },
                        { name: 'Festivals', icon: 'celebration', href: '/festivals' },
                      ].map((item) => (
                        <Link
                          key={item.name}
                          href={localeHref(country, item.href)}
                          onClick={onClose}
                          className="flex items-center justify-between p-2 rounded-xl hover:bg-white dark:hover:bg-gray-700/80 border border-transparent hover:border-gray-200 dark:hover:border-white/10 transition-all group cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="material-symbols-outlined text-gray-500 group-hover:text-primary text-[16px] leading-none">
                              {item.icon}
                            </span>
                            <span className="font-bold text-sm text-gray-800 dark:text-gray-200 group-hover:text-primary transition-colors">
                              See All {item.name}
                            </span>
                          </div>
                          <span className="text-xs text-gray-400 group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Link
                href={localeHref(country, '/banks')}
                onClick={onClose}
                className="w-full flex items-center gap-3.5 px-2 py-2.5 rounded-xl font-extrabold text-base text-gray-900 dark:text-white hover:text-primary transition-colors text-left cursor-pointer"
              >
                <Landmark className="w-5 h-5 stroke-[2.5] text-gray-900 dark:text-white shrink-0" />
                <span>Banks</span>
              </Link>

              <Link
                href={localeHref(country, '/cities')}
                onClick={onClose}
                className="w-full flex items-center gap-3.5 px-2 py-2.5 rounded-xl font-extrabold text-base text-gray-900 dark:text-white hover:text-primary transition-colors text-left cursor-pointer"
              >
                <MapPin className="w-5 h-5 stroke-[2.5] text-gray-900 dark:text-white shrink-0" />
                <span>Cities</span>
              </Link>

              <Link
                href={localeHref(country, '/festivals')}
                onClick={onClose}
                className="w-full flex items-center gap-3.5 px-2 py-2.5 rounded-xl font-extrabold text-base text-gray-900 dark:text-white hover:text-primary transition-colors text-left cursor-pointer"
              >
                <PartyPopper className="w-5 h-5 stroke-[2.5] text-gray-900 dark:text-white shrink-0" />
                <span>Festivals</span>
              </Link>
            </div>
          </div>

          <div className="border-b border-gray-200/80 dark:border-white/10 my-2" />

          <div>
            <span className="text-xs font-black uppercase tracking-widest text-muted dark:text-gray-400 block mb-3 px-1">
              ACTIONS
            </span>

            {/* Theme Toggle inside Mobile Menu */}
            {onToggleTheme && (
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-gray-50 dark:bg-neutral-800/80 border border-gray-200/80 dark:border-white/10 mb-3">
                <div className="flex items-center gap-3">
                  {isDark ? (
                    <Sun className="w-5 h-5 text-amber-400 stroke-[2.5]" />
                  ) : (
                    <Moon className="w-5 h-5 text-blue-600 stroke-[2.5]" />
                  )}
                  <div>
                    <span className="font-extrabold text-sm text-gray-900 dark:text-white block">
                      {isDark ? 'Dark Mode' : 'Light Mode'}
                    </span>
                    <span className="text-[11px] text-gray-500 dark:text-gray-400">
                      Tap switch to toggle theme
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer focus:outline-none ${
                    isDark ? 'bg-primary' : 'bg-gray-300'
                  }`}
                  aria-label="Toggle Dark/Light Mode"
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      isDark ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            )}

            <div className="space-y-3 pb-10">
              <button
                type="button"
                onClick={() => handleScroll('#todays-deals')}
                className="w-full bg-secondary hover:bg-amber-500 text-black font-black p-4 rounded-xl flex items-center justify-between shadow-sm transition-all cursor-pointer active:scale-98"
              >
                <div className="flex items-center gap-2.5">
                  <Zap className="w-5 h-5 fill-black text-black shrink-0" />
                  <span className="font-extrabold text-base text-black">Today&apos;s Deals</span>
                </div>
                <span className="bg-black text-white text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider">
                  LIVE
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleAction(onOpenSubmitCoupon)}
                className="w-full flex items-center gap-3.5 px-2 py-2.5 rounded-xl font-extrabold text-base text-gray-900 dark:text-white hover:text-primary transition-colors text-left cursor-pointer"
              >
                <PlusCircle className="w-5 h-5 stroke-[2.5] text-amber-500 shrink-0" />
                <span>Submit Coupons</span>
              </button>

              <button
                type="button"
                onClick={() => handleScroll('#todays-deals')}
                className="w-full flex items-center gap-3.5 px-2 py-2.5 rounded-xl font-extrabold text-base text-gray-900 dark:text-white hover:text-primary transition-colors text-left cursor-pointer"
              >
                <Tag className="w-5 h-5 stroke-[2.5] text-blue-600 shrink-0" />
                <span>Coupon Codes</span>
              </button>

              <button
                type="button"
                onClick={() => handleAction(onOpenLogin)}
                className="group w-full flex items-center gap-3.5 px-3 py-3 rounded-xl border border-gray-200 dark:border-white/15 bg-white dark:bg-card-dark font-extrabold text-base text-gray-900 dark:text-white hover:border-primary transition-all text-left cursor-pointer shadow-xs"
              >
                <User className="w-5 h-5 text-primary fill-primary shrink-0 transition-transform group-hover:scale-110" />
                <span>Login</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
