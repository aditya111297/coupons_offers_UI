import AffiliateDisclosurePage from '@/features/affiliate-disclosure/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <AffiliateDisclosurePage country={country} />;
}
