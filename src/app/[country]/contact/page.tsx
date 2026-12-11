import ContactPage from '@/features/contact/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <ContactPage country={country} />;
}
