import SubmitDealPage from '@/features/submit-deal/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <SubmitDealPage country={country} />;
}
