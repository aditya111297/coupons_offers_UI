import AllFestivalsPage from '@/features/festivals/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <AllFestivalsPage country={country} />;
}
