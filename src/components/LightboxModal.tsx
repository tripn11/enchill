'use client';

import React, { useEffect } from 'react';
import { GalleryItem } from '../types';
import {
  FaXmark as X,
  FaChevronLeft as ChevronLeft,
  FaChevronRight as ChevronRight,
  FaShieldHalved as ShieldCheck
} from 'react-icons/fa6';

interface LightboxModalProps {
  item: GalleryItem;
  isOpen: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalItems: number;
  allItems?: GalleryItem[];
  onSelectIndex?: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  item,
  isOpen,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalItems,
  allItems = [],
  onSelectIndex
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen) return null;

  return (
    <div className="lightbox-backdrop" role="dialog" aria-modal="true">
      {/* Header bar */}
      <div className="lightbox-header">
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div className="lightbox-badge">
            <ShieldCheck size={14} />
            <span>ENCHILL NIGERIA FIELD DEPLOYMENT</span>
          </div>
          <span className="lightbox-counter">
            {currentIndex + 1} of {totalItems}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="lightbox-close-btn"
          aria-label="Close Lightbox"
        >
          <X size={20} />
        </button>
      </div>

      {/* Center Stage & Image showcase */}
      <div className="lightbox-content-stage">
        {/* Prev Button */}
        <button
          type="button"
          onClick={onPrev}
          className="lightbox-nav-btn btn-prev"
          aria-label="Previous image"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Next Button */}
        <button
          type="button"
          onClick={onNext}
          className="lightbox-nav-btn btn-next"
          aria-label="Next image"
        >
          <ChevronRight size={24} />
        </button>

        {/* Modal Showcase Card */}
        <div className="lightbox-showcase-card">
          <div className="lightbox-img-frame">
            <img
              src={item.imageUrl}
              alt={item.title}
              referrerPolicy="no-referrer"
            />
          </div>

          {item.description && (
            <div className="lightbox-caption-bar">
              <p className="lightbox-caption-text">
                {item.description}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Thumbnail Strip */}
      {allItems.length > 0 && (
        <div className="lightbox-thumb-strip">
          <div className="thumb-track">
            {allItems.map((thumbItem, idx) => (
              <button
                key={thumbItem.id}
                type="button"
                onClick={() => onSelectIndex && onSelectIndex(idx)}
                className={`thumb-btn ${idx === currentIndex ? 'active' : ''}`}
              >
                <img src={thumbItem.imageUrl} alt={thumbItem.title} referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
