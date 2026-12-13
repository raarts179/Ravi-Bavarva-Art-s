import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ArtImage, OrnamentDivider } from './ui/BrandMarks';

const easeOutLuxury = [0.22, 1, 0.36, 1] as const;

interface CreationsProps {
  onSelectService: (serviceId: string) => void;
}

export const Creations: React.FC<CreationsProps> = ({ onSelectService }) => {
  return (
    <section
      id="creations"
      className="relative overflow-hidden bg-[#050505] py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="studio-spotlight pointer-events-none absolute inset-x-0 top-0 h-80"
      />

      <div className="relative mx-auto max-w-[1260px] px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: easeOutLuxury }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-serif text-4xl font-normal tracking-wide text-white sm:text-[48px]">
            {SITE_CONFIG.creations.heading}
          </h2>
          <OrnamentDivider align="center" className="my-4" />
          <p className="mx-auto max-w-[56ch] text-[15px] leading-relaxed text-white/60 sm:text-[16px]">
            {SITE_CONFIG.creations.subtitle}
          </p>
        </motion.div>

        {/* 5-Column Desktop / 3-Col Tablet / 2-Col Mobile Square Card Grid */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:mt-14 lg:grid-cols-5">
          {SITE_CONFIG.creations.items.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onSelectService(item.id)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: easeOutLuxury,
              }}
              className="group flex flex-col text-center focus-visible:outline-none"
            >
              {/* Square Framed Artwork Card */}
              <div className="relative aspect-square w-full overflow-hidden rounded-[14px] border border-white/[0.14] bg-[#101011] transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:border-white/[0.34] group-hover:shadow-[0_18px_50px_rgba(0,0,0,0.75),0_0_24px_rgba(255,255,255,0.08)]">
                <ArtImage
                  src={item.image}
                  alt={item.alt}
                  width={600}
                  height={600}
                  fallbackTitle={item.title}
                  className="h-full w-full"
                  imgClassName={`transition-transform duration-700 ease-out group-hover:scale-105 ${
                    item.imagePosition || 'object-center'
                  }`}
                />

                {/* Bottom dark atmospheric fade */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-[#050505]/15 to-transparent transition-opacity duration-300 group-hover:from-[#050505]/88"
                />

                {/* Hover Action Pill Overlay */}
                <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center opacity-0 translate-y-2 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-[#050505]/80 px-3.5 py-1.5 text-xs font-medium tracking-wide text-white backdrop-blur-sm">
                    <span>Inquire</span>
                    <ArrowRight className="h-3 w-3 text-[#CFC6B8]" strokeWidth={1.8} />
                  </span>
                </div>
              </div>

              {/* Clean Centered Label */}
              <h3 className="mt-4 font-serif text-[20px] font-normal tracking-wide text-white transition-colors group-hover:text-[#CFC6B8] sm:text-[21px]">
                {item.title}
              </h3>
            </motion.button>
          ))}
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
