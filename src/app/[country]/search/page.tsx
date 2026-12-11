import SearchPage from '@/features/search/page';

interface PageProps {
  params: Promise<{ country: string }>;
  searchParams: Promise<{ q?: string }>;
}

export default async function Page({ params, searchParams }: PageProps) {
  const { country } = await params;
  const { q } = await searchParams;
  return <SearchPage country={country} initialQuery={q || ''} />;
}
