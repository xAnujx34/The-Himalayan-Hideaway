import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}) => {
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length, onClose, onSelectIndex]);

  if (activeIndex === null) return null;

  const currentItem = items[activeIndex];
  const handlePrev = () => onSelectIndex((activeIndex - 1 + items.length) % items.length);
  const handleNext = () => onSelectIndex((activeIndex + 1) % items.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-caption"
      className="fixed inset-0 z-50 bg-charcoal/95 text-warm-ivory flex flex-col justify-between p-4 sm:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        if (delta > 50) handlePrev();
        if (delta < -50) handleNext();
        touchStartX.current = null;
      }}
    >
      <div className="flex items-center justify-between">
        <span className="font-label text-xs font-semibold uppercase tracking-widest text-warm-sand tabular-nums">
          {activeIndex + 1} / {items.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="w-11 h-11 rounded-full border border-warm-ivory/30 flex items-center justify-center hover:bg-warm-ivory/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center gap-3 sm:gap-6 my-4 min-h-0">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous image"
          className="w-11 h-11 rounded-full border border-warm-ivory/30 flex items-center justify-center hover:bg-warm-ivory/10 transition-colors shrink-0 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <figure className="max-w-4xl w-full flex flex-col items-center gap-4">
          <ResilientImage
            asset={currentItem.asset}
            alt={currentItem.alt}
            sizes="(max-width: 1024px) 92vw, 896px"
            loading="eager"
            decoding="sync"
            fallbackTitle={currentItem.label}
            className="max-h-[70vh] w-auto max-w-full object-contain rounded-sm border border-warm-ivory/20"
          />
          <figcaption
            id="lightbox-caption"
            className="font-headline text-xl sm:text-2xl font-semibold text-warm-ivory text-center"
          >
            {currentItem.caption}
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next image"
          className="w-11 h-11 rounded-full border border-warm-ivory/30 flex items-center justify-center hover:bg-warm-ivory/10 transition-colors shrink-0 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <div className="text-center text-xs text-warm-sand/70">
        Use arrow keys or swipe to browse · Press Esc to close
      </div>
    </div>
  );
};

export default GalleryLightbox;
