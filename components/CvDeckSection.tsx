'use client';

import { motion } from 'motion/react';
import { ArrowUpRight, Award, Eye } from 'lucide-react';
import { CERTIFICATIONS, PROFILE_INFO } from '../data/portfolioData';
import { GithubHeatmap } from './GithubHeatmap';
import { BlurReveal, FRAMER_SPRING, VIEWPORT_ONCE_SOME } from './MotionPrimitives';

interface CvDeckSectionProps {
  onPreviewCv: () => void;
}

export function CvDeckSection({ onPreviewCv }: CvDeckSectionProps) {
  return (
    <section
      id="cv-deck"
      aria-label="GitHub Activity and Curriculum Vitae"
      className="scroll-mt-24 space-y-7"
    >
      <BlurReveal>
        <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-neutral-500 dark:text-zinc-400">
          /Proof of Work &amp; Credentials
        </p>
        <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-[#FAFAFA]">
          GitHub Contributions &amp; Curriculum Vitae
        </h2>
      </BlurReveal>

      {/* Full-Width GitHub Contributions Heatmap */}
      <BlurReveal delay={0.05}>
        <GithubHeatmap />
      </BlurReveal>

      {/* Single Centered Editorial Curriculum Vitae Card */}
      <BlurReveal delay={0.08} className="mx-auto w-full max-w-2xl">
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', ...FRAMER_SPRING }}
          className="editorial-card p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-black/20 dark:hover:border-white/20 transition-colors"
        >
          <div className="space-y-5">
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#111111] dark:text-[#FAFAFA]">
                  Curriculum Vitae
                </h3>
                <p className="text-xs text-neutral-500 dark:text-zinc-400 mt-0.5">
                  Hosted on Google Drive
                </p>
              </div>
              <span className="font-mono text-xs text-neutral-500 dark:text-zinc-400 whitespace-nowrap shrink-0">
                Updated Dec 2026
              </span>
            </div>

            {/* Minimalist Document Summary Preview */}
            <div className="rounded-xl border border-black/[0.06] bg-neutral-50/90 p-5 dark:border-white/[0.08] dark:bg-zinc-950/60 space-y-4">
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-black/[0.06] dark:border-white/[0.08]">
                <div>
                  <div className="text-sm font-bold text-[#111111] dark:text-[#FAFAFA]">
                    {PROFILE_INFO.name}
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-zinc-400 mt-0.5">
                    Software &amp; Data Engineer &middot; Malang, ID
                  </div>
                </div>
                <span className="font-mono text-[11px] text-neutral-400 dark:text-zinc-500 shrink-0">
                  PDF &middot; 2p
                </span>
              </div>

              <div className="space-y-2.5 text-xs text-neutral-600 dark:text-zinc-400">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-neutral-800 dark:text-zinc-200">
                    Backend &amp; Full-Stack
                  </span>
                  <span className="font-mono text-[11px]">Laravel 11 &middot; Vue 3</span>
                </div>
                <div className="h-1 w-full rounded-full bg-neutral-200/80 dark:bg-zinc-800 overflow-hidden">
                  <motion.div
                    initial={{ width: '0%' }}
                    whileInView={{ width: '80%' }}
                    viewport={VIEWPORT_ONCE_SOME}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-[#111111] dark:bg-zinc-200"
                  />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="font-medium text-neutral-800 dark:text-zinc-200">
                    Data Systems &amp; QA
                  </span>
                  <span className="font-mono text-[11px]">Python &middot; PySpark &middot; UAT</span>
                </div>
                <div className="h-1 w-full rounded-full bg-neutral-200/80 dark:bg-zinc-800 overflow-hidden">
                  <motion.div
                    initial={{ width: '0%' }}
                    whileInView={{ width: '75%' }}
                    viewport={VIEWPORT_ONCE_SOME}
                    transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-emerald-600 dark:bg-emerald-400"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-black/[0.06] dark:border-white/[0.08] space-y-1.5">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-neutral-400 dark:text-zinc-500">
                  Verified Certification
                </div>
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex flex-wrap items-center justify-between gap-2 text-xs"
                  >
                    <span className="inline-flex items-center gap-1.5 font-medium text-neutral-800 dark:text-zinc-200">
                      <Award className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                      <span>
                        {cert.title} &mdash; {cert.issuer}
                      </span>
                    </span>
                    <span className="font-mono text-[11px] text-neutral-500 dark:text-zinc-400 tabular-nums">
                      ID: {cert.credentialId}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-1 text-[11px] font-mono text-neutral-400 dark:text-zinc-500">
                Experience &middot; Case Studies &middot; Education &middot; Certifications
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              onClick={onPreviewCv}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-black/15 bg-white px-5 text-sm font-semibold text-[#111111] hover:border-black/35 hover:bg-neutral-50 dark:border-white/15 dark:bg-zinc-900 dark:text-[#FAFAFA] dark:hover:border-white/30 dark:hover:bg-zinc-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>Preview CV</span>
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              href={PROFILE_INFO.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-5 text-sm font-semibold text-white hover:bg-neutral-800 dark:bg-[#FAFAFA] dark:text-[#0A0A0B] dark:hover:bg-zinc-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <path
                  d="M8.5 3.5H15.5L22 14.8L18.5 20.5H5.5L2 14.8L8.5 3.5Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path d="M8.5 3.5L15 14.8H22" stroke="currentColor" strokeWidth="1.8" />
                <path d="M2 14.8H15L11.5 20.5" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              <span>Open on Google Drive</span>
              <ArrowUpRight className="h-4 w-4 opacity-80" aria-hidden="true" />
            </motion.a>
          </div>
        </motion.div>
      </BlurReveal>
    </section>
  );
}
