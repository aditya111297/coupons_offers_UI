'use client';

import React from 'react';
import Link from 'next/link';
import { FOOTER_DATA } from '@/shared/data/footer';
import { localeHref } from '@/shared/lib/locale';

interface FooterProps {
  country: string;
}

function resolveHref(country: string, href: string): string {
  if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('/sitemap')) {
    return href;
  }
  return localeHref(country, href);
}

export default function Footer({ country }: FooterProps) {

  return (
    <footer className="relative bg-[#060D17] text-gray-300 border-t border-slate-800/80 mt-auto overflow-hidden">
      {/* Background Graphic: Wave SVG used as Background Image */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
        {/* Soft atmospheric radial glows */}
        <div className="absolute -bottom-24 -left-20 w-[450px] h-[350px] bg-blue-600/20 rounded-full blur-[100px]" />
        <div className="absolute -bottom-28 -right-20 w-[600px] h-[400px] bg-blue-500/25 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[250px] bg-blue-700/10 rounded-full blur-[100px]" />

        {/* User's Wave SVG from public/images/common/newsletter/wave.svg */}
        <div
          className="absolute inset-x-0 bottom-0 w-full h-full bg-cover bg-bottom bg-no-repeat pointer-events-none  "
          // style={{
          //   backgroundImage: "url('/images/common/newsletter/wave.svg')",
          //   filter: 'drop-shadow(0 0 14px rgba(0, 102, 255, 0.55)) drop-shadow(0 0 30px rgba(56, 189, 248, 0.25))',
          // }}
        />
      </div>

      <div className="page-container pt-12 relative z-10">
        {/* 5 Column Grid with hairline dividers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-0 lg:divide-x lg:divide-slate-800/80 mb-12">
          {/* Column 1: Brand Info & Badge */}
          <div className="space-y-4 lg:pr-8">
            <Link href={localeHref(country, '/')} className="inline-block">
              <span className="font-display font-black text-3xl tracking-tight text-white">
                Deal<span className="text-[#0066FF]">Quest!</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
              {FOOTER_DATA.about.description}
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 justify-center px-3 py-1 rounded-lg text-[11px] font-bold text-blue-400 bg-blue-950/40 border border-[#0066FF]/60 shadow-[0_0_12px_rgba(0,102,255,0.15)]">
                <span className="material-symbols-outlined text-[12px] leading-none text-blue-400">verified</span>
                100% Hand-Verified Codes
              </span>
            </div>
          </div>

          {/* Columns 2-5: Nav Columns */}
          {FOOTER_DATA.columns.map((col, idx) => (
            <div
              key={idx}
              className={`space-y-4 ${
                idx === FOOTER_DATA.columns.length - 1
                  ? 'lg:pl-8'
                  : 'lg:px-8'
              }`}
            >
              <div>
                <h4 className="text-xs font-black text-white uppercase tracking-wider">
                  {col.title}
                </h4>
                {/* Electric Blue Underline Accent */}
                <div className="w-5 h-[2px] bg-[#0066FF] mt-2 rounded-full" />
              </div>
              <ul className="space-y-2.5">
                {col.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <Link
                      href={resolveHref(country, link.href)}
                      className="text-xs text-slate-400 hover:text-white transition-colors duration-150 block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar: Copyright, Legal Links, Back to Top */}
        <div className="pt-6 pb-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="text-center sm:text-left text-xs text-slate-400">
            {FOOTER_DATA.copyright}
          </p>

          <div className="flex items-center text-xs text-slate-400">
            <Link
              href={localeHref(country, '/privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy
            </Link>
            <span className="mx-2.5 text-slate-600">|</span>
            <Link
              href={localeHref(country, '/terms')}
              className="hover:text-white transition-colors"
            >
              Terms
            </Link>
            <span className="mx-2.5 text-slate-600">|</span>
            <Link
              href={localeHref(country, '/site-map')}
              className="hover:text-white transition-colors"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
