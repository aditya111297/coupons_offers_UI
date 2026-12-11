import TermsPage from '@/features/terms/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <TermsPage country={country} />;
}
