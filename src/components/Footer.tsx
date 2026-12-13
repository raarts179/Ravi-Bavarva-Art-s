import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Share2,
  X,
  Youtube,
} from 'lucide-react';
import { assetUrl, getWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';

const FOOTER_LOGO_SRC = assetUrl('assets/aistudio/IMG_2354_9886e239.png');

type LegalDoc = 'privacy' | 'terms' | null;

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');
  const [legalModal, setLegalModal] = useState<LegalDoc>(null);

  const currentYear = new Date().getFullYear();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim());
    if (!valid) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('subscribed');
    setNewsletterEmail('');
  };

  return (
    <footer
      id="contact"
      className="relative scroll-mt-[84px] bg-[#050505] pb-24 pt-12 sm:pb-12 sm:pt-14"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        {/* Top 3-Column Contact Strip */}
        <div className="grid grid-cols-1 gap-6 border-b border-white/[0.12] pb-10 sm:grid-cols-2 lg:grid-cols-3">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3.5 text-white/85 transition-colors hover:text-white"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-[#CFC6B8] transition-colors group-hover:border-white/70">
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
            </span>
            <div className="min-w-0">
              <span className="block text-xs text-white/45">WhatsApp</span>
              <span className="block truncate text-sm tabular-nums text-white">
                {SITE_CONFIG.contact.whatsappDisplay}
              </span>
            </div>
          </a>

          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            className="group flex items-center gap-3.5 text-white/85 transition-colors hover:text-white"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-[#CFC6B8] transition-colors group-hover:border-white/70">
              <Mail className="h-4 w-4" strokeWidth={1.5} />
            </span>
            <div className="min-w-0">
              <span className="block text-xs text-white/45">Email Us</span>
              <span className="block truncate text-sm text-white">
                {SITE_CONFIG.contact.email}
              </span>
            </div>
          </a>

          <div className="flex items-center gap-3.5 text-white/85">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-[#CFC6B8]">
              <MapPin className="h-4 w-4" strokeWidth={1.5} />
            </span>
            <div className="min-w-0">
              <span className="block text-xs text-white/45">Location</span>
              <span className="block truncate text-sm text-white">
                {SITE_CONFIG.contact.location}
              </span>
            </div>
          </div>
        </div>

        {/* Middle Editorial Footer Band */}
        <div className="grid grid-cols-1 gap-10 py-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-3 text-white transition-opacity hover:opacity-90"
            >
              <img
                src={FOOTER_LOGO_SRC}
                alt="Ravi Bavarva Art's logo"
                width={52}
                height={52}
                referrerPolicy="no-referrer"
                className="h-[52px] w-[52px] shrink-0 object-contain mix-blend-screen"
              />
              <div>
                <span className="block font-script text-[30px] leading-none">
                  Ravi Bavarva Art&apos;s
                </span>
                <span className="block font-serif text-xs tracking-[0.08em] text-white/60">
                  LET&apos;S FLY ARTISTIC
                </span>
              </div>
            </a>

            <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-white/55">
              Hi Guys, My Name is Ravi Bavarva and I am Working as a Professional artist from last Ten years. So basically I worked in Different Mediums Like Oil Colour, Colour Pencil and all
            </p>

            {/* Circular Social Links */}
            <div className="mt-5 flex items-center gap-3">
              {SITE_CONFIG.social.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${SITE_CONFIG.brand.name} on ${soc.name}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition-all duration-200 hover:border-[#CFC6B8]/70 hover:bg-white/[0.06] hover:text-white hover:shadow-[0_0_16px_rgba(207,198,184,0.18)]"
                >
                  {soc.name === 'Instagram' && (
                    <Instagram className="h-4 w-4" strokeWidth={1.5} />
                  )}
                  {soc.name === 'YouTube' && (
                    <Youtube className="h-4 w-4" strokeWidth={1.5} />
                  )}
                  {soc.name === 'WhatsApp' && (
                    <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  )}
                  {soc.name === 'Facebook' && (
                    <Facebook className="h-4 w-4" strokeWidth={1.5} />
                  )}
                  {soc.name !== 'Instagram' &&
                    soc.name !== 'YouTube' &&
                    soc.name !== 'WhatsApp' &&
                    soc.name !== 'Facebook' && (
                      <Share2 className="h-4 w-4" strokeWidth={1.5} />
                    )}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-lg font-normal tracking-wide text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.navigation
                .filter((item) => item.id !== 'about' && item.id !== 'creations')
                .map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="text-white/60 transition-colors hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
            </ul>
          </div>

          {/* Studio Dispatch Newsletter */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-lg font-normal tracking-wide text-white">
              Subscribe to our Newsletter
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/55">
              Subscribe to our newsletter and get access to all the latest collection
            </p>

            {newsletterStatus === 'subscribed' ? (
              <div className="mt-4 flex items-center gap-2.5 rounded-[12px] border border-[#CFC6B8]/35 bg-white/[0.03] px-4 py-3 text-sm text-[#CFC6B8]">
                <Check className="h-4 w-4 shrink-0" />
                <span>Welcome to the Celestine collector list.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} noValidate className="mt-4">
                <div className="flex items-center gap-2">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address for studio updates
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterStatus === 'error') setNewsletterStatus('idle');
                    }}
                    placeholder="Your email address"
                    className="min-h-[44px] w-full rounded-full border border-white/20 bg-[#0B0B0C] px-4 text-sm text-white placeholder:text-white/40 focus:border-white/60 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to studio updates"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#050505] transition-transform hover:scale-105 active:scale-95"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                </div>
                {newsletterStatus === 'error' && (
                  <p role="alert" className="mt-2 text-xs text-rose-200">
                    Please enter a valid email address.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Quiet Copyright & Working Legal Links */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.12] pt-7 text-xs text-white/45 sm:flex-row">
          <p>
            © {currentYear} {SITE_CONFIG.brand.name} Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="transition-colors hover:text-white/80"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="transition-colors hover:text-white/80"
            >
              Commission Terms
            </button>
          </div>
        </div>
      </div>

      {/* Accessible Legal Notice Dialog */}
      <AnimatePresence>
        {legalModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={legalModal === 'privacy' ? 'Privacy Policy' : 'Commission Terms'}
            onClick={() => setLegalModal(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#050505]/88 p-5 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-[16px] border border-white/[0.16] bg-[#101011] p-7 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/[0.12] pb-4">
                <h3 className="font-serif text-2xl text-white">
                  {legalModal === 'privacy' ? 'Privacy Policy' : 'Commission Terms'}
                </h3>
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  aria-label="Close modal"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 hover:border-white/60 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-white/70">
                {legalModal === 'privacy' ? (
                  <>
                    <p>
                      {SITE_CONFIG.brand.name} Studio collects only the details you
                      voluntarily share through our commission inquiry form or studio
                      dispatch signup.
                    </p>
                    <p>
                      Your contact information and reference photographs are used solely
                      to prepare quotes, communicate progress, and arrange insured
                      delivery. We never sell or share client information with third
                      parties.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      Custom commissions are scheduled upon receipt of a 40% studio
                      retainer. The remaining balance is due only after you review and
                      approve high-resolution studio photographs of the finished artwork.
                    </p>
                    <p>
                      Every original work is insured in transit. Should any damage occur
                      during delivery, contact the studio within 48 hours with photos for
                      immediate restoration or replacement.
                    </p>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};
