import AllBanksPage from '@/features/banks/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <AllBanksPage country={country} />;
}
