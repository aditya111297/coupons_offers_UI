'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import PageShell from '@/shared/components/layout/PageShell';
import { localeHref } from '@/shared/lib/locale';
import { useAuth } from '@/shared/context/AuthContext';

export type AccountNavKey =
  | 'overview'
  | 'favorite-coupons'
  | 'favorite-stores'
  | 'favorite-brands'
  | 'submissions'
  | 'settings';

interface AccountLayoutProps {
  country: string;
  active: AccountNavKey;
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}

const NAV_ITEMS: { key: AccountNavKey; label: string; icon: string; href: string; group: string }[] = [
  { key: 'overview', label: 'Overview', icon: 'dashboard', href: '/account', group: 'Overview' },
  { key: 'favorite-coupons', label: 'Coupons', icon: 'confirmation_number', href: '/account/favorites/coupons', group: 'Favorites' },
  { key: 'favorite-stores', label: 'Stores', icon: 'storefront', href: '/account/favorites/stores', group: 'Favorites' },
  { key: 'favorite-brands', label: 'Brands', icon: 'branding_watermark', href: '/account/favorites/brands', group: 'Favorites' },
  { key: 'submissions', label: 'My Submissions', icon: 'assignment_turned_in', href: '/account/submissions', group: 'Account' },
  { key: 'settings', label: 'Settings', icon: 'settings', href: '/account/settings', group: 'Account' },
];

const GROUPS = ['Overview', 'Favorites', 'Account'];

export default function AccountLayout({ country, active, title, action, children }: AccountLayoutProps) {
  const router = useRouter();
  const { user, stats, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push(localeHref(country, '/'));
  };

  const totalUsed = stats.total_coupons_used + stats.total_offers_used;

  const accountBreadcrumbs = [
    { label: 'Home', href: localeHref(country, '/') },
    ...(active === 'overview'
      ? [{ label: 'My Account' }]
      : [
          { label: 'My Account', href: localeHref(country, '/account') },
          { label: title },
        ]),
  ];

  return (
    <PageShell breadcrumb={accountBreadcrumbs}>
      {/* ─── Modern Account Hero Card ─── */}
      <div className="relative overflow-hidden bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-5 md:px-7 md:py-6 shadow-xs mb-5 lg:mb-6">
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            {/* Title with accent */}
            <h1 className="font-display font-black text-2xl md:text-3xl tracking-tight leading-tight mb-1 text-gray-900 dark:text-white">
              <span className="text-[#0066FF]">User Account: </span>
              <span>{title}</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xs md:text-sm text-gray-600 dark:text-gray-300 font-medium max-w-xl">
              Manage your personal preferences, saved discounts, and deal submission activity in one place.
            </p>
          </div>

          {/* Account Status Badges */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex items-center gap-1 bg-[#EBF3FF] dark:bg-blue-950/50 border border-[#D0E2FF] dark:border-blue-900/60 text-[#0066FF] dark:text-blue-400 text-[11px] font-bold px-2.5 py-0.5 rounded-md shadow-2xs">
              <span className="material-symbols-outlined text-[12px] leading-none">verified</span>
              <span>{user?.first_name || 'Verified Member'}</span>
            </div>
            <div className="inline-flex items-center gap-1 bg-[#ECFDF5] dark:bg-emerald-950/50 border border-[#A7F3D0] dark:border-emerald-900/60 text-[#10B981] dark:text-emerald-400 text-[11px] font-bold px-2.5 py-0.5 rounded-md shadow-2xs">
              <span className="material-symbols-outlined text-[12px] leading-none">savings</span>
              <span>{stats.total_savings || '₹4,850'} Saved</span>
            </div>
            <div className="inline-flex items-center gap-1 bg-[#FFF4ED] dark:bg-orange-950/50 border border-[#FFD8C2] dark:border-orange-900/60 text-[#FF5500] dark:text-orange-400 text-[11px] font-bold px-2.5 py-0.5 rounded-md shadow-2xs">
              <span className="material-symbols-outlined text-[12px] leading-none">local_offer</span>
              <span>{totalUsed} Deals Used</span>
            </div>
            <div className="inline-flex items-center gap-1 bg-purple-50 dark:bg-purple-950/50 border border-purple-200 dark:border-purple-900/60 text-purple-600 dark:text-purple-400 text-[11px] font-bold px-2.5 py-0.5 rounded-md shadow-2xs">
              <span className="material-symbols-outlined text-[12px] leading-none">ads_click</span>
              <span>{stats.total_clicks} Clicks</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-3 order-1 lg:sticky lg:top-28">
          <nav className="relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-4 shadow-xs space-y-5 overflow-hidden">
            {GROUPS.map((group) => (
              <div key={group}>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400 dark:text-gray-500 px-2">
                  {group}
                </span>
                <div className="mt-1.5 space-y-1">
                  {NAV_ITEMS.filter((item) => item.group === group).map((item) => (
                    <Link
                      key={item.key}
                      href={localeHref(country, item.href)}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-xl font-bold text-xs md:text-sm transition-all ${
                        active === item.key
                          ? 'text-primary bg-primary/10'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[16px] leading-none">{item.icon}</span>
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <div className="pt-3 border-t border-gray-100 dark:border-gray-800">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-bold text-xs md:text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px] leading-none">logout</span>
                Logout
              </button>
            </div>
          </nav>
        </aside>

        <div className="lg:col-span-9 order-2 min-w-0 space-y-6">
          {action && (
            <div className="flex justify-end">
              {action}
            </div>
          )}
          {children}
        </div>
      </div>
    </PageShell>
  );
}
