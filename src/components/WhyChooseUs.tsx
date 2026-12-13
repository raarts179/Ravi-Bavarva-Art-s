import React from 'react';
import { motion } from 'motion/react';
import { Clock, Feather, Gem, Heart } from 'lucide-react';
import { SITE_CONFIG, ValuePillar } from '../config/siteConfig';
import { OrnamentDivider } from './ui/BrandMarks';

const easeOutLuxury = [0.22, 1, 0.36, 1] as const;

const iconMap: Record<ValuePillar['icon'], React.FC<{ className?: string; strokeWidth?: number }>> = {
  feather: Feather,
  gem: Gem,
  clock: Clock,
  heart: Heart,
};

export const WhyChooseUs: React.FC = () => {
  return (
    <section
      id="craft"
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
            {SITE_CONFIG.whyChooseUs.heading}
          </h2>
          <OrnamentDivider align="center" className="my-4" />
          <p className="mx-auto max-w-[54ch] text-[15px] leading-relaxed text-white/60 sm:text-[16px]">
            {SITE_CONFIG.whyChooseUs.subtitle}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {SITE_CONFIG.whyChooseUs.pillars.map((pillar, idx) => {
            const Icon = iconMap[pillar.icon];
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: easeOutLuxury,
                }}
                className="group card-luxury-shadow flex flex-col items-center rounded-[14px] border border-white/[0.14] bg-[#101011] px-6 py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.32]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/[0.03] text-[#CFC6B8] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#CFC6B8]/50">
                  <Icon className="h-5 w-5" strokeWidth={1.35} />
                </div>
                <h3 className="mt-5 font-serif text-[23px] font-normal tracking-wide text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.7] text-white/65">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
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
