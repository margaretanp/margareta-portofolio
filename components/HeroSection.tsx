'use client';

import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react';
import {
  ArrowUpRight,
  Camera,
  ExternalLink,
  FileText,
  Github,
  Instagram,
  Linkedin,
  MessageCircle,
} from 'lucide-react';
import { PROFILE_INFO, PROFILE_PHOTO_DEFAULT } from '../data/portfolioData';
import { FRAMER_SPRING, HeroStarBadge } from './MotionPrimitives';

interface HeroSectionProps {
  onCopyWhatsapp: () => void;
  onNotify: (message: string) => void;
}

export function HeroSection({ onCopyWhatsapp, onNotify }: HeroSectionProps) {
  const [photoSrc, setPhotoSrc] = useState<string>(PROFILE_PHOTO_DEFAULT);
  const [imgFailed, setImgFailed] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isDesktop, setIsDesktop] = useState<boolean>(true);
  const [dockDeltaY, setDockDeltaY] = useState<number>(280);

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const startSlotRef = useRef<HTMLDivElement | null>(null);
  const dockSlotRef = useRef<HTMLDivElement | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  // Measure vertical distance between Hero top slot and Center Dock slot on desktop
  useEffect(() => {
    const measureDock = () => {
      const desktop = window.innerWidth >= 1024;
      setIsDesktop(desktop);

      if (desktop && startSlotRef.current && dockSlotRef.current) {
        const startRect = startSlotRef.current.getBoundingClientRect();
        const dockRect = dockSlotRef.current.getBoundingClientRect();
        const startCenterY = startRect.top + startRect.height / 2;
        const dockCenterY = dockRect.top + dockRect.height / 2;
        const delta = Math.max(120, Math.round(dockCenterY - startCenterY));
        setDockDeltaY(delta);
      }
    };

    measureDock();
    const timer = window.setTimeout(measureDock, 120);
    window.addEventListener('resize', measureDock);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', measureDock);
    };
  }, []);

  // Scroll-driven choreography across the Hero section
  const { scrollYProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end center'],
  });

  const smoothProgress = useSpring(scrollYProgress, FRAMER_SPRING);

  // 3D Flip & Scroll-Docked Portrait Card transforms
  const cardY = useTransform(smoothProgress, [0.04, 0.68], [0, isDesktop ? dockDeltaY : 0]);
  const cardRotateY = useTransform(smoothProgress, [0.04, 0.68], [0, 180]);
  const cardScale = useTransform(smoothProgress, [0.04, 0.68], [1, isDesktop ? 1.15 : 1.04]);

  // Flanking 4-point star vector badges rotate & float subtly on scroll
  const leftStarRotate = useTransform(smoothProgress, [0, 1], [0, 180]);
  const leftStarY = useTransform(smoothProgress, [0, 1], [-8, 28]);
  const rightStarRotate = useTransform(smoothProgress, [0, 1], [0, -180]);
  const rightStarY = useTransform(smoothProgress, [0, 1], [10, -24]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const flipped = latest >= 0.36;
    setIsFlipped((prev) => (prev === flipped ? prev : flipped));
  });

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onNotify('Please select a valid image file (PNG, JPG, or WebP).');
      return;
    }
    const nextUrl = URL.createObjectURL(file);
    setImgFailed(false);
    setPhotoSrc(nextUrl);
    onNotify('Profile photo updated for local preview.');
    event.target.value = '';
  };

  return (
    <section
      ref={heroSectionRef}
      id="top"
      aria-label="Editorial Hero"
      className="relative pt-24 sm:pt-28 pb-12 sm:pb-20"
    >
      {/* Top Metadata Bar (Monospace Uppercase) */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-10 sm:pb-14 font-mono text-[11px] sm:text-xs font-medium tracking-[0.12em] uppercase text-neutral-500 dark:text-zinc-400">
        <span>{PROFILE_INFO.metaLeft}</span>
        <span className="tabular-nums">{PROFILE_INFO.metaCenter}</span>
        <span>{PROFILE_INFO.metaRight}</span>
      </div>

      {/* Oversized Display Headline Flanked by Rotating 4-Point Star Badges */}
      <div className="relative flex flex-col items-center text-center">
        <div className="relative w-full flex items-center justify-center gap-3 sm:gap-5">
          <HeroStarBadge
            rotate={leftStarRotate}
            y={leftStarY}
            label="Editorial north-star badge"
            className="hidden sm:inline-flex"
          />

          <h1 className="text-[clamp(2.75rem,11.8vw,3.75rem)] sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter leading-[0.92] uppercase text-[#111111] dark:text-[#FAFAFA] select-none max-w-full">
            {PROFILE_INFO.wordmark}
          </h1>

          <HeroStarBadge
            rotate={rightStarRotate}
            y={rightStarY}
            label="Editorial sparkle badge"
            className="hidden sm:inline-flex"
          />
        </div>

        {/* Starting Slot overlapping the bottom edge of MARGARETA */}
        <div
          ref={startSlotRef}
          className="relative z-20 -mt-5 sm:-mt-8 md:-mt-10 flex flex-col items-center perspective-1200"
        >
          <motion.div
            data-testid="hero-flip-card"
            data-flipped={isFlipped ? 'true' : 'false'}
            style={{
              y: cardY,
              rotateY: cardRotateY,
              scale: cardScale,
              transformStyle: 'preserve-3d',
            }}
            className="relative w-44 h-56 rounded-3xl preserve-3d will-change-transform group"
          >
            {/* FRONT FACE: Moody Monochrome Artistic Cover State */}
            <div
              className={`absolute inset-0 rounded-3xl overflow-hidden backface-hidden border border-black/15 dark:border-white/15 bg-zinc-900 shadow-2xl ${
                isFlipped ? 'pointer-events-none' : 'pointer-events-auto'
              }`}
            >
              {!imgFailed ? (
                <img
                  src={photoSrc}
                  alt="Monochrome editorial portrait cover of Marga Reta Novia Putri"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover grayscale contrast-125 brightness-[0.78]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-3xl font-bold text-white">
                  MR
                </div>
              )}

              {/* Subtle moody gradient + editorial micro-label */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/20" />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-white/80">
                <span>01 / RETA</span>
                <span>2026</span>
              </div>
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-white/85">
                <span>MALANG, ID</span>
                <span className="text-emerald-300">↓ SCROLL</span>
              </div>
            </div>

            {/* BACK FACE (rotateY 180deg): Vibrant Full-Color Portrait + Camera Upload Trigger */}
            <div
              className={`absolute inset-0 rounded-3xl overflow-hidden backface-hidden rotate-y-180 border border-black/10 dark:border-white/15 bg-neutral-200 dark:bg-zinc-900 shadow-2xl ${
                isFlipped ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              {!imgFailed ? (
                <img
                  src={photoSrc}
                  alt="Full-color portrait of Marga Reta Novia Putri"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-3xl font-bold text-neutral-700 dark:text-zinc-200">
                  MR
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />

              {/* Discreet camera hover trigger for local photo preview replacement */}
              <button
                type="button"
                onClick={() => photoInputRef.current?.click()}
                aria-label="Change portrait photo"
                title="Replace portrait photo locally"
                className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white/92 text-neutral-800 shadow-md opacity-95 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100 hover:bg-white hover:text-[#111111] dark:border-white/15 dark:bg-zinc-900/90 dark:text-zinc-100 dark:hover:bg-zinc-800 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              {/* Pulsing availability pill on back face */}
              <div className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-black/65 backdrop-blur-md px-2.5 py-1 font-mono text-[9.5px] font-medium text-white">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                <span>Open to Work</span>
              </div>
            </div>
          </motion.div>

          <input
            ref={photoInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="sr-only"
            aria-label="Upload local portrait preview"
          />
        </div>
      </div>

      {/* 3-Column Intro Row (Receives the 3D-Flipped Full-Color Portrait in the Center Column) */}
      <div className="mt-12 lg:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column: Bold "Hey!" + Concise Bio */}
        <div className="lg:col-span-4 space-y-3 text-left">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111] dark:text-[#FAFAFA]">
            Hey!
          </h2>
          <p className="text-base leading-relaxed text-neutral-700 dark:text-zinc-300">
            {PROFILE_INFO.intro}
          </p>
          <div className="pt-1 inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-wide text-neutral-600 dark:text-zinc-400">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>{PROFILE_INFO.availability}</span>
          </div>
        </div>

        {/* Center Column: Clean invisible target dock for the 3D-Flipped Color Portrait Card on Desktop */}
        <div className="hidden lg:flex lg:col-span-4 flex-col items-center justify-center">
          <div
            ref={dockSlotRef}
            data-testid="hero-portrait-dock"
            aria-hidden="true"
            className="w-52 h-[268px] pointer-events-none"
          />
        </div>

        {/* Right Column: Engineering Focus Summary + Get Started ↗ + Direct Icon Pills */}
        <div className="lg:col-span-4 space-y-5 text-left">
          <p className="text-sm sm:text-base leading-relaxed text-neutral-600 dark:text-zinc-400">
            {PROFILE_INFO.heroRightSummary}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="#contact"
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#111111] px-5 text-sm font-semibold text-white hover:bg-neutral-800 dark:bg-[#FAFAFA] dark:text-[#0A0A0B] dark:hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <span>Get Started</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE_INFO.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/[0.1] bg-white/80 px-3.5 text-xs font-medium text-[#111111] hover:border-black/25 dark:border-white/[0.12] dark:bg-zinc-900/75 dark:text-[#FAFAFA] dark:hover:border-white/25 backdrop-blur-md transition-colors whitespace-nowrap shrink-0"
            >
              <FileText className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>CV (Google Drive)</span>
              <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
            </a>

            <a
              href={PROFILE_INFO.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit GitHub"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/[0.1] bg-white/80 px-3.5 text-xs font-medium text-[#111111] hover:border-black/25 dark:border-white/[0.12] dark:bg-zinc-900/75 dark:text-[#FAFAFA] dark:hover:border-white/25 backdrop-blur-md transition-colors whitespace-nowrap shrink-0"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE_INFO.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit LinkedIn"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/[0.1] bg-white/80 px-3.5 text-xs font-medium text-[#111111] hover:border-black/25 dark:border-white/[0.12] dark:bg-zinc-900/75 dark:text-[#FAFAFA] dark:hover:border-white/25 backdrop-blur-md transition-colors whitespace-nowrap shrink-0"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href={PROFILE_INFO.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Instagram"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/[0.1] bg-white/80 px-3.5 text-xs font-medium text-[#111111] hover:border-black/25 dark:border-white/[0.12] dark:bg-zinc-900/75 dark:text-[#FAFAFA] dark:hover:border-white/25 backdrop-blur-md transition-colors whitespace-nowrap shrink-0"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Instagram</span>
            </a>

            <button
              type="button"
              onClick={onCopyWhatsapp}
              aria-label="Copy WhatsApp number +62 812-3456-7890"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/[0.1] bg-white/80 px-3.5 text-xs font-medium text-[#111111] hover:border-emerald-600/45 hover:text-emerald-700 dark:border-white/[0.12] dark:bg-zinc-900/75 dark:text-[#FAFAFA] dark:hover:border-emerald-400/45 dark:hover:text-emerald-300 backdrop-blur-md transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span className="font-mono text-[11.5px] tabular-nums">
                WhatsApp ({PROFILE_INFO.whatsappDisplay})
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
