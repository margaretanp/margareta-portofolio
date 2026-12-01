'use client';

import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ENGINEERING_PROJECTS } from '../data/portfolioData';
import {
  filterProjectsByCategory,
  type ProjectCategory,
  type ProjectItem,
} from '../utils/portfolioLogic';
import { BlurReveal, FRAMER_SPRING } from './MotionPrimitives';
import { ProjectArchitectureDiagram } from './ProjectArchitectureDiagram';

const FILTER_TABS: ProjectCategory[] = ['All', 'Backend', 'Frontend', 'Data'];

interface WorkAndStackSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function WorkAndStackSection({ onSelectProject }: WorkAndStackSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');

  const visibleProjects = useMemo(
    () => filterProjectsByCategory(ENGINEERING_PROJECTS, activeFilter),
    [activeFilter]
  );

  return (
    <section id="works" aria-label="Featured Projects" className="scroll-mt-24 space-y-8">
      <BlurReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-neutral-500 dark:text-zinc-400">
            /Selected Works
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-[#FAFAFA]">
            Featured Projects
          </h2>
        </div>

        {/* Interactive Filter Tabs with Framer Motion layoutId Pill + View All Work ↗ */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-white/80 p-1 backdrop-blur-md dark:border-white/[0.08] dark:bg-zinc-900/75"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    isSelected
                      ? 'text-white dark:text-[#0A0A0B]'
                      : 'text-neutral-600 hover:text-[#111111] dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="active-work-filter"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#111111] dark:bg-[#FAFAFA]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setActiveFilter('All')}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-black/[0.1] bg-white/80 px-4 text-xs font-semibold text-[#111111] hover:border-black/25 dark:border-white/[0.12] dark:bg-zinc-900/75 dark:text-[#FAFAFA] dark:hover:border-white/25 backdrop-blur-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <span>View All Work</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.button>
        </div>
      </BlurReveal>

      {/* 2-Column Editorial Grid with Bespoke Animated NDA-Safe System Architecture Diagrams */}
      <div data-testid="projects-grid" className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleProjects.map((project, index) => (
          <BlurReveal key={project.id} delay={(index % 2) * 0.08} className="h-full">
            <motion.button
              type="button"
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', ...FRAMER_SPRING }}
              onClick={() => onSelectProject(project)}
              aria-label={`Open case study for ${project.title}`}
              className="editorial-card group h-full w-full text-left overflow-hidden flex flex-col justify-between hover:border-black/20 dark:hover:border-white/20 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              {/* Bespoke Animated SVG Architecture Diagram Header */}
              <div className="relative w-full overflow-hidden border-b border-black/[0.06] dark:border-white/[0.08]">
                <ProjectArchitectureDiagram
                  projectId={project.id}
                  ndaProtected={project.ndaProtected}
                  confidentialityTag={project.confidentialityTag}
                />

                <div className="pointer-events-none absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-white/90 dark:bg-zinc-950/85 backdrop-blur-md px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-neutral-800 dark:text-zinc-200 border border-black/[0.07] dark:border-white/[0.1]">
                  <span>0{index + 1}</span>
                  <span aria-hidden="true">/</span>
                  <span className="text-emerald-700 dark:text-emerald-400">
                    {project.badges.join(' • ')}
                  </span>
                </div>

                <span className="pointer-events-none absolute top-3 right-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 dark:bg-zinc-950/85 backdrop-blur-md border border-black/[0.07] dark:border-white/[0.1] text-neutral-700 dark:text-zinc-200 group-hover:bg-[#111111] group-hover:text-white dark:group-hover:bg-[#FAFAFA] dark:group-hover:text-[#0A0A0B] transition-colors">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex flex-1 flex-col justify-between gap-5 w-full">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-zinc-400">
                    <span>{project.role}</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#111111] dark:text-[#FAFAFA] leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-2.5 text-xs text-neutral-600 dark:text-zinc-400 border-t border-black/[0.06] dark:border-white/[0.06]">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-[10.5px] uppercase tracking-wider text-neutral-400 dark:text-zinc-500 shrink-0">
                        Architecture
                      </span>
                      <span className="text-neutral-700 dark:text-zinc-300 truncate">
                        {project.architectureLine}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-[10.5px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400 shrink-0">
                        Reliability
                      </span>
                      <span className="text-neutral-700 dark:text-zinc-300 truncate">
                        {project.reliabilityLine}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="w-full pt-4 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center rounded-full border border-black/[0.07] bg-neutral-100/80 px-2.5 py-0.5 font-mono text-[11px] text-neutral-700 dark:border-white/[0.08] dark:bg-zinc-950/70 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <span className="text-xs font-semibold text-[#111111] dark:text-[#FAFAFA] group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0">
                    View Case Study &rarr;
                  </span>
                </div>
              </div>
            </motion.button>
          </BlurReveal>
        ))}
      </div>
    </section>
  );
}
