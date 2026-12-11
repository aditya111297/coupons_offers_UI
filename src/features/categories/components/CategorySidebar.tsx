'use client';

import React from 'react';
import DirectorySidebar from '@/shared/components/ui/DirectorySidebar';
import { localeHref } from '@/shared/lib/locale';
import { SidebarLink } from '@/shared/types';

interface CategorySidebarProps {
  country: string;
}

export default function CategorySidebar({ country }: CategorySidebarProps) {
  const links: SidebarLink[] = [
    { label: 'See All Festivals', icon: 'festival', targetId: '', href: localeHref(country, '/festivals') },
    { label: 'See All Categories', icon: 'category', targetId: '', href: localeHref(country, '/categories'), active: true },
    { label: 'See All Stores', icon: 'store', targetId: '', href: localeHref(country, '/stores') },
    { label: 'See All Banks', icon: 'account_balance', targetId: '', href: localeHref(country, '/banks') },
    { label: 'See All Cities', icon: 'location_city', targetId: '', href: localeHref(country, '/cities') },
  ];

  return (
    <DirectorySidebar
      links={links}
      promoHref={localeHref(country, '/festivals')}
    />
  );
}
