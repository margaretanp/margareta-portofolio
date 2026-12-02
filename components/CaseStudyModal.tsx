'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import type { ProjectItem } from '../utils/portfolioLogic';
import { FRAMER_SPRING } from './MotionPrimitives';
import { ProjectArchitectureDiagram } from './ProjectArchitectureDiagram';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/55 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', ...FRAMER_SPRING }}
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 shadow-2xl dark:border-white/[0.1] dark:bg-zinc-900"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-black/[0.06] dark:border-white/[0.08]">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-zinc-400">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {project.badges.join(' / ')}
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{project.role}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span className="font-mono tabular-nums">{project.year}</span>
                </div>
                <h2
                  id="case-study-title"
                  className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-zinc-50 text-balance"
                >
                  {project.title}
                </h2>
                <p className="text-sm text-slate-500 dark:text-zinc-400">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] text-slate-500 hover:text-slate-950 dark:border-white/[0.1] dark:text-zinc-400 dark:hover:text-white transition-colors shrink-0 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Compact Animated Architecture View */}
            <div className="mt-5 overflow-hidden rounded-xl border border-black/[0.07] dark:border-white/[0.08]">
              <ProjectArchitectureDiagram
                projectId={project.id}
                ndaProtected={project.ndaProtected}
                confidentialityTag={project.confidentialityTag}
                compact
              />
            </div>

            {/* Highlights strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-5 border-b border-black/[0.06] dark:border-white/[0.08]">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                    {metric.label}
                  </div>
                  <div className="mt-1 font-mono text-sm font-semibold text-slate-950 dark:text-zinc-50 tabular-nums">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Problem -> Architecture -> Reliability */}
            <div className="space-y-6 pt-6">
              <div className="space-y-2">
                <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-zinc-400">
                  01. Problem
                </h3>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
                  {project.caseStudy.problem}
                </p>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-zinc-400">
                  02. System Architecture
                </h3>
                <ul className="space-y-2">
                  {project.caseStudy.architecture.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-zinc-300"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-900 dark:bg-zinc-200 shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
                  03. Reliability &amp; QA
                </h3>
                <ul className="space-y-2">
                  {project.caseStudy.reliabilityQa.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-zinc-300"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-black/[0.06] bg-slate-50 p-4 text-sm text-slate-700 dark:border-white/[0.08] dark:bg-zinc-950/70 dark:text-zinc-300">
                <span className="font-semibold text-slate-950 dark:text-zinc-50">Outcome: </span>
                {project.caseStudy.outcome}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
                <div className="font-mono text-xs text-slate-500 dark:text-zinc-400">
                  {project.stack.join(' · ')}
                </div>
                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.12] bg-white px-4 py-2 text-xs font-semibold text-slate-900 hover:border-black/30 dark:border-white/[0.14] dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-white/30 transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub Repository</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
