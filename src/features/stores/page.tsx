'use client';

import React, { useState, useEffect } from 'react';
import AlphabetBar from '@/shared/components/ui/AlphabetBar';
import PageShell from '@/shared/components/layout/PageShell';
import { localeHref } from '@/shared/lib/locale';
import { getCountryId } from '@/shared/lib/countryId';
import { fetchWithRetry } from '@/shared/lib/api';
import { Store } from '@/shared/types';

import StoresHero from '@/features/stores/components/StoresHero';
import StoresSidebar from '@/features/stores/components/StoresSidebar';
import StoreDirectory from '@/features/stores/components/StoreDirectory';

interface AllStoresPageProps {
  country: string;
}

export default function AllStoresPage({ country }: AllStoresPageProps) {
  const [selectedLetter, setSelectedLetter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setStores([]);
    const cid = getCountryId(country);
    fetchWithRetry(`/stores/directory?country_id=${cid}`)
      .then((res) => {
        if (!res.ok) throw new Error('API fetch failed');
        return res.json();
      })
      .then((data) => {
        if (!isMounted) return;
        const list = Array.isArray(data) ? data : data?.stores || [];
        setStores(list);
      })
      .catch(() => {
        // Keep empty on failure
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [country]);

  const totalStores = stores.length;

  const handleSelectLetter = (letter: string) => {
    setSelectedLetter(letter);
    const dirElement = document.getElementById('store-directory');
    if (dirElement) {
      dirElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'Stores' },
      ]}
    >
      <StoresHero country={country} totalStores={totalStores} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        <StoresSidebar country={country} />

        <div className="lg:col-span-9 order-2 space-y-5 lg:space-y-6 min-w-0">
          <AlphabetBar selectedLetter={selectedLetter} onSelectLetter={handleSelectLetter} />
          <StoreDirectory
            country={country}
            selectedLetter={selectedLetter}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            stores={stores}
            loading={loading}
          />
        </div>
      </div>
    </PageShell>
  );
}
