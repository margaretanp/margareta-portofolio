'use client';

import { useMemo, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';
import { PROFILE_INFO, SERVICE_ROWS } from '../data/portfolioData';
import { computeWordRevealRange } from '../utils/portfolioLogic';
import {
  AnimatedHairline,
  BlurReveal,
  FRAMER_SPRING,
  VIEWPORT_ONCE_SOME,
} from './MotionPrimitives';

interface ScrollWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function ScrollWord({ word, progress, range }: ScrollWordProps) {
  const opacity = useTransform(progress, range, [0.18, 1]);

  return (
    <motion.span
      data-testid="statement-word"
      style={{ opacity }}
      className="inline-block mr-[0.28em]"
    >
      {word}
    </motion.span>
  );
}

export function StatementSection() {
  const statementRef = useRef<HTMLDivElement | null>(null);

  const statementWords = useMemo(
    () => PROFILE_INFO.statement.trim().split(/\s+/),
    []
  );

  const { scrollYProgress } = useScroll({
    target: statementRef,
    offset: ['start 0.85', 'end 0.42'],
  });

  const smoothProgress = useSpring(scrollYProgress, FRAMER_SPRING);

  return (
    /* Scroll-Linked Word-by-Word Opacity Reveal bordered by animated 1px hairlines */
    <section aria-label="Editorial Statement" ref={statementRef} className="space-y-0">
      <AnimatedHairline />
      <div className="py-14 sm:py-20">
        <p
          aria-label={PROFILE_INFO.statement}
          className="max-w-4xl text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight leading-[1.28] text-[#111111] dark:text-[#FAFAFA]"
        >
          {statementWords.map((word, idx) => (
            <ScrollWord
              key={`${word}-${idx}`}
              word={word}
              progress={smoothProgress}
              range={computeWordRevealRange(idx, statementWords.length)}
            />
          ))}
        </p>
      </div>
      <AnimatedHairline delay={0.12} />
    </section>
  );
}

export function CapabilitiesSection() {
  return (
    /* Services Horizontal Rows with Staggered Reveal & Hover Sweep */
    <section id="services" aria-label="Services" className="scroll-mt-24 space-y-7">
      <BlurReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-neutral-500 dark:text-zinc-400">
            /Capabilities
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-[#FAFAFA]">
            Services
          </h2>
        </div>
        <p className="text-sm text-neutral-500 dark:text-zinc-400">
          End-to-end engineering, data pipelines, and verification craft.
        </p>
      </BlurReveal>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE_SOME}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.1 } },
        }}
        className="border-t border-black/[0.08] dark:border-white/[0.08] divide-y divide-black/[0.08] dark:divide-white/[0.08]"
      >
        {SERVICE_ROWS.map((row) => (
          <motion.div
            key={row.number}
            variants={{
              hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
              visible: {
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            <motion.div
              whileHover={{ x: 6 }}
              transition={{ type: 'spring', ...FRAMER_SPRING }}
              className="group flex flex-col lg:flex-row lg:items-center justify-between gap-3 lg:gap-6 py-6 px-3 -mx-3 rounded-xl hover:bg-white/80 dark:hover:bg-zinc-900/65 transition-colors duration-200"
            >
              <div className="flex items-baseline gap-3 sm:gap-4 min-w-0">
                <span className="font-mono text-xs sm:text-sm font-medium text-neutral-400 dark:text-zinc-500 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors tabular-nums shrink-0">
                  {row.number} /
                </span>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#111111] dark:text-[#FAFAFA]">
                  {row.title}
                </h3>
              </div>

              {/* Right-aligned dot-separated capability tags */}
              <p className="text-xs sm:text-sm font-mono text-neutral-600 dark:text-zinc-400 lg:text-right leading-relaxed">
                {row.pills.join(' • ')}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <div className="space-y-20 sm:space-y-24">
      <StatementSection />
      <CapabilitiesSection />
    </div>
  );
}
