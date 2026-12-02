import type { ReactNode } from 'react';
import { PriceListProvider } from '../../components/PriceListProvider';
import { loadPriceList } from '../../lib/price-list-server';

export const dynamic = 'force-dynamic';

export default async function PriceLayout({ children }: { children: ReactNode }) {
  const { categories, error } = await loadPriceList();
  return <PriceListProvider categories={categories} error={error}>{children}</PriceListProvider>;
}
