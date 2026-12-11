import AllStoresPage from '@/features/stores/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <AllStoresPage country={country} />;
}
