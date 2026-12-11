'use client';

import React, { useState } from 'react';
import PageShell from '@/shared/components/layout/PageShell';
import { localeHref } from '@/shared/lib/locale';
import TabbedLegalLayout, { LegalSection } from '@/shared/components/legal/TabbedLegalLayout';

interface AccessibilityPageProps {
  country: string;
}

function SectionHeading({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-2.5 font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white mb-4">
      <span className="material-symbols-outlined text-primary text-[20px] leading-none" aria-hidden="true">
        {icon}
      </span>
      {children}
    </h2>
  );
}

const pillars = [
  { icon: 'visibility', title: 'Perceivable', text: 'Content is presented in ways every user can perceive — text alternatives, sufficient contrast, and resizable text.' },
  { icon: 'touch_app', title: 'Operable', text: 'All functionality is reachable by keyboard alone, with enough time to read and use content comfortably.' },
  { icon: 'psychology', title: 'Understandable', text: 'Navigation is predictable and consistent, and form inputs provide clear labels and error guidance.' },
];

const implemented = [
  'Full keyboard navigation across menus, filters and coupon reveal actions',
  'Descriptive alt text on store logos, deal banners and category imagery',
  'Colour contrast ratios that meet WCAG 2.1 AA across light and dark themes',
  'Screen-reader labels (ARIA) on icon-only buttons and interactive controls',
  'Visible focus outlines on all interactive elements',
];

const planned = [
  'Closed captions and transcripts for embedded video content',
  'Enhanced, higher-contrast focus indicators across all components',
  'Skip-to-content link on every page template',
  'Accessible date-picker for festival and deal-expiry filters',
];

const atSupport = [
  { icon: 'record_voice_over', title: 'Screen Readers', items: ['NVDA (Windows)', 'JAWS (Windows)', 'VoiceOver (macOS / iOS)', 'TalkBack (Android)'] },
  { icon: 'travel_explore', title: 'Browsers', items: ['Chrome (latest 2 versions)', 'Firefox (latest 2 versions)', 'Safari (latest 2 versions)', 'Edge (latest 2 versions)'] },
  { icon: 'keyboard', title: 'Input Methods', items: ['Keyboard-only navigation', 'Switch access devices', 'Speech-to-text input', 'Touch and stylus input'] },
];

const limitations = [
  {
    title: 'Third-party embedded widgets',
    text: 'Some embedded store or payment widgets are built by external partners and may not be fully accessible. We are working with partners to improve this over time.',
  },
  {
    title: 'PDF documents',
    text: 'Certain downloadable PDFs (such as printable coupon flyers) may not be fully optimised for screen readers. An HTML equivalent is available on request.',
  },
  {
    title: 'Countdown timers',
    text: 'Deal-expiry countdown timers on some promotions update automatically and may need a pause control for users who need more time to read them — this is planned for a future release.',
  },
  {
    title: 'CAPTCHA on some forms',
    text: 'A small number of anti-fraud forms use an image-based CAPTCHA. An audio alternative is not yet available on every form; contact us if you need help completing one.',
  },
  {
    title: 'Legacy category pages',
    text: 'A handful of older seasonal/festival landing pages predate our current accessibility guidelines and may have inconsistent heading structure until they are refreshed.',
  },
];

const timeline = [
  { status: 'done' as const, period: '2024', text: 'Baseline accessibility audit completed against WCAG 2.1 AA.' },
  { status: 'active' as const, period: 'This year', text: 'Ongoing improvements in progress across navigation, forms and media.' },
  { status: 'planned' as const, period: 'Next', text: 'Planned captioning rollout and a full focus-state design pass.' },
];

const statusDot: Record<'done' | 'active' | 'planned', string> = {
  done: 'bg-success',
  active: 'bg-secondary',
  planned: 'bg-gray-300 dark:bg-gray-600',
};

