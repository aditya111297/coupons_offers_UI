'use client';

import React from 'react';
import Link from 'next/link';
import AccountLayout from '@/shared/components/layout/AccountLayout';
import { localeHref } from '@/shared/lib/locale';
import { useAuth } from '@/shared/context/AuthContext';

interface OverviewPageProps {
  country: string;
}

export default function OverviewPage({ country }: OverviewPageProps) {
  const { user, stats } = useAuth();

  const dynamicStats = [
    {
      label: 'Coupons Used',
      value: String(stats.total_coupons_used),
      subtext: 'Codes copied & applied',
      icon: 'confirmation_number',
      iconBg: 'bg-blue-100 dark:bg-blue-900/40',
      iconColor: 'text-primary',
      accentBorder: 'border-l-4 border-l-primary',
    },
    {
      label: 'Offers Used',
      value: String(stats.total_offers_used),
      subtext: 'Direct deals activated',
      icon: 'local_offer',
      iconBg: 'bg-orange-100 dark:bg-orange-900/40',
      iconColor: 'text-orange-600 dark:text-orange-400',
      accentBorder: 'border-l-4 border-l-orange-500',
    },
    {
      label: 'Total Clicks',
      value: String(stats.total_clicks),
      subtext: 'Store redirections made',
      icon: 'ads_click',
      iconBg: 'bg-purple-100 dark:bg-purple-900/40',
      iconColor: 'text-purple-600 dark:text-purple-400',
      accentBorder: 'border-l-4 border-l-purple-500',
    },
    {
      label: 'Estimated Savings',
      value: stats.total_savings || '₹4,850',
      subtext: 'Total discount benefits',
      icon: 'savings',
      iconBg: 'bg-emerald-100 dark:bg-emerald-900/40',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
      accentBorder: 'border-l-4 border-l-emerald-500',
    },
  ];

  const QUICK_LINKS = [
    {
      title: 'Your Favorites',
      description: 'Browse the coupons, stores and brands you’ve saved for later.',
      icon: 'favorite',
      href: '/account/favorites/coupons',
      iconBg: 'bg-rose-100 dark:bg-rose-900/40',
      iconColor: 'text-rose-600 dark:text-rose-400',
    },
    {
      title: 'Top Stores & Deals',
      description: 'Explore live discounts and promo codes from 2,000+ top retailers.',
      icon: 'storefront',
      href: '/stores',
      iconBg: 'bg-blue-100 dark:bg-blue-900/40',
      iconColor: 'text-primary',
    },
    {
      title: 'Account Settings',
      description: 'Update your profile, password and deal alert preferences.',
      icon: 'settings',
      href: '/account/settings',
      iconBg: 'bg-purple-100 dark:bg-purple-900/40',
      iconColor: 'text-purple-600 dark:text-purple-400',
    },
  ];

  const displayName = user?.first_name || user?.username || 'Jordan';
  const displayEmail = user?.email || 'john@example.com';
  const initials = (user?.first_name ? user.first_name[0] : 'J') + (user?.last_name ? user.last_name[0] : 'D');

  const formatTime = (isoString?: string) => {
    if (!isoString) return 'Just now';
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString('en-IN', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return 'Recent';
    }
  };

  return (
    <AccountLayout country={country} active="overview" title="Account Overview">
      {/* ─── Welcome Hero Banner ─── */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#0066FF] via-blue-600 to-indigo-700 rounded-xl p-6 md:p-7 shadow-md text-white">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center font-display font-black text-2xl shrink-0 overflow-hidden shadow-inner">
              {user?.avatar_url ? (
                <img src={user.avatar_url} alt={displayName} className="w-full h-full object-cover" />
              ) : (
                <span>{initials}</span>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display font-black text-xl md:text-2xl leading-tight">
                  Welcome back, {displayName}!
                </h2>
                <span className="bg-white/20 text-white text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border border-white/30">
                  Active
                </span>
              </div>
              <p className="text-blue-100 text-xs md:text-sm font-medium mt-1">
                Signed in as <span className="font-semibold text-white">{displayEmail}</span> • You’ve unlocked{' '}
                <span className="font-bold text-amber-300">{stats.total_clicks} deal clicks</span> across top partner stores!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={localeHref(country, '/stores')}
              className="px-4 py-2 bg-white text-primary font-bold text-xs rounded-xl shadow hover:bg-blue-50 transition-all flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-base">shopping_cart</span>
              <span>Find Deals</span>
            </Link>
          </div>
        </div>
        <span className="material-symbols-outlined absolute -right-6 -bottom-6 text-[8rem] text-white/10 select-none pointer-events-none">
          verified_user
        </span>
      </div>

      {/* ─── Real-Time Stat Cards ─── */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display font-black text-base md:text-lg text-gray-900 dark:text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-xl">analytics</span>
            <span>Your Activity Summary</span>
          </h3>
          <span className="text-xs font-semibold text-gray-500">Live Real-time Synced</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {dynamicStats.map((stat) => (
            <div
              key={stat.label}
              className={`relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-4 md:p-5 shadow-xs overflow-hidden transition-all hover:shadow-md ${stat.accentBorder}`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${stat.iconBg}`}>
                  <span className={`material-symbols-outlined text-[19px] leading-none ${stat.iconColor}`}>{stat.icon}</span>
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">Total</span>
              </div>
              <p className="font-display font-black text-2xl md:text-3xl text-gray-900 dark:text-white leading-none">
                {stat.value}
              </p>
              <p className="text-xs font-bold text-gray-700 dark:text-gray-300 mt-1">{stat.label}</p>
              <p className="text-[11px] text-gray-400 font-medium">{stat.subtext}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Recent Clicks & Used Deals Table / Section ─── */}
      <div className="bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-5 md:p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">history</span>
            </div>
            <div>
              <h3 className="font-display font-black text-base text-gray-900 dark:text-white">
                Recently Clicked &amp; Used Coupons / Offers
              </h3>
              <p className="text-xs text-gray-500 font-medium">
                Detailed record of coupons copied, offers activated, and website redirections
              </p>
            </div>
          </div>
          <span className="text-xs font-extrabold text-primary bg-primary/10 px-2.5 py-1 rounded-full">
            {stats.recent_clicks?.length || 0} Events
          </span>
        </div>

        {stats.recent_clicks && stats.recent_clicks.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800 text-gray-400 dark:text-gray-500 uppercase tracking-wider text-[11px] font-extrabold">
                  <th className="py-2.5 px-3">Store &amp; Offer</th>
                  <th className="py-2.5 px-3">Type</th>
                  <th className="py-2.5 px-3">Code / Benefit</th>
                  <th className="py-2.5 px-3">Clicked Time</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {stats.recent_clicks.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors">
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center overflow-hidden shrink-0">
                          <img
                            src={item.store_logo || '/images/common/stores/default.svg'}
                            alt={item.store_name}
                            className="w-full h-full object-contain p-1"
                            onError={(e) => {
                              (e.target as HTMLElement).style.display = 'none';
                            }}
                          />
                        </div>
                        <div className="min-w-0">
                          <span className="block font-bold text-gray-900 dark:text-white line-clamp-1">{item.title}</span>
                          <span className="block text-[11px] font-semibold text-gray-500">{item.store_name}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-3">
                      {item.is_coupon ? (
                        <span className="inline-flex items-center gap-1 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-primary dark:text-blue-300 text-[10px] font-black px-2 py-0.5 rounded-md">
                          <span className="material-symbols-outlined text-[11px]">confirmation_number</span>
                          COUPON CODE
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 bg-orange-50 dark:bg-orange-950/60 border border-orange-200 dark:border-orange-800/60 text-orange-600 dark:text-orange-400 text-[10px] font-black px-2 py-0.5 rounded-md">
                          <span className="material-symbols-outlined text-[11px]">local_offer</span>
                          DIRECT DEAL
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-3">
                      {item.code ? (
                        <span className="font-mono font-black text-xs bg-gray-100 dark:bg-gray-800 border border-dashed border-gray-300 dark:border-gray-700 px-2 py-0.5 rounded text-primary">
                          {item.code}
                        </span>
                      ) : (
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          {item.discount || 'Special Discount'}
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-3 text-xs text-gray-500 font-medium">
                      {formatTime(item.clicked_at)}
                    </td>

                    <td className="py-3 px-3 text-right">
                      <Link
                        href={localeHref(country, '/stores')}
                        className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                      >
                        <span>Re-visit</span>
                        <span className="material-symbols-outlined text-[13px]">arrow_forward</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8 px-4 border border-dashed border-gray-200 dark:border-gray-800 rounded-xl bg-gray-50/50 dark:bg-gray-900/20">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mx-auto mb-3">
              <span className="material-symbols-outlined text-2xl">ads_click</span>
            </div>
            <h4 className="font-display font-black text-base text-gray-900 dark:text-white">
              No Coupon or Offer Clicks Yet
            </h4>
            <p className="text-xs text-gray-500 max-w-sm mx-auto mt-1 mb-4">
              Whenever you click &quot;Show Code&quot; or &quot;Get Deal&quot; on any store page, your click history and used discounts will automatically record here!
            </p>
            <Link
              href={localeHref(country, '/stores')}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary text-white font-bold text-xs rounded-xl shadow hover:bg-blue-700 transition-all"
            >
              <span className="material-symbols-outlined text-base">explore</span>
              <span>Browse Top Store Coupons</span>
            </Link>
          </div>
        )}
      </div>

      {/* ─── Quick Links ─── */}
      <div>
        <h3 className="font-display font-black text-lg md:text-xl text-gray-900 dark:text-white mb-3 tracking-tight">
          Quick Access
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {QUICK_LINKS.map((link) => (
            <Link
              key={link.title}
              href={localeHref(country, link.href)}
              className="group relative bg-white dark:bg-card-dark border border-gray-100 dark:border-white/10 rounded-xl p-5 shadow-xs hover:border-primary/40 dark:hover:border-primary/40 transition-all overflow-hidden"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3.5 ${link.iconBg}`}>
                <span className={`material-symbols-outlined text-[19px] leading-none ${link.iconColor}`}>{link.icon}</span>
              </div>
              <h4 className="font-display font-bold text-gray-900 dark:text-white text-base mb-1 group-hover:text-primary transition-colors">
                {link.title}
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{link.description}</p>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-primary mt-3">
                View
                <span className="material-symbols-outlined text-[14px] leading-none transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </AccountLayout>
  );
}
