'use client';

import React, { useEffect, useRef, useState } from 'react';
import PageShell from '@/shared/components/layout/PageShell';
import { localeHref } from '@/shared/lib/locale';
import TabbedLegalLayout, { LegalSection } from '@/shared/components/legal/TabbedLegalLayout';

interface CookiePolicyPageProps {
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

function ToggleSwitch({
  checked,
  onChange,
  disabled,
  label,
}: {
  checked: boolean;
  onChange?: () => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
        checked ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'
      } ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
}

const usageGrid = [
  { icon: 'tune', title: 'Site Functionality', text: 'Keep you logged in, remember your cart, and enable core features like search and filters.' },
  { icon: 'monitoring', title: 'Analytics', text: 'Understand aggregate traffic patterns and which deals, stores and categories are most popular.' },
  { icon: 'palette', title: 'Personalisation', text: 'Remember your preferred language, currency, country and display theme across visits.' },
  { icon: 'link', title: 'Affiliate Attribution', text: 'Correctly credit the retailer when you click through to a deal, so commissions and cashback are tracked.' },
];

const cookieTypeRows = [
  { type: 'Essential', examples: 'session_id, csrf_token, cart_id', duration: 'Session – 24 hours', required: true },
  { type: 'Analytics', examples: '_ga, _dq_analytics', duration: 'Up to 13 months', required: false },
  { type: 'Preference', examples: 'dq_locale, dq_theme, dq_country', duration: 'Up to 12 months', required: false },
  { type: 'Marketing', examples: '_fbp, dq_affid, hotjar_id', duration: 'Up to 6 months', required: false },
];

const thirdPartyCookies = [
  { icon: 'query_stats', title: 'Google Analytics', text: 'Aggregated, anonymised traffic and behaviour analytics to help us improve the Service.' },
  { icon: 'ads_click', title: 'Meta Pixel', text: 'Measures the effectiveness of our social campaigns and builds privacy-safe lookalike audiences.' },
  { icon: 'visibility', title: 'Hotjar', text: 'Heatmaps and session recordings that help us understand and improve on-page usability.' },
  { icon: 'storefront', title: 'Affiliate Networks', text: 'Tracks clicks to retailer sites so we can attribute purchases and pay out cashback correctly.' },
];

const rightsGrid = [
  { icon: 'visibility', title: 'Right to Access', text: 'Request a copy of the cookie and tracking data we hold about you.' },
  { icon: 'file_download', title: 'Right to Export', text: 'Receive your data in a structured, portable, machine-readable format.' },
  { icon: 'edit', title: 'Right to Correct', text: 'Ask us to correct any inaccurate preference or profile data.' },
  { icon: 'delete_forever', title: 'Right to Delete', text: 'Request deletion of your cookie identifiers and associated profile.' },
  { icon: 'toggle_off', title: 'Right to Opt-Out', text: 'Disable non-essential cookies at any time from this page.' },
  { icon: 'report', title: 'Right to Complain', text: 'Lodge a complaint with your local data protection authority.' },
];

export default function CookiePolicyPage({ country }: CookiePolicyPageProps) {
  const [prefs, setPrefs] = useState({ analytics: true, preference: true, marketing: false });
  const [savedVisible, setSavedVisible] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const flashSaved = () => {
    setSavedVisible(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setSavedVisible(false), 2500);
  };

  const togglePref = (key: 'analytics' | 'preference' | 'marketing') => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
    flashSaved();
  };

  const acceptAll = () => {
    setPrefs({ analytics: true, preference: true, marketing: true });
    flashSaved();
  };

  const rejectOptional = () => {
    setPrefs({ analytics: false, preference: false, marketing: false });
    flashSaved();
  };

