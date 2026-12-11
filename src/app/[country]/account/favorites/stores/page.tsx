import FavoriteStoresPage from '@/features/account/favorite-stores/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <FavoriteStoresPage country={country} />;
}
