import { Suspense, type ReactNode } from 'react';
import { PriceListProvider } from '../../components/PriceListProvider';
import PriceLoading from '../../components/PriceLoading';
import { loadPriceList } from '../../lib/price-list-server';

export const dynamic = 'force-dynamic';

export default function PriceLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<PriceLoading />}>
      <PriceListContent>{children}</PriceListContent>
    </Suspense>
  );
}

async function PriceListContent({ children }: { children: ReactNode }) {
  const { categories, error } = await loadPriceList();
  return <PriceListProvider categories={categories} error={error}>{children}</PriceListProvider>;
}
