'use client';

import React, { useState, useEffect } from 'react';
import { Festival } from '@/shared/types';
import { getCountryId } from '@/shared/lib/countryId';
import { fetchWithRetry } from '@/shared/lib/api';
import { localeHref } from '@/shared/lib/locale';
import PageShell from '@/shared/components/layout/PageShell';

import FestivalsHero from '@/features/festivals/components/FestivalsHero';
import FestivalsSidebar from '@/features/festivals/components/FestivalsSidebar';
import FestivalGrid from '@/features/festivals/components/FestivalGrid';
import AboutFestivals from '@/features/festivals/components/AboutFestivals';

interface AllFestivalsPageProps {
  country: string;
}

export default function AllFestivalsPage({ country }: AllFestivalsPageProps) {
  const [festivals, setFestivals] = useState<Festival[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setFestivals([]);
    const cid = getCountryId(country);

    fetchWithRetry(`/festivals?country_id=${cid}&limit=50`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch festivals');
        return res.json();
      })
      .then((data) => {
        if (!isMounted) return;
        const items = Array.isArray(data) ? data : data.festivals || [];
        const mapped: Festival[] = items.map((f: any, idx: number) => ({
          id: String(f.id || f.slug || idx),
          name: f.name || 'Festival Deal',
          slug: f.slug || String(f.id),
          banner: f.banner_url || f.banner || `/images/countries/${country}/festivals/${f.slug || 'diwali'}.svg`,
          dateLabel: f.starts_at ? new Date(f.starts_at).toLocaleString('en', { month: 'short' }).toUpperCase() : (f.dateLabel || 'LIVE NOW'),
          targetDate: f.starts_at ? f.starts_at.split('T')[0] : f.targetDate,
          tagline: f.tagline || f.tag_line || f.short_description || 'Exclusive Festival Offers',
          discount: f.promo_badge || f.discount || 'Up to 60% OFF',
          offersCount: Number(f.active_coupon_count || 0) + Number(f.active_offer_count || 0) || f.offersCount || 0,
          color: f.color || 'from-[#FF6A00] via-[#FF5000] to-[#E63900]',
          topCategories: f.topCategories || [],
        }));
        setFestivals(mapped);
      })
      .catch(() => {
        // Keep empty when backend request fails
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [country]);

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'Festivals' },
      ]}
    >
      <FestivalsHero country={country} totalFestivals={festivals.length} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        <FestivalsSidebar country={country} />

        <div className="lg:col-span-9 order-2 space-y-5 lg:space-y-6 min-w-0">
          <FestivalGrid country={country} festivals={festivals} loading={loading} />
          <AboutFestivals />
        </div>
      </div>
    </PageShell>
  );
}
