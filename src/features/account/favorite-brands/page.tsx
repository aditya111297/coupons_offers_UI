'use client';

import React from 'react';
import Link from 'next/link';
import AccountLayout from '@/shared/components/layout/AccountLayout';
import AccountEmptyState from '@/features/account/components/AccountEmptyState';
import { localeHref } from '@/shared/lib/locale';

interface FavoriteBrandsPageProps {
  country: string;
}

export default function FavoriteBrandsPage({ country }: FavoriteBrandsPageProps) {
  return (
    <AccountLayout
      country={country}
      active="favorite-brands"
      title="Favorite Brands"
      action={
        <Link
          href={localeHref(country, '/stores')}
          className="inline-flex items-center gap-2 bg-primary text-white font-bold text-xs md:text-sm px-4 py-2.5 rounded-xl shadow-md hover:bg-blue-700 hover:shadow-lg transition-all uppercase tracking-wide"
        >
          <span className="material-symbols-outlined text-[16px] leading-none">search</span>
          Find More Brands
        </Link>
      }
    >
      <AccountEmptyState
        icon="branding_watermark"
        badgeIcon="visibility"
        iconBg="bg-accent/10"
        iconColor="text-accent"
        badgeBg="bg-secondary"
        badgeColor="text-navy"
        heading="No favorite brands added yet"
        description="Add brands you shop often to your favorites and keep track of every new offer they roll out, all in one place."
        ctaLabel="Browse Brands"
        ctaHref={localeHref(country, '/stores')}
        decorativeIcons={[
          { icon: 'branding_watermark', bg: 'bg-rose-50 dark:bg-rose-900/30', color: 'text-accent' },
          { icon: 'verified', bg: 'bg-blue-50 dark:bg-blue-900/30', color: 'text-primary' },
          { icon: 'workspace_premium', bg: 'bg-amber-50 dark:bg-amber-900/30', color: 'text-amber-600 dark:text-amber-400' },
        ]}
      />
    </AccountLayout>
  );
}
