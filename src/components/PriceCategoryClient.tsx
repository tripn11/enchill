'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'motion/react';
import { findCategory, productHref } from '../lib/price-links';
import { usePriceList } from './PriceListProvider';

const listVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const itemVariants = { hidden: { opacity: 0, x: -24 }, visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' as const } } };

export default function PriceCategoryClient() {
  const { categories, error } = usePriceList();
  const { category: categorySlug } = useParams<{ category: string }>();
  const category = findCategory(categories, categorySlug);

  if (error) return <div className="price-page-wrapper"><div className="price-empty-state">{error}</div></div>;
  if (!category) return <div className="price-page-wrapper"><div className="price-empty-state">Category not found.</div></div>;

  return (
    <div className="price-page-wrapper">
      <div className="price-page-container">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
          <Link href="/price" className="price-back-button">← All categories</Link>
        </motion.div>
        <header className="price-page-header">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="price-page-eyebrow">Product category</span>
            <h1>{category.name}</h1>
            <p>Select a product to view its details.</p>
          </motion.div>
        </header>
        <section className="price-products-section">
          <motion.div className="price-product-grid" initial="hidden" animate="visible" variants={listVariants}>
            {category.products.map((product) => (
              <motion.div key={product.code || product.name} variants={itemVariants}>
                <Link href={productHref(category, product)} className="price-product-card">
                  <span className="price-product-card-name">{product.name}</span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </div>
    </div>
  );
}
