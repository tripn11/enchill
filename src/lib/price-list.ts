export interface PriceListProduct {
  code: string;
  name: string;
  price: string;
  totalPrice: string;
  status: string;
  lastUpdated: string;
  image: string;
}

export interface PriceListCategory {
  name: string;
  products: PriceListProduct[];
}

function parseCsvRow(row: string): string[] {
  const values: string[] = [];
  let value = '';
  let quoted = false;

  for (let index = 0; index < row.length; index += 1) {
    const character = row[index];
    const nextCharacter = row[index + 1];

    if (character === '"' && quoted && nextCharacter === '"') {
      value += '"';
      index += 1;
    } else if (character === '"') {
      quoted = !quoted;
    } else if (character === ',' && !quoted) {
      values.push(value.trim());
      value = '';
    } else {
      value += character;
    }
  }

  values.push(value.trim());
  return values;
}

export function parsePriceListCsv(csv: string): PriceListCategory[] {
  const rows = csv.replace(/^\uFEFF/, '').split(/\r?\n/).filter((row) => row.trim());
  const categories: PriceListCategory[] = [];

  // The first row is the CSV header. Category rows contain only one value.
  for (const row of rows.slice(1)) {
    const columns = parseCsvRow(row);
    const firstValue = columns[0]?.trim();
    if (!firstValue) continue;

    const isCategory = columns.slice(1).every((column) => !column.trim());
    if (isCategory) {
      categories.push({ name: firstValue, products: [] });
      continue;
    }

    if (!categories.length || !columns[1]?.trim()) continue;

    categories[categories.length - 1].products.push({
      code: columns[0] ?? '',
      name: columns[1] ?? '',
      price: columns[2] ?? '',
      totalPrice: columns[3] ?? '',
      status: columns[4] ?? '',
      lastUpdated: columns[5] ?? '',
      image: columns[6] ?? '',
    });
  }

  return categories.filter((category) => category.products.length > 0);
}
