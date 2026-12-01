'use client';

import { motion } from 'motion/react';
import { Briefcase, MapPin } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';
import { BlurReveal, FRAMER_SPRING, VIEWPORT_ONCE_SOME } from './MotionPrimitives';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-label="Work and Internship Experience"
      className="scroll-mt-24 space-y-8"
    >
      <BlurReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-neutral-500 dark:text-zinc-400">
            /Work &amp; Internship
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-[#FAFAFA]">
            Experience
          </h2>
        </div>
        <p className="text-sm text-neutral-500 dark:text-zinc-400">
          Shipping production modules, billing infrastructure, and UAT governance.
        </p>
      </BlurReveal>

      {/* Animated Vertical Timeline Container */}
      <div className="relative pl-6 sm:pl-9">
        {/* Scroll-drawn vertical timeline rail */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={VIEWPORT_ONCE_SOME}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'top center' }}
          className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-gradient-to-b from-emerald-500 via-black/15 to-transparent dark:via-white/15"
        />

        <div className="space-y-6">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <BlurReveal key={item.id} delay={idx * 0.1}>
              <motion.article
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', ...FRAMER_SPRING }}
                className="editorial-card relative p-6 sm:p-8 space-y-5 hover:border-black/20 dark:hover:border-white/20 transition-colors"
              >
                {/* Pulsing Timeline Node Indicator */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] sm:-left-[30px] top-8 flex h-3.5 w-3.5 items-center justify-center"
                >
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-[#F7F6F2] dark:ring-[#0A0A0B]" />
                </span>

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 pb-4 border-b border-black/[0.06] dark:border-white/[0.08]">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.company}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#111111] dark:text-[#FAFAFA]">
                      {item.role}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-500 dark:text-zinc-400 shrink-0">
                    <span className="rounded-full border border-black/[0.08] bg-white/80 px-3 py-1 dark:border-white/[0.1] dark:bg-zinc-950/70 tabular-nums">
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px]">
                      <MapPin className="h-3 w-3 opacity-70" aria-hidden="true" />
                      <span>{item.location}</span>
                    </span>
                  </div>
                </div>

                {/* Staggered Engineering Highlights */}
                <motion.ul
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE_SOME}
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.1 } },
                  }}
                  className="space-y-2.5"
                >
                  {item.highlights.map((point) => (
                    <motion.li
                      key={point}
                      variants={{
                        hidden: { opacity: 0, x: -12 },
                        visible: {
                          opacity: 1,
                          x: 0,
                          transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                        },
                      }}
                      className="flex items-start gap-3 text-sm leading-relaxed text-neutral-700 dark:text-zinc-300"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0"
                      />
                      <span>{point}</span>
                    </motion.li>
                  ))}
                </motion.ul>

                <div className="flex flex-wrap items-center gap-1.5 pt-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full border border-black/[0.07] bg-neutral-100/80 px-2.5 py-0.5 font-mono text-[11px] text-neutral-700 dark:border-white/[0.08] dark:bg-zinc-950/70 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
