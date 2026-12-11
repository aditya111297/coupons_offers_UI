'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { MEGA_MENU_TABS } from '@/shared/data/navigation';
import { localeHref } from '@/shared/lib/locale';

interface MegaMenuProps {
  country: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

const TAB_CATEGORY_ID_MAP: Record<string, number> = {
  'mega-fashion': 3,
  'mega-electronics': 1,
  'mega-home': 5,
  'mega-travel': 6,
  'mega-beauty': 2,
  'mega-food': 4,
};

const TAB_CATEGORY_SLUG_MAP: Record<string, string> = {
  'mega-fashion': '/categories/fashion-coupons',
  'mega-electronics': '/categories/electronics-coupons',
  'mega-home': '/categories/home-kitchen-coupons',
  'mega-travel': '/categories/travel-coupons',
  'mega-beauty': '/categories/beauty-coupons',
  'mega-food': '/categories/food-delivery-coupons',
};

export default function MegaMenu({ country, onMouseEnter, onMouseLeave }: MegaMenuProps) {
  const [activeTabId, setActiveTabId] = useState(MEGA_MENU_TABS[0].id);
  const [dynamicMenuTree, setDynamicMenuTree] = useState<Record<string, any[]>>({});
  const [loadingTabId, setLoadingTabId] = useState<string | null>(null);
  const activeTab = MEGA_MENU_TABS.find((t) => t.id === activeTabId) || MEGA_MENU_TABS[0];

  useEffect(() => {
    const categoryId = TAB_CATEGORY_ID_MAP[activeTabId];
    if (!categoryId || dynamicMenuTree[activeTabId]) return;

    let isMounted = true;
    setLoadingTabId(activeTabId);
    const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

    fetch(`${BASE_URL}/mega-menu/${categoryId}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load mega menu');
        return res.json();
      })
      .then((data) => {
        if (!isMounted) return;
        setDynamicMenuTree((prev) => ({
          ...prev,
          [activeTabId]: Array.isArray(data) ? data : [],
        }));
      })
      .catch(() => {
        if (isMounted) {
          setDynamicMenuTree((prev) => ({ ...prev, [activeTabId]: [] }));
        }
      })
      .finally(() => {
        if (isMounted) setLoadingTabId((cur) => (cur === activeTabId ? null : cur));
      });

    return () => {
      isMounted = false;
    };
  }, [activeTabId, dynamicMenuTree]);

  // Only render dynamic tree groups returned by backend API
  const dynamicGroups = dynamicMenuTree[activeTabId] || [];
  const fallbackCategoryHref = TAB_CATEGORY_SLUG_MAP[activeTabId] || '/categories';
  const displayedCategories = dynamicGroups.map((group) => ({
    title: group.title,
    items: (group.leaves || []).map((leaf: any) => ({
      name: leaf.title,
      href: leaf.url || fallbackCategoryHref,
    })),
  }));

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="mega-menu-dropdown absolute top-full left-0 mt-2 w-[min(880px,calc(100vw-2rem))] bg-white dark:bg-card-dark rounded-xl shadow-2xl border border-gray-100 dark:border-white/25 p-6 z-50 transition-all before:absolute before:-top-3 before:inset-x-0 before:h-3 before:content-['']"
    >
      <div className="grid grid-cols-12 gap-6">
        {/* Left Side: Category Tabs List */}
        <div className="col-span-4 border-r border-gray-100 dark:border-gray-700 pr-5 space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-wider text-gray-400 block px-3 py-1.5 mb-1">
            Top Categories
          </span>
          {MEGA_MENU_TABS.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                onMouseEnter={() => setActiveTabId(tab.id)}
                onClick={() => setActiveTabId(tab.id)}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-bold transition-all text-left cursor-pointer ${
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-950/60 text-primary dark:text-blue-400 shadow-sm'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`material-symbols-outlined text-[18px] leading-none ${tab.color}`}>
                    {tab.icon}
                  </span>
                  <span>{tab.name}</span>
                </div>
                <span className="material-symbols-outlined text-[15px] leading-none opacity-40">
                  chevron_right
                </span>
              </button>
            );
          })}

          <div className="pt-3 mt-2 border-t border-gray-100 dark:border-gray-700">
            <Link
              href={localeHref(country, '/categories')}
              className="flex items-center justify-center gap-2 w-full py-3 bg-primary text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
            >
              <span>View All Categories</span>
              <span className="material-symbols-outlined text-[15px] leading-none">arrow_forward</span>
            </Link>
          </div>
        </div>

        {/* Right Side: Tab Sub-categories & Featured Promo */}
        <div className="col-span-8 pl-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-5 border-b border-gray-100 dark:border-gray-700 pb-3">
              <h4 className="font-extrabold text-base text-gray-900 dark:text-white flex items-center gap-2">
                <span className={`material-symbols-outlined text-[18px] leading-none ${activeTab.color}`}>
                  {activeTab.icon}
                </span>
                {activeTab.title}
              </h4>
              <Link
                href={localeHref(country, '/categories')}
                className="text-sm font-bold text-primary hover:text-blue-700 transition-colors flex items-center gap-1"
              >
                <span>Browse All</span>
                <span className="material-symbols-outlined text-[15px] leading-none">chevron_right</span>
              </Link>
            </div>

            {/* Subcategories Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
              {loadingTabId === activeTabId && displayedCategories.length === 0 ? (
                [1, 2, 3, 4].map((n) => (
                  <div key={n} className="h-24 rounded-lg bg-gray-100 dark:bg-white/5 animate-pulse" />
                ))
              ) : displayedCategories.length === 0 ? (
                <p className="col-span-full text-xs text-gray-500 dark:text-gray-400 py-6">
                  No categories available in this menu right now.
                </p>
              ) : (
                displayedCategories.map((section, sIdx) => (
                  <div key={sIdx}>
                    <h5 className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-2.5">
                      {section.title}
                    </h5>
                    <ul className="space-y-0.5">
                      {section.items.map((item, iIdx) => (
                        <li key={iIdx}>
                          <Link
                            href={localeHref(country, item.href)}
                            className="text-sm text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary hover:bg-gray-50 dark:hover:bg-gray-800 font-medium transition-all block px-2.5 py-1.5 -mx-2.5 rounded-lg"
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Featured Card */}
          {activeTab.featured && (
            <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-800/60 border border-blue-100 dark:border-gray-700 flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-black text-primary uppercase tracking-wider bg-white dark:bg-gray-700 px-2.5 py-0.5 rounded-md shadow-xs border border-blue-100/60 dark:border-gray-600">
                  {activeTab.featured.tag}
                </span>
                <h6 className="font-bold text-sm text-gray-900 dark:text-white mt-2">
                  {activeTab.featured.title}
                </h6>
                <span className="text-xs text-gray-500 dark:text-gray-300 font-medium">
                  {activeTab.featured.discount}
                </span>
              </div>
              <div className="text-right shrink-0">
                <span className="text-xs font-bold text-gray-400 block mb-1">Use Code</span>
                <span className="px-3 py-1.5 bg-amber-400 text-black font-extrabold text-sm rounded-lg shadow-xs">
                  {activeTab.featured.code}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
