import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CategoryDetailPage from '@/features/category-detail/page';
import { ALL_CATEGORIES } from '@/features/categories/data/categories';
import { slugify } from '@/shared/lib/slugify';
import { SUPPORTED_COUNTRY_CODES } from '@/shared/data/countries';

export function findCategoryBySlug(slug?: string) {
  if (!slug || typeof slug !== 'string') return undefined;

  const exact = ALL_CATEGORIES.find((c) => slugify(c.name) === slug);
  if (exact) return exact;

  const normalized = slug.toLowerCase().replace(/[^a-z0-9]/g, '');
  return ALL_CATEGORIES.find((c) => {
    const cSlug = slugify(c.name).toLowerCase().replace(/[^a-z0-9]/g, '');
    return cSlug === normalized || cSlug.startsWith(normalized) || normalized.startsWith(cSlug) || cSlug.includes(normalized);
  });
}

export function generateStaticParams() {
  return SUPPORTED_COUNTRY_CODES.flatMap((country) =>
    ALL_CATEGORIES.map((c) => ({
      country,
      slug: slugify(c.name),
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = findCategoryBySlug(slug);
  const displayName = category
    ? category.name
    : slug ? slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : 'Category';

  return {
    title: `${displayName} Coupons & Deals | DealQuest`,
    description: `Browse verified discount coupons and promo codes for ${displayName} on DealQuest.`,
  };
}

export default async function Page({ params }: { params: Promise<{ country: string; slug: string }> }) {
  const { country, slug } = await params;
  const normalized = (slug || '').toLowerCase().trim();
  return <CategoryDetailPage country={country} slug={normalized} />;
}
