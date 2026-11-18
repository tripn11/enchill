'use client';

import React, { useState } from 'react';
import { PRODUCTS } from '../../data/products';
import { COMPANY_INFO } from '../../data/company';
import { ProductId } from '../../types';
import {
  FaEnvelope as Mail,
  FaPhone as Phone,
  FaLocationDot as MapPin,
  FaClock as Clock,
  FaPaperPlane as Send,
  FaCircleCheck as CheckCircle2,
  FaArrowUpRightFromSquare as ArrowUpRight
} from 'react-icons/fa6';

type ProductSelection = ProductId | 'multiple-products';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  facilityType: string;
  productId: ProductSelection;
  subject: string;
  message: string;
}

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    facilityType: 'Residential Home',
    productId: PRODUCTS[0]?.id || 'nature-breeze',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="contact-page-wrapper">
      {/* Hero Banner with Picture Background (less than half screen height) */}
      <section className="contact-hero-banner">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
          alt="Enchill Nigeria Engineering Operations"
          className="contact-hero-bg-img"
          referrerPolicy="no-referrer"
        />
        <div className="contact-hero-overlay" />
        <div className="contact-hero-content">
          <h1 className="contact-hero-title">
            Contact Us
          </h1>
          <p className="contact-hero-desc">
            Have questions about our products?
          </p>
        </div>
      </section>

      <div className="contact-page-container">
        {/* Main 2-Column Section */}
        <div className="contact-main-grid">

          {/* Left Column: Enquiry Form */}
          <div className="contact-form-card">
            <h2 className="form-header-title">
              Make an Official Product Enquiry
            </h2>
            <p className="form-header-desc">
              Fill in your details below. Our technical team will review your site requirements and contact you within 24 business hours.
            </p>

            {formSubmitted ? (
              <div className="success-message-box">
                <div className="success-icon-badge">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="success-title">Enquiry Received!</h3>
                <p className="success-desc">
                  Thank you for reaching out to Enchill Nigeria. Your request (Ref: #ENV-ENQ-{Math.floor(1000 + Math.random() * 9000)}) has been routed to our technical engineering team.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      company: '',
                      facilityType: 'Residential Home',
                      productId: PRODUCTS[0]?.id || 'nature-breeze',
                      subject: '',
                      message: ''
                    });
                  }}
                  className="btn-reset-form"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-grid-2col">
                  <div className="form-field-group">
                    <label>Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="form-field-group">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-grid-2col">
                  <div className="form-field-group">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>

                  <div className="form-field-group">
                    <label>Company</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={e => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-grid-2col">
                  <div className="form-field-group">
                    <label>Facility Type</label>
                    <select
                      value={formData.facilityType}
                      onChange={e => setFormData({ ...formData, facilityType: e.target.value })}
                    >
                      <option value="Residential Home">Residential Home</option>
                      <option value="Commercial Building">Commercial Building</option>
                      <option value="Hotel Resort">Hotel Resort</option>
                      <option value="Hospital Clinic">Hospital Clinic</option>
                      <option value="Agricultural Farm">Agricultural Farm</option>
                      <option value="Contractor">Contractor</option>
                    </select>
                  </div>

                  <div className="form-field-group">
                    <label>Product of Interest</label>
                    <select
                      value={formData.productId}
                      onChange={e => setFormData({
                        ...formData,
                        productId: e.target.value as ProductSelection
                      })}
                    >
                      {PRODUCTS.map(p => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                      <option value="multiple-products">Multiple Products</option>
                    </select>
                  </div>
                </div>

                <div className="form-field-group">
                  <label>Enquiry Subject *</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={e => setFormData({ ...formData, subject: e.target.value })}
                  />
                </div>

                <div className="form-field-group">
                  <label>Message *</label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-submit-enquiry"
                >
                  <Send size={16} />
                  <span>Submit Official Enquiry</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Company Contact Details (Styled unboxed layout) */}
          <div className="contact-sidebar-stack">
            <div className="contact-info-styled">
              <div className="info-header-block">
                <h3 className="info-section-title">
                  Company Contact Details
                </h3>
              </div>

              <div className="info-items-list">
                {/* Headquarters */}
                <div className="styled-contact-item">
                  <div className="item-icon-wrapper icon-location">
                    <MapPin size={20} />
                  </div>
                  <div className="item-content-body">
                    <span className="item-category-label">Headquarters</span>
                    <span className="item-primary-text">{COMPANY_INFO.headquarters.address}</span>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="styled-contact-item">
                  <div className="item-icon-wrapper icon-clock">
                    <Clock size={20} />
                  </div>
                  <div className="item-content-body">
                    <span className="item-category-label">Working Hours</span>
                    <span className="item-primary-text">Monday - Friday 9-5</span>
                  </div>
                </div>

                {/* Phone */}
                <a
                  href={`tel:${COMPANY_INFO.headquarters.phone.split('/')[0].trim()}`}
                  className="styled-contact-item item-clickable"
                >
                  <div className="item-icon-wrapper icon-phone">
                    <Phone size={20} />
                  </div>
                  <div className="item-content-body">
                    <span className="item-category-label">Phone</span>
                    <span className="item-primary-text">{COMPANY_INFO.headquarters.phone}</span>
                  </div>
                  <ArrowUpRight size={16} className="item-action-arrow" />
                </a>

                {/* Email */}
                <a
                  href={`mailto:${COMPANY_INFO.headquarters.email}`}
                  className="styled-contact-item item-clickable"
                >
                  <div className="item-icon-wrapper icon-email">
                    <Mail size={20} />
                  </div>
                  <div className="item-content-body">
                    <span className="item-category-label">Email</span>
                    <span className="item-primary-text">{COMPANY_INFO.headquarters.email}</span>
                  </div>
                  <ArrowUpRight size={16} className="item-action-arrow" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
