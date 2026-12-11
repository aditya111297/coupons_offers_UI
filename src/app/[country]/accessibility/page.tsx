import AccessibilityPage from '@/features/accessibility/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <AccessibilityPage country={country} />;
}
