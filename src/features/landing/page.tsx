import React from 'react';

import { HeroSection } from '@/features/landing/components/HeroSection';
import { PopularOffers } from '@/features/landing/components/PopularOffers';
import { PopularStores } from '@/features/landing/components/PopularStores';
import { FeaturedDeals } from '@/features/landing/components/FeaturedDeals';
import { DealsOfDay } from '@/features/landing/components/DealsOfDay';
import { Newsletter } from '@/features/landing/components/Newsletter';
import { TrendingCategories } from '@/features/landing/components/TrendingCategories';
import { TrendingInsights } from '@/features/landing/components/TrendingInsights';
import { DealCollections } from '@/features/landing/components/DealCollections';
import { TrendingOffers } from '@/features/landing/components/TrendingOffers';
import { Testimonials } from '@/features/landing/components/Testimonials';

interface LandingPageProps {
  country?: string;
}

export default function LandingPage({ country = 'in' }: LandingPageProps) {
  return (
    <div className="space-y-4 md:space-y-6 pb-12">
      <HeroSection country={country} />
      <PopularOffers country={country} />
      <PopularStores country={country} />
      <FeaturedDeals country={country} />
      <DealsOfDay country={country} />
      <Newsletter country={country} />
      <TrendingCategories country={country} />
      <TrendingInsights country={country} />
      <DealCollections country={country} />
      <TrendingOffers country={country} />
      <Testimonials country={country} />
    </div>
  );
}