  const sections: LegalSection[] = [
    {
      id: 'what-are',
      title: 'What Are Cookies',
      icon: 'help',
      content: (
        <div>
          <SectionHeading icon="help">What Are Cookies</SectionHeading>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
            Cookies are small text files that websites place on your device to remember information about your
            visit. DealQuest uses cookies and similar technologies (such as local storage and pixels) to make the
            Service work reliably and to understand how it's used.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="flex items-center gap-2.5 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/40 px-4 py-3">
              <span className="material-symbols-outlined text-primary text-[18px] leading-none shrink-0" aria-hidden="true">save</span>
              <span className="text-xs md:text-sm font-semibold text-gray-700 dark:text-gray-300">Stored on your device</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/40 px-4 py-3">
              <span className="material-symbols-outlined text-primary text-[18px] leading-none shrink-0" aria-hidden="true">sync</span>
              <span className="text-xs md:text-sm font-semibold text-gray-700 dark:text-gray-300">Sent back on future visits</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/40 px-4 py-3">
              <span className="material-symbols-outlined text-primary text-[18px] leading-none shrink-0" aria-hidden="true">gpp_good</span>
              <span className="text-xs md:text-sm font-semibold text-gray-700 dark:text-gray-300">Cannot run code or access files</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'how-we-use',
      title: 'How We Use Cookies',
      icon: 'construction',
      content: (
        <div>
          <SectionHeading icon="construction">How We Use Cookies</SectionHeading>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {usageGrid.map((item) => (
              <div key={item.title} className="rounded-xl border border-gray-100 dark:border-white/10 p-4 flex gap-3 bg-gray-50/70 dark:bg-gray-800/40">
                <span className="material-symbols-outlined text-primary text-[20px] leading-none shrink-0" aria-hidden="true">{item.icon}</span>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base mb-1">{item.title}</p>
                  <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'types',
      title: 'Types of Cookies',
      icon: 'category',
      content: (
        <div>
          <SectionHeading icon="category">Types of Cookies</SectionHeading>
          <div className="overflow-x-auto rounded-xl border border-gray-100 dark:border-white/10">
            <table className="w-full text-left text-sm md:text-base min-w-[560px]">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-800/60 text-xs md:text-sm uppercase tracking-wide text-gray-500 dark:text-gray-400">
                  <th className="px-4 py-3 font-bold">Type</th>
                  <th className="px-4 py-3 font-bold">Examples</th>
                  <th className="px-4 py-3 font-bold">Duration</th>
                  <th className="px-4 py-3 font-bold">Required</th>
                </tr>
              </thead>
              <tbody>
                {cookieTypeRows.map((row, idx) => (
                  <tr key={row.type} className={idx !== cookieTypeRows.length - 1 ? 'border-b border-gray-100 dark:border-white/10' : ''}>
                    <td className="px-4 py-3 font-bold text-gray-900 dark:text-white">{row.type}</td>
                    <td className="px-4 py-3 font-mono text-xs md:text-sm text-gray-600 dark:text-gray-400">{row.examples}</td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{row.duration}</td>
                    <td className="px-4 py-3">
                      {row.required ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-[11px] font-bold px-2.5 py-0.5">
                          <span className="material-symbols-outlined text-[13px] leading-none" aria-hidden="true">check</span>
                          Required
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 text-[11px] font-bold px-2.5 py-0.5">
                          Optional
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ),
    },
    {
      id: 'manage',
      title: 'Manage Preferences',
      icon: 'tune',
      content: (
        <div>
          <SectionHeading icon="tune">Manage Preferences</SectionHeading>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
            Choose which optional cookies DealQuest is allowed to use on this device. Essential cookies cannot be
            disabled as they're required for the Service to function.
          </p>

          <div className="space-y-3 mb-5">
            <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-100 dark:border-white/10 p-4 bg-gray-50/70 dark:bg-gray-800/40">
              <div>
                <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base">Essential Cookies</p>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">Required for login, cart and security — always on.</p>
              </div>
              <ToggleSwitch checked disabled label="Essential cookies (always on)" />
            </div>

            <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-100 dark:border-white/10 p-4 bg-gray-50/70 dark:bg-gray-800/40">
              <div>
                <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base">Analytics Cookies</p>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">Helps us understand how visitors use DealQuest.</p>
              </div>
              <ToggleSwitch checked={prefs.analytics} onChange={() => togglePref('analytics')} label="Analytics cookies" />
            </div>

            <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-100 dark:border-white/10 p-4 bg-gray-50/70 dark:bg-gray-800/40">
              <div>
                <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base">Preference Cookies</p>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">Remembers your locale, currency and theme settings.</p>
              </div>
              <ToggleSwitch checked={prefs.preference} onChange={() => togglePref('preference')} label="Preference cookies" />
            </div>

            <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-100 dark:border-white/10 p-4 bg-gray-50/70 dark:bg-gray-800/40">
              <div>
                <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base">Marketing Cookies</p>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">Used for affiliate attribution and personalised offers.</p>
              </div>
              <ToggleSwitch checked={prefs.marketing} onChange={() => togglePref('marketing')} label="Marketing cookies" />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={acceptAll}
              className="inline-flex items-center gap-2 rounded-xl bg-primary text-white font-bold text-sm px-5 py-2.5 shadow-none hover:bg-primary/90 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px] leading-none" aria-hidden="true">done_all</span>
              Accept All
            </button>
            <button
              type="button"
              onClick={rejectOptional}
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-bold text-sm px-5 py-2.5 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <span className="material-symbols-outlined text-[16px] leading-none" aria-hidden="true">block</span>
              Reject Optional
            </button>
            {savedVisible && (
              <span className="inline-flex items-center gap-1.5 text-xs md:text-sm font-semibold text-success">
                <span className="material-symbols-outlined text-[15px] leading-none" aria-hidden="true">check_circle</span>
                Preferences saved
              </span>
            )}
          </div>
        </div>
      ),
    },
    {
      id: 'third-party',
      title: 'Third-Party Cookies',
      icon: 'public',
      content: (
        <div>
          <SectionHeading icon="public">Third-Party Cookies</SectionHeading>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
            Some cookies are set by services we partner with to power analytics, marketing and affiliate tracking.
            These are only active when the related preference above is enabled.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {thirdPartyCookies.map((item) => (
              <div key={item.title} className="rounded-xl border border-gray-100 dark:border-white/10 p-4 flex gap-3 bg-gray-50/70 dark:bg-gray-800/40">
                <span className="material-symbols-outlined text-primary text-[20px] leading-none shrink-0" aria-hidden="true">{item.icon}</span>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base mb-1">{item.title}</p>
                  <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'rights',
      title: 'Your Rights',
      icon: 'shield_person',
      content: (
        <div>
          <SectionHeading icon="shield_person">Your Rights</SectionHeading>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {rightsGrid.map((item) => (
              <div key={item.title} className="rounded-xl border border-gray-100 dark:border-white/10 p-4 bg-gray-50/70 dark:bg-gray-800/40">
                <span className="material-symbols-outlined text-primary text-[22px] leading-none mb-2 block" aria-hidden="true">{item.icon}</span>
                <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base mb-1">{item.title}</p>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'contact',
      title: 'Contact Us',
      icon: 'mail',
      content: (
        <div>
          <SectionHeading icon="mail">Contact Us</SectionHeading>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
            This Cookie Policy may be updated periodically as we add new features or partners. We'll update the
            "Last Updated" date above whenever we make material changes. If you have any questions about our use of
            cookies, get in touch:
          </p>
          <div className="rounded-xl border border-gray-100 dark:border-white/10 bg-gray-50/70 dark:bg-gray-800/40 p-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-11 h-11 rounded-full bg-primary/10 text-primary shrink-0">
                <span className="material-symbols-outlined text-[20px] leading-none" aria-hidden="true">cookie</span>
              </span>
              <div>
                <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base">Privacy Team</p>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">Questions about cookies or tracking</p>
              </div>
            </div>
            <a
              href="mailto:privacy@dealquest.example"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-white font-bold text-sm px-5 py-2.5 shadow-none hover:bg-primary/90 transition-colors"
            >
              <span className="material-symbols-outlined text-[16px] leading-none" aria-hidden="true">mail</span>
              privacy@dealquest.example
            </a>
          </div>
        </div>
      ),
    },
  ];

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'Cookie Policy' },
      ]}
    >
      <TabbedLegalLayout title="Cookie Policy" lastUpdated="January 2026" sections={sections} />

      <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-8 max-w-2xl mx-auto leading-relaxed">
        This page is demonstration content for the DealQuest sample application. Preference toggles above are
        stored only in this browser session and do not connect to a real consent-management platform.
      </p>
    </PageShell>
  );
}
