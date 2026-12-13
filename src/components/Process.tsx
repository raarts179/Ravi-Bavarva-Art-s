import React from 'react';
import { motion } from 'motion/react';
import { SITE_CONFIG } from '../config/siteConfig';
import { OrnamentDivider } from './ui/BrandMarks';

const easeOutLuxury = [0.22, 1, 0.36, 1] as const;

export const Process: React.FC = () => {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#0B0B0C] py-16 sm:py-20 lg:py-24"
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
            {SITE_CONFIG.process.heading}
          </h2>
          <OrnamentDivider align="center" className="my-4" />
          <p className="mx-auto max-w-[54ch] text-[15px] leading-relaxed text-white/60 sm:text-[16px]">
            {SITE_CONFIG.process.subtitle}
          </p>
        </motion.div>

        {/* 4 Numbered Steps Connected by a Thin Dotted Line on Desktop */}
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-9 hidden border-t border-dashed border-white/25 lg:block"
          />

          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {SITE_CONFIG.process.steps.map((step, idx) => (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.1,
                  ease: easeOutLuxury,
                }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Circular Serif Step Numeral */}
                <div className="relative z-10 flex h-[72px] w-[72px] items-center justify-center rounded-full border border-white/25 bg-[#0B0B0C] shadow-[0_0_30px_rgba(0,0,0,0.9)]">
                  <span className="font-serif text-3xl font-normal tracking-wider text-[#CFC6B8] tabular-nums">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-[24px] font-normal tracking-wide text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-[30ch] text-[14.5px] leading-[1.7] text-white/65">
                  {step.description}
                </p>
              </motion.li>
            ))}
          </ol>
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
