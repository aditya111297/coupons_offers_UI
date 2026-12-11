import DealsOfTheDayPage from '@/features/deals-of-the-day/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <DealsOfTheDayPage country={country} />;
}
