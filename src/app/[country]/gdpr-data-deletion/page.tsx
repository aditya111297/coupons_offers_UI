import GdprDataDeletionPage from '@/features/gdpr-data-deletion/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <GdprDataDeletionPage country={country} />;
}
