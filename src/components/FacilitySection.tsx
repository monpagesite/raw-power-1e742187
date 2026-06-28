import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const FacilitySection: React.FC = () => {
  const { facility } = siteContent;
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'unset';
  };

  const nextImage = () => {
    setLightboxIndex((prev) => (prev + 1) % facility.gallery.length);
  };

  const prevImage = () => {
    setLightboxIndex((prev) => (prev - 1 + facility.gallery.length) % facility.gallery.length);
  };

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  return (
    <>
      <section id="facility" className="relative bg-Background py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
          {/* Heading */}
          <div className="text-center mb-16" data-reveal>
            <h2 className="font-heading text-5xl md:text-6xl text-Text mb-4 uppercase tracking-tight">
              {facility.heading}
            </h2>
            <p className="font-body text-xl text-Text-muted">
              {facility.subheading}
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12" data-reveal>
            {facility.gallery.map((image, index) => (
              <button
                key={index}
                onClick={() => openLightbox(index)}
                className="relative aspect-square overflow-hidden border-2 border-Border hover:border-Primary transition-all duration-300 group cursor-pointer"
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-Background/0 group-hover:bg-Background/20 transition-colors duration-300" />
              </button>
            ))}
          </div>

          {/* Features List */}
          <div className="border-2 border-Border bg-Surface p-8 md:p-12" data-reveal>
            <h3 className="font-heading text-3xl text-Text uppercase mb-8 text-center tracking-tight">
              WHAT'S INSIDE
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {facility.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 font-body text-base text-Text-muted"
                >
                  <div className="w-1.5 h-1.5 bg-Primary flex-shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-[70] bg-Background/98 flex items-center justify-center">
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-Text hover:text-Primary transition-colors z-10"
            aria-label="Close lightbox"
          >
            <X size={32} strokeWidth={2} />
          </button>

          {/* Previous Button */}
          <button
            onClick={prevImage}
            className="absolute left-6 text-Text hover:text-Primary transition-colors z-10"
            aria-label="Previous image"
          >
            <ChevronLeft size={48} strokeWidth={2} />
          </button>

          {/* Next Button */}
          <button
            onClick={nextImage}
            className="absolute right-6 text-Text hover:text-Primary transition-colors z-10"
            aria-label="Next image"
          >
            <ChevronRight size={48} strokeWidth={2} />
          </button>

          {/* Image */}
          <div className="max-w-6xl max-h-[85vh] px-20">
            <img
              src={facility.gallery[lightboxIndex].url}
              alt={facility.gallery[lightboxIndex].alt}
              className="w-full h-full object-contain"
            />
            <p className="text-center mt-4 font-body text-sm text-Text-muted">
              {facility.gallery[lightboxIndex].alt}
            </p>
          </div>

          {/* Counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-body text-sm text-Text-muted">
            {lightboxIndex + 1} / {facility.gallery.length}
          </div>
        </div>
      )}
    </>
  );
};
