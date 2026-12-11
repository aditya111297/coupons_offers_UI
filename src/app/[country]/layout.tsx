import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteLayout from '@/shared/components/layout/SiteLayout';
import { SUPPORTED_COUNTRY_CODES, fetchCountries, getCountry } from '@/shared/data/countries';

export function generateStaticParams() {
  return SUPPORTED_COUNTRY_CODES.map((country) => ({ country }));
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params;
  const countries = await fetchCountries();
  const countryData = getCountry(country, countries);

  return {
    title: `DealQuest ${countryData.name} | Verified Coupons, Promo Codes & Discounts`,
    description: `Explore verified coupons, offers, bank deals and festival sales for ${countryData.name} on DealQuest.`,
  };
}

export default async function CountryLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ country: string }>;
}) {
  const resolvedParams = await params;
  const country = resolvedParams?.country?.toLowerCase();
  const countries = await fetchCountries();
  const isValid = !!country && countries.some((c) => c.code.toLowerCase() === country);

  if (!isValid) {
    notFound();
  }

  return (
    <SiteLayout country={country} countries={countries}>
      {children}
    </SiteLayout>
  );
}
