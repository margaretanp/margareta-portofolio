'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import { AnimatedHairline, BlurReveal, FRAMER_SPRING } from './MotionPrimitives';

interface FooterProps {
  onCopyWhatsapp: () => void;
}

export function Footer({ onCopyWhatsapp }: FooterProps) {
  const footerRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, FRAMER_SPRING);
  const wordmarkScale = useTransform(smoothProgress, [0, 1], [0.92, 1]);
  const wordmarkY = useTransform(smoothProgress, [0, 1], [28, 0]);
  const wordmarkOpacity = useTransform(smoothProgress, [0, 1], [0.45, 1]);

  return (
    <footer ref={footerRef} className="mx-auto w-full max-w-6xl px-4 sm:px-6 pt-16 pb-6">
      <div className="space-y-12">
        <AnimatedHairline />

        {/* Top Row: Tagline + /QUICK LINKS + /CONTACT */}
        <BlurReveal className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-6 space-y-3">
            <p className="text-xl sm:text-2xl font-bold tracking-tight text-[#111111] dark:text-[#FAFAFA]">
              {PROFILE_INFO.footerTagline}
            </p>
            <p className="text-xs text-neutral-500 dark:text-zinc-400">
              &copy; 2026 {PROFILE_INFO.name}. Based in Malang, Indonesia.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-400 dark:text-zinc-500">
              /QUICK LINKS
            </div>
            <ul className="space-y-2 text-sm font-medium text-neutral-700 dark:text-zinc-300">
              <li>
                <a href="#top" className="hover:text-[#111111] dark:hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[#111111] dark:hover:text-white transition-colors">
                  Experience
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#111111] dark:hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#works" className="hover:text-[#111111] dark:hover:text-white transition-colors">
                  Works
                </a>
              </li>
              <li>
                <a href="#cv-deck" className="hover:text-[#111111] dark:hover:text-white transition-colors">
                  CV
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#111111] dark:hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-400 dark:text-zinc-500">
              /CONTACT
            </div>
            <ul className="space-y-2 text-sm font-medium text-neutral-700 dark:text-zinc-300">
              <li>
                <a
                  href={PROFILE_INFO.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#111111] dark:hover:text-white transition-colors"
                >
                  <span>Google Drive CV</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_INFO.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#111111] dark:hover:text-white transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_INFO.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#111111] dark:hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_INFO.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#111111] dark:hover:text-white transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onCopyWhatsapp}
                  className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors text-left"
                >
                  WhatsApp ({PROFILE_INFO.whatsappDisplay})
                </button>
              </li>
            </ul>
          </div>
        </BlurReveal>

        {/* Bottom Edge-to-Edge Oversized Interactive Display Wordmark */}
        <div className="overflow-hidden pt-5 border-t border-black/[0.06] dark:border-white/[0.06]">
          <motion.div
            data-testid="footer-wordmark-wrapper"
            style={{
              scale: wordmarkScale,
              y: wordmarkY,
              opacity: wordmarkOpacity,
              transformOrigin: 'center bottom',
            }}
          >
            <a
              href="#contact"
              data-testid="footer-wordmark"
              aria-label="Let's connect — scroll to contact form"
              onClick={(event) => {
                event.preventDefault();
                document.getElementById('contact')?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                });
              }}
              className="block w-full whitespace-nowrap text-center font-extrabold uppercase tracking-[-0.055em] leading-[0.88] text-[#111111] dark:text-[#FAFAFA] select-none text-[clamp(2.25rem,10.2vw,8.2rem)] transition-[opacity,letter-spacing] duration-300 ease-out hover:opacity-70 hover:tracking-[-0.025em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7F6F2] dark:focus-visible:ring-offset-[#0A0A0B] rounded-xl cursor-pointer"
            >
              LET&apos;S CONNECT
            </a>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
