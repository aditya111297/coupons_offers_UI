'use client';

import React from 'react';
import Link from 'next/link';
import AccountLayout from '@/shared/components/layout/AccountLayout';
import AccountEmptyState from '@/features/account/components/AccountEmptyState';
import { localeHref } from '@/shared/lib/locale';

interface FavoriteStoresPageProps {
  country: string;
}

export default function FavoriteStoresPage({ country }: FavoriteStoresPageProps) {
  return (
    <AccountLayout
      country={country}
      active="favorite-stores"
      title="Favorite Stores"
      action={
        <Link
          href={localeHref(country, '/stores')}
          className="inline-flex items-center gap-2 bg-primary text-white font-bold text-xs md:text-sm px-4 py-2.5 rounded-xl shadow-md hover:bg-blue-700 hover:shadow-lg transition-all uppercase tracking-wide"
        >
          <span className="material-symbols-outlined text-[16px] leading-none">search</span>
          Find More Stores
        </Link>
      }
    >
      <AccountEmptyState
        icon="storefront"
        badgeIcon="add"
        iconBg="bg-amber-100 dark:bg-amber-950/40"
        iconColor="text-amber-600 dark:text-amber-400"
        badgeBg="bg-primary"
        badgeColor="text-white"
        heading="You haven't followed any stores yet!"
        description="Follow your favorite stores to get quick access to their latest coupons and be the first to know when new deals drop."
        ctaLabel="Discover Stores"
        ctaHref={localeHref(country, '/stores')}
        decorativeIcons={[
          { icon: 'storefront', bg: 'bg-amber-50 dark:bg-amber-900/30', color: 'text-amber-600 dark:text-amber-400' },
          { icon: 'shopping_bag', bg: 'bg-blue-50 dark:bg-blue-900/30', color: 'text-primary' },
          { icon: 'star', bg: 'bg-rose-50 dark:bg-rose-900/30', color: 'text-accent' },
        ]}
      />
    </AccountLayout>
  );
}