export default function AccessibilityPage({ country }: AccessibilityPageProps) {
  const [openLimitation, setOpenLimitation] = useState<number | null>(0);

  const sections: LegalSection[] = [
    {
      id: 'commitment',
      title: 'Our Commitment',
      icon: 'volunteer_activism',
      content: (
        <div>
          <SectionHeading icon="volunteer_activism">Our Commitment</SectionHeading>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
            DealQuest is committed to providing a website that is accessible to the widest possible audience,
            regardless of ability or technology. We continually work to improve the user experience for everyone,
            guided by the following pillars.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {pillars.map((p) => (
              <div key={p.title} className="rounded-xl border border-gray-100 dark:border-white/10 p-4 bg-gray-50/70 dark:bg-gray-800/40">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary mb-3">
                  <span className="material-symbols-outlined text-[18px] leading-none" aria-hidden="true">{p.icon}</span>
                </span>
                <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base mb-1">{p.title}</p>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'wcag',
      title: 'WCAG Standards',
      icon: 'verified',
      content: (
        <div>
          <SectionHeading icon="verified">WCAG Standards</SectionHeading>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
            We use the Web Content Accessibility Guidelines (WCAG) 2.1 level AA as our benchmark. Here's where we
            currently stand:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-success text-[18px] leading-none" aria-hidden="true">check_circle</span>
                Features Implemented
              </p>
              <ul className="space-y-2.5">
                {implemented.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                    <span className="material-symbols-outlined text-success text-[16px] leading-none shrink-0" aria-hidden="true">check</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 text-[18px] leading-none" aria-hidden="true">pending</span>
                In Progress & Planned
              </p>
              <ul className="space-y-2.5">
                {planned.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                    <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 text-[16px] leading-none shrink-0" aria-hidden="true">
                      radio_button_unchecked
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'at-support',
      title: 'Assistive Technology Support',
      icon: 'accessibility_new',
      content: (
        <div>
          <SectionHeading icon="accessibility_new">Assistive Technology Support</SectionHeading>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
            DealQuest is regularly tested with the following combinations of assistive technology, browsers, and
            input methods:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {atSupport.map((card) => (
              <div key={card.title} className="rounded-xl border border-gray-100 dark:border-white/10 p-4 bg-gray-50/70 dark:bg-gray-800/40">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary mb-3">
                  <span className="material-symbols-outlined text-[18px] leading-none" aria-hidden="true">{card.icon}</span>
                </span>
                <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base mb-2">{card.title}</p>
                <ul className="space-y-1.5">
                  {card.items.map((i) => (
                    <li key={i} className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'limitations',
      title: 'Known Limitations',
      icon: 'report_problem',
      content: (
        <div>
          <SectionHeading icon="report_problem">Known Limitations</SectionHeading>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
            We believe in being upfront about where the Service falls short of full accessibility today. Here are
            the known limitations we're actively tracking:
          </p>
          <div className="space-y-2">
            {limitations.map((item, idx) => {
              const isOpen = openLimitation === idx;
              return (
                <div key={item.title} className="rounded-xl border border-gray-100 dark:border-white/10 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenLimitation(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-3 px-4 py-3.5 bg-gray-50/70 dark:bg-gray-800/40 text-left"
                  >
                    <span className="font-bold text-gray-900 dark:text-white text-sm md:text-base">{item.title}</span>
                    <span
                      className={`material-symbols-outlined text-gray-500 dark:text-gray-400 shrink-0 transition-transform text-[18px] leading-none ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-4 py-3.5 text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed border-t border-gray-100 dark:border-white/10">
                      {item.text}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ),
    },
    {
      id: 'feedback',
      title: 'Feedback',
      icon: 'feedback',
      content: (
        <div>
          <SectionHeading icon="feedback">Feedback</SectionHeading>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
            If you encounter an accessibility barrier anywhere on DealQuest, please tell us — include the page URL,
            a description of the issue, and the assistive technology or browser you were using. We aim to
            acknowledge accessibility reports within 2 business days.
          </p>
          <div className="flex flex-wrap gap-3 mb-5">
            <a href="mailto:accessibility@dealquest.example" className="inline-flex items-center gap-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/40 px-4 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <span className="material-symbols-outlined text-[16px] leading-none text-primary" aria-hidden="true">mail</span>
              accessibility@dealquest.example
            </a>
            <a href="tel:+18005551234" className="inline-flex items-center gap-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/40 px-4 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <span className="material-symbols-outlined text-[16px] leading-none text-primary" aria-hidden="true">call</span>
              +1 (800) 555-1234
            </a>
            <span className="inline-flex items-center gap-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/40 px-4 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-300">
              <span className="material-symbols-outlined text-[16px] leading-none text-primary" aria-hidden="true">chat</span>
              Live chat (bottom-right, business hours)
            </span>
          </div>
          <div className="rounded-xl border border-primary/20 bg-primary/5 dark:bg-primary/10 p-4 md:p-5 flex gap-3">
            <span className="material-symbols-outlined text-primary text-[22px] leading-none shrink-0" aria-hidden="true">policy</span>
            <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
              This statement is provided as a good-faith accessibility disclosure and targets{' '}
              <span className="font-bold">WCAG 2.1 level AA</span> as our conformance standard. It does not
              constitute a legal or regulatory certification of compliance.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 'timeline',
      title: 'Review Timeline',
      icon: 'timeline',
      content: (
        <div>
          <SectionHeading icon="timeline">Review Timeline</SectionHeading>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
            We review this statement and re-audit the Service on a recurring basis. Here's our roadmap:
          </p>
          <ol className="relative border-l-2 border-gray-200 dark:border-gray-700 pl-6 space-y-8">
            {timeline.map((item) => (
              <li key={item.period} className="relative">
                <span
                  className={`absolute -left-[1.94rem] top-1 w-3.5 h-3.5 rounded-full ring-4 ring-white dark:ring-card-dark ${statusDot[item.status]}`}
                  aria-hidden="true"
                />
                <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base mb-1">{item.period}</p>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      ),
    },
  ];

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'Accessibility Statement' },
      ]}
    >
      <TabbedLegalLayout title="Accessibility Statement" lastUpdated="January 2026" sections={sections} />

      <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-8 max-w-2xl mx-auto leading-relaxed">
        This page is demonstration content for the DealQuest sample application and does not constitute a legal
        accessibility certification.
      </p>
    </PageShell>
  );
}
