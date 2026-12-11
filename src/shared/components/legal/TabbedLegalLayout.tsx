'use client';

import React, { useState } from 'react';

export interface LegalSection {
  id: string;
  title: string;
  icon: string;
  content: React.ReactNode;
}

interface TabbedLegalLayoutProps {
  title: string;
  lastUpdated: string;
  sections: LegalSection[];
  sidebarExtra?: React.ReactNode;
}

/**
 * Shared "tabbed single-panel" layout used by all legal/policy pages
 * (Terms & Conditions, Privacy Policy, Cookie Policy, Accessibility Statement).
 *
 * A sidebar (desktop) / pill row (mobile) lets the visitor pick a section;
 * only that section's content is rendered in the main panel at a time.
 */
export default function TabbedLegalLayout({ title, lastUpdated, sections, sidebarExtra }: TabbedLegalLayoutProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? '');
  const active = sections.find((s) => s.id === activeId) ?? sections[0];

  return (
    <div>
      {/* Hero Header Card */}
      <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-6 md:p-8 shadow-xs mb-8 overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 text-primary text-xs font-bold mb-3">
              <span className="material-symbols-outlined text-[14px] leading-none">policy</span>
              Legal & Compliance
            </div>
            <h1 className="font-display font-black text-2xl md:text-3xl text-gray-900 dark:text-white leading-tight">
              {title}
            </h1>
            <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mt-2 max-w-2xl leading-relaxed">
              Read our policies, data governance guidelines, and compliance standards for using the DealQuest platform.
            </p>
          </div>
          <div className="shrink-0 flex items-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 px-3 py-1.5 text-xs font-semibold">
              <span className="material-symbols-outlined text-[14px] text-primary leading-none" aria-hidden="true">
                event_available
              </span>
              Last Updated: {lastUpdated}
            </span>
          </div>
        </div>
      </div>

      {/* Mobile: horizontal scrollable pill nav */}
      <div className="flex lg:hidden overflow-x-auto hide-scrollbar gap-2 mb-6 -mx-1 px-1 pb-1">
        {sections.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveId(s.id)}
            aria-pressed={activeId === s.id}
            className={`shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition-colors ${
              activeId === s.id
                ? 'bg-primary text-white border-primary shadow-btn-blue'
                : 'text-gray-700 dark:text-gray-300 border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-gray-800'
            }`}
          >
            <span className={`material-symbols-outlined text-[14px] leading-none ${activeId === s.id ? 'text-white' : 'text-primary'}`} aria-hidden="true">
              {s.icon}
            </span>
            {s.title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Desktop: sticky sidebar nav */}
        <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-28 space-y-4">
          <nav
            aria-label={`${title} sections`}
            className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-3 shadow-xs overflow-hidden"
          >
            <ul className="space-y-1">
              {sections.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(s.id)}
                    aria-current={activeId === s.id ? 'true' : undefined}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-colors text-left ${
                      activeId === s.id
                        ? 'bg-primary text-white shadow-btn-blue font-bold'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 font-medium'
                    }`}
                  >
                    <span className={`material-symbols-outlined text-[17px] leading-none shrink-0 ${activeId === s.id ? 'text-white' : 'text-primary'}`} aria-hidden="true">
                      {s.icon}
                    </span>
                    <span className="min-w-0 truncate">{s.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          {sidebarExtra}
        </aside>

        {/* Active section panel */}
        <div className="lg:col-span-9 min-w-0">
          <div className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-6 md:p-8 shadow-xs overflow-hidden">
            {active?.content}
          </div>
        </div>
      </div>
    </div>
  );
}
