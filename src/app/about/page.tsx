'use client';

import { COMPANY_INFO, TESTIMONIALS } from '../../data/company';
import {
  FaArrowRight as ArrowRight,
  FaArrowTrendDown as TrendingDown,
  FaBuilding as Building,
  FaBolt as Zap,
  FaFire as Flame,
  FaStar as Star,
  FaCompass as Compass,
  FaBullseye as Target,
  FaAward as Award
} from 'react-icons/fa6';
import { motion } from 'motion/react';
import Link from 'next/link';

export default function AboutPage() {
  // 1. The Problems We Identified & Are Solving
  const problemSolutions = [
    {
      icon: Flame,
      title: 'Billions Spent on Electricity & Diesel',
      description:
        'Africa spends billions of dollars annually on electricity and diesel while facing erratic power grids, rising fuel prices, and heavy generator operational overhead.'
    },
    {
      icon: Building,
      title: 'High-Demand Energy Loads in Buildings',
      description:
        'Buildings and industrial facilities account for the majority of power consumption, with thermal water heating, refrigeration, and drying processes consuming up to 70% of energy.'
    },
    {
      icon: TrendingDown,
      title: 'Need for Uncompromised Efficiency',
      description:
        'Businesses and households urgently need practical, cost-effective technologies that drastically reduce energy consumption without sacrificing comfort, hygiene, or productivity.'
    },
    {
      icon: Zap,
      title: 'Engineered for Africa, Ending Foreign Dependence',
      description:
        'Africa has long been overly dependent on imported foreign equipment that was never designed for our high ambient temperatures, dust, or grid volatility. We believe Africa must develop homegrown engineering solutions tailored precisely to local operating environments and infrastructure realities.'
    }
  ];

  // 2. Horizontal Track Record & Key Stats
  const trackRecordStats = [
    {
      stat: '7+ Years',
      label: 'Research & Development'
    },
    {
      stat: '200+',
      label: 'Successful Installations'
    },
    {
      stat: '50% – 70%',
      label: 'Energy Cost Savings'
    },
    {
      stat: '13',
      label: 'Proprietary Patented Technologies'
    }
  ];

  return (
    <div className="about-page-wrapper">
      <div className="about-main-container">
        {/* =========================================================
            1. WHO WE ARE 
        ========================================================= */}
        <section className="about-whoweare-clean-section">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="whoweare-intro-header"
          >
            <h1 className="whoweare-main-title">
              Pioneering Practical Energy Efficiency for <span className="text-highlight">Africa</span>
            </h1>

            <p className="whoweare-lead-paragraph">
              For over 7 years, Enchill Nigeria has researched, developed, and deployed innovative energy-saving technologies designed specifically for African conditions. We help businesses and households drastically reduce electricity and diesel expenditure without sacrificing comfort or productivity.
            </p>
          </motion.div>
        </section>

        {/* =========================================================
            2. THE PROBLEMS WE ARE SOLVING
        ========================================================= */}
        <section className="about-opportunity-section">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-header-editorial"
          >
            <h2 className="section-title-large">The Problems We Are Solving</h2>
            <p className="section-subtitle-editorial">
              Addressing Africa's multi-billion dollar power deficit with high-impact, practical efficiency solutions.
            </p>
          </motion.div>

          <div className="opportunity-points-grid">
            {problemSolutions.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="opportunity-item-block"
                >
                  <div className="item-icon-wrapper">
                    <Icon size={22} />
                  </div>
                  <div className="item-text-wrapper">
                    <h3 className="item-title">{item.title}</h3>
                    <p className="item-desc">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* =========================================================
            3. OUR TRACK RECORD & KEY STATS 
        ========================================================= */}
        <section className="about-trackrecord-section">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="trackrecord-wrapper"
          >
            <div className="trackrecord-header-strip">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Award size={18} style={{ color: '#0284c7' }} />
                <span className="trackrecord-title">Our Track Record</span>
              </div>
            </div>

            <div className="trackrecord-horizontal-grid">
              {trackRecordStats.map((item, idx) => (
                <div key={idx} className="trackrecord-stat-cell">
                  <div className="stat-number">{item.stat}</div>
                  <div className="stat-label">{item.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* =========================================================
            4. OUR VISION & MISSION 
        ========================================================= */}
        <section className="about-vision-mission-editorial">
          <div className="vision-mission-split">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="vision-editorial-block"
            >
              <div className="block-header">
                <div className="block-icon-pill vision-icon">
                  <Compass size={20} />
                </div>
                <h3 className="block-title">Our Vision</h3>
              </div>
              <p className="block-body-text">
                {COMPANY_INFO.vision}
              </p>
            </motion.div>

            <div className="vertical-divider" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mission-editorial-block"
            >
              <div className="block-header">
                <div className="block-icon-pill mission-icon">
                  <Target size={20} />
                </div>
                <h3 className="block-title">Our Mission</h3>
              </div>
              <p className="block-body-text">
                {COMPANY_INFO.mission}
              </p>
            </motion.div>
          </div>
        </section>

        {/* =========================================================
            5. CLIENT TESTIMONIALS 
        ========================================================= */}
        <section className="about-testimonials-editorial">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-header-editorial"
          >
            <h2 className="section-title-large">What Our Clients Say</h2>
          </motion.div>

          <div className="testimonials-editorial-grid">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="testimonial-editorial-card"
              >
                <div className="stars-line">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>

                <p className="testimonial-text">
                  "{t.quote}"
                </p>

                <div className="testimonial-user-row">
                  {t.image ? (
                    <img
                      src={t.image}
                      alt={t.author}
                      className="user-avatar"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="user-avatar" aria-label={`${t.author} avatar`}>
                      {t.author.charAt(0)}
                    </div>
                  )}
                  <div className="user-info">
                    <div className="user-name">{t.author}</div>
                    <div className="user-role">{t.role}, {t.company}</div>
                  </div>
                </div>

                <div className="product-tag-pill">
                  {t.productUsed}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* =========================================================
            6. BOTTOM CALL TO ACTION BANNER
        ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="about-bottom-cta"
        >
          <div className="cta-left">
            <h3 className="cta-heading">Ready to Lower Energy Costs with Enchill Nigeria?</h3>
            <p className="cta-desc">
              Connect directly with our engineering team for technical feasibility, energy load sizing, and system quotes.
            </p>
          </div>

          <div className="cta-right">
            <Link
              href="/solutions"
              className="cta-btn-ghost"
            >
              <span>Explore Technologies</span>
            </Link>
            <Link
              href="/contact"
              className="cta-btn-solid"
            >
              <span>Make an Enquiry</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
