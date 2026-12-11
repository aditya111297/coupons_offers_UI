'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AlphabetBar from '@/shared/components/ui/AlphabetBar';
import PageShell from '@/shared/components/layout/PageShell';
import { Bank } from '@/shared/types';
import { localeHref } from '@/shared/lib/locale';
import { getCountryId } from '@/shared/lib/countryId';
import { fetchWithRetry } from '@/shared/lib/api';

import BanksHero from '@/features/banks/components/BanksHero';
import BanksSidebar from '@/features/banks/components/BanksSidebar';
import BankDirectory from '@/features/banks/components/BankDirectory';
import BankOffersModal from '@/features/banks/components/BankOffersModal';

interface AllBanksPageProps {
  country: string;
}

export default function AllBanksPage({ country }: AllBanksPageProps) {
  const router = useRouter();
  const [selectedLetter, setSelectedLetter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [banks, setBanks] = useState<Bank[]>([]);
  const [summary, setSummary] = useState<{ total_banks?: number; total_coupons_offers?: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedBank, setSelectedBank] = useState<Bank | null>(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setBanks([]);

    const cid = getCountryId(country);

    fetchWithRetry(`/banks?country_id=${cid}`)
      .then((res) => {
        if (!res.ok) throw new Error('API fetch failed');
        return res.json();
      })
      .then((data) => {
        if (isMounted && data) {
          const rawBanks = Array.isArray(data) ? data : Array.isArray(data?.banks) ? data.banks : [];
          if (rawBanks.length > 0) {
            const mapped: Bank[] = rawBanks.map((b: any, idx: number) => ({
              id: String(b.slug || b.id || idx),
              name: b.name || 'Partner Bank',
              logo: b.logo || b.logo_url || `/images/countries/${country}/banks/${b.slug}.svg`,
              offersCount: Number(b.offersCount ?? b.offers_count ?? (Number(b.active_coupon_count || 0) + Number(b.active_offer_count || 0) || 20)),
              maxCashback: b.maxCashback || b.max_cashback || '10% Instant Discount',
              cardTypes: Array.isArray(b.cardTypes || b.card_types) && (b.cardTypes || b.card_types).length > 0
                ? (b.cardTypes || b.card_types)
                : ['Credit Card', 'Debit Card'],
              featured: Boolean(b.featured ?? (idx < 2)),
            }));
            setBanks(mapped);
          }
          if (data.summary) {
            setSummary(data.summary);
          }
        }
      })
      .catch((err) => {
        console.warn('Could not load dynamic banks, fallback used:', err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [country]);

  const totalBanks = summary?.total_banks ?? banks.length;
  const totalOffers = summary?.total_coupons_offers ?? banks.reduce((acc, b) => acc + (b.offersCount || 0), 0);

  const handleSelectLetter = (letter: string) => {
    setSelectedLetter(letter);
    const dirElement = document.getElementById('bank-directory');
    if (dirElement) {
      dirElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'Banks' },
      ]}
    >
      <BanksHero country={country} totalBanks={totalBanks} totalOffers={totalOffers} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        <BanksSidebar country={country} />

        <div className="lg:col-span-9 order-2 space-y-5 lg:space-y-6 min-w-0">
          <AlphabetBar selectedLetter={selectedLetter} onSelectLetter={handleSelectLetter} />
          <BankDirectory
            country={country}
            selectedLetter={selectedLetter}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            banks={banks}
            loading={loading}
            onSelectBank={(bank) => {
              router.push(localeHref(country, `/banks/${bank.slug || bank.id}`));
            }}
          />
        </div>
      </div>

      <BankOffersModal
        bank={selectedBank}
        country={country}
        isOpen={Boolean(selectedBank)}
        onClose={() => setSelectedBank(null)}
      />
    </PageShell>
  );
}
