import AllCategoriesPage from '@/features/categories/page';

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  return <AllCategoriesPage country={country} />;
}
