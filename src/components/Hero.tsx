import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { assetUrl, SITE_CONFIG } from '../config/siteConfig';
import { ArtImage, OrnamentDivider } from './ui/BrandMarks';
import { HeroDustCanvas } from './ui/AmbientEffects';

const easeOutLuxury = [0.22, 1, 0.36, 1] as const;
const HERO_BACKGROUND_IMAGE = assetUrl(
  'assets/aistudio/Gemini_Generated_Image_hz6401hz6401hz64_8f5e960f.png',
);

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Cinematic vertical scroll parallax for background photo, foreground content, and scroll cue
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);
  const promptOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  // Tactile spring pointer parallax on desktop (compositor-only transforms, zero React re-renders)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 24, mass: 0.6 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx * -12);
    pointerY.set(ny * -8);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[92vh] w-full items-center overflow-hidden bg-[#050505] pt-24 pb-20 lg:min-h-[96vh] lg:py-0"
    >
      {/* Full-Bleed Atmospheric Studio Background Photo */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          style={{ y: imageY }}
          className="relative -top-[5%] h-[112%] w-full"
        >
          <ArtImage
            src={HERO_BACKGROUND_IMAGE}
            alt="Artist painting a traditional canvas on a wooden easel inside a dimly lit studio"
            loading="eager"
            width={1920}
            height={1080}
            className="h-full w-full"
            imgClassName="animate-ken-burns object-cover object-[65%_center] sm:object-center brightness-[0.82] contrast-[1.03]"
          />
        </motion.div>

        {/* Left-to-right readability scrim keeping hero typography crisp while showcasing the studio scene */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#050505]/92 via-[#050505]/68 via-50% to-[#050505]/25"
        />
        {/* Top & bottom dark vignettes for seamless header & section transitions */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent via-25% to-[#050505]/70"
        />
      </div>

      {/* Subtle Floating Dust Particles Canvas */}
      <HeroDustCanvas />

      {/* Main Content Container with Scroll & Pointer Depth Motion */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto grid w-full max-w-[1260px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:py-24"
      >
        {/* Left Editorial Text Stack (Center-Aligned) */}
        <motion.div
          style={{ x: smoothX, y: smoothY }}
          className="flex flex-col items-center text-center lg:col-span-6 lg:pr-6"
        >
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: easeOutLuxury }}
            className="font-serif text-lg tracking-[0.14em] text-white/80 sm:text-xl"
          >
            {SITE_CONFIG.hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.95, delay: 0.2, ease: easeOutLuxury }}
            className="mt-1 font-script font-normal leading-[1.02] text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.75)]"
            style={{ fontSize: 'clamp(62px, 8.8vw, 128px)' }}
          >
            Ravi Art&apos;s
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34, ease: easeOutLuxury }}
            className="mt-2 font-serif text-[22px] font-normal tracking-[0.04em] text-white/90 sm:text-[28px]"
          >
            Fine Charcoal Sketching &amp; Oil Painting &amp;
            <br />
            Rangoli
            <span className="mt-3 block max-w-[46ch] font-sans text-sm font-normal leading-relaxed tracking-[0.03em] text-white/75 sm:text-[15px]">
              Drawing, Painting, Art Craft Classes, Workshop, Camp &amp; Orders of all types of Paintings, Artwork.
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scaleX: 0.85 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.46, ease: easeOutLuxury }}
            className="my-5 w-full"
          >
            <OrnamentDivider align="center" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.56, ease: easeOutLuxury }}
            className="max-w-[36ch] font-serif text-[22px] italic leading-relaxed tracking-[0.08em] text-[#CFC6B8] sm:text-[26px]"
          >
            LET&apos;S FLY ARTISTIC
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.68, ease: easeOutLuxury }}
            className="mt-9 w-full sm:w-auto"
          >
            <a
              href={SITE_CONFIG.hero.primaryCtaHref}
              className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full bg-white px-8 py-3.5 text-[15px] font-medium tracking-wide text-[#050505] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(255,255,255,0.22)] active:scale-[0.98] sm:w-auto"
            >
              <span>{SITE_CONFIG.hero.primaryCta}</span>
              <motion.span
                aria-hidden="true"
                animate={{ x: [0, 4, 0] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  repeatDelay: 0.8,
                }}
                className="inline-flex items-center"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
              </motion.span>
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Animated Scroll Motion Prompt */}
      <motion.a
        href="#gallery"
        style={{ opacity: promptOpacity }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.0, ease: easeOutLuxury }}
        aria-label="Scroll down to explore gallery"
        className="group absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 transition-colors hover:text-white sm:flex"
      >
        <span className="text-[11px] font-normal tracking-[0.22em] text-[#CFC6B8]/80 transition-colors group-hover:text-white">
          Scroll to Explore
        </span>
        <span className="relative h-8 w-px overflow-hidden bg-white/20">
          <motion.span
            aria-hidden="true"
            animate={{ y: ['-100%', '200%'] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-[#CFC6B8] to-white"
          />
        </span>
        <motion.span
          aria-hidden="true"
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-3.5 w-3.5 text-[#CFC6B8]/75" strokeWidth={1.6} />
        </motion.span>
      </motion.a>

      {/* Hairline bottom divider into Gallery */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.14]"
      />
    </section>
  );
};
