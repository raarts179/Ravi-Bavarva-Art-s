import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { getWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';

export const FloatingUtilities: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop & Tablet Bottom-Right Floating Stack */}
      <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 sm:flex">
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              onClick={scrollToTop}
              initial={{ opacity: 0, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.92 }}
              transition={{ duration: 0.25 }}
              aria-label="Back to top"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#0B0B0C]/85 text-white/80 backdrop-blur-md transition-all duration-200 hover:border-white/70 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" strokeWidth={1.6} />
            </motion.button>
          )}
        </AnimatePresence>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Celestine Studio on WhatsApp"
          className="group relative inline-flex h-12 items-center gap-2.5 rounded-full border border-[#CFC6B8]/45 bg-[#101011]/92 px-4 text-sm font-normal text-white shadow-[0_12px_36px_rgba(0,0,0,0.75)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CFC6B8]/85 hover:shadow-[0_0_24px_rgba(207,198,184,0.2)]"
        >
          <MessageCircle className="h-4 w-4 text-[#CFC6B8]" strokeWidth={1.6} />
          <span className="pr-0.5 tracking-wide">WhatsApp</span>
        </a>
      </div>

      {/* Compact Sticky Mobile Action Bar (52px height — well within 15% mobile sticky cap) */}
      <div
        aria-label="Quick contact actions"
        className="fixed bottom-0 left-0 right-0 z-40 flex h-[54px] items-center border-t border-white/[0.14] bg-[#050505]/92 px-3 backdrop-blur-md sm:hidden"
      >
        <div className="grid w-full grid-cols-2 gap-2.5">
          <a
            href={SITE_CONFIG.contact.phoneHref}
            className="inline-flex h-[40px] items-center justify-center gap-2 rounded-full border border-white/30 text-xs font-medium tracking-wide text-white active:scale-[0.98]"
          >
            <Phone className="h-3.5 w-3.5 text-[#CFC6B8]" strokeWidth={1.6} />
            <span>Call Studio</span>
          </a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[40px] items-center justify-center gap-2 rounded-full bg-white text-xs font-medium tracking-wide text-[#050505] active:scale-[0.98]"
          >
            <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
};
