'use client';

import { useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import {
  filterProjectsByCategory,
  type ProjectCategory,
  type ProjectItem,
} from '../utils/portfolioLogic';
import { ProjectArchitectureDiagram } from './ProjectArchitectureDiagram';

const FILTER_TABS: ProjectCategory[] = ['All', 'Backend', 'Frontend', 'Data', 'QA'];

interface WorkAndStackSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function WorkAndStackSection({ onSelectProject }: WorkAndStackSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [isDragging, setIsDragging] = useState(false);

  const sliderRef = useRef<HTMLDivElement | null>(null);
  const isMouseDownRef = useRef(false);
  const dragStartXRef = useRef(0);
  const scrollStartLeftRef = useRef(0);
  const hasDraggedRef = useRef(false);

  const visibleProjects = useMemo(
    () => filterProjectsByCategory(PROJECTS, activeFilter),
    [activeFilter]
  );

  const handleSelectFilter = (category: ProjectCategory) => {
    setActiveFilter(category);
    if (sliderRef.current) {
      sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const handleScrollBy = (delta: number) => {
    sliderRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const handleMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    const el = sliderRef.current;
    if (!el) return;
    isMouseDownRef.current = true;
    hasDraggedRef.current = false;
    dragStartXRef.current = event.clientX;
    scrollStartLeftRef.current = el.scrollLeft;
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!isMouseDownRef.current) return;
    const el = sliderRef.current;
    if (!el) return;

    const dx = event.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) {
      hasDraggedRef.current = true;
      if (!isDragging) {
        setIsDragging(true);
      }
      el.scrollLeft = scrollStartLeftRef.current - dx;
    }
  };

  const stopDragging = () => {
    isMouseDownRef.current = false;
    if (isDragging) {
      setIsDragging(false);
    }
  };

  const handleCardClick = (project: ProjectItem) => {
    if (hasDraggedRef.current) {
      hasDraggedRef.current = false;
      return;
    }
    onSelectProject(project);
  };

  const handleCardKeyDown = (event: KeyboardEvent<HTMLElement>, project: ProjectItem) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelectProject(project);
    }
  };

  const getProjectNumber = (id: string) => {
    const idx = PROJECTS.findIndex((item) => item.id === id);
    return String(idx >= 0 ? idx + 1 : 1).padStart(2, '0');
  };

  return (
    <section id="works" aria-label="Featured Projects" className="relative scroll-mt-24 space-y-6">
      {/* Header: Title + Category Filters + Slider Navigation Arrows */}
      <div className="relative z-30 pointer-events-auto flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-neutral-500 dark:text-zinc-400">
            /Selected Works
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-[#FAFAFA]">
            Featured Projects
          </h2>
          <p
            data-testid="projects-count-indicator"
            className="mt-1.5 font-mono text-[11px] text-neutral-500 dark:text-zinc-400 tabular-nums"
          >
            Showing {visibleProjects.length} of {PROJECTS.length} projects &middot; Drag or click a card
          </p>
        </div>

        <div className="relative z-30 pointer-events-auto flex flex-wrap items-center gap-2.5">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-black/[0.08] bg-white/80 p-1 backdrop-blur-md dark:border-white/[0.08] dark:bg-zinc-900/75"
          >
            {FILTER_TABS.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectFilter(category)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    isSelected
                      ? 'text-white dark:text-[#0A0A0B]'
                      : 'text-neutral-600 hover:text-[#111111] dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="active-work-filter"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="pointer-events-none absolute inset-0 rounded-full bg-[#111111] dark:bg-[#FAFAFA]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => handleScrollBy(-380)}
              aria-label="Scroll projects left"
              title="Previous projects"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.1] bg-white/85 text-[#111111] hover:border-black/25 hover:bg-white dark:border-white/[0.12] dark:bg-zinc-900/80 dark:text-[#FAFAFA] dark:hover:border-white/25 dark:hover:bg-zinc-800 backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => handleScrollBy(380)}
              aria-label="Scroll projects right"
              title="Next projects"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.1] bg-white/85 text-[#111111] hover:border-black/25 hover:bg-white dark:border-white/[0.12] dark:bg-zinc-900/80 dark:text-[#FAFAFA] dark:hover:border-white/25 dark:hover:bg-zinc-800 backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Empty Filter Fallback */}
      {visibleProjects.length === 0 ? (
        <div
          data-testid="projects-empty-state"
          className="rounded-3xl border border-black/[0.08] bg-white p-8 text-center space-y-3 dark:border-white/[0.1] dark:bg-zinc-900/80"
        >
          <p className="text-sm font-medium text-neutral-600 dark:text-zinc-400">
            No projects found for the{' '}
            <span className="font-semibold text-[#111111] dark:text-[#FAFAFA]">{activeFilter}</span>{' '}
            category.
          </p>
          <button
            type="button"
            onClick={() => handleSelectFilter('All')}
            className="inline-flex h-9 items-center rounded-full bg-[#111111] px-4 text-xs font-semibold text-white hover:bg-neutral-800 dark:bg-[#FAFAFA] dark:text-[#0A0A0B] dark:hover:bg-zinc-200 transition-colors cursor-pointer"
          >
            Reset Filter to All
          </button>
        </div>
      ) : (
        /* Horizontal Interactive Perspective Card Slider */
        <div
          ref={sliderRef}
          data-testid="projects-slider"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          onDragStart={(event) => event.preventDefault()}
          className={`flex gap-5 overflow-x-auto pb-8 pt-5 px-4 sm:px-8 -mx-4 sm:-mx-8 no-scrollbar select-none ${
            isDragging
              ? 'cursor-grabbing'
              : 'snap-x snap-mandatory scroll-smooth cursor-grab'
          }`}
        >
          {visibleProjects.map((project, index) => {
            const tiltClass = index % 2 === 0 ? 'rotate-[-1.5deg]' : 'rotate-[1.5deg]';
            return (
              <motion.article
                key={project.id}
                role="button"
                tabIndex={0}
                aria-label={`Open case study for ${project.title}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index, 5) * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => handleCardClick(project)}
                onKeyDown={(event) => handleCardKeyDown(event, project)}
                className={`w-[290px] sm:w-[340px] shrink-0 snap-center group relative flex flex-col overflow-hidden rounded-3xl border border-black/[0.08] bg-white shadow-sm transition-all duration-300 dark:border-white/[0.1] dark:bg-zinc-900/80 ${tiltClass} hover:rotate-0 hover:-translate-y-2 hover:shadow-xl hover:border-black/20 dark:hover:border-white/25 dark:hover:shadow-black/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer`}
              >
                {/* Top: Architecture Diagram Header */}
                <div className="relative w-full overflow-hidden border-b border-black/[0.06] dark:border-white/[0.06] bg-zinc-50/70 dark:bg-zinc-950/50">
                  <ProjectArchitectureDiagram
                    projectId={project.id}
                    ndaProtected={project.ndaProtected}
                    confidentialityTag={project.confidentialityTag}
                  />

                  <div className="pointer-events-none absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-white/90 dark:bg-zinc-950/85 backdrop-blur-md px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-800 dark:text-zinc-200 border border-black/[0.07] dark:border-white/[0.1]">
                    <span>{getProjectNumber(project.id)}</span>
                    <span aria-hidden="true">/</span>
                    <span className="text-emerald-700 dark:text-emerald-400">
                      {project.categories.join(' • ')}
                    </span>
                  </div>

                  <span className="pointer-events-none absolute top-3 right-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 dark:bg-zinc-950/85 backdrop-blur-md border border-black/[0.07] dark:border-white/[0.1] text-neutral-700 dark:text-zinc-200 group-hover:bg-[#111111] group-hover:text-white dark:group-hover:bg-[#FAFAFA] dark:group-hover:text-[#0A0A0B] transition-colors">
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>

                {/* Bottom: Clean Visual-First Summary */}
                <div className="p-5 flex flex-1 flex-col justify-between gap-2.5">
                  <div className="space-y-2">
                    <div className="font-mono text-[10.5px] uppercase tracking-wider text-neutral-500 dark:text-zinc-400 truncate tabular-nums">
                      {project.role} &bull; {project.year}
                    </div>

                    <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#111111] dark:text-[#FAFAFA] leading-snug line-clamp-2 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400 line-clamp-2">
                    {project.summary}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </section>
  );
}
