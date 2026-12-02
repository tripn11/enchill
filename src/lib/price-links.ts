import type { PriceListCategory, PriceListProduct } from './price-list';

export function slugify(value: string) {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

export function categoryHref(category: PriceListCategory) {
  return `/price/${slugify(category.name)}`;
}

export function productHref(category: PriceListCategory, product: PriceListProduct) {
  return `${categoryHref(category)}/${slugify(product.name || product.code)}`;
}

export function findCategory(categories: PriceListCategory[], categorySlug: string) {
  return categories.find((category) => slugify(category.name) === categorySlug);
}

export function findProduct(category: PriceListCategory, productSlug: string) {
  return category.products.find((product) => slugify(product.name || product.code) === productSlug);
}

export function formatPriceDate(value: string | Date) {
  const date = value instanceof Date ? value : parsePriceDate(value);
  if (!date || Number.isNaN(date.getTime())) return typeof value === 'string' ? value : '';

  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Lagos',
  }).format(date);
}

function parsePriceDate(value: string) {
  const isoMatch = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) return new Date(Date.UTC(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3])));
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}
