'use client';

import React from 'react';
import DirectorySidebar from '@/shared/components/ui/DirectorySidebar';
import { localeHref } from '@/shared/lib/locale';
import { SidebarLink } from '@/shared/types';

interface FestivalsSidebarProps {
  country: string;
}

export default function FestivalsSidebar({ country }: FestivalsSidebarProps) {
  const links: SidebarLink[] = [
    { label: 'See All Festivals', icon: 'festival', targetId: '', href: localeHref(country, '/festivals'), active: true },
    { label: 'See All Categories', icon: 'category', targetId: '', href: localeHref(country, '/categories') },
    { label: 'See All Stores', icon: 'store', targetId: '', href: localeHref(country, '/stores') },
    { label: 'See All Banks', icon: 'account_balance', targetId: '', href: localeHref(country, '/banks') },
    { label: 'See All Cities', icon: 'location_city', targetId: '', href: localeHref(country, '/cities') },
  ];

  return <DirectorySidebar links={links} promoText="Don't miss today's deals!" promoHref={localeHref(country, '/')} />;
}
