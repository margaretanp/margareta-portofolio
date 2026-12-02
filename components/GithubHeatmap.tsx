'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { PROFILE_INFO } from '../data/portfolioData';
import {
  generateContributionGrid,
  type ContributionDay,
  type ContributionSummary,
} from '../utils/portfolioLogic';
import { VIEWPORT_ONCE_SOME } from './MotionPrimitives';

export function GithubHeatmap() {
  const [isMounted, setIsMounted] = useState(false);
  const [summary, setSummary] = useState<ContributionSummary | null>(null);
  const [hoveredDay, setHoveredDay] = useState<{
    day: ContributionDay;
    x: number;
    y: number;
  } | null>(null);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      setIsMounted(true);
    });

    const controller = new AbortController();
    fetch('/api/github', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch GitHub contributions');
        return res.json() as Promise<ContributionSummary>;
      })
      .then((data) => {
        if (data && Array.isArray(data.weeks) && data.weeks.length > 0) {
          setSummary(data);
        } else {
          setSummary(generateContributionGrid(new Date('2026-11-30T12:00:00Z'), 20261130));
        }
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === 'AbortError') return;
        setSummary(generateContributionGrid(new Date('2026-11-30T12:00:00Z'), 20261130));
      });

    return () => {
      window.cancelAnimationFrame(rafId);
      controller.abort();
    };
  }, []);

  const getCellColorClass = (level: ContributionDay['level']) => {
    switch (level) {
      case 0:
        return 'bg-slate-100 dark:bg-zinc-800/80 border-black/[0.04] dark:border-white/[0.04]';
      case 1:
        return 'bg-emerald-200/90 dark:bg-emerald-950 border-emerald-500/15';
      case 2:
        return 'bg-emerald-400/85 dark:bg-emerald-800 border-emerald-500/20';
      case 3:
        return 'bg-emerald-500 dark:bg-emerald-600 border-emerald-500/30';
      case 4:
        return 'bg-emerald-600 dark:bg-emerald-400 border-emerald-500/40';
    }
  };

  const weekCount = summary?.weeks.length ?? 52;

  return (
    <div aria-label="GitHub Contributions Heatmap" className="editorial-card p-6 sm:p-7 relative">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-base sm:text-lg font-bold tracking-tight text-slate-950 dark:text-zinc-50">
            GitHub Contributions
          </h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
            <a
              href={PROFILE_INFO.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono font-medium text-slate-700 hover:text-emerald-700 hover:underline underline-offset-2 dark:text-zinc-300 dark:hover:text-emerald-400 transition-colors"
            >
              {PROFILE_INFO.handle}
            </a>{' '}
            &middot; 52 weeks activity
          </p>
        </div>

        <div
          data-testid="heatmap-readout"
          className="font-mono text-xs text-slate-600 dark:text-zinc-400 tabular-nums"
        >
          {hoveredDay ? (
            <span>
              <strong className="font-semibold text-emerald-700 dark:text-emerald-400">
                {hoveredDay.day.count} {hoveredDay.day.count === 1 ? 'commit' : 'commits'}
              </strong>{' '}
              on {hoveredDay.day.dateLabel}
            </span>
          ) : isMounted && summary ? (
            <span>
              <strong className="font-semibold text-slate-900 dark:text-zinc-100">
                {summary.totalCommits.toLocaleString('en-US')}
              </strong>{' '}
              commits &middot; {summary.longestStreak}d max streak
            </span>
          ) : (
            <span className="text-slate-400 dark:text-zinc-500">
              Loading activity&hellip;
            </span>
          )}
        </div>
      </div>

      {/* Floating cell tooltip */}
      {hoveredDay && (
        <motion.div
          role="tooltip"
          data-testid="heatmap-tooltip"
          initial={{ opacity: 0, scale: 0.92, y: 4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.14 }}
          style={{ left: `${hoveredDay.x}px`, top: `${hoveredDay.y}px` }}
          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full -mt-2 whitespace-nowrap rounded-lg border border-black/10 bg-slate-950/95 px-2.5 py-1.5 font-mono text-[11px] font-medium text-white shadow-lg dark:border-white/15 dark:bg-zinc-900/95"
        >
          <span className="font-semibold text-emerald-400">
            {hoveredDay.day.count} {hoveredDay.day.count === 1 ? 'commit' : 'commits'}
          </span>{' '}
          <span className="text-zinc-300">on {hoveredDay.day.dateLabel}</span>
        </motion.div>
      )}

      {/* 52-week x 7-day grid with left-to-right column wave cascade */}
      <div className="overflow-x-auto pb-1">
        {isMounted && summary ? (
          <div className="min-w-[720px]">
            <div className="mb-1.5 flex pl-8 text-[11px] font-mono text-slate-400 dark:text-zinc-500 relative h-4">
              {summary.monthMarkers.map((marker) => (
                <span
                  key={`${marker.label}-${marker.weekIndex}`}
                  style={{ left: `calc(32px + ${(marker.weekIndex / weekCount) * 100}% * 0.96)` }}
                  className="absolute"
                >
                  {marker.label}
                </span>
              ))}
            </div>

            <div className="flex items-start gap-2">
              <div className="grid grid-rows-7 gap-1 pt-0.5 text-[10px] font-mono text-slate-400 dark:text-zinc-500 w-6 shrink-0 select-none">
                <span className="h-3 leading-3" />
                <span className="h-3 leading-3">Mon</span>
                <span className="h-3 leading-3" />
                <span className="h-3 leading-3">Wed</span>
                <span className="h-3 leading-3" />
                <span className="h-3 leading-3">Fri</span>
                <span className="h-3 leading-3" />
              </div>

              <div
                role="grid"
                aria-label="52-week commit activity grid"
                className="grid flex-1 gap-1"
                style={{ gridTemplateColumns: `repeat(${weekCount}, minmax(0, 1fr))` }}
                onMouseLeave={() => setHoveredDay(null)}
              >
                {summary.weeks.map((week, wIdx) => (
                  <motion.div
                    key={wIdx}
                    role="row"
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE_SOME}
                    transition={{
                      duration: 0.35,
                      delay: wIdx * 0.012,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="grid grid-rows-7 gap-1"
                  >
                    {week.map((day) => {
                      const isActive = hoveredDay?.day.dateISO === day.dateISO;
                      const showTooltipForEl = (el: HTMLButtonElement) => {
                        const rect = el.getBoundingClientRect();
                        setHoveredDay({
                          day,
                          x: rect.left + rect.width / 2,
                          y: rect.top,
                        });
                      };
                      return (
                        <motion.button
                          key={day.dateISO}
                          type="button"
                          role="gridcell"
                          whileHover={{ scale: 1.35 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                          aria-label={`${day.count} ${day.count === 1 ? 'commit' : 'commits'} on ${day.dateLabel}`}
                          onMouseEnter={(e) => showTooltipForEl(e.currentTarget)}
                          onFocus={(e) => showTooltipForEl(e.currentTarget)}
                          onBlur={() => setHoveredDay(null)}
                          className={`aspect-square w-full min-h-[11px] rounded-[3px] border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${getCellColorClass(
                            day.level
                          )} ${isActive ? 'ring-1 ring-emerald-500 z-10' : ''}`}
                        />
                      );
                    })}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="min-w-[720px] h-[126px] rounded-xl bg-slate-100/80 dark:bg-zinc-800/40 animate-pulse"
          />
        )}
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 dark:text-zinc-500">
        <span>Hover any square for daily commit details</span>
        <div className="flex items-center gap-1.5 font-mono text-[11px]">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              aria-hidden="true"
              className={`h-3 w-3 rounded-[3px] border ${getCellColorClass(lvl)}`}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
