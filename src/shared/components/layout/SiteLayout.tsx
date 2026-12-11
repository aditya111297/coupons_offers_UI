import React from 'react';
import TopPromoBar from './TopPromoBar';
import Header from './Header';
import Footer from './Footer';
import ScrollButtons from './ScrollButtons';
import { Country } from '@/shared/types';

interface SiteLayoutProps {
  country: string;
  countries?: Country[];
  children: React.ReactNode;
}

export default function SiteLayout({ country, countries, children }: SiteLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-bg-light dark:bg-bg-dark text-gray-900 dark:text-white transition-colors duration-300">
      <TopPromoBar />
      <Header country={country} countries={countries} />
      <main className="flex-1 w-full">{children}</main>
      <Footer country={country} />
      <ScrollButtons />
    </div>
  );
}
