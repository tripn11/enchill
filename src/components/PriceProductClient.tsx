'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'motion/react';
import { findCategory, findProduct, formatPriceDate, slugify } from '../lib/price-links';
import { usePriceList } from './PriceListProvider';

export default function PriceProductClient() {
  const { categories, error } = usePriceList();
  const { category: categorySlug, product: productSlug } = useParams<{ category: string; product: string }>();
  const category = findCategory(categories, categorySlug);
  const product = category ? findProduct(category, productSlug) : undefined;

  if (error) return <div className="price-page-wrapper"><div className="price-empty-state">{error}</div></div>;
  if (!category || !product) return <div className="price-page-wrapper"><div className="price-empty-state">Product not found.</div></div>;

  const image = product.image || '/images/product-placeholder.svg';

  return (
    <div className="price-page-wrapper">
      <div className="price-page-container">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
          <Link href={`/price/${slugify(category.name)}`} className="price-back-button">← {category.name}</Link>
        </motion.div>
        <section className="price-product-detail">
          <div className="price-detail-grid">
            <motion.div className="price-detail-image-wrap" initial={{ opacity: 0, scale: 0.94, x: -30 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <img src={image} alt={product.name} className="price-detail-image" />
            </motion.div>
            <motion.div className="price-detail-content" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.12 }}>
              <span className="price-detail-label">Product</span>
              <h1>{product.name}</h1>
              <div className="price-detail-status-row">
                <span className={`price-status price-status-${product.status.toLowerCase()}`}>{product.status || 'Status unavailable'}</span>
              </div>
              <motion.dl className="price-detail-facts" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}>
                <motion.div variants={factVariants}><dt>Price</dt><dd>{formatNaira(product.price)}</dd></motion.div>
                <motion.div variants={factVariants}><dt>Total price</dt><dd>{formatNaira(product.totalPrice)}</dd></motion.div>
                <motion.div variants={factVariants}><dt>Last updated</dt><dd>{formatPriceDate(product.lastUpdated) || 'Not provided'}</dd></motion.div>
                <motion.div variants={factVariants}><dt>Today</dt><dd>{formatPriceDate(new Date())}</dd></motion.div>
              </motion.dl>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
}

const factVariants = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.3 } } };

function formatNaira(value: string) {
  if (!value) return 'Not listed';
  const amount = Number(value.replace(/[^0-9.-]/g, ''));
  return Number.isFinite(amount) ? `₦${new Intl.NumberFormat('en-NG').format(amount)}` : value;
}
