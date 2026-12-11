'use client';

import React from 'react';
import { DEPARTMENTS } from '@/features/categories/data/departments';

interface ShopByDepartmentProps {
  onCategoryClick: (name: string) => void;
}

interface DepartmentTheme {
  bgStart: string;
  bgEnd: string;
  borderColor: string;
  dashColor: string;
  darkBgStart: string;
  darkBgEnd: string;
  darkBorderColor: string;
  darkDashColor: string;
  iconColor: string;
  badgeBg: string;
}

const DEPARTMENT_THEMES: Record<string, DepartmentTheme> = {
  'electronics & gadgets': {
    bgStart: '#F0F7FF',
    bgEnd: '#E6F0FA',
    borderColor: '#BFDBFE',
    dashColor: '#60A5FA',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#2C5082',
    darkDashColor: '#3B82F6',
    iconColor: 'text-[#0066FF] dark:text-blue-400',
    badgeBg: 'bg-blue-50 dark:bg-blue-950/60 text-[#0066FF] dark:text-blue-400 border border-blue-200/60 dark:border-blue-900/40',
  },
  'fashion & apparel': {
    bgStart: '#FFF5F8',
    bgEnd: '#FDF2F8',
    borderColor: '#FBCFE8',
    dashColor: '#F472B6',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#752D4E',
    darkDashColor: '#DB2777',
    iconColor: 'text-pink-600 dark:text-pink-400',
    badgeBg: 'bg-pink-50 dark:bg-pink-950/60 text-pink-600 dark:text-pink-400 border border-pink-200/60 dark:border-pink-900/40',
  },
  'home & living': {
    bgStart: '#FFF7ED',
    bgEnd: '#FFEDD5',
    borderColor: '#FED7AA',
    dashColor: '#FB923C',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#752D4E',
    darkDashColor: '#EA580C',
    iconColor: 'text-[#FF5500] dark:text-orange-400',
    badgeBg: 'bg-orange-50 dark:bg-orange-950/60 text-[#FF5500] dark:text-orange-400 border border-orange-200/60 dark:border-orange-900/40',
  },
  'health & beauty': {
    bgStart: '#FFF1F2',
    bgEnd: '#FFE4E6',
    borderColor: '#FECDD3',
    dashColor: '#FB7185',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#782631',
    darkDashColor: '#E11D48',
    iconColor: 'text-rose-600 dark:text-rose-400',
    badgeBg: 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-200/60 dark:border-rose-900/40',
  },
  'travel & experiences': {
    bgStart: '#F0F9FF',
    bgEnd: '#E0F2FE',
    borderColor: '#BAE6FD',
    dashColor: '#38BDF8',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#26557A',
    darkDashColor: '#0284C7',
    iconColor: 'text-sky-600 dark:text-sky-400',
    badgeBg: 'bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 border border-sky-200/60 dark:border-sky-900/40',
  },
  'food & dining': {
    bgStart: '#F0FDF4',
    bgEnd: '#E6FBF0',
    borderColor: '#A7F3D0',
    dashColor: '#34D399',
    darkBgStart: '#212121',
    darkBgEnd: '#212121',
    darkBorderColor: '#256641',
    darkDashColor: '#059669',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    badgeBg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-900/40',
  },
};

const DEFAULT_THEME: DepartmentTheme = {
  bgStart: '#F8FAFC',
  bgEnd: '#F1F5F9',
  borderColor: '#E2E8F0',
  dashColor: '#94A3B8',
  darkBgStart: '#212121',
  darkBgEnd: '#212121',
  darkBorderColor: '#384E69',
  darkDashColor: '#4A6B94',
  iconColor: 'text-[#0066FF] dark:text-blue-400',
  badgeBg: 'bg-blue-50 dark:bg-blue-950/60 text-[#0066FF] dark:text-blue-400 border border-blue-200/60 dark:border-blue-900/40',
};

