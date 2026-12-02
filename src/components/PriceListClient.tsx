'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { categoryHref, productHref } from '../lib/price-links';
import { usePriceList } from './PriceListProvider';

const listVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const itemVariants = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };

export default function PriceListClient() {
  const { categories, error } = usePriceList();
  const [query, setQuery] = useState('');
  const searchResults = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return [];
    return categories.flatMap((category) => category.products
      .filter((product) => product.name.toLowerCase().includes(normalizedQuery))
      .map((product) => ({ category, product })));
  }, [categories, query]);

  return (
    <div className="price-page-wrapper">
      <div className="price-page-container">
        <header className="price-page-header">
          <motion.div initial={{ opacity: 0, y: -24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1>Price List</h1>
            <p>Explore our products, pricing, and current availability.</p>
          </motion.div>
          <label className="price-search-label">
            <span className="sr-only">Search products</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search product names..." />
          </label>
        </header>

        {error ? <div className="price-empty-state">{error}</div> : query.trim() ? (
          <section className="price-results-section">
            <h2>Search results</h2>
            {searchResults.length ? (
              <motion.div className="price-product-grid" initial="hidden" animate="visible" variants={listVariants}>
                {searchResults.map(({ category, product }) => (
                  <motion.div key={`${category.name}-${product.code}`} variants={itemVariants}>
                    <span className="price-result-category">{category.name}</span>
                    <Link href={productHref(category, product)} className="price-product-card">
                      <span className="price-product-card-name">{product.name}</span>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            ) : <div className="price-empty-state">No products matched your search.</div>}
          </section>
        ) : (
          <section className="price-category-section">
            <h2>Browse categories</h2>
            <motion.div className="price-category-grid" initial="hidden" animate="visible" variants={listVariants}>
              {categories.map((category) => (
                <motion.div key={category.name} variants={itemVariants}>
                  <Link href={categoryHref(category)} className="price-category-card">
                    <span>{category.name}</span>
                    <small>{category.products.length} products <b>→</b></small>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </section>
        )}
      </div>
    </div>
  );
}
