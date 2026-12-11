import type { Metadata } from 'next';
import BankDetailPage from '@/features/bank-detail/page';
import { getBanks } from '@/features/banks/data/banks';
import { slugify } from '@/shared/lib/slugify';
import { SUPPORTED_COUNTRY_CODES } from '@/shared/data/countries';

export function findBankBySlug(country: string, slug?: string) {
  if (!slug || typeof slug !== 'string') return undefined;
  const banks = getBanks(country);
  const normalized = slug.toLowerCase().trim();
  const exact = banks.find((b) => b.id.toLowerCase() === normalized || (b.slug && b.slug.toLowerCase() === normalized) || slugify(b.name) === normalized);
  if (exact) return exact;

  return banks.find((b) => b.id.toLowerCase().includes(normalized) || slugify(b.name).includes(normalized));
}

export function generateStaticParams() {
  return SUPPORTED_COUNTRY_CODES.flatMap((country) =>
    getBanks(country).map((b) => ({
      country,
      slug: b.id,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; slug: string }>;
}): Promise<Metadata> {
  const { country, slug } = await params;
  const bank = findBankBySlug(country, slug);
  const displayName = bank ? bank.name : slug ? slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : 'Bank';

  return {
    title: `${displayName} Card Offers, Coupons & Deals | DealQuest`,
    description: `Save big with verified ${displayName} credit card discounts, debit card promo codes, and cashback offers on DealQuest.`,
  };
}

export default async function Page({ params }: { params: Promise<{ country: string; slug: string }> }) {
  const { country, slug } = await params;
  const normalized = (slug || '').toLowerCase().trim();
  return <BankDetailPage country={country} slug={normalized} />;
}
