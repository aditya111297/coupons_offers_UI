import AppDownloadPage from '@/features/app-download/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <AppDownloadPage country={country} />;
}
