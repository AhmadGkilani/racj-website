'use client';

import { useState, useEffect, useCallback } from 'react';

const IMAGES = [
  { src: 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=800', alt: 'Swimming Pool',    aspect: 'aspect-[4/5]'  },
  { src: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800', alt: 'Fitness Centre',   aspect: 'aspect-[4/3]'  },
  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', alt: 'Restaurant',       aspect: 'aspect-[3/4]'  },
  { src: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800', alt: 'Club Exterior',    aspect: 'aspect-[16/9]' },
  { src: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800', alt: 'Tennis Court',     aspect: 'aspect-[4/5]'  },
  { src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', alt: 'Pool Terrace',    aspect: 'aspect-square' },
  { src: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=800', alt: 'Fine Dining',     aspect: 'aspect-[3/4]'  },
  { src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800', alt: 'Fitness Training', aspect: 'aspect-[4/3]'  },
  { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800', alt: 'Cuisine',          aspect: 'aspect-square' },
];

export default function GallerySection() {
  const [lightbox, setLightbox] = useState(null);

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const prev = useCallback((e) => {
    e.stopPropagation();
    setLightbox((i) => (i - 1 + IMAGES.length) % IMAGES.length);
  }, []);
  const next = useCallback((e) => {
    e.stopPropagation();
    setLightbox((i) => (i + 1) % IMAGES.length);
  }, []);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft')  setLightbox((i) => (i - 1 + IMAGES.length) % IMAGES.length);
      if (e.key === 'ArrowRight') setLightbox((i) => (i + 1) % IMAGES.length);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox, closeLightbox]);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* ── Header ──────────────────────────────────────────────────────── */}
        <div className="text-center mb-14">
          <p className="text-racj-red text-[11px] tracking-[0.35em] uppercase mb-4">Photo Gallery</p>
          <h2 className="font-heading text-4xl md:text-5xl text-racj-navy font-bold">Life at RACJ</h2>
          <div className="flex items-center justify-center gap-3 mt-6 mb-5">
            <div className="h-px w-14 bg-racj-red/30" />
            <div className="w-1.5 h-1.5 bg-racj-red rotate-45" />
            <div className="h-px w-14 bg-racj-red/30" />
          </div>
          <p className="text-racj-navy/55 text-base">
            From the pool to the track, discover what awaits you
          </p>
        </div>

        {/* ── Masonry Grid ────────────────────────────────────────────────── */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
          {IMAGES.map((img, i) => (
            <div
              key={i}
              className="break-inside-avoid mb-4 group cursor-pointer"
              onClick={() => setLightbox(i)}
            >
              <div className={`${img.aspect} relative overflow-hidden`}>
                <img
                  src={img.src}
                  alt={img.alt}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Red tint overlay */}
                <div className="absolute inset-0 bg-racj-red/0 group-hover:bg-racj-red/25 transition-colors duration-300" />
                {/* Label */}
                <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-[10px] tracking-[0.2em] uppercase font-semibold bg-black/40 backdrop-blur-sm px-3 py-1.5">
                    {img.alt}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── CTA ─────────────────────────────────────────────────────────── */}
        <div className="text-center mt-14">
          <a
            href="/the-club"
            className="inline-flex items-center gap-3 px-8 py-3.5 border border-racj-red text-racj-red text-[12px] tracking-[0.2em] uppercase hover:bg-racj-red hover:text-white transition-all duration-200"
          >
            Explore The Club
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </div>

      {/* ── Lightbox ──────────────────────────────────────────────────────── */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close */}
          <button
            className="absolute top-5 right-6 text-white/60 hover:text-white transition-colors z-10"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Counter */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 text-white/40 text-[11px] tracking-[0.25em]">
            {lightbox + 1} / {IMAGES.length}
          </div>

          {/* Prev */}
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-3 z-10"
            onClick={prev}
            aria-label="Previous image"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Next */}
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-3 z-10"
            onClick={next}
            aria-label="Next image"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* Image */}
          <div
            className="px-16 max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={IMAGES[lightbox].src.replace('w=800', 'w=1600')}
              alt={IMAGES[lightbox].alt}
              className="max-h-[82vh] max-w-full object-contain"
            />
            <p className="text-white/35 text-[10px] tracking-[0.3em] uppercase mt-4">
              {IMAGES[lightbox].alt}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
