import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG, SITE_IMAGES } from '../config/siteConfig';
import { ArtImage, OrnamentDivider } from './ui/BrandMarks';

const easeOutLuxury = [0.22, 1, 0.36, 1] as const;

interface AnimatedStatProps {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

const AnimatedStat: React.FC<AnimatedStatProps> = ({
  value,
  prefix = '',
  suffix = '',
  label,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }

    const duration = 1200;
    const startTime = performance.now();
    let frameId = 0;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value]);

  return (
    <div ref={ref} className="flex flex-col">
      <span className="font-serif text-3xl font-medium tracking-tight text-white tabular-nums sm:text-[34px]">
        {prefix}
        {displayValue}
        {suffix}
      </span>
      <span className="mt-1 text-xs tracking-wide text-white/55 sm:text-[13px]">
        {label}
      </span>
    </div>
  );
};

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0B0B0C] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle top spotlight */}
      <div
        aria-hidden="true"
        className="studio-spotlight pointer-events-none absolute inset-x-0 top-0 h-72"
      />

      <div className="relative mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Branded Atelier Still Life */}
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: easeOutLuxury }}
          className="lg:col-span-6"
        >
          <div className="group card-luxury-shadow relative aspect-[4/3] overflow-hidden rounded-[14px] border border-white/[0.14] bg-[#101011]">
            <ArtImage
              src={SITE_IMAGES.aboutKeepsake}
              alt={SITE_CONFIG.about.imageAlt}
              width={1200}
              height={900}
              className="h-full w-full"
              imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/45 via-transparent to-transparent"
            />
          </div>
        </motion.div>

        {/* Right Column: Editorial Narrative, Stats & CTA */}
        <motion.div
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: easeOutLuxury }}
          className="flex flex-col items-start lg:col-span-6"
        >
          <h2 className="font-serif text-4xl font-normal tracking-wide text-white sm:text-[46px]">
            {SITE_CONFIG.about.heading}
          </h2>

          <OrnamentDivider align="left" className="my-5" />

          <div className="space-y-4 text-[15.5px] leading-[1.75] text-white/75 sm:text-[16px]">
            {SITE_CONFIG.about.paragraphs.map((paragraph, index) => (
              <p key={index} className="max-w-[60ch]">
                {paragraph}
              </p>
            ))}
          </div>

          {/* 3 Animated Trust Metrics Separated by Thin Hairlines */}
          <div className="mt-8 grid w-full max-w-lg grid-cols-3 divide-x divide-white/[0.14] border-y border-white/[0.12] py-5">
            {SITE_CONFIG.about.stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={idx === 0 ? 'pr-4' : idx === 1 ? 'px-4' : 'pl-4'}
              >
                <AnimatedStat
                  value={stat.value}
                  prefix={'prefix' in stat ? stat.prefix : undefined}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              </div>
            ))}
          </div>

          {/* Secondary Outlined Pill Button */}
          <div className="mt-8 w-full sm:w-auto">
            <a
              href={SITE_CONFIG.about.ctaHref}
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-full border border-white/40 bg-transparent px-7 py-3 text-[15px] font-normal tracking-wide text-white transition-all duration-200 hover:border-white/80 hover:bg-white/[0.08] active:scale-[0.98] sm:w-auto"
            >
              <span>{SITE_CONFIG.about.ctaLabel}</span>
              <ArrowRight
                className="h-4 w-4 text-[#CFC6B8] transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.7}
              />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Hairline section divider */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.14]"
      />
    </section>
  );
};
