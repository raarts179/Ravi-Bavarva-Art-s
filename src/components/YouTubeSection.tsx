import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Play, X, Youtube } from 'lucide-react';
import { assetUrl, SITE_CONFIG, YouTubeReel } from '../config/siteConfig';
import { ArtImage, OrnamentDivider } from './ui/BrandMarks';

const easeOutLuxury = [0.22, 1, 0.36, 1] as const;
const CHANNEL_LOGO_SRC = assetUrl('assets/aistudio/IMG_2354_9886e239.png');

export const YouTubeSection: React.FC = () => {
  const [activeReel, setActiveReel] = useState<YouTubeReel | null>(null);
  const { youtube } = SITE_CONFIG;

  useEffect(() => {
    if (!activeReel) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveReel(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeReel]);

  return (
    <section
      id="youtube"
      aria-label="YouTube Studio Showcase"
      className="relative scroll-mt-[84px] overflow-hidden bg-[#050505] py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="studio-spotlight pointer-events-none absolute inset-x-0 top-0 h-72"
      />

      <div className="relative mx-auto max-w-[1260px] px-5 sm:px-8">
        {/* Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: easeOutLuxury }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-serif text-4xl font-normal tracking-wide text-white [text-wrap:balance] sm:text-[48px]">
            {youtube.heading}
          </h2>
          <OrnamentDivider align="center" className="my-4" />
          <p className="mx-auto max-w-[54ch] text-sm leading-relaxed text-white/65 sm:text-[15.5px]">
            {youtube.subtitle}
          </p>
        </motion.div>

        {/* Split Bento Showcase: Channel Spotlight + Curated Video Reels */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:mt-12 lg:grid-cols-12">
          {/* Left Column: Official Channel Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: easeOutLuxury }}
            className="flex flex-col justify-between rounded-[16px] border border-white/[0.14] bg-[#0B0B0C] p-7 sm:p-9 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-3.5">
                <img
                  src={CHANNEL_LOGO_SRC}
                  alt="Ravi Bavarva Art's YouTube channel mark"
                  width={56}
                  height={56}
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 shrink-0 object-contain mix-blend-screen"
                />
                <div className="min-w-0">
                  <p className="truncate font-serif text-2xl font-normal leading-tight text-white">
                    {youtube.channelName}
                  </p>
                  <p className="mt-0.5 text-xs tracking-[0.06em] text-[#CFC6B8]/85">
                    YouTube · {youtube.handle}
                  </p>
                </div>
              </div>

              <div className="my-6 h-px w-full bg-white/[0.1]" />

              <p className="text-[15px] leading-[1.75] text-white/75">
                {youtube.description}
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-white/60">
                {youtube.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 shrink-0 rounded-full bg-[#CFC6B8]/70"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={youtube.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-medium tracking-wide text-[#050505] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(255,255,255,0.2)] active:scale-[0.98]"
              >
                <Youtube className="h-4 w-4" strokeWidth={1.9} />
                <span>Subscribe on YouTube</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.8}
                />
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={youtube.videosUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-white/25 bg-transparent px-4 py-2.5 text-xs font-medium tracking-wide text-white/85 whitespace-nowrap transition-colors hover:border-[#CFC6B8]/70 hover:bg-white/[0.06] hover:text-white"
                >
                  <span>All Videos</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#CFC6B8]" strokeWidth={1.6} />
                </a>
                <a
                  href={youtube.shortsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-white/25 bg-transparent px-4 py-2.5 text-xs font-medium tracking-wide text-white/85 whitespace-nowrap transition-colors hover:border-[#CFC6B8]/70 hover:bg-white/[0.06] hover:text-white"
                >
                  <span>YouTube Shorts</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#CFC6B8]" strokeWidth={1.6} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Curated Bento Video Reels */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {youtube.reels.map((reel, idx) => {
              const isFeatured = idx === 0;
              const cardClasses = `group card-luxury-shadow relative overflow-hidden rounded-[16px] border border-white/[0.14] bg-[#101011] text-left transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.34] ${
                isFeatured
                  ? 'aspect-[16/10] sm:col-span-2 sm:aspect-[16/9]'
                  : 'aspect-[16/10]'
              }`;

              const cardInner = (
                <>
                  <ArtImage
                    src={reel.thumbnail}
                    alt={reel.alt}
                    width={960}
                    height={540}
                    fallbackTitle={reel.title}
                    className="h-full w-full"
                    imgClassName="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/92 via-[#050505]/35 to-[#050505]/20 transition-opacity duration-300 group-hover:opacity-95"
                  />

                  {/* Centered Play Affordance */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/45 bg-[#050505]/65 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#CFC6B8] group-hover:bg-white group-hover:text-[#050505]">
                      <Play className="ml-0.5 h-5 w-5 fill-current" strokeWidth={1.5} />
                    </span>
                  </div>

                  {/* Bottom Unboxed Editorial Metadata */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <h3
                      className={`font-serif font-normal leading-snug text-white transition-colors group-hover:text-[#CFC6B8] ${
                        isFeatured ? 'text-2xl sm:text-[28px]' : 'text-xl sm:text-[22px]'
                      }`}
                    >
                      {reel.title}
                    </h3>
                    <p className="mt-1 text-xs tracking-wide text-white/65">
                      {reel.format} · {reel.medium} · Watch on YouTube
                    </p>
                  </div>
                </>
              );

              if (reel.videoId) {
                return (
                  <motion.button
                    key={reel.id}
                    id={`reel-${reel.id}`}
                    type="button"
                    onClick={() => setActiveReel(reel)}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: idx * 0.08, ease: easeOutLuxury }}
                    aria-label={`Play ${reel.title}`}
                    className={cardClasses}
                  >
                    {cardInner}
                  </motion.button>
                );
              }

              return (
                <motion.a
                  key={reel.id}
                  id={`reel-${reel.id}`}
                  href={reel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: easeOutLuxury }}
                  aria-label={`${reel.title} — Open on YouTube`}
                  className={`block ${cardClasses}`}
                >
                  {cardInner}
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Embedded Video Player Lightbox when a specific YouTube Video ID is configured */}
      <AnimatePresence>
        {activeReel?.videoId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`YouTube video: ${activeReel.title}`}
            onClick={() => setActiveReel(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#050505]/92 p-4 backdrop-blur-xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActiveReel(null)}
              aria-label="Close video player"
              className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#0B0B0C]/80 text-white transition-colors hover:border-white/70 hover:bg-white/10 sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl space-y-4"
            >
              <div className="aspect-video w-full overflow-hidden rounded-[16px] border border-white/[0.16] bg-[#0B0B0C] shadow-2xl">
                <iframe
                  src={`https://www.youtube.com/embed/${activeReel.videoId}?autoplay=1&rel=0`}
                  title={activeReel.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                <div>
                  <h3 className="font-serif text-xl font-normal text-white sm:text-2xl">
                    {activeReel.title}
                  </h3>
                  <p className="text-xs tracking-wide text-white/55">
                    {activeReel.format} · {activeReel.medium}
                  </p>
                </div>
                <a
                  href={activeReel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/25 bg-[#0B0B0C]/80 px-5 py-2 text-xs font-medium tracking-wide text-white/90 transition-colors hover:border-[#CFC6B8]/70 hover:bg-white/[0.08]"
                >
                  <Youtube className="h-4 w-4 text-[#CFC6B8]" strokeWidth={1.6} />
                  <span>Open on YouTube</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </a>
              </div>
            </div>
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
