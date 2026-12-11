import NewsletterUnsubscribePage from '@/features/newsletter-unsubscribe/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <NewsletterUnsubscribePage country={country} />;
}
