import PrivacyPage from '@/features/privacy/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <PrivacyPage country={country} />;
}
