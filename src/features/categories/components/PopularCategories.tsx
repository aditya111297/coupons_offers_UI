'use client';

import React from 'react';

interface PopularCategoryItem {
  id: string;
  name: string;
  subtitle: string;
  dealsCount: string;
  icon: string;
  image?: string;
  iconColor: string;
  bgStart: string;
  bgEnd: string;
  borderColor: string;
  dashColor: string;
  darkBgStart: string;
  darkBgEnd: string;
  darkBorderColor: string;
  darkDashColor: string;
  dealColor: string;
}

const POPULAR_CATEGORIES: PopularCategoryItem[] = [
  {
    id: 'cat-electronics',
    name: 'Electronics & Gadgets',
    subtitle: 'Mobiles, Laptops & TVs',
    dealsCount: '15,200+ Deals',
    icon: 'devices',
    iconColor: 'text-[#0066FF] dark:text-blue-400',
    bgStart: '#F0F7FF',
    bgEnd: '#E6F0FA',
    borderColor: '#BFDBFE',
    dashColor: '#60A5FA',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#2C5082',
    darkDashColor: '#3B82F6',
    dealColor: 'text-[#0066FF] dark:text-blue-400',
  },
  {
    id: 'cat-fashion',
    name: 'Fashion & Apparel',
    subtitle: 'Clothing, Shoes & Bags',
    dealsCount: '9,340+ Deals',
    icon: 'checkroom',
    iconColor: 'text-pink-600 dark:text-pink-400',
    bgStart: '#FFF5F8',
    bgEnd: '#FDF2F8',
    borderColor: '#FBCFE8',
    dashColor: '#F472B6',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#752D4E',
    darkDashColor: '#DB2777',
    dealColor: 'text-pink-600 dark:text-pink-400',
  },
  {
    id: 'cat-home',
    name: 'Home & Kitchen',
    subtitle: 'Appliances, Cookware & Decor',
    dealsCount: '6,750+ Deals',
    icon: 'kitchen',
    iconColor: 'text-amber-600 dark:text-amber-400',
    bgStart: '#FFF7ED',
    bgEnd: '#FFEDD5',
    borderColor: '#FED7AA',
    dashColor: '#FB923C',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#75421D',
    darkDashColor: '#EA580C',
    dealColor: 'text-[#FF5500] dark:text-orange-400',
  },
  {
    id: 'cat-beauty',
    name: 'Beauty & Personal Care',
    subtitle: 'Skincare, Makeup & Fragrances',
    dealsCount: '5,120+ Deals',
    icon: 'spa',
    iconColor: 'text-rose-600 dark:text-rose-400',
    bgStart: '#FFF1F2',
    bgEnd: '#FFE4E6',
    borderColor: '#FECDD3',
    dashColor: '#FB923C',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#782631',
    darkDashColor: '#E11D48',
    dealColor: 'text-rose-600 dark:text-rose-400',
  },
  {
    id: 'cat-travel',
    name: 'Travel & Hotels',
    subtitle: 'Flights, Resorts & Tours',
    dealsCount: '3,050+ Deals',
    icon: 'flight',
    iconColor: 'text-sky-600 dark:text-sky-400',
    bgStart: '#F0F9FF',
    bgEnd: '#E0F2FE',
    borderColor: '#BAE6FD',
    dashColor: '#38BDF8',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#26557A',
    darkDashColor: '#0284C7',
    dealColor: 'text-sky-600 dark:text-sky-400',
  },
  {
    id: 'cat-grocery',
    name: 'Grocery & Essentials',
    subtitle: 'Daily Staples & Fresh Food',
    dealsCount: '7,600+ Deals',
    icon: 'local_grocery_store',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    bgStart: '#F0FDF4',
    bgEnd: '#E6FBF0',
    borderColor: '#A7F3D0',
    dashColor: '#34D399',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#256641',
    darkDashColor: '#059669',
    dealColor: 'text-emerald-600 dark:text-emerald-400',
  },
];

interface PopularCategoriesProps {
  onCategoryClick: (name: string) => void;
}

