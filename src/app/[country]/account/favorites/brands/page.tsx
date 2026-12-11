import FavoriteBrandsPage from '@/features/account/favorite-brands/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <FavoriteBrandsPage country={country} />;
}
