import CookiePolicyPage from '@/features/cookie-policy/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <CookiePolicyPage country={country} />;
}
