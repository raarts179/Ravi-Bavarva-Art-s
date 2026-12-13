import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from 'lucide-react';
import { GalleryWork, SITE_CONFIG } from '../config/siteConfig';
import { ArtImage, OrnamentDivider } from './ui/BrandMarks';

const easeOutLuxury = [0.22, 1, 0.36, 1] as const;

interface GalleryProps {
  onCommissionSimilar: (serviceId: string) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ onCommissionSimilar }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Works');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const categoryOrder = SITE_CONFIG.gallery.categories as readonly string[];

  const filteredWorks: GalleryWork[] =
    selectedCategory === 'All Works'
      ? [...SITE_CONFIG.gallery.works].sort(
          (a, b) =>
            categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category),
        )
      : SITE_CONFIG.gallery.works.filter((w) => w.category === selectedCategory);

  const activeWork =
    lightboxIndex !== null && filteredWorks[lightboxIndex]
      ? filteredWorks[lightboxIndex]
      : null;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredWorks.length) % filteredWorks.length;
    });
  }, [filteredWorks.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredWorks.length;
    });
  }, [filteredWorks.length]);

  // Keyboard navigation & body scroll lock when Lightbox is open
  useEffect(() => {
    if (lightboxIndex === null) return;

    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta > 0) showPrev();
      else showNext();
    }
    touchStartX.current = null;
  };


  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#0B0B0C] py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="studio-spotlight pointer-events-none absolute inset-x-0 top-0 h-80"
      />

      <div className="relative mx-auto max-w-[1260px] px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: easeOutLuxury }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-serif text-4xl font-normal tracking-wide text-white sm:text-[48px]">
            {SITE_CONFIG.gallery.heading}
          </h2>
          <OrnamentDivider align="center" className="my-4" />
        </motion.div>

        {/* Functional Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter gallery by medium"
          className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:mt-10"
        >
          {SITE_CONFIG.gallery.categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`min-h-[40px] rounded-full px-5 py-2 text-xs font-medium tracking-wide whitespace-nowrap transition-all duration-200 sm:text-[13px] ${
                  active
                    ? 'border border-[#CFC6B8]/70 bg-white/[0.1] text-white'
                    : 'border border-white/[0.12] bg-transparent text-white/60 hover:border-white/30 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Curated Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredWorks.map((work, index) => (
            <motion.button
              key={work.id}
              id={`card-${work.id}`}
              type="button"
              layout
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: (index % 3) * 0.08,
                ease: easeOutLuxury,
              }}
              onClick={() => setLightboxIndex(index)}
              aria-label={`View ${work.title} in fullscreen gallery`}
              className="group card-luxury-shadow relative aspect-[4/4] overflow-hidden rounded-[14px] border border-white/[0.14] bg-[#101011] text-left transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.34]"
            >
              <ArtImage
                src={work.image}
                alt={work.alt}
                width={800}
                height={800}
                fallbackTitle={work.title}
                className="h-full w-full"
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Always-subtle bottom gradient intensifying smoothly on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#050505]/25 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
              />

              {/* Top-Right Expand Affordance */}
              <div className="pointer-events-none absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#050505]/65 text-white/80 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                <Expand className="h-4 w-4" strokeWidth={1.6} />
              </div>

              {/* Bottom Title & Unboxed Editorial Metadata */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <h3 className="font-serif text-[23px] font-normal leading-snug text-white transition-colors group-hover:text-[#CFC6B8]">
                  {work.title}
                </h3>
                <p className="mt-1 text-xs tracking-wide text-white/65">
                  {work.category} · {work.dimensions} · {work.year}
                </p>
              </div>
            </motion.button>
          ))}

        </div>
      </div>

      {/* Fullscreen Accessible Lightbox Modal */}
      <AnimatePresence>
        {activeWork && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Artwork preview: ${activeWork.title}`}
            onClick={closeLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#050505]/94 p-4 backdrop-blur-xl sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#0B0B0C]/80 text-white transition-colors hover:border-white/70 hover:bg-white/10 sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>

            {/* Prev / Next Navigation Buttons */}
            {filteredWorks.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrev();
                  }}
                  aria-label="Previous artwork"
                  className="absolute left-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#0B0B0C]/80 text-white transition-colors hover:border-white/70 hover:bg-white/10 sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showNext();
                  }}
                  aria-label="Next artwork"
                  className="absolute right-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#0B0B0C]/80 text-white transition-colors hover:border-white/70 hover:bg-white/10 sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
                </button>
              </>
            )}

            {/* Modal Body */}
            <motion.div
              key={activeWork.id}
              id={`lightbox-${activeWork.id}`}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: easeOutLuxury }}
              onClick={(e) => e.stopPropagation()}
              className="grid max-h-[90vh] w-full max-w-5xl grid-cols-1 overflow-y-auto rounded-[16px] border border-white/[0.16] bg-[#0B0B0C] shadow-[0_30px_90px_rgba(0,0,0,0.85)] lg:grid-cols-12 lg:overflow-hidden"
            >
              {/* Artwork Canvas */}
              <div className="relative aspect-square w-full bg-[#050505] lg:col-span-7 lg:aspect-auto lg:min-h-[480px]">
                <ArtImage
                  src={activeWork.image}
                  alt={activeWork.alt}
                  loading="eager"
                  fallbackTitle={activeWork.title}
                  className="h-full w-full"
                  imgClassName="object-cover"
                />
              </div>

              {/* Artwork Details & Direct Inquiry CTA */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div>
                  <p className="text-xs tracking-[0.14em] text-[#CFC6B8]/80">
                    {lightboxIndex + 1} / {filteredWorks.length} · {activeWork.category}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-normal leading-tight text-white">
                    {activeWork.title}
                  </h3>
                  <OrnamentDivider align="left" className="my-4" />
                  <p className="text-[15px] leading-relaxed text-white/75">
                    {activeWork.description}
                  </p>

                  <dl className="mt-6 space-y-3 border-t border-white/[0.12] pt-5 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-white/50">Medium</dt>
                      <dd className="text-right text-white/90">{activeWork.medium}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-white/50">Dimensions</dt>
                      <dd className="text-right text-white/90 tabular-nums">
                        {activeWork.dimensions}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-white/50">Completed</dt>
                      <dd className="text-right text-white/90 tabular-nums">
                        {activeWork.year}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const targetService = activeWork.serviceId;
                      closeLightbox();
                      onCommissionSimilar(targetService);
                    }}
                    className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-medium text-[#050505] transition-all hover:shadow-[0_0_24px_rgba(255,255,255,0.2)] active:scale-[0.98]"
                  >
                    <span>Commission a Similar Piece</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.8}
                    />
                  </button>


                  <p className="text-center text-xs text-white/45">
                    Use arrow keys or swipe to browse · Press Esc to close
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hairline section divider */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.14]"
      />
    </section>
  );
};
