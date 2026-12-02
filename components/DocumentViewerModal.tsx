'use client';

import { useEffect } from 'react';
import { ArrowUpRight, FileText, X } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import { CV_IFRAME_HTML, resolveGoogleDrivePreviewUrl } from '../utils/samplePdf';

interface DocumentViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DocumentViewerModal({ isOpen, onClose }: DocumentViewerModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const drivePreviewUrl = resolveGoogleDrivePreviewUrl(PROFILE_INFO.cvUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="doc-viewer-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex flex-col w-full max-w-4xl h-[84vh] overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-2xl dark:border-white/[0.1] dark:bg-zinc-900"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-black/[0.06] dark:border-white/[0.08] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-200 shrink-0">
              <FileText className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="doc-viewer-title"
                className="truncate text-sm sm:text-base font-bold text-slate-950 dark:text-zinc-50"
              >
                CV &mdash; {PROFILE_INFO.name}
              </h2>
              <p className="font-mono text-[11px] text-slate-500 dark:text-zinc-400 tabular-nums">
                Google Drive PDF &middot; Inline Web Preview
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={PROFILE_INFO.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-slate-900 px-3.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white transition-colors whitespace-nowrap"
            >
              <span>Open on Google Drive</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview modal"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.08] text-slate-500 hover:text-slate-950 dark:border-white/[0.1] dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-slate-100 dark:bg-zinc-950 p-3 sm:p-4 flex items-center justify-center">
          {drivePreviewUrl ? (
            <iframe
              title={`Curriculum Vitae Preview — ${PROFILE_INFO.name}`}
              src={drivePreviewUrl}
              className="h-full w-full rounded-xl border border-black/[0.06] dark:border-white/[0.08] bg-white"
            />
          ) : (
            <iframe
              title={`Curriculum Vitae Preview — ${PROFILE_INFO.name}`}
              srcDoc={CV_IFRAME_HTML}
              className="h-full w-full rounded-xl border border-black/[0.06] dark:border-white/[0.08] bg-white"
            />
          )}
        </div>
      </div>
    </div>
  );
}
