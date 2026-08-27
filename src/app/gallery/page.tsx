import React, { useState, useEffect } from 'react';
import { GALLERY_ITEMS } from '../../data/gallery';
import { LightboxModal } from '../../components/LightboxModal';
import { FaImages as Images, FaLocationDot as MapPin } from 'react-icons/fa6';
import { motion } from 'motion/react';
import { useSearchParams } from '../../lib/navigation';

const PRODUCT_CATEGORY_MAP: Record<string, string> = {
  'nature-breeze': 'Nature Breeze',
  'water-heater': 'Water Heater',
  'water-distiller': 'Water Distiller',
  'cloths-dryer': 'Cloths Dryer',
  'envac-storex': 'Envac Storex',
  'alms': 'ALMS',
  'mbbs': 'MBBS',
  'fabrications': 'Custom Fabrication',
  'custom-fabrication': 'Custom Fabrication',
  'energy-efficiency': 'All'
};

const CATEGORIES = [
  'All',
  'Nature Breeze',
  'Water Heater',
  'Water Distiller',
  'Cloths Dryer',
  'Envac Storex',
  'ALMS',
  'MBBS',
  'Custom Fabrication'
];

export default function GalleryPage() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeLightboxIdx, setActiveLightboxIdx] = useState<number | null>(null);

  // Sync category from URL search params (e.g. /gallery?product=nature-breeze or ?category=Water%20Heater)
  useEffect(() => {
    const parseCategoryFromUrl = () => {
      let productParam = '';
      if (searchParams) {
        productParam = searchParams.get('product') || searchParams.get('category') || '';
      } else if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        productParam = params.get('product') || params.get('category') || '';
      }

      if (productParam) {
        const lower = productParam.toLowerCase();
        if (PRODUCT_CATEGORY_MAP[lower]) {
          setSelectedCategory(PRODUCT_CATEGORY_MAP[lower]);
          return;
        }
        const matched = CATEGORIES.find(c => c.toLowerCase() === lower || c.toLowerCase().includes(lower));
        if (matched) {
          setSelectedCategory(matched);
          return;
        }
      }
    };

    parseCategoryFromUrl();
  }, [searchParams]);

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (category === 'All') {
        url.searchParams.delete('product');
        url.searchParams.delete('category');
      } else {
        // Find matching product id or set category
        const entry = Object.entries(PRODUCT_CATEGORY_MAP).find(([, val]) => val.toLowerCase() === category.toLowerCase());
        if (entry) {
          url.searchParams.set('product', entry[0]);
        } else {
          url.searchParams.set('category', category);
        }
      }
      window.history.replaceState({}, '', url.pathname + (url.search ? url.search : ''));
    }
  };

  const filteredItems = selectedCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item =>
        item.productName.toLowerCase().includes(selectedCategory.toLowerCase()) ||
        item.title.toLowerCase().includes(selectedCategory.toLowerCase())
      );

  const getAspectClass = (aspect: string) => {
    switch (aspect) {
      case 'big': return 'aspect-big';
      case 'tall': return 'aspect-tall';
      case 'wide': return 'aspect-wide';
      default: return 'aspect-standard';
    }
  };

  return (
    <div className="gallery-page-wrapper">
      <div className="gallery-page-container">

        {/* Gallery Header Banner (Unboxed, open clean typography) */}
        <section className="gallery-header-section">
          <div className="gallery-header-content">
            <div className="gallery-badge">
              <Images size={14} />
              <span>Real World Deployments</span>
            </div>
            <h1 className="gallery-main-title">
              Engineering Installations & Field Gallery
            </h1>
            <p className="gallery-subtext">
              Browse actual photographs of Enchill Nigeria energy-saving equipment operating across medical facilities, agricultural farms, hospitality resorts, and industrial buildings throughout Africa.
            </p>
          </div>
        </section>

        {/* Filter Bar */}
        <div className="gallery-filter-bar">
          {CATEGORIES.map(category => (
            <button
              key={category}
              type="button"
              onClick={() => handleCategorySelect(category)}
              className={`gallery-filter-btn ${selectedCategory === category ? 'active' : 'inactive'}`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid Showcase */}
        <div className="gallery-grid">
          {filteredItems.map((item, index) => {
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => setActiveLightboxIdx(index)}
                className={`gallery-card-item ${getAspectClass(item.aspectRatio)}`}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                <div className="gallery-overlay" />

                <div className="gallery-info">
                  <span className="gallery-product-tag">{item.productName}</span>
                  <h3 className="gallery-item-title">{item.title}</h3>
                  <div className="gallery-meta-strip">
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <MapPin size={13} style={{ color: '#38bdf8' }} />
                      <span>{item.location}</span>
                    </span>
                    <span>{item.installedYear}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Lightbox View */}
      {activeLightboxIdx !== null && (
        <LightboxModal
          item={filteredItems[activeLightboxIdx]}
          isOpen={activeLightboxIdx !== null}
          onClose={() => setActiveLightboxIdx(null)}
          onPrev={() => setActiveLightboxIdx((activeLightboxIdx - 1 + filteredItems.length) % filteredItems.length)}
          onNext={() => setActiveLightboxIdx((activeLightboxIdx + 1) % filteredItems.length)}
          currentIndex={activeLightboxIdx}
          totalItems={filteredItems.length}
          allItems={filteredItems}
          onSelectIndex={setActiveLightboxIdx}
        />
      )}
    </div>
  );
}
