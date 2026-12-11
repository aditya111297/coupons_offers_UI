import SiteMapPage from '@/features/site-map/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <SiteMapPage country={country} />;
}
