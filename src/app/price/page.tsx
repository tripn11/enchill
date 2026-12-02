import type { Metadata } from 'next';
import PriceListClient from '../../components/PriceListClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Price List | Enchill Nigeria',
  description: 'Browse Enchill Nigeria products, prices, and availability.',
};

export default async function PricePage() {
  return <PriceListClient />;
}
