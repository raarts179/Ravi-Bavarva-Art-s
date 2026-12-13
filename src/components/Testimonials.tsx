import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { SITE_CONFIG, Testimonial } from '../config/siteConfig';
import { OrnamentDivider } from './ui/BrandMarks';

const easeOutLuxury = [0.22, 1, 0.36, 1] as const;

const TestimonialCard: React.FC<{ item: Testimonial }> = ({ item }) => (
  <article className="card-luxury-shadow flex h-full flex-col justify-between rounded-[14px] border border-white/[0.14] bg-[#101011] p-7 transition-colors duration-300 hover:border-white/[0.28]">
    <div>
      {/* 5 Soft Warm-Ivory Stars */}
      <div
        className="flex items-center gap-1 text-[#CFC6B8]"
        aria-label={`${item.rating} out of 5 stars`}
      >
        {Array.from({ length: item.rating }).map((_, i) => (
          <Star
            key={i}
            className="h-3.5 w-3.5 fill-[#CFC6B8]/85 text-[#CFC6B8]"
            strokeWidth={1.4}
          />
        ))}
      </div>

      <blockquote className="mt-5 font-serif text-[20px] italic leading-[1.6] text-white/90">
        “{item.quote}”
      </blockquote>
    </div>

    {/* Collector Attribution with Circular Monogram Initials */}
    <div className="mt-7 flex items-center gap-3.5 border-t border-white/[0.1] pt-5">
      <div
        aria-hidden="true"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/[0.03] font-serif text-sm tracking-wider text-[#CFC6B8]"
      >
        {item.initials}
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-white">{item.name}</p>
        <p className="truncate text-xs text-white/55">
          {item.role} · {item.location}
        </p>
      </div>
    </div>
  </article>
);

export const Testimonials: React.FC = () => {
  const items = SITE_CONFIG.testimonials.items;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // Auto-advance mobile carousel when not hovered or touched
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [paused, items.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const delta = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(delta) > 40) {
        if (delta > 0) handlePrev();
        else handleNext();
      }
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#050505] py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="studio-spotlight pointer-events-none absolute inset-x-0 top-0 h-72"
      />

      <div className="relative mx-auto max-w-[1260px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: easeOutLuxury }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-serif text-4xl font-normal tracking-wide text-white sm:text-[46px]">
            {SITE_CONFIG.testimonials.heading}
          </h2>
          <OrnamentDivider align="center" className="my-4" />
          <p className="mx-auto max-w-[56ch] text-[15px] leading-relaxed text-white/60 sm:text-[16px]">
            {SITE_CONFIG.testimonials.subtitle}
          </p>
        </motion.div>

        {/* Desktop & Tablet 3-Column Grid */}
        <div className="mt-12 hidden gap-6 md:grid md:grid-cols-3 lg:mt-14">
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.1,
                ease: easeOutLuxury,
              }}
            >
              <TestimonialCard item={item} />
            </motion.div>
          ))}
        </div>

        {/* Mobile Swipeable Auto-Playing Carousel */}
        <div
          className="mt-10 md:hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="relative min-h-[290px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={items[activeIndex].id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35, ease: easeOutLuxury }}
              >
                <TestimonialCard item={items[activeIndex]} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Mobile Carousel Controls */}
          <div className="mt-5 flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white/50 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial slides">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Show testimonial ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-7 bg-[#CFC6B8]'
                      : 'w-2 bg-white/25 hover:bg-white/45'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white/50 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>

      {/* Hairline section divider */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.14]"
      />
    </section>
  );
};
