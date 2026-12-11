import SubmissionsPage from '@/features/account/submissions/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <SubmissionsPage country={country} />;
}
