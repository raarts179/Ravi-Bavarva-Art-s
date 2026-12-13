import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Facebook, Instagram, Menu, Phone, X, Youtube } from 'lucide-react';
import { assetUrl, SITE_CONFIG } from '../config/siteConfig';

const BRAND_LOGO_SRC = assetUrl('assets/aistudio/IMG_2354_9886e239.png');
const HEADER_SOCIAL_ORDER = ['Instagram', 'Facebook', 'YouTube'] as const;

interface HeaderProps {
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Track sticky glass state once scrolled past 40px
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll and listen for Escape while mobile overlay is open
  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const headerSocialLinks = HEADER_SOCIAL_ORDER.map((name) =>
    SITE_CONFIG.social.find((soc) => soc.name === name),
  ).filter((soc): soc is (typeof SITE_CONFIG.social)[number] => Boolean(soc));

  const renderSocialIcon = (name: string) => {
    if (name === 'Instagram') return <Instagram className="h-4 w-4" strokeWidth={1.6} />;
    if (name === 'Facebook') return <Facebook className="h-4 w-4" strokeWidth={1.6} />;
    return <Youtube className="h-4 w-4" strokeWidth={1.6} />;
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/[0.14] bg-[#050505]/75 py-3 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent py-4 sm:py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1260px] items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Brand Monogram + Script Wordmark */}
          <a
            href="#home"
            className="group flex shrink-0 items-center gap-3 whitespace-nowrap text-white transition-opacity hover:opacity-90"
            aria-label="Ravi Bavarva Art's — Back to top"
          >
            <img
              src={BRAND_LOGO_SRC}
              alt="Ravi Bavarva Art's logo"
              width={56}
              height={56}
              referrerPolicy="no-referrer"
              className="h-14 w-14 shrink-0 object-contain mix-blend-screen transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="font-brand text-[18px] font-normal leading-none tracking-[0.06em] text-white sm:text-[21px]">
              Ravi Bavarva Art&apos;s
            </span>
          </a>

          {/* Zone 2: Desktop Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {SITE_CONFIG.navigation
              .filter((item) => item.id !== 'creations' && item.id !== 'about')
              .map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`group relative py-1.5 text-[14px] font-normal tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                      isActive
                        ? 'text-white'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {item.label}
                    {/* Thin white underline sliding in from the left */}
                    <span
                      className={`absolute bottom-0 left-0 h-px w-full origin-left bg-white transition-transform duration-300 ease-out ${
                        isActive
                          ? 'scale-x-100'
                          : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                );
              })}
          </nav>

          {/* Zone 3: Social Links, Outlined Pill Primary Action & Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            <div className="hidden items-center gap-2 sm:flex">
              {headerSocialLinks.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit Ravi Bavarva Art's on ${soc.name}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-transparent text-white/80 transition-all duration-200 hover:border-[#CFC6B8]/80 hover:bg-white/[0.08] hover:text-white active:scale-[0.97]"
                >
                  {renderSocialIcon(soc.name)}
                </a>
              ))}
            </div>

            <a
              href="https://wa.me/c/919328221630"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[44px] items-center gap-2.5 rounded-full border border-white/40 bg-transparent px-6 py-2.5 text-[14px] font-normal tracking-wide text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:border-white/80 hover:bg-white/[0.08] active:scale-[0.98] lg:inline-flex"
            >
              <span>Contact Us</span>
              <Phone className="h-3.5 w-3.5 text-[#CFC6B8]" strokeWidth={1.6} />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white/60 hover:bg-white/[0.06] lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Tablet / Mobile Overlay Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#050505]/98 px-6 py-6 backdrop-blur-xl lg:hidden"
          >
            {/* Overlay Top Bar */}
            <div className="flex items-center justify-between border-b border-white/[0.12] pb-4">
              <a
                href="#home"
                onClick={handleNavClick}
                className="flex items-center gap-3 text-white"
              >
                <img
                  src={BRAND_LOGO_SRC}
                  alt="Ravi Bavarva Art's logo"
                  width={48}
                  height={48}
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 shrink-0 object-contain mix-blend-screen"
                />
                <span className="font-brand text-[17px] font-normal leading-none tracking-[0.06em]">
                  Ravi Bavarva Art&apos;s
                </span>
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white/70 hover:bg-white/10"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Staggered Serif Navigation Links */}
            <nav
              aria-label="Mobile Menu Links"
              className="my-auto flex flex-col items-center gap-6 py-8"
            >
              {SITE_CONFIG.navigation
                .filter((item) => item.id !== 'creations' && item.id !== 'about')
                .map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={handleNavClick}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{
                      delay: 0.05 * idx,
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`font-serif text-3xl tracking-wide transition-colors sm:text-4xl ${
                      isActive
                        ? 'text-white underline decoration-[#CFC6B8]/70 decoration-1 underline-offset-8'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </motion.a>
                );
              })}
            </nav>

            {/* Overlay Bottom Contact CTA */}
            <div className="flex flex-col items-center gap-4 border-t border-white/[0.12] pt-6">
              <div className="flex items-center gap-3">
                {headerSocialLinks.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit Ravi Bavarva Art's on ${soc.name}`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors hover:border-[#CFC6B8]/80 hover:bg-white/[0.08] hover:text-white"
                  >
                    {renderSocialIcon(soc.name)}
                  </a>
                ))}
              </div>
              <a
                href="https://wa.me/c/919328221630"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleNavClick}
                className="inline-flex min-h-[48px] w-full max-w-xs items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3 text-sm font-medium text-[#050505] transition-transform active:scale-[0.98]"
              >
                <span>Contact Us</span>
                <Phone className="h-4 w-4" strokeWidth={1.75} />
              </a>
              <p className="text-xs tracking-wide text-white/50">
                {SITE_CONFIG.contact.phoneDisplay} · {SITE_CONFIG.contact.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
