/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { SITE_CONFIG } from './config/siteConfig';
import {
  CursorGlow,
  FilmGrainOverlay,
  ScrollProgressBar,
} from './components/ui/AmbientEffects';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Gallery } from './components/Gallery';
import { YouTubeSection } from './components/YouTubeSection';
import { Interior360Gallery } from './components/Interior360Gallery';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { FloatingUtilities } from './components/FloatingUtilities';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  // Track active navigation section while scrolling
  useEffect(() => {
    const sectionIds = SITE_CONFIG.navigation.map((n) => n.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -50% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Scroll smoothly to contact details when a creation or gallery piece is selected
  const handleSelectService = useCallback((_serviceId: string) => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="relative min-h-screen bg-[#050505] text-white"
      >
        {/* Top Scroll Progress Indicator, Subtle Film Grain & Desktop Cursor Spotlight */}
        <ScrollProgressBar />
        <FilmGrainOverlay />
        <CursorGlow />

        {/* Sticky Editorial Navigation */}
        <Header activeSection={activeSection} />

        {/* Main Content Landmarks */}
        <main>
          <Hero />
          <Gallery onCommissionSimilar={handleSelectService} />
          <YouTubeSection />
          <Interior360Gallery onCommissionSimilar={handleSelectService} />
          <CtaBanner />
        </main>

        <Footer />

        {/* Floating WhatsApp, Back-to-Top & Mobile Quick Action Bar */}
        <FloatingUtilities />
      </motion.div>
    </MotionConfig>
  );
}
