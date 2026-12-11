import AboutPage from '@/features/about/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <AboutPage country={country} />;
}
