import FavoriteCouponsPage from '@/features/account/favorite-coupons/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <FavoriteCouponsPage country={country} />;
}
