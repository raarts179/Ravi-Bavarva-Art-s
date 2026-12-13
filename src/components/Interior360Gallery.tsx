import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Compass,
  Maximize2,
  Minimize2,
  Palette,
  Pause,
  Play,
  Replace,
  X,
} from 'lucide-react';
import {
  GalleryWork,
  getWhatsAppUrl,
  SITE_CONFIG,
  SITE_IMAGES,
} from '../config/siteConfig';
import { OrnamentDivider } from './ui/BrandMarks';
import {
  CameraPresetId,
  GallerySceneController,
  initInterior360Scene,
  RoomThemeId,
} from './three/galleryRoomScene';

const easeOutLuxury = [0.22, 1, 0.36, 1] as const;

interface Interior360GalleryProps {
  onCommissionSimilar: (serviceId: string) => void;
}

const WALL_PRESETS: { id: CameraPresetId; label: string }[] = [
  { id: 'center', label: '360° Center' },
  { id: 'north', label: 'Oil & Color' },
  { id: 'east', label: 'Charcoal Wall' },
  { id: 'south', label: 'Devotional' },
  { id: 'west', label: 'Portraits' },
  { id: 'rangoli', label: 'Floor Rangoli' },
];

const INTERIOR_THEMES: { id: RoomThemeId; label: string; swatch: string }[] = [
  { id: 'obsidian', label: 'Obsidian Salon', swatch: '#1c1c20' },
  { id: 'travertine', label: 'Travertine Villa', swatch: '#d6cdc0' },
  { id: 'gallery-white', label: 'Museum White', swatch: '#eceae4' },
];

