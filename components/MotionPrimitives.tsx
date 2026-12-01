'use client';

import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { motion, useInView, type MotionValue } from 'motion/react';

export const FRAMER_SPRING = {
  stiffness: 120,
  damping: 20,
  mass: 0.8,
} as const;

export const VIEWPORT_ONCE_SOME = {
  once: true,
  amount: 'some' as const,
};

/**
 * Combines Framer Motion's `useInView` with a passive scroll bounding-rect
 * check so elements scrolled into view via hash links, programmatic jumps, or
 * after closing a scroll-locked modal never remain stuck at opacity: 0.
 */
export function useReliableInView(ref: RefObject<Element | null>): boolean {
  const observerInView = useInView(ref, VIEWPORT_ONCE_SOME);
  const [scrollRevealed, setScrollRevealed] = useState(false);
  const revealed = observerInView || scrollRevealed;

  useEffect(() => {
    if (revealed) return;

    const checkRect = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.height > 0 && rect.top < window.innerHeight * 0.98 && rect.bottom > 0) {
        setScrollRevealed(true);
      }
    };

    checkRect();
    window.addEventListener('scroll', checkRect, { passive: true });
    window.addEventListener('resize', checkRect, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkRect);
      window.removeEventListener('resize', checkRect);
    };
  }, [ref, revealed]);

  return revealed;
}

interface BlurRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Framer-style blur-to-sharp & subtle scale viewport entrance used from top
 * to bottom across every section, heading, and card.
 */
export function BlurReveal({ children, className, delay = 0 }: BlurRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isVisible = useReliableInView(ref);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24, filter: 'blur(8px)', scale: 0.96 }}
      animate={
        isVisible
          ? { opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }
          : { opacity: 0, y: 24, filter: 'blur(8px)', scale: 0.96 }
      }
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedHairlineProps {
  className?: string;
  delay?: number;
}

/**
 * 1px editorial hairline divider that smoothly draws from scaleX: 0 to 1 on scroll.
 */
export function AnimatedHairline({ className = '', delay = 0 }: AnimatedHairlineProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isVisible = useReliableInView(ref);

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.4 }}
      animate={isVisible ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0.4 }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: 'left center' }}
      className={`h-px w-full bg-black/[0.1] dark:bg-white/[0.1] ${className}`}
    />
  );
}

interface HeroStarBadgeProps {
  rotate: MotionValue<number>;
  y: MotionValue<number>;
  label: string;
  className?: string;
}

/**
 * Minimalist 4-point star vector badge flanking the hero wordmark, rotating
 * and floating smoothly with scroll progress.
 */
export function HeroStarBadge({ rotate, y, label, className = '' }: HeroStarBadgeProps) {
  return (
    <motion.div
      aria-hidden="true"
      title={label}
      style={{ rotate, y }}
      className={`inline-flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-black/[0.09] bg-white/80 text-[#111111] shadow-xs backdrop-blur-md dark:border-white/[0.12] dark:bg-zinc-900/75 dark:text-[#FAFAFA] select-none shrink-0 ${className}`}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 sm:h-5 sm:w-5"
      >
        <path d="M12 1.5C12.7 7.4 16.6 11.3 22.5 12C16.6 12.7 12.7 16.6 12 22.5C11.3 16.6 7.4 12.7 1.5 12C7.4 11.3 11.3 7.4 12 1.5Z" />
      </svg>
    </motion.div>
  );
}
