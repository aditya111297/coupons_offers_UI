import SettingsPage from '@/features/account/settings/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <SettingsPage country={country} />;
}