export default function ShopByDepartment({ onCategoryClick }: ShopByDepartmentProps) {
  return (
    <section
      id="shop-by-department"
      className="bg-white dark:bg-card-dark rounded-xl border border-gray-100 dark:border-white/10 p-5 sm:p-6 md:p-7 shadow-none relative overflow-hidden"
    >
      <div className="relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined icon-20 text-[20px] leading-none">interests</span>
            </div>
            <div>
              <h2 className="font-display font-black text-xl sm:text-2xl text-gray-900 dark:text-white tracking-tight leading-tight">
                Shop by Department
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                Explore handpicked departments and their popular subcategories
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-gray-500 dark:text-gray-400 self-start sm:self-auto">
            {DEPARTMENTS.length} Departments
          </span>
        </div>

        {/* Departments Grid: Consistent 3 columns with parallel dividers and matching heights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
          {DEPARTMENTS.map((dept, idx) => {
            const themeKey = dept.title.toLowerCase().trim();
            const theme = DEPARTMENT_THEMES[themeKey] || DEFAULT_THEME;

            return (
              <div
                key={idx}
                className="group relative h-auto rounded-[20px] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between text-left w-full select-none shadow-none hover:shadow-none bg-[var(--card-bg)] dark:!bg-[#212121]"
                style={{
                  ['--border-col' as any]: theme.borderColor,
                  ['--dark-border-col' as any]: theme.darkBorderColor,
                  ['--card-bg' as any]: `linear-gradient(180deg, ${theme.bgStart} 0%, ${theme.bgEnd} 100%)`,
                }}
              >
                {/* Upper Section: Department Header Button */}
                <button
                  type="button"
                  onClick={() => onCategoryClick(dept.title)}
                  className="relative z-10 flex items-center gap-3.5 px-4 h-auto pt-4 pb-2 shrink-0 text-left cursor-pointer w-full rounded-t-[20px] border-t-[1.5px] border-l-[1.5px] border-r-[1.5px] dark:border-t-2 dark:border-l-2 dark:border-r-2 border-[var(--border-col)] dark:border-[var(--dark-border-col)]"
                >
                  {/* Square squircle icon container: strictly 48x48 */}
                  <div className="w-12 h-12 min-w-12 min-h-12 max-w-12 max-h-12 aspect-square rounded-xl bg-white/90 dark:bg-[#262626] p-2 shadow-none border border-black/[0.08] dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300 overflow-hidden">
                    {dept.icon && (dept.icon.includes('/') || dept.icon.includes('.')) ? (
                      <img
                        src={dept.icon}
                        alt={dept.title}
                        className="w-full h-full object-contain aspect-square select-none"
                      />
                    ) : (
                      <span className={`material-symbols-outlined icon-26 text-[26px] leading-none flex items-center justify-center w-7 h-7 ${theme.iconColor} select-none`}>
                        {dept.icon}
                      </span>
                    )}
                  </div>

                  {/* Title & Badge vertically centered */}
                  <div className="min-w-0 flex-1 flex flex-col justify-center">
                    <h3 className="font-display font-black text-[15px] sm:text-base text-gray-900 dark:text-white group-hover:text-primary transition-colors leading-snug truncate">
                      {dept.title}
                    </h3>
                    <span className={`inline-flex items-center text-[10px] font-bold px-2 py-0.5 rounded-full mt-1 w-fit leading-none ${theme.badgeBg}`}>
                      {dept.badge}
                    </span>
                  </div>
                </button>

                {/* Middle Perforated Ticket Divider: fixed height: 24px */}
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
                        stroke={theme.borderColor}
                        strokeWidth="1.5"
                        fill="none"
                        className="dark:hidden"
                      />
                      <path
                        d="M 0,0 A 12,12 0 0,1 0,24"
                        stroke={theme.darkBorderColor}
                        strokeWidth="2"
                        fill="none"
                        className="hidden dark:block"
                      />
                    </svg>
                  </div>

                  {/* Dashed line connecting notches */}
                  <div
                    className="w-full border-b border-dashed ml-3.5 mr-3.5 dark:hidden"
                    style={{ borderColor: theme.dashColor }}
                  />
                  <div
                    className="w-full border-b border-dashed ml-3.5 mr-3.5 hidden dark:block"
                    style={{ borderColor: theme.darkDashColor }}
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
                        stroke={theme.borderColor}
                        strokeWidth="1.5"
                        fill="none"
                        className="dark:hidden"
                      />
                      <path
                        d="M 12,0 A 12,12 0 0,0 12,24"
                        stroke={theme.darkBorderColor}
                        strokeWidth="2"
                        fill="none"
                        className="hidden dark:block"
                      />
                    </svg>
                  </div>
                </div>

                {/* Lower Section: Subcategories Pills */}
                <div className="relative z-10 px-4 pt-1.5 pb-3.5 h-auto flex-1 flex flex-col justify-start overflow-hidden rounded-b-[20px] border-b-[1.5px] border-l-[1.5px] border-r-[1.5px] dark:border-b-2 dark:border-l-2 dark:border-r-2 border-[var(--border-col)] dark:border-[var(--dark-border-col)]">
                  <div className="flex flex-wrap gap-1.5 content-start">
                    {dept.subcategories.map((sub, sIdx) => (
                      <a
                        key={sIdx}
                        href={sub.href || '#'}
                        className="text-[11px] font-semibold bg-[var(--border-col)] dark:bg-[var(--dark-border-col)] text-gray-800 dark:text-white px-2.5 py-1 rounded-lg border border-black/5 dark:border-white/10 hover:brightness-95 dark:hover:brightness-110 shadow-none transition-all inline-flex items-center gap-1 shrink-0"
                      >
                        <span>{sub.name}</span>
                        <span className="text-[10px] text-gray-600 dark:text-gray-300 font-medium">
                          ({sub.count})
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
