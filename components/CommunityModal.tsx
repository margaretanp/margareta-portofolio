'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, Users, X } from 'lucide-react';
import type { CommunityItem } from '../data/portfolioData';
import { FRAMER_SPRING } from './MotionPrimitives';

interface CommunityModalProps {
  activity: CommunityItem | null;
  onClose: () => void;
}

export function CommunityModal({ activity, onClose }: CommunityModalProps) {
  useEffect(() => {
    if (!activity) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activity, onClose]);

  return (
    <AnimatePresence>
      {activity && (
        <motion.div
          key="community-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="community-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/55 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', ...FRAMER_SPRING }}
            className="relative w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 shadow-2xl dark:border-white/[0.1] dark:bg-zinc-900"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-black/[0.06] dark:border-white/[0.08]">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{activity.organization}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    <span>{activity.period}</span>
                  </span>
                </div>

                <h2
                  id="community-modal-title"
                  className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-zinc-50"
                >
                  {activity.role}
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  {activity.description}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close community details modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] text-slate-500 hover:text-slate-950 dark:border-white/[0.1] dark:text-zinc-400 dark:hover:text-white transition-colors shrink-0 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-5 pt-5">
              <div className="space-y-2.5">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-zinc-400">
                  Key Contributions
                </h3>
                <ul className="space-y-2.5">
                  {activity.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-zinc-300"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {activity.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full border border-black/[0.07] bg-neutral-100/80 px-2.5 py-0.5 font-mono text-[11px] text-neutral-700 dark:border-white/[0.08] dark:bg-zinc-950/70 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
