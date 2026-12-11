import MaintenancePage from '@/features/maintenance/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <MaintenancePage country={country} />;
}
