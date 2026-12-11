'use client';

import React, { useState, useEffect } from 'react';
import AlphabetBar from '@/shared/components/ui/AlphabetBar';
import PageShell from '@/shared/components/layout/PageShell';
import { localeHref } from '@/shared/lib/locale';
import { getAlphaLetters } from '@/features/cities/data/cities';
import { City } from '@/shared/types';
import { getCountryId } from '@/shared/lib/countryId';
import { fetchWithRetry } from '@/shared/lib/api';

import CitiesHero from '@/features/cities/components/CitiesHero';
import CitiesSidebar from '@/features/cities/components/CitiesSidebar';
import PopularCities from '@/features/cities/components/PopularCities';
import ExploreCities from '@/features/cities/components/ExploreCities';
import CityDirectory from '@/features/cities/components/CityDirectory';
import AboutCities from '@/features/cities/components/AboutCities';

interface AllCitiesPageProps {
  country: string;
}

export default function AllCitiesPage({ country }: AllCitiesPageProps) {
  const [selectedLetter, setSelectedLetter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [cities, setCities] = useState<City[]>([]);
  const [popularCities, setPopularCities] = useState<any[]>([]);
  const [exploreCities, setExploreCities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setCities([]);
    setPopularCities([]);
    setExploreCities([]);
    const cid = getCountryId(country);

    fetchWithRetry(`/cities?country_id=${cid}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch cities');
        return res.json();
      })
      .then((data) => {
        if (!isMounted) return;
        const items = data.cities || (Array.isArray(data) ? data : []);
        if (items.length > 0) {
          const mapped: City[] = items.map((c: any) => {
            const couponCount = c.active_coupon_count || c.coupon_count || 0;
            const offerCount = c.active_offer_count || c.offer_count || 0;
            return {
              name: c.name || c.city_name || 'City',
              sub: `${couponCount} Coupons • ${offerCount} Offers`,
              icon: c.icon || 'location_city',
              color: c.color || 'bg-blue-50',
              iconColor: c.iconColor || 'text-blue-600',
            };
          });
          setCities(mapped);
        }

        if (Array.isArray(data.popular) && data.popular.length > 0) {
          setPopularCities(data.popular);
        }

        if (items.length > 0) {
          const nonPopular = items.filter((c: any) => !c.is_popular);
          setExploreCities(nonPopular.length > 0 ? nonPopular : items.slice(0, 8));
        }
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

  const totalCities = cities.length;

  const handleSelectLetter = (letter: string) => {
    setSelectedLetter(letter);
    const dirElement = document.getElementById('city-directory');
    if (dirElement) {
      dirElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'Cities' },
      ]}
    >
      <CitiesHero country={country} totalCities={totalCities} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        <CitiesSidebar country={country} />

        <div className="lg:col-span-9 order-2 space-y-5 lg:space-y-6 min-w-0">
          <AlphabetBar
            selectedLetter={selectedLetter}
            onSelectLetter={handleSelectLetter}
            letters={getAlphaLetters(country)}
          />
          <CityDirectory
            country={country}
            selectedLetter={selectedLetter}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onSelectLetter={handleSelectLetter}
            cities={cities}
            loading={loading}
          />
          <PopularCities country={country} popularCities={popularCities} />
          <ExploreCities country={country} exploreCities={exploreCities} />
          <AboutCities />
        </div>
      </div>
    </PageShell>
  );
}
