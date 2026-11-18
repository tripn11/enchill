'use client';

import React from 'react';
import { SnowCanvas } from '../components/SnowCanvas';
import { FaArrowRight as ArrowRight, FaMessage as MessageSquare } from 'react-icons/fa6';
import { motion } from 'motion/react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="home-wrapper">
      {/* EXCLUSIVE SNOWY HERO SECTION WITH WHITISH WINTER AESTHETIC & FALLING SNOW ANIMATION */}
      <section className="hero-section">
        {/* Dynamic Multi-Layered Falling Snow Canvas Background */}
        <SnowCanvas className="hero-snow-canvas" />

        {/* Crisp Winter Radial Gradient Light Overlays */}
        <div className="hero-overlay-radial" />
        <div className="hero-overlay-frost" />

        {/* Ambient Floating Winter Frost Orbs */}
        <div className="hero-frost-orb hero-frost-orb-1" />
        <div className="hero-frost-orb hero-frost-orb-2" />

        <div className="hero-container">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="hero-content"
          >
            {/* Animated Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="hero-headline"
            >
              Pioneering Local Innovations in{' '}
              <span className="gradient-text">
                Thermal & Clean Energy
              </span>
            </motion.h1>

            {/* Subtext with High Readability */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="hero-subtext"
            >
              Reducing Energy Consumption. Lowering Costs. Building a Sustainable Future.
            </motion.p>

            {/* Primary Action Buttons using Link */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="hero-actions"
            >
              <Link
                href="/solutions"
                className="btn-primary"
              >
                <span>View Technologies</span>
                <ArrowRight size={19} className="btn-icon-arrow" />
              </Link>

              <Link
                href="/contact"
                className="btn-secondary"
              >
                <MessageSquare size={18} className="btn-icon-msg" />
                <span>Make an Enquiry</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
