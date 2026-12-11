'use client';

import React from 'react';
import Link from 'next/link';
import AccountLayout from '@/shared/components/layout/AccountLayout';
import AccountEmptyState from '@/features/account/components/AccountEmptyState';
import { localeHref } from '@/shared/lib/locale';

interface FavoriteCouponsPageProps {
  country: string;
}

export default function FavoriteCouponsPage({ country }: FavoriteCouponsPageProps) {
  return (
    <AccountLayout
      country={country}
      active="favorite-coupons"
      title="Favorite Coupons"
      action={
        <Link
          href={localeHref(country, '/stores')}
          className="inline-flex items-center gap-2 bg-primary text-white font-bold text-xs md:text-sm px-4 py-2.5 rounded-xl shadow-md hover:bg-blue-700 hover:shadow-lg transition-all uppercase tracking-wide"
        >
          <span className="material-symbols-outlined text-[16px] leading-none">search</span>
          Find More Coupons
        </Link>
      }
    >
      <AccountEmptyState
        icon="confirmation_number"
        badgeIcon="favorite"
        iconBg="bg-primary/10"
        iconColor="text-primary"
        badgeBg="bg-accent"
        badgeColor="text-white"
        heading="Your favorite coupons list is empty"
        description="Save coupons you love while you browse and they'll show up here, so you can grab them again before they expire."
        ctaLabel="Explore Deals"
        ctaHref={localeHref(country, '/stores')}
        decorativeIcons={[
          { icon: 'local_offer', bg: 'bg-blue-50 dark:bg-blue-900/30', color: 'text-primary' },
          { icon: 'redeem', bg: 'bg-amber-50 dark:bg-amber-900/30', color: 'text-amber-600 dark:text-amber-400' },
          { icon: 'sell', bg: 'bg-rose-50 dark:bg-rose-900/30', color: 'text-accent' },
        ]}
      />
    </AccountLayout>
  );
}
