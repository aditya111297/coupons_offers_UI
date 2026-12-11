import ComingSoonPage from '@/features/coming-soon/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <ComingSoonPage country={country} />;
}
