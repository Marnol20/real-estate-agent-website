import React, { useState, useEffect, useCallback } from 'react';
import { Expand, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/portfolioData';

const CATEGORIES = ['All', 'Exterior', 'Architecture', 'Interiors', 'Amenities', 'Environment'];

export default function PropertyGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="bg-ivory py-24 lg:py-32">
      <div className="luxury-container">
        {/* Header & Category Filters */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <span className="section-eyebrow">Visual Preview</span>
            <h2 className="mt-4 font-serif text-4xl font-medium text-charcoal sm:text-5xl">
              Property Gallery
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Click any image to view in full screen. All images shown are clearly labeled
              illustrative placeholders ready to be replaced with official Kalea Heights visuals.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-all duration-300 ${
                    isActive
                      ? 'bg-charcoal text-white'
                      : 'border border-charcoal/15 bg-white text-charcoal/75 hover:border-gold hover:text-charcoal'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modern Responsive Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4 md:auto-rows-[240px]">
          {filteredItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`Open ${item.title} in lightbox`}
              className={`group relative overflow-hidden bg-charcoal text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 ${
                activeCategory === 'All' ? item.spanClass : 'md:col-span-2 md:row-span-1'
              } min-h-[240px]`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

              <span className="placeholder-badge absolute left-4 top-4">
                Placeholder · {item.category}
              </span>

              <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center bg-charcoal/60 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-serif text-xl font-medium text-white">
                  {item.title}
                </p>
                <p className="mt-1 line-clamp-1 text-xs text-ivory/75">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-md sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden border border-white/10 bg-charcoal shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lightbox Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-xs text-ivory/80">
              <span className="uppercase tracking-[0.18em] text-gold">
                {activeItem.category} · {lightboxIndex + 1} / {filteredItems.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex h-8 w-8 items-center justify-center border border-white/15 text-white transition-colors hover:border-gold hover:text-gold"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative flex flex-1 items-center justify-center bg-black/40 overflow-hidden">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[68vh] w-full object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center border border-white/20 bg-charcoal/80 text-white backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center border border-white/20 bg-charcoal/80 text-white backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Lightbox Caption */}
            <div className="border-t border-white/10 px-6 py-4">
              <h3 className="font-serif text-2xl text-white">{activeItem.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-ivory/75">
                {activeItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
