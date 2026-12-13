import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, SITE_CONFIG, SITE_IMAGES } from '../config/siteConfig';
import { OrnamentDivider } from './ui/BrandMarks';

const easeOutLuxury = [0.22, 1, 0.36, 1] as const;

export const CtaBanner: React.FC = () => {
  const bannerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section
      ref={bannerRef}
      aria-label="Commission Call to Action"
      className="relative overflow-hidden bg-[#050505] py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle low-opacity atmospheric canvas texture with gentle scroll parallax */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgY }}
        className="pointer-events-none absolute -inset-y-12 inset-x-0"
      >
        <img
          src={SITE_IMAGES.nocturneCanvas}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-[0.14] grayscale contrast-125"
        />
      </motion.div>

      {/* Dark radial vignette blending seamlessly into #050505 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 70% at 50% 50%, rgba(5,5,5,0.52) 0%, #050505 88%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.75, ease: easeOutLuxury }}
        className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8"
      >
        <h2 className="font-serif text-4xl font-normal leading-tight tracking-wide text-white sm:text-[50px]">
          {SITE_CONFIG.ctaBanner.heading}
        </h2>

        <OrnamentDivider align="center" className="my-5" />

        <p className="mx-auto max-w-[54ch] text-[15.5px] leading-[1.75] text-white/75 sm:text-[17px]">
          {SITE_CONFIG.ctaBanner.description}
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full border border-white/40 bg-transparent px-8 py-3.5 text-[15px] font-normal tracking-wide text-white transition-all duration-200 hover:border-white/80 hover:bg-white/[0.08] active:scale-[0.98] sm:w-auto"
          >
            <MessageCircle className="h-4 w-4 text-[#CFC6B8]" strokeWidth={1.6} />
            <span>{SITE_CONFIG.ctaBanner.secondaryCta}</span>
          </a>
        </div>
      </motion.div>

      {/* Hairline section divider */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.14]"
      />
    </section>
  );
};
