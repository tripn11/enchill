import { parsePriceListCsv, type PriceListCategory } from './price-list';

export async function loadPriceList(): Promise<{ categories: PriceListCategory[]; error: string }> {
  const csvUrl = process.env.PRICES;

  if (!csvUrl) return { categories: [], error: 'The price list is not configured yet.' };

  try {
    const response = await fetch(csvUrl, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Price list request failed with ${response.status}`);

    const csv = await response.text();
    const contentType = response.headers.get('content-type') ?? '';
    if (contentType.includes('text/html') || /^\s*<(?:!doctype|html)/i.test(csv)) {
      throw new Error('The configured price list URL returned HTML instead of CSV.');
    }

    return { categories: parsePriceListCsv(csv), error: '' };
  } catch (error) {
    console.error('Unable to load price list:', error);
    return { categories: [], error: 'The price list is temporarily unavailable.' };
  }
}
