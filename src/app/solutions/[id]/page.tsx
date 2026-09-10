import { useState } from 'react';
import { PRODUCTS } from '../../../data/products';
import { GALLERY_ITEMS } from '../../../data/gallery';
import { LightboxModal } from '../../../components/LightboxModal';
import { HOW_IT_WORKS_COMPONENTS } from '../../../components/How-it-works';
import {
  FaUsers as Users,
  FaAward as Award,
  FaArrowRight as ArrowRight,
  FaShieldHalved as ShieldCheck,
  FaCircleCheck as CheckCircle2,
  FaPhone as PhoneCall,
  FaFileCircleCheck as FileCheck
} from 'react-icons/fa6';
import { motion } from 'motion/react';
import { Link } from '../../../lib/navigation';

interface SolutionDetailPageProps {
  id?: string;
}

export default function SolutionDetailPage({ id: paramId }: SolutionDetailPageProps) {
  // Extract solution id or fallback to nature-breeze
  const solutionId = paramId || (typeof window !== 'undefined' ? window.location.pathname.split('/').pop() : 'nature-breeze') || 'nature-breeze';
  const product = PRODUCTS.find(p => p.id === solutionId) || PRODUCTS[0];

  // Each product owns its own "How It Works" component; products without
  // one (e.g. nature-breeze, cloths-dryer, fabrications) fall back to the
  // static illustration image below.
  const HowItWorks = HOW_IT_WORKS_COMPONENTS[product.id];

  // Gallery state for interactive lightbox modal
  const [selectedGalleryIdx, setSelectedGalleryIdx] = useState<number | null>(null);

  // Filter relevant gallery photos for this specific solution and sample exactly 2 pictures
  const productGalleryPhotos = GALLERY_ITEMS.filter(g =>
    g.productId === product.id ||
    g.productName.toLowerCase().includes(product.name.toLowerCase().split(' ')[0]) ||
    g.title.toLowerCase().includes(product.name.toLowerCase().split(' ')[0])
  );
  const displayPhotos = (productGalleryPhotos.length > 0 ? productGalleryPhotos : GALLERY_ITEMS).slice(0, 2);

  return (
    <div className="solutions-page-wrapper">
      <div className="solutions-main-container">
        <div className="solutions-storyline-stack">

          {/* =========================================================
              1. PRODUCT HERO SECTION
              (Product Name on Top, Clean Main Picture Frame Below)
          ========================================================= */}
          <section className="product-hero-container">
            {/* Top Heading Block */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="hero-top-heading-block"
            >
              <h1 className="hero-product-name">
                {product.name}
              </h1>
            </motion.div>

            {/* Main Picture Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="hero-picture-card"
            >
              <img
                src={product.heroImage}
                alt={product.name}
                className="hero-main-img"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </section>

          {/* =========================================================
              2. PRODUCT OVERVIEW SECTION
              (Narrative Overview & Lab Specs Matrix)
          ========================================================= */}
          <section className="product-overview-section">
            <div className="overview-grid">
              {/* Left Column: Descriptive Narrative (Unboxed, open editorial typography) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="overview-narrative-flow"
              >
                <p className="overview-lead">
                  {product.summary}
                </p>

                <p className="overview-body">
                  {product.fullDescription}
                </p>
              </motion.div>

              {/* Right Column: Lab Specs & Technical Credentials Box */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="overview-specs-card"
              >
                <div>
                  <div className="specs-card-title">
                    <span>Certified Lab Specifications</span>
                  </div>

                  <div className="specs-items-stack">
                    {product.specs.map((spec, idx) => (
                      <div key={idx} className="spec-row-item">
                        <span className="s-lbl">{spec.label}</span>
                        <span className="s-val">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* =========================================================
              3. BENEFITS SECTION
              (Who Needs It, Why Get It)
          ========================================================= */}
          <section className="product-benefits-section">
            <div className="benefits-intro-block">
              <span className="section-eyebrow">Strategic Value</span>
              <h2 className="section-headline">
                Clear Engineering & Financial Impact
              </h2>
            </div>

            <div className="benefits-dual-grid">
              {/* Column 1: Who Needs It */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="benefit-card-column theme-who"
              >
                <div className="card-top-header">
                  <div className="benefit-icon-box">
                    <Users size={22} />
                  </div>
                  <div>
                    <h3 className="benefit-title">Who Needs It</h3>
                    <span className="benefit-subtitle">Target Applications</span>
                  </div>
                </div>

                <ul className="benefit-points-list">
                  {product.targetAudience.who.map((item, idx) => (
                    <li key={idx}>
                      <ArrowRight size={14} className="bullet-icon text-sky-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Column 2: Why Get It */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="benefit-card-column theme-why"
              >
                <div className="card-top-header">
                  <div className="benefit-icon-box">
                    <Award size={22} />
                  </div>
                  <div>
                    <h3 className="benefit-title">Why Get It</h3>
                    <span className="benefit-subtitle">Strategic Advantages</span>
                  </div>
                </div>

                <ul className="benefit-points-list">
                  {product.targetAudience.why.map((item, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={14} className="bullet-icon text-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </section>

          {/* =========================================================
              4. HOW IT OPERATES SECTION
              Each product renders its own independent component; products
              without one fall back to the static illustration image.
          ========================================================= */}

          <section className="how-it-works-section">
            <div className="how-it-works-header">
              <h2 className="section-headline">
                How {product.name} Operates
              </h2>
            </div>

            {HowItWorks ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <HowItWorks />
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="how-use-illustration-card"
              >
                <img
                  src={product.illustrationImage || product.heroImage}
                  alt={`${product.name} in operation`}
                  className="illustration-img"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            )}
          </section>

          {/* =========================================================
              5. GALLERY BUTTON & FIELD PICTURES SECTION (2 Photos)
          ========================================================= */}
          <section id="field-gallery-section" className="product-gallery-section">
            <div className="gallery-header-row">
              <div className="gallery-title-block">
                <span className="gallery-eyebrow">Real Field Deployments</span>
                <h2 className="gallery-headline">
                  Installed Field Pictures & Case Deployments
                </h2>
                <p className="gallery-subtext">
                  See how {product.name} performs in commercial, healthcare, and residential operations across Africa.
                </p>
              </div>

              {/* Direct Link to the full Gallery page with product query */}
              <Link
                href={`/gallery?product=${product.id}`}
                className="direct-gallery-btn"
              >
                <span>View All Gallery Photos</span>
                <ArrowRight size={18} className="arrow-right-anim" />
              </Link>
            </div>

            {/* Field Photos Snapshot Preview Grid (Sampled 2 Photos) */}
            <div className="gallery-preview-grid">
              {displayPhotos.map((photo, idx) => (
                <div
                  key={photo.id}
                  onClick={() => setSelectedGalleryIdx(idx)}
                  className="gallery-preview-card"
                  style={{ cursor: 'pointer' }}
                >
                  <div className="preview-img-frame">
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="preview-body">
                    <span className="location-tag">{photo.location}</span>
                    <h4 className="title-text">{photo.title}</h4>
                    <span className="metric-tag">{photo.capacityMetric || 'Field Commissioned'}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* =========================================================
              6. ORDER / CALL TO ACTION SECTION
          ========================================================= */}
          <section className="product-order-cta-card">
            <div className="cta-content-wrapper">
              <span className="cta-eyebrow">Get Started Today</span>
              <h2 className="cta-headline">
                Ready to Deploy {product.name}?
              </h2>
              <p className="cta-description">
                Contact our local engineering consultants to schedule a site audit, size thermal/electrical loads, or request a commercial quote.
              </p>
            </div>

            <div className="cta-actions-row">
              <Link
                href="/contact"
                className="btn-order-primary"
              >
                <span>Request Quotation</span>
                <ArrowRight size={18} />
              </Link>

              <a
                href={`tel:+2349112777333`}
                className="btn-order-secondary"
              >
                <PhoneCall size={18} />
                <span>Speak with an Engineer</span>
              </a>
            </div>

            <div className="cta-guarantee-badges">
              <div className="guarantee-item">
                <ShieldCheck size={16} />
                <span>Local Warranty & Spare Parts Support</span>
              </div>
              <div className="guarantee-item">
                <FileCheck size={16} />
                <span>Certified Energy Audit Sizing</span>
              </div>
              <div className="guarantee-item">
                <CheckCircle2 size={16} />
                <span>Direct Factory Delivery</span>
              </div>
            </div>
          </section>

        </div>
      </div>

      {/* Lightbox Modal for Photo Inspection */}
      {selectedGalleryIdx !== null && (
        <LightboxModal
          item={displayPhotos[selectedGalleryIdx]}
          isOpen={selectedGalleryIdx !== null}
          onClose={() => setSelectedGalleryIdx(null)}
          onPrev={() => setSelectedGalleryIdx((selectedGalleryIdx - 1 + displayPhotos.length) % displayPhotos.length)}
          onNext={() => setSelectedGalleryIdx((selectedGalleryIdx + 1) % displayPhotos.length)}
          currentIndex={selectedGalleryIdx}
          totalItems={displayPhotos.length}
          allItems={displayPhotos}
          onSelectIndex={setSelectedGalleryIdx}
        />
      )}
    </div>
  );
}