export const Interior360Gallery: React.FC<Interior360GalleryProps> = ({
  onCommissionSimilar,
}) => {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<GallerySceneController | null>(null);

  const [activeTheme, setActiveTheme] = useState<RoomThemeId>('obsidian');
  const [activePreset, setActivePreset] = useState<CameraPresetId>('center');
  const [autoTour, setAutoTour] = useState(false);
  const [dockExpanded, setDockExpanded] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSwapper, setShowSwapper] = useState(false);
  const [selectedArtwork, setSelectedArtwork] = useState<{
    slotIndex: number;
    work: GalleryWork;
  } | null>(null);

  const handleSelectArtwork = useCallback(
    (slotIndex: number, work: GalleryWork) => {
      setSelectedArtwork({ slotIndex, work });
      setShowSwapper(false);
    },
    [],
  );

  const handleAutoTourStop = useCallback(() => {
    setAutoTour(false);
  }, []);

  // Initialize Three.js 360° Interior Gallery once inside isolated ref container
  useEffect(() => {
    const mount = canvasMountRef.current;
    if (!mount) return;

    const controller = initInterior360Scene({
      container: mount,
      works: SITE_CONFIG.gallery.works,
      rangoliImage: SITE_IMAGES.rangoliArt,
      initialTheme: 'obsidian',
      onSelectArtwork: handleSelectArtwork,
      onAutoTourStop: handleAutoTourStop,
    });
    controllerRef.current = controller;

    return () => {
      controller.dispose();
      controllerRef.current = null;
    };
  }, [handleSelectArtwork, handleAutoTourStop]);

  // Resize WebGL viewport cleanly when toggling fullscreen & handle Esc/H keys
  useEffect(() => {
    const timer = window.setTimeout(() => {
      controllerRef.current?.resize();
    }, 60);

    if (isFullscreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedArtwork) {
          setSelectedArtwork(null);
          setShowSwapper(false);
        } else if (isFullscreen) {
          setIsFullscreen(false);
        }
      }
      if (
        (e.key === 'h' || e.key === 'H') &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        setDockExpanded((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isFullscreen, selectedArtwork]);

  const handleThemeChange = (theme: RoomThemeId) => {
    setActiveTheme(theme);
    controllerRef.current?.setTheme(theme);
  };

  const handlePresetClick = (preset: CameraPresetId) => {
    setActivePreset(preset);
    setSelectedArtwork(null);
    setShowSwapper(false);
    controllerRef.current?.goToPreset(preset);
  };

  const handleToggleAutoTour = () => {
    const next = !autoTour;
    setAutoTour(next);
    controllerRef.current?.setAutoTour(next);
  };

  const handleSwapArtwork = (work: GalleryWork) => {
    if (!selectedArtwork) return;
    controllerRef.current?.swapSlotArtwork(selectedArtwork.slotIndex, work);
    setSelectedArtwork({ slotIndex: selectedArtwork.slotIndex, work });
    setShowSwapper(false);
  };

  return (
    <section
      id="interior-360"
      aria-label="360 Degree Interior Artist Gallery Extension"
      className="relative scroll-mt-[84px] overflow-hidden bg-[#0B0B0C] py-16 sm:py-20 lg:py-24"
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
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: easeOutLuxury }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-serif text-4xl font-normal tracking-wide text-white [text-wrap:balance] sm:text-[48px]">
            360° Interior Art Gallery
          </h2>
          <OrnamentDivider align="center" className="my-4" />
          <p className="mx-auto max-w-[58ch] text-sm leading-relaxed text-white/65 sm:text-[15.5px]">
            Drag to look around 360° inside our virtual exhibition salon, switch interior wall finishes, and click any framed artwork to inspect or preview another piece on the wall.
          </p>
        </motion.div>

        {/* Interactive 3D Viewport Shell (Expandable to True Fullscreen) */}
        <div
          className={
            isFullscreen
              ? 'fixed inset-0 z-[85] bg-[#050505]'
              : 'card-luxury-shadow relative mt-10 h-[540px] w-full overflow-hidden rounded-[18px] border border-white/[0.14] bg-[#050505] sm:h-[620px] lg:mt-12 lg:h-[680px]'
          }
        >
          {/* Isolated WebGL Mount Container */}
          <div
            ref={canvasMountRef}
            aria-label="Interactive 360 degree 3D gallery room canvas"
            className="h-full w-full touch-none select-none"
          />

          {/* Minimal Top-Left Orientation Label (No backdrop-filter over WebGL) */}
          <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2.5 rounded-full border border-white/15 bg-[#050505]/85 px-4 py-2 text-xs tracking-wide text-white/85 sm:left-5 sm:top-5">
            <Compass className="h-3.5 w-3.5 text-[#CFC6B8]" strokeWidth={1.6} />
            <span>Drag 360° · Scroll to Zoom · Click Artwork</span>
          </div>

          {/* Fullscreen Toggle Top-Right */}
          <button
            type="button"
            onClick={() => setIsFullscreen((prev) => !prev)}
            aria-label={isFullscreen ? 'Exit 360 fullscreen' : 'Open 360 fullscreen'}
            className="absolute right-4 top-4 z-20 inline-flex h-10 items-center gap-2 rounded-full border border-white/20 bg-[#050505]/88 px-3.5 text-xs font-medium tracking-wide text-white/90 transition-colors hover:border-[#CFC6B8]/70 hover:text-white sm:right-5 sm:top-5"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5 text-[#CFC6B8]" strokeWidth={1.7} />
                <span className="hidden sm:inline">Exit Fullscreen</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5 text-[#CFC6B8]" strokeWidth={1.7} />
                <span className="hidden sm:inline">Fullscreen 360°</span>
              </>
            )}
          </button>

          {/* Unified Collapsible Bottom Control Dock (Zero Center Viewport Occlusion) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex flex-col items-center px-3 sm:bottom-5">
            {/* Collapse / Expand Handle */}
            <button
              type="button"
              onClick={() => setDockExpanded((prev) => !prev)}
              aria-expanded={dockExpanded}
              className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0a0a0c]/92 px-3.5 py-1 text-[11px] tracking-wider text-[#CFC6B8] transition-colors hover:border-[#CFC6B8]/60 hover:text-white"
            >
              {dockExpanded ? (
                <>
                  <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.7} />
                  <span>Hide Controls</span>
                </>
              ) : (
                <>
                  <ChevronUp className="h-3.5 w-3.5" strokeWidth={1.7} />
                  <span>Show Controls</span>
                </>
              )}
            </button>

            {/* Collapsible Dock Container (Solid RGBA — zero backdrop-filter over WebGL) */}
            {dockExpanded && (
              <div className="pointer-events-auto w-full max-w-[940px] rounded-[16px] border border-white/[0.16] bg-[#0a0a0c]/94 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.75)] sm:p-3.5">
                {/* Selected Artwork Inspector + Artist Wall-Swapper Drawer */}
                {selectedArtwork && (
                  <div className="mb-3 border-b border-white/[0.12] pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <img
                          src={selectedArtwork.work.image}
                          alt={selectedArtwork.work.alt}
                          className="h-12 w-12 shrink-0 rounded-[8px] border border-white/15 object-cover"
                        />
                        <div className="min-w-0">
                          <h3 className="truncate font-serif text-lg font-normal leading-tight text-white sm:text-xl">
                            {selectedArtwork.work.title}
                          </h3>
                          <p className="truncate text-xs tracking-wide text-white/60">
                            {selectedArtwork.work.category} · {selectedArtwork.work.dimensions} ·{' '}
                            {selectedArtwork.work.year}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setShowSwapper((prev) => !prev)}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#CFC6B8]/55 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-[#CFC6B8] transition-colors hover:bg-white/[0.12] hover:text-white"
                        >
                          <Replace className="h-3.5 w-3.5" strokeWidth={1.7} />
                          <span>{showSwapper ? 'Close Wall Picker' : 'Preview Another Artwork'}</span>
                        </button>

                        <a
                          href={getWhatsAppUrl(
                            `Hello Ravi Art's, I saw "${selectedArtwork.work.title}" in your 360° Interior Gallery and would love to inquire about it.`,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => {
                            if (isFullscreen) setIsFullscreen(false);
                            onCommissionSimilar(selectedArtwork.work.serviceId);
                          }}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-medium text-[#050505] transition-colors hover:bg-[#CFC6B8]"
                        >
                          <span>Inquire</span>
                          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                        </a>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedArtwork(null);
                            setShowSwapper(false);
                          }}
                          aria-label="Close artwork details"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-white/60 hover:text-white"
                        >
                          <X className="h-3.5 w-3.5" strokeWidth={1.7} />
                        </button>
                      </div>
                    </div>

                    {/* Horizontal Artwork Swapper Strip — Hang Any Work on This Wall */}
                    {showSwapper && (
                      <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                        {SITE_CONFIG.gallery.works.map((work) => {
                          const isCurrent = work.id === selectedArtwork.work.id;
                          return (
                            <button
                              key={work.id}
                              type="button"
                              onClick={() => handleSwapArtwork(work)}
                              className={`flex w-36 shrink-0 items-center gap-2 rounded-[10px] border p-1.5 text-left transition-colors ${
                                isCurrent
                                  ? 'border-[#CFC6B8] bg-white/[0.12]'
                                  : 'border-white/15 bg-[#121215] hover:border-white/40'
                              }`}
                            >
                              <img
                                src={work.image}
                                alt={work.alt}
                                loading="lazy"
                                className="h-9 w-9 shrink-0 rounded-[6px] object-cover"
                              />
                              <div className="min-w-0">
                                <span className="block truncate text-[11px] font-medium text-white">
                                  {work.title}
                                </span>
                                <span className="block truncate text-[10px] text-white/55">
                                  {work.category}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* Main Controls Row: Camera Views + Interior Wall Finish + Auto-Tour */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {/* Camera Wall Presets */}
                  <div
                    role="group"
                    aria-label="360 gallery camera views"
                    className="flex flex-wrap items-center gap-1.5"
                  >
                    {WALL_PRESETS.map((preset) => {
                      const active = activePreset === preset.id && !selectedArtwork;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => handlePresetClick(preset.id)}
                          className={`rounded-full px-3 py-1.5 text-xs tracking-wide transition-colors ${
                            active
                              ? 'border border-[#CFC6B8]/70 bg-white/[0.12] text-white'
                              : 'border border-white/15 bg-transparent text-white/65 hover:border-white/35 hover:text-white'
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Interior Finish Swatches & 360° Auto-Tour Toggle */}
                  <div className="flex flex-wrap items-center gap-2">
                    <div
                      role="group"
                      aria-label="Interior wall finish"
                      className="flex items-center gap-1.5 border-l border-white/15 pl-2.5"
                    >
                      <Palette className="h-3.5 w-3.5 text-[#CFC6B8]" strokeWidth={1.6} />
                      {INTERIOR_THEMES.map((theme) => {
                        const selected = activeTheme === theme.id;
                        return (
                          <button
                            key={theme.id}
                            type="button"
                            onClick={() => handleThemeChange(theme.id)}
                            title={theme.label}
                            aria-label={`Switch interior to ${theme.label}`}
                            aria-pressed={selected}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition-colors ${
                              selected
                                ? 'border-[#CFC6B8] bg-white/[0.12] text-white'
                                : 'border-white/15 text-white/65 hover:border-white/40 hover:text-white'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className="h-2.5 w-2.5 rounded-full border border-white/35"
                              style={{ backgroundColor: theme.swatch }}
                            />
                            <span className="hidden md:inline">{theme.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={handleToggleAutoTour}
                      aria-pressed={autoTour}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                        autoTour
                          ? 'border-[#CFC6B8] bg-[#CFC6B8] text-[#050505]'
                          : 'border-white/25 bg-transparent text-white/85 hover:border-[#CFC6B8]/70 hover:text-white'
                      }`}
                    >
                      {autoTour ? (
                        <>
                          <Pause className="h-3 w-3" strokeWidth={2} />
                          <span>Pause Tour</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3" strokeWidth={2} />
                          <span>360° Tour</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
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
