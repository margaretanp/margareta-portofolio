'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, FileText, Moon, MoreHorizontal, PawPrint, Sun, X } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import { FRAMER_SPRING } from './MotionPrimitives';

interface NavbarProps {
  isDarkMode: boolean;
  onToggleTheme: () => void;
  catEnabled: boolean;
  onToggleCat: () => void;
}

const NAV_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Services', href: '#services' },
  { label: 'Works', href: '#works' },
  { label: 'CV', href: '#cv-deck' },
  { label: 'Personal', href: '#personal' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar({
  isDarkMode,
  onToggleTheme,
  catEnabled,
  onToggleCat,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-max max-w-[calc(100vw-1.25rem)]">
      {/* Dynamic Island Floating Dark Pill */}
      <motion.div
        layout
        transition={{ type: 'spring', ...FRAMER_SPRING }}
        className="flex items-center gap-2 sm:gap-2.5 rounded-full bg-zinc-950/90 text-white px-3.5 sm:px-4 py-2 shadow-xl backdrop-blur-md border border-white/10"
      >
        {/* Brand Mark */}
        <motion.a
          layout="position"
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="text-sm sm:text-base font-extrabold tracking-tight text-white px-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-full"
        >
          {PROFILE_INFO.brandMark}
        </motion.a>

        <span aria-hidden="true" className="h-4 w-px bg-white/15 shrink-0" />

        {/* Compact Menu Pill (...) that expands smoothly with Framer Motion layout */}
        <div className="flex items-center gap-1.5">
          <motion.button
            layout="position"
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="dynamic-island-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            title={menuOpen ? 'Collapse menu' : 'Expand navigation links'}
            className={`inline-flex h-8 items-center justify-center gap-1 rounded-full px-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
              menuOpen
                ? 'bg-white text-zinc-950'
                : 'bg-white/10 text-zinc-200 hover:bg-white/20 hover:text-white'
            }`}
          >
            {menuOpen ? (
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
            )}
            <span className="sr-only">{menuOpen ? 'Close menu' : 'Menu'}</span>
          </motion.button>

          {/* Desktop Inline Dynamic Island Expanded Links */}
          <AnimatePresence initial={false}>
            {menuOpen && (
              <motion.nav
                id="dynamic-island-nav"
                aria-label="Primary navigation"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ type: 'spring', ...FRAMER_SPRING }}
                className="hidden md:flex items-center gap-1 overflow-hidden"
              >
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-full px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:bg-white/12 hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    {item.label}
                  </a>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
        </div>

        <span aria-hidden="true" className="h-4 w-px bg-white/15 shrink-0" />

        {/* Quick Toggles: Google Drive CV ↗, Cat Cursor 🐾, Light/Dark Theme ☀️/🌙 */}
        <motion.div layout="position" className="relative z-10 flex items-center gap-1.5 shrink-0">
          <a
            href={PROFILE_INFO.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open CV on Google Drive"
            title="Open CV on Google Drive"
            className="inline-flex h-8 items-center gap-1 rounded-full bg-white px-3 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <FileText className="h-3 w-3" aria-hidden="true" />
            <span>CV</span>
            <ExternalLink className="h-2.5 w-2.5 opacity-75" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onToggleCat}
            aria-pressed={catEnabled}
            aria-label={catEnabled ? 'Disable Custom Cat Cursor' : 'Enable Custom Cat Cursor'}
            title={catEnabled ? 'Custom Cat Cursor: ON' : 'Custom Cat Cursor: OFF (OS Cursor)'}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
              catEnabled
                ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                : 'border-white/12 bg-white/8 text-zinc-400 hover:text-white hover:bg-white/15'
            }`}
          >
            <PawPrint className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex h-8 w-8 sm:w-auto sm:px-2.5 items-center justify-center gap-1.5 rounded-full border border-white/12 bg-white/8 text-xs font-medium text-zinc-100 hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            {isDarkMode ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-zinc-200" aria-hidden="true" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>
        </motion.div>
      </motion.div>

      {/* Mobile Dropdown Pill Expansion (prevents horizontal overflow on narrow viewports) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ type: 'spring', ...FRAMER_SPRING }}
            className="md:hidden mt-2 flex flex-wrap items-center justify-center gap-1.5 rounded-2xl bg-zinc-950/95 px-3 py-2.5 text-white shadow-xl backdrop-blur-md border border-white/10"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-full px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/12 hover:text-white transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
