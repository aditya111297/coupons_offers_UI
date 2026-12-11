import LandingPage from '@/features/landing/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <LandingPage country={country} />;
}
