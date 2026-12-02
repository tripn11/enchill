'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { PriceListCategory } from '../lib/price-list';

interface PriceListContextValue {
  categories: PriceListCategory[];
  error: string;
}

const PriceListContext = createContext<PriceListContextValue | null>(null);

export function PriceListProvider({ children, categories, error }: PriceListContextValue & { children: ReactNode }) {
  return <PriceListContext.Provider value={{ categories, error }}>{children}</PriceListContext.Provider>;
}

export function usePriceList() {
  const value = useContext(PriceListContext);
  if (!value) throw new Error('usePriceList must be used inside PriceListProvider');
  return value;
}
