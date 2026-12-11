import OverviewPage from '@/features/account/overview/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <OverviewPage country={country} />;
}
