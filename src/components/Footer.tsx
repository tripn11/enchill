import React from 'react';
import { PageRoute, ProductId } from '../types';
import { FaArrowRight as ArrowRight } from 'react-icons/fa6';
import { Link } from '../lib/navigation';

interface FooterProps {
  onNavigate?: (page: PageRoute, productId?: ProductId) => void;
}

export const Footer: React.FC<FooterProps> = ({}) => {
  return (
    <footer className="footer-wrapper">
      <div className="footer-container">
        {/* Upper Footer Grid */}
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand-col">
            <Link href="/">
              <span className="brand-lockup brand-lockup-md">
                <img src="/images/logo.png" alt="Envac Energy Solutions" className="brand-logo-image" />
                <span className="brand-name">ENVAC ENERGY SOLUTIONS</span>
              </span>
            </Link>
            <p className="footer-brand-desc">
              Pioneering local innovations in thermal energy, smart load management (ALMS), multi-bank systems (MBBS), and clean storage.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-nav-list">
              <li>
                <Link href="/" className="footer-nav-btn">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="footer-nav-btn">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="footer-nav-btn">
                  Solutions & Schematics
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="footer-nav-btn">
                  Installation Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="footer-nav-btn">
                  Contact Us & Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions Direct Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Innovations</h4>
            <ul className="footer-nav-list">
              <li>
                <Link href="/solutions/nature-breeze" className="footer-nav-btn">
                  Nature Breeze
                </Link>
              </li>
              <li>
                <Link href="/solutions/water-heater" className="footer-nav-btn">
                  Water Heater
                </Link>
              </li>
              <li>
                <Link href="/solutions/envac-storex" className="footer-nav-btn">
                  Envac Storex
                </Link>
              </li>
              <li>
                <Link href="/solutions/alms" className="footer-nav-btn">
                  Automated Load Management System
                </Link>
              </li>
              <li>
                <Link href="/solutions/mbbs" className="footer-nav-btn">
                  Multi-Bank Battery Systems
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick CTAs */}
          <div className="footer-col footer-cta-col">
            <h4 className="footer-col-title">Engage With Us</h4>
            <div className="footer-btn-group">
              <Link href="/solutions" className="footer-cta-secondary">
                <span>View Solutions</span>
                <ArrowRight size={14} />
              </Link>
              <Link href="/contact" className="footer-cta-primary">
                <span>Make an Enquiry</span>
                <ArrowRight size={14} />
              </Link>
            </div>
            <div className="footer-phone-line">
              <span>Hotline: </span>
              <a href="tel:+23409112777333" className="footer-phone-link">
                +234 911 277 7333
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="footer-bottom-bar">
          <p className="footer-copy-text">
            © {new Date().getFullYear()} Envac Energy Solutions Ltd. All rights reserved.
          </p>
          <div className="footer-legal-links">
            <span>Privacy Policy</span>
            <span className="bullet">•</span>
            <span>Terms of Engineering</span>
            <span className="bullet">•</span>
            <span>Patent Info</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
