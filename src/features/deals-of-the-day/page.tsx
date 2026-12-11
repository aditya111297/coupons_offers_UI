'use client';

import React from 'react';
import PageShell from '@/shared/components/layout/PageShell';
import { localeHref } from '@/shared/lib/locale';
import { DealsOfDay } from '@/features/landing/components/DealsOfDay';

interface DealsOfTheDayPageProps {
  country: string;
}

export default function DealsOfTheDayPage({ country }: DealsOfTheDayPageProps) {
  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'Deals of the Day' },
      ]}
    >
      <div className="space-y-6">
        <DealsOfDay country={country} isFullPage={true} />
      </div>
    </PageShell>
  );
}
