'use client';

import React from 'react';

interface TelegramPromoBannerProps {
  channelUrl?: string;
}

export default function TelegramPromoBanner({
  channelUrl = 'https://t.me/dealquest',
}: TelegramPromoBannerProps) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#2AABEE] via-[#24A1E2] to-[#1D93D2] text-white p-5 sm:p-6 shadow-none">
      {/* Decorative ambient background circles */}
      <div className="absolute -left-10 -bottom-10 w-36 h-36 bg-white/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute right-20 -top-10 w-44 h-44 bg-white/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-5">
        {/* Left: Telegram Logo & Brand Badge */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="flex flex-col items-center justify-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/20 backdrop-blur-xs border border-white/30 flex items-center justify-center shadow-none">
              <svg
                viewBox="0 0 24 24"
                className="w-8 h-8 sm:w-9 sm:h-9 fill-white translate-x-[-1px] translate-y-[0.5px]"
                aria-hidden="true"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.19-.08-.05-.19-.02-.27 0-.12.03-1.99 1.27-5.62 3.72-.53.36-1.01.54-1.44.53-.47-.01-1.38-.27-2.06-.49-.83-.27-1.49-.42-1.43-.88.03-.24.37-.49 1.02-.75 3.98-1.73 6.64-2.87 7.97-3.43 3.8-1.58 4.59-1.86 5.11-1.87.11 0 .37.03.54.17.14.12.18.28.2.45-.02.07-.02.21-.04.37z" />
              </svg>
            </div>
            <span className="text-xs font-black tracking-wide text-white mt-1.5">
              Telegram
            </span>
          </div>
        </div>

        {/* Center: Headline & Join CTA Button */}
        <div className="flex-1 text-center md:text-left">
          <h3 className="font-display font-extrabold text-base sm:text-lg md:text-xl text-white leading-tight max-w-md">
            Don&apos;t Miss out on incredible deals and exclusive coupons!
          </h3>
          <div className="mt-3.5">
            <a
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-white text-[#1D93D2] hover:bg-white/95 font-black text-xs sm:text-[13px] px-6 py-2.5 rounded-xl shadow-none uppercase tracking-wider transition-all transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              JOIN OUR TELEGRAM
            </a>
          </div>
        </div>

        {/* Right: Realistic Smartphone Mockup Graphic */}
        <div className="shrink-0 hidden sm:block">
          <div className="w-36 h-28 sm:w-44 sm:h-32 rounded-xl bg-white/95 text-gray-900 p-2 shadow-none border-2 border-white/60 transform rotate-[-4deg] hover:rotate-0 transition-transform duration-300 overflow-hidden flex flex-col">
            {/* Phone header */}
            <div className="flex items-center gap-1.5 pb-1.5 border-b border-gray-100">
              <div className="w-5 h-5 rounded-full bg-[#2AABEE] text-white flex items-center justify-center text-[9px] font-black shrink-0">
                DQ
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[10px] font-black truncate text-gray-900 leading-none">
                  DealQuest Official
                </div>
                <div className="text-[8px] text-gray-400 font-medium">
                  245k subscribers
                </div>
              </div>
              <span className="material-symbols-outlined text-[13px] text-[#2AABEE] shrink-0">
                verified
              </span>
            </div>

            {/* Chat message bubbles */}
            <div className="pt-1.5 space-y-1.5 flex-1">
              <div className="bg-[#EBF5FB] rounded-lg p-1.5 text-[9px] text-gray-800 leading-tight">
                <span className="font-bold text-[#1D93D2] block text-[9px]">
                  🔥 Flash Deal Alert!
                </span>
                Amazon Great Indian Festival is LIVE! Extra 80% OFF.
              </div>
              <div className="bg-gray-100 rounded-lg p-1 text-[8px] text-gray-600 truncate">
                ⚡ Code: <strong>FESTIVE80</strong> &middot; Just now
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
