import FaqPage from '@/features/faq/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <FaqPage country={country} />;
}
