import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SolutionDetailClient from '../../../components/SolutionDetailClient';
import { PRODUCTS } from '../../../data/products';

interface SolutionPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: SolutionPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCTS.find((item) => item.id === id);

  if (!product) {
    return { title: 'Technology Not Found | Enchill Nigeria' };
  }

  return {
    title: `${product.name} | Enchill Nigeria`,
    description: product.summary,
  };
}

export default async function SolutionPage({ params }: SolutionPageProps) {
  const { id } = await params;

  if (!PRODUCTS.some((product) => product.id === id)) {
    notFound();
  }

  return <SolutionDetailClient solutionId={id} />;
}
