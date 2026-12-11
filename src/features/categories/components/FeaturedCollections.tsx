'use client';

import React from 'react';
import { FEATURED_COLLECTIONS } from '@/features/categories/data/featuredCollections';

export default function FeaturedCollections() {
  return (
    <section
      id="featured-collections"
      className="bg-white dark:bg-card-dark rounded-xl border border-gray-100 dark:border-white/10 p-5 sm:p-6 md:p-7 shadow-none relative overflow-hidden"
    >
      <div className="relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-500 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined icon-20 text-[20px] leading-none">auto_awesome</span>
            </div>
            <div>
              <h2 className="font-display font-black text-xl sm:text-2xl text-gray-900 dark:text-white tracking-tight leading-tight">
                Featured Collections
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                Curated themed collections and exclusive seasonal discount events
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-gray-500 dark:text-gray-400 self-start sm:self-auto">
            {FEATURED_COLLECTIONS.length} Collections
          </span>
        </div>

        {/* 3-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {FEATURED_COLLECTIONS.map((col) => (
            <div
              key={col.id}
              className={`rounded-[20px] p-5 sm:p-6 text-white shadow-none hover:shadow-none hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[220px] bg-gradient-to-br ${col.gradient} dark:bg-[#212121] dark:bg-none border border-transparent dark:border-2 dark:border-white/10 group relative overflow-visible`}
            >
              {/* Subtle Ambient Glow Effect */}
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-white/10 blur-xl pointer-events-none dark:hidden" />

              <div className="relative z-10">
                {/* Tag Pill */}
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-full inline-block">
                    {col.tag}
                  </span>
                  <span className="text-[11px] font-medium text-white/80">
                    {col.couponsCount}
                  </span>
                </div>

                {/* Icon & Title */}
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-11 h-11 bg-white/95 text-gray-900 dark:bg-[#212121] dark:text-white dark:border dark:border-white/10 rounded-xl flex items-center justify-center shadow-none shrink-0 group-hover:scale-105 transition-transform duration-300">
                    <span className="material-symbols-outlined icon-24 text-[24px] leading-none">{col.icon}</span>
                  </div>
                  <h3 className="font-display font-black text-lg sm:text-xl leading-tight text-white tracking-tight">
                    {col.title}
                  </h3>
                </div>

                <p className="text-white/80 text-xs font-medium line-clamp-2 mt-1">
                  {col.subtitle}
                </p>
              </div>

              {/* Middle Perforated Ticket Divider with Left & Right Cutout Notches */}
              <div className="relative flex items-center -mx-5 sm:-mx-6 my-3.5 z-20">
                {/* Left Notch SVG */}
                <div className="absolute -left-[1px] top-1/2 -translate-y-1/2 pointer-events-none w-[16px] h-[24px] overflow-visible">
                  <svg width="16" height="24" viewBox="-4 0 18 24" fill="none" className="overflow-visible">
                    <path
                      d="M -4,0 L 0,0 A 12,12 0 0,1 0,24 L -4,24 Z"
                      className="fill-white dark:fill-card-dark"
                    />
                  </svg>
                </div>

                {/* Dashed line connecting notches */}
                <div className="w-full border-b border-dashed ml-3.5 mr-3.5 border-white/35" />

                {/* Right Notch SVG */}
                <div className="absolute -right-[1px] top-1/2 -translate-y-1/2 pointer-events-none w-[16px] h-[24px] overflow-visible">
                  <svg width="16" height="24" viewBox="0 0 18 24" fill="none" className="overflow-visible">
                    <path
                      d="M 18,0 L 14,0 A 12,12 0 0,0 14,24 L 18,24 Z"
                      className="fill-white dark:fill-card-dark"
                    />
                  </svg>
                </div>
              </div>

              {/* Lower Section: Action Row */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-xs font-black bg-black/25 backdrop-blur-xs px-2.5 py-1 rounded-lg">
                  {col.discount}
                </span>
                <a
                  href={col.href}
                  className="bg-white text-gray-900 dark:bg-[#212121] dark:text-white dark:border dark:border-white/15 px-3.5 py-1.5 rounded-lg font-bold text-xs hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors shadow-none flex items-center gap-1 group-hover:gap-1.5"
                >
                  Explore
                  <span className="material-symbols-outlined icon-14 text-[14px] leading-none">arrow_forward</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
