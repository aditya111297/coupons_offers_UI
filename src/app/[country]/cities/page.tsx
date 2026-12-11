import AllCitiesPage from '@/features/cities/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <AllCitiesPage country={country} />;
}
