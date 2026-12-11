import FeedbackPage from '@/features/feedback/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <FeedbackPage country={country} />;
}
