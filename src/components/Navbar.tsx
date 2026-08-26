import React, { useState, useRef, useEffect } from 'react';
import { PRODUCTS } from '../data/products';
import { PageRoute, ProductId } from '../types';
import { FaChevronDown as ChevronDown, FaBars as Menu, FaXmark as X, FaArrowRight as ArrowRight } from 'react-icons/fa6';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useRouter, usePathname } from '../lib/navigation';

interface NavbarProps {
  activePage?: PageRoute;
  onNavigate?: (page: PageRoute, productId?: ProductId) => void;
  selectedProductId?: ProductId;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage: propActivePage,
  onNavigate: propOnNavigate,
  selectedProductId: propSelectedProductId
}) => {
  const router = useRouter();
  const currentPath = usePathname();

  // Desktop dropdown state
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);

  // Mobile menu & accordion states (all accordions start CLOSED by default)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);

  const productsDropdownRef = useRef<HTMLDivElement>(null);

  // Derive active route from pathname if not provided via props
  const getActivePageRoute = (): PageRoute => {
    if (propActivePage) return propActivePage;
    const clean = currentPath.replace(/^\/+|\/+$/g, '');
    if (!clean || clean === 'home') return 'home';
    if (clean.startsWith('about')) return 'about';
    if (clean.startsWith('solutions') || clean.startsWith('products')) return 'products';
    if (clean.startsWith('gallery')) return 'gallery';
    if (clean.startsWith('contact')) return 'contact';
    return 'home';
  };

  const activePage = getActivePageRoute();

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Close desktop dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (productsDropdownRef.current && !productsDropdownRef.current.contains(event.target as Node)) {
        setIsProductsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="header-nav">
        {/* Main Navigation Bar */}
        <div className="nav-container">
          <div className="nav-row">
            {/* Logo with Link */}
            <Link href="/" onClick={closeMobileMenu} className="nav-logo-btn">
              <span className="brand-lockup brand-lockup-md">
                <img src="/images/logo.png" alt="Envac Energy Solutions" className="brand-logo-image" />
                <span className="brand-name">ENVAC ENERGY SOLUTIONS</span>
              </span>
            </Link>

            {/* Desktop Navigation Links (Visible on >= 992px) */}
            <nav className="nav-desktop-menu">
              {/* Home Link */}
              <Link
                href="/"
                className={`nav-item-btn ${activePage === 'home' ? 'active' : ''}`}
              >
                Home
                {activePage === 'home' && <span className="nav-active-indicator" />}
              </Link>

              {/* About Us Link */}
              <Link
                href="/about"
                className={`nav-item-btn ${activePage === 'about' ? 'active' : ''}`}
              >
                About Us
                {activePage === 'about' && <span className="nav-active-indicator" />}
              </Link>

              {/* Solutions Dropdown */}
              <div
                ref={productsDropdownRef}
                className="dropdown-wrapper"
                onMouseEnter={() => setIsProductsDropdownOpen(true)}
                onMouseLeave={() => setIsProductsDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => {
                    setIsProductsDropdownOpen(!isProductsDropdownOpen);
                  }}
                  className={`nav-item-btn ${activePage === 'products' ? 'active' : ''}`}
                >
                  <span>Solutions</span>
                  <ChevronDown
                    style={{
                      transform: isProductsDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease'
                    }}
                    size={16}
                  />
                  {activePage === 'products' && <span className="nav-active-indicator" />}
                </button>

                {/* Solutions Desktop Dropdown Menu */}
                <AnimatePresence>
                  {isProductsDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="dropdown-menu"
                    >
                      {PRODUCTS.map(product => {
                        const isSelected = activePage === 'products' && (propSelectedProductId === product.id || currentPath.includes(product.id));
                        return (
                          <Link
                            key={product.id}
                            href={`/solutions/${product.id}`}
                            onClick={() => {
                              setIsProductsDropdownOpen(false);
                              if (propOnNavigate) propOnNavigate('products', product.id);
                            }}
                            className={`dropdown-option ${isSelected ? 'selected' : ''}`}
                          >
                            <span>{product.name}</span>
                            <ArrowRight size={14} style={{ opacity: 0.5 }} />
                          </Link>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Gallery Link */}
              <Link
                href="/gallery"
                className={`nav-item-btn ${activePage === 'gallery' ? 'active' : ''}`}
              >
                <span>Gallery</span>
                {activePage === 'gallery' && <span className="nav-active-indicator" />}
              </Link>

              {/* Contact Us Link */}
              <Link
                href="/contact"
                className={`nav-item-btn ${activePage === 'contact' ? 'active' : ''}`}
              >
                Contact Us
                {activePage === 'contact' && <span className="nav-active-indicator" />}
              </Link>
            </nav>

            {/* Mobile / Tablet Menu Trigger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="mobile-toggle-btn"
              aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* MOBILE & TABLET DRAWER OVERLAY */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'calc(100dvh - 80px)' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="mobile-dropdown-drawer"
            >
              <div className="mobile-drawer-content">
                <nav className="mobile-nav-list">
                  {/* 1. Home Link */}
                  <Link
                    href="/"
                    onClick={closeMobileMenu}
                    className={`mobile-nav-item ${activePage === 'home' ? 'active' : ''}`}
                  >
                    <span>Home</span>
                    <ArrowRight size={16} className="text-slate-400" />
                  </Link>

                  {/* 2. About Us Link */}
                  <Link
                    href="/about"
                    onClick={closeMobileMenu}
                    className={`mobile-nav-item ${activePage === 'about' ? 'active' : ''}`}
                  >
                    <span>About Us</span>
                    <ArrowRight size={16} className="text-slate-400" />
                  </Link>

                  {/* 3. Solutions Accordion */}
                  <div className="mobile-accordion-group">
                    <button
                      type="button"
                      onClick={() => setIsMobileProductsOpen(!isMobileProductsOpen)}
                      className={`mobile-accordion-toggle ${activePage === 'products' ? 'active-parent' : ''}`}
                    >
                      <span>Solutions</span>
                      <ChevronDown
                        size={18}
                        className={`text-slate-400 transition-transform duration-300 ${
                          isMobileProductsOpen ? 'rotate-180 text-sky-600' : ''
                        }`}
                      />
                    </button>

                    {/* Accordion Children Panel */}
                    <AnimatePresence>
                      {isMobileProductsOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: 'easeInOut' }}
                          className="mobile-accordion-children"
                        >
                          {PRODUCTS.map(product => {
                            const isSelected = activePage === 'products' && (propSelectedProductId === product.id || currentPath.includes(product.id));
                            return (
                              <Link
                                key={product.id}
                                href={`/solutions/${product.id}`}
                                onClick={closeMobileMenu}
                                className={`mobile-child-link ${isSelected ? 'active' : ''}`}
                              >
                                <span className="font-semibold text-slate-800">{product.name}</span>
                                <ArrowRight size={13} className="text-slate-400 flex-shrink-0" />
                              </Link>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* 4. Gallery Direct Link */}
                  <Link
                    href="/gallery"
                    onClick={closeMobileMenu}
                    className={`mobile-nav-item ${activePage === 'gallery' ? 'active' : ''}`}
                  >
                    <span>Gallery</span>
                    <ArrowRight size={16} className="text-slate-400" />
                  </Link>

                  {/* 5. Contact Us Link */}
                  <Link
                    href="/contact"
                    onClick={closeMobileMenu}
                    className={`mobile-nav-item ${activePage === 'contact' ? 'active' : ''}`}
                  >
                    <span>Contact Us</span>
                    <ArrowRight size={16} className="text-slate-400" />
                  </Link>
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