export default function PopularCategories({ onCategoryClick }: PopularCategoriesProps) {
  return (
    <section
      id="popular-categories"
      className="bg-white dark:bg-card-dark rounded-xl border border-gray-100 dark:border-white/10 p-5 sm:p-6 md:p-7 shadow-none relative overflow-hidden"
    >
      <div className="relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-orange-50 dark:bg-orange-950/40 text-orange-500 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined icon-20 text-[20px] leading-none">local_fire_department</span>
            </div>
            <div>
              <h2 className="font-display font-black text-xl sm:text-2xl text-gray-900 dark:text-white tracking-tight leading-tight">
                Popular Categories
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                Most shopped aisles with highest active discount vouchers
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-gray-500 dark:text-gray-400 self-start sm:self-auto">
            {POPULAR_CATEGORIES.length} Hot Categories
          </span>
        </div>

        {/* Categories Grid: 1 col on mobile, 2 on tablet, 3 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-4.5 items-stretch">
          {POPULAR_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onCategoryClick(cat.name)}
              className="group relative h-auto rounded-[20px] transition-all duration-300 hover:-translate-y-1 shadow-none hover:shadow-none cursor-pointer flex flex-col justify-between text-left w-full select-none bg-[var(--card-bg)] dark:!bg-[#212121]"
              style={{
                ['--border-col' as any]: cat.borderColor,
                ['--dark-border-col' as any]: cat.darkBorderColor,
                ['--card-bg' as any]: `linear-gradient(180deg, ${cat.bgStart} 0%, ${cat.bgEnd} 100%)`,
              }}
            >
              {/* Upper Section: Icon & Title with perfect vertical centering */}
              <div className="relative z-10 px-4 pt-4 pb-2 h-auto shrink-0 flex items-center gap-3.5 w-full rounded-t-[20px] border-t-[1.5px] border-l-[1.5px] border-r-[1.5px] dark:border-t-2 dark:border-l-2 dark:border-r-2 border-[var(--border-col)] dark:border-[var(--dark-border-col)]">
                {/* Image/Icon container: Strictly square 48x48, centered, preserving aspect ratio */}
                <div className="w-12 h-12 min-w-12 min-h-12 max-w-12 max-h-12 aspect-square rounded-xl bg-white/90 dark:bg-[#262626] p-2 shadow-none border border-black/[0.08] dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300 overflow-hidden">
                  {cat.image || (cat.icon && (cat.icon.includes('/') || cat.icon.includes('.'))) ? (
                    <img
                      src={cat.image || cat.icon}
                      alt={cat.name}
                      className="w-full h-full object-contain aspect-square select-none"
                    />
                  ) : (
                    <span className={`material-symbols-outlined icon-26 text-[26px] leading-none flex items-center justify-center w-7 h-7 ${cat.iconColor} select-none`}>
                      {cat.icon}
                    </span>
                  )}
                </div>

                {/* Title & Subtitle: Perfectly vertically aligned with the icon */}
                <div className="min-w-0 flex-1 flex flex-col justify-center">
                  <div className="h-[38px] sm:h-[40px] flex items-center">
                    <h3
                      className="font-display font-black text-[14px] sm:text-[15px] text-gray-900 dark:text-white leading-[1.25] group-hover:text-primary transition-colors line-clamp-2"
                      title={cat.name}
                    >
                      {cat.name}
                    </h3>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mt-0.5 truncate block leading-none">
                    {cat.subtitle}
                  </p>
                </div>
              </div>

              {/* Middle Perforated Ticket Divider: Perfectly centered at 24px */}
              <div className="relative flex items-center w-full my-0 shrink-0 z-20 h-[24px]">
                {/* Left Notch SVG */}
                <div className="absolute left-0 top-0 pointer-events-none w-[12px] h-[24px] overflow-visible">
                  <svg width="12" height="24" viewBox="0 0 12 24" fill="none" className="overflow-visible">
                    <path
                      d="M -3,0 L 0,0 A 12,12 0 0,1 0,24 L -3,24 Z"
                      className="fill-white dark:fill-card-dark"
                    />
                    <path
                      d="M 0,0 A 12,12 0 0,1 0,24"
                      stroke={cat.borderColor}
                      strokeWidth="1.5"
                      fill="none"
                      className="dark:hidden"
                    />
                    <path
                      d="M 0,0 A 12,12 0 0,1 0,24"
                      stroke={cat.darkBorderColor}
                      strokeWidth="2"
                      fill="none"
                      className="hidden dark:block"
                    />
                  </svg>
                </div>

                {/* Dashed line connecting notches */}
                <div
                  className="w-full border-b border-dashed ml-3.5 mr-3.5 dark:hidden"
                  style={{ borderColor: cat.dashColor }}
                />
                <div
                  className="w-full border-b border-dashed ml-3.5 mr-3.5 hidden dark:block"
                  style={{ borderColor: cat.darkDashColor }}
                />

                {/* Right Notch SVG */}
                <div className="absolute right-0 top-0 pointer-events-none w-[12px] h-[24px] overflow-visible">
                  <svg width="12" height="24" viewBox="0 0 12 24" fill="none" className="overflow-visible">
                    <path
                      d="M 15,0 L 12,0 A 12,12 0 0,0 12,24 L 15,24 Z"
                      className="fill-white dark:fill-card-dark"
                    />
                    <path
                      d="M 12,0 A 12,12 0 0,0 12,24"
                      stroke={cat.borderColor}
                      strokeWidth="1.5"
                      fill="none"
                      className="dark:hidden"
                    />
                    <path
                      d="M 12,0 A 12,12 0 0,0 12,24"
                      stroke={cat.darkBorderColor}
                      strokeWidth="2"
                      fill="none"
                      className="hidden dark:block"
                    />
                  </svg>
                </div>
              </div>

              {/* Lower Section: Active Deals Bar */}
              <div className="relative z-10 px-4 pb-3 pt-1 shrink-0 flex items-center justify-between w-full rounded-b-[20px] border-b-[1.5px] border-l-[1.5px] border-r-[1.5px] dark:border-b-2 dark:border-l-2 dark:border-r-2 border-[var(--border-col)] dark:border-[var(--dark-border-col)]">
                <span className={`text-xs font-black ${cat.dealColor} flex items-center gap-1.5`}>
                  <span className="material-symbols-outlined icon-14 text-[14px] leading-none">local_offer</span>
                  {cat.dealsCount}
                </span>
                <span className="text-[11px] font-bold text-gray-800 dark:text-white group-hover:translate-x-0.5 group-hover:brightness-95 dark:group-hover:brightness-110 transition-all flex items-center gap-1 bg-[var(--border-col)] dark:bg-[var(--dark-border-col)] px-2.5 py-1 rounded-lg border border-black/5 dark:border-white/10 shadow-none">
                  Browse
                  <span className="material-symbols-outlined icon-13 text-[13px] leading-none">arrow_forward</span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

