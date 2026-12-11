'use client';

import React, { useState, useEffect } from 'react';
import AlphabetBar from '@/shared/components/ui/AlphabetBar';
import PageShell from '@/shared/components/layout/PageShell';
import { localeHref } from '@/shared/lib/locale';
import { getCountryId } from '@/shared/lib/countryId';
import { fetchWithRetry } from '@/shared/lib/api';

import CategoryHero from '@/features/categories/components/CategoryHero';
import CategorySidebar from '@/features/categories/components/CategorySidebar';
import PopularCategories from '@/features/categories/components/PopularCategories';
import TrendingCategories from '@/features/categories/components/TrendingCategories';
import ShopByDepartment from '@/features/categories/components/ShopByDepartment';
import FeaturedCollections from '@/features/categories/components/FeaturedCollections';
import CategoryDirectory from '@/features/categories/components/CategoryDirectory';
import AboutCategories from '@/features/categories/components/AboutCategories';
import { CategoryItem } from '@/shared/types';

interface AllCategoriesPageProps {
  country: string;
}

export default function AllCategoriesPage({ country }: AllCategoriesPageProps) {
  const [selectedLetter, setSelectedLetter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setCategories([]);
    const cid = getCountryId(country);
    fetchWithRetry(`/categories/directory?country_id=${cid}`)
      .then((res) => {
        if (!res.ok) throw new Error('API fetch failed');
        return res.json();
      })
      .then((data) => {
        if (!isMounted) return;
        const list = Array.isArray(data) ? data : data?.categories || [];
        setCategories(list);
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

  const handleSelectLetter = (letter: string) => {
    setSelectedLetter(letter);
    const dirElement = document.getElementById('category-directory');
    if (dirElement) {
      dirElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCategoryClick = (name: string) => {
    setSelectedLetter('ALL');
    setSearchQuery(name.split(' & ')[0]);
    const dirElement = document.getElementById('category-directory');
    if (dirElement) {
      dirElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <PageShell
      breadcrumb={[
        { label: 'Home', href: localeHref(country, '/') },
        { label: 'Categories' },
      ]}
    >
      <CategoryHero country={country} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        <CategorySidebar country={country} />

        <div className="lg:col-span-9 order-2 space-y-5 lg:space-y-6 min-w-0">
          <AlphabetBar selectedLetter={selectedLetter} onSelectLetter={handleSelectLetter} />
          <CategoryDirectory
            country={country}
            selectedLetter={selectedLetter}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            categories={categories}
            loading={loading}
          />
          <PopularCategories onCategoryClick={handleCategoryClick} />
          <TrendingCategories onCategoryClick={handleCategoryClick} country={country} />
          <ShopByDepartment onCategoryClick={handleCategoryClick} />
          <FeaturedCollections />
          <AboutCategories />
        </div>
      </div>
    </PageShell>
  );
}
