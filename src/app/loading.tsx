import React from 'react';
import { motion } from 'motion/react';

export default function Loading() {
  return (
    <div className="loading-screen-overlay">
      <div className="loading-center-content">
        {/* Ambient atmospheric glow */}
        <motion.div
          animate={{
            scale: [0.85, 1.25, 0.85],
            opacity: [0.35, 0.75, 0.35],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="loading-ambient-glow"
        />

        {/* Centered brand with gentle pulse */}
        <motion.div
          animate={{
            scale: [0.94, 1.08, 0.94],
            filter: [
              'contrast(95%) drop-shadow(0 4px 12px rgba(14, 165, 233, 0.15))',
              'contrast(130%) drop-shadow(0 12px 24px rgba(229, 35, 32, 0.25))',
              'contrast(95%) drop-shadow(0 4px 12px rgba(14, 165, 233, 0.15))',
            ],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="loading-brand-stage"
        >
          <div className="brand-lockup brand-lockup-xl">
            <img src="/images/logo.png" alt="Envac Energy Solutions" className="brand-logo-image" />
            <span className="brand-name">ENVAC ENERGY SOLUTIONS</span>
          </div>
        </motion.div>

        {/* Custom Progress bar */}
        <div className="loading-track-bar">
          <motion.div
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="loading-indicator-fill"
          />
        </div>
      </div>
    </div>
  );
}

