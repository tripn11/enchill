import { redirect } from 'next/navigation';

interface ProductsPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductsPageProps) {
  const { id } = await params;
  redirect(`/solutions/${id}`);
}
