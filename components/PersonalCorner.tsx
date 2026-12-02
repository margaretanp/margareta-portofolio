'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Music2, Pause, Play } from 'lucide-react';
import {
  COMMUNITY_ACTIVITIES,
  MUSIC_TRACKS,
  READING_SHELF,
  SERIES_WATCHLIST,
  type MusicTrack,
} from '../data/portfolioData';
import { BlurReveal, FRAMER_SPRING, useReliableInView } from './MotionPrimitives';

interface AppleMusicMeta {
  artworkUrl: string | null;
  previewUrl: string | null;
  trackViewUrl: string | null;
  collectionName: string | null;
  trackTimeMillis: number | null;
}

function formatDurationMs(ms: number | null | undefined, fallback: string): string {
  if (!ms || !Number.isFinite(ms)) return fallback;
  const totalSeconds = Math.round(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

const cardVariants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)', scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function PersonalCorner() {
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [loadingTrackId, setLoadingTrackId] = useState<string | null>(null);
  const [audioUnavailableId, setAudioUnavailableId] = useState<string | null>(null);
  const [trackMeta, setTrackMeta] = useState<Record<string, AppleMusicMeta>>({});
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const shelfRef = useRef<HTMLDivElement | null>(null);
  const shelfVisible = useReliableInView(shelfRef);
  const communityRef = useRef<HTMLDivElement | null>(null);
  const communityVisible = useReliableInView(communityRef);

  const fetchTrackMeta = async (track: MusicTrack, signal?: AbortSignal): Promise<AppleMusicMeta | null> => {
    try {
      const res = await fetch(
        `/api/apple-music?term=${encodeURIComponent(track.searchQuery)}`,
        { signal }
      );
      if (!res.ok) return null;
      const data = (await res.json()) as AppleMusicMeta;
      if (!data.previewUrl && !signal?.aborted) {
        const retryRes = await fetch(
          `/api/apple-music?term=${encodeURIComponent(track.searchQuery)}&_r=1`,
          { signal }
        );
        if (retryRes.ok) {
          return (await retryRes.json()) as AppleMusicMeta;
        }
      }
      return data;
    } catch {
      return null;
    }
  };

  useEffect(() => {
    const controller = new AbortController();

    Promise.all(
      MUSIC_TRACKS.map(async (track) => {
        const data = await fetchTrackMeta(track, controller.signal);
        return data ? ([track.id, data] as const) : null;
      })
    ).then((entries) => {
      if (controller.signal.aborted) return;
      const nextMeta: Record<string, AppleMusicMeta> = {};
      for (const entry of entries) {
        if (entry) {
          nextMeta[entry[0]] = entry[1];
        }
      }
      setTrackMeta(nextMeta);
    });

    return () => {
      controller.abort();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
        audioRef.current = null;
      }
    };
  }, []);

  const stopCurrentAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const playPreviewUrl = (trackId: string, previewUrl: string) => {
    const audio = new Audio(previewUrl);
    audio.volume = 0.85;
    audio.onended = () => {
      setActiveTrackId((current) => (current === trackId ? null : current));
    };
    audio.onerror = () => {
      setActiveTrackId((current) => (current === trackId ? null : current));
      setAudioUnavailableId(trackId);
    };
    audioRef.current = audio;

    setAudioUnavailableId(null);
    setActiveTrackId(trackId);
    audio.play().catch(() => {
      setActiveTrackId((current) => (current === trackId ? null : current));
      setAudioUnavailableId(trackId);
    });
  };

  const handleToggleTrack = async (track: MusicTrack) => {
    if (activeTrackId === track.id) {
      stopCurrentAudio();
      setActiveTrackId(null);
      return;
    }

    stopCurrentAudio();

    const existingUrl = trackMeta[track.id]?.previewUrl;
    if (existingUrl) {
      playPreviewUrl(track.id, existingUrl);
      return;
    }

    // On-demand fetch if preview wasn't loaded yet or returned null on initial fetch
    setLoadingTrackId(track.id);
    const freshMeta = await fetchTrackMeta(track);
    setLoadingTrackId((current) => (current === track.id ? null : current));

    if (freshMeta) {
      setTrackMeta((prev) => ({ ...prev, [track.id]: freshMeta }));
    }

    if (freshMeta?.previewUrl) {
      playPreviewUrl(track.id, freshMeta.previewUrl);
    } else {
      setActiveTrackId(null);
      setAudioUnavailableId(track.id);
    }
  };

  return (
    <section
      id="personal"
      aria-label="Personal Corner: Off the Clock"
      className="scroll-mt-24 space-y-7"
    >
      <BlurReveal>
        <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-neutral-500 dark:text-zinc-400">
          /Off the Clock
        </p>
        <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-[#FAFAFA]">
          Personal Corner
        </h2>
      </BlurReveal>

      {/* Clean 3-Column Editorial Shelf with Staggered Entrances */}
      <motion.div
        ref={shelfRef}
        initial="hidden"
        animate={shelfVisible ? 'visible' : 'hidden'}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.12 } },
        }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch"
      >
        {/* Column 1: On Rotation (Music) */}
        <motion.div variants={cardVariants} className="editorial-card p-6 flex flex-col gap-5">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <h3 className="text-base font-bold tracking-tight text-[#111111] dark:text-[#FAFAFA]">
                On Rotation
              </h3>
              <p className="text-xs text-neutral-500 dark:text-zinc-400 mt-0.5">
                Click any song to toggle equalizer
              </p>
            </div>
            {activeTrackId && (
              <span className="font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                Playing
              </span>
            )}
          </div>

          <div className="space-y-2.5">
            {MUSIC_TRACKS.map((track) => {
              const isPlaying = activeTrackId === track.id;
              const isLoading = loadingTrackId === track.id;
              const isUnavailable = audioUnavailableId === track.id;
              const meta = trackMeta[track.id];
              const artworkUrl = meta?.artworkUrl ?? null;
              const appleLink = meta?.trackViewUrl || track.appleMusicUrl;
              const subtitleAlbum = isUnavailable
                ? 'Preview unavailable — open Apple Music ↗'
                : meta?.collectionName || track.album;
              const displayDuration = isLoading
                ? '...'
                : formatDurationMs(meta?.trackTimeMillis, track.duration);

              return (
                <motion.div
                  key={track.id}
                  whileHover={{ x: 2 }}
                  transition={{ type: 'spring', ...FRAMER_SPRING }}
                  onClick={() => handleToggleTrack(track)}
                  className={`group w-full text-left flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5 transition-colors cursor-pointer ${
                    isPlaying
                      ? 'border-emerald-500/35 bg-emerald-500/[0.07] dark:border-emerald-400/30 dark:bg-emerald-500/10'
                      : 'border-black/[0.06] bg-neutral-50/75 hover:border-black/15 dark:border-white/[0.07] dark:bg-zinc-950/50 dark:hover:border-white/15'
                  }`}
                >
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleToggleTrack(track);
                    }}
                    aria-pressed={isPlaying}
                    aria-label={`${isPlaying ? 'Pause' : 'Play'} ${track.title} by ${track.artist}`}
                    className="flex flex-1 items-center gap-3 min-w-0 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg"
                  >
                    {/* Official Apple Music Album Cover Thumbnail + Play/Pause Overlay */}
                    <span
                      className={`relative inline-flex h-10 w-10 items-center justify-center rounded-lg overflow-hidden shrink-0 border transition-colors ${
                        isPlaying
                          ? 'border-emerald-500/40 shadow-xs'
                          : 'border-black/[0.08] bg-neutral-200/75 text-neutral-600 dark:border-white/[0.08] dark:bg-zinc-800/80 dark:text-zinc-300'
                      }`}
                    >
                      {artworkUrl ? (
                        <img
                          src={artworkUrl}
                          alt={`${track.title} album artwork`}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <Music2 className="h-4 w-4 opacity-60" aria-hidden="true" />
                      )}

                      <span
                        className={`absolute inset-0 flex items-center justify-center bg-black/45 text-white transition-opacity ${
                          isPlaying
                            ? 'opacity-100'
                            : 'opacity-0 group-hover:opacity-100'
                        }`}
                      >
                        {isPlaying ? (
                          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
                        )}
                      </span>
                    </span>

                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-[#111111] dark:text-zinc-100">
                        {track.title}
                      </div>
                      <div className="truncate text-xs text-neutral-500 dark:text-zinc-400">
                        {track.artist} &middot; {subtitleAlbum}
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    {isPlaying ? (
                      <div
                        data-testid={`equalizer-${track.id}`}
                        aria-hidden="true"
                        className="flex items-end gap-[2.5px] h-4 w-4 justify-center"
                      >
                        <motion.span
                          animate={{ scaleY: [0.35, 1, 0.45, 0.9, 0.35] }}
                          transition={{ duration: 0.78, repeat: Infinity, ease: 'easeInOut' }}
                          style={{ transformOrigin: 'bottom center' }}
                          className="h-4 w-[2.5px] rounded-full bg-emerald-600 dark:bg-emerald-400"
                        />
                        <motion.span
                          animate={{ scaleY: [0.85, 0.3, 1, 0.5, 0.85] }}
                          transition={{ duration: 0.66, repeat: Infinity, ease: 'easeInOut', delay: 0.12 }}
                          style={{ transformOrigin: 'bottom center' }}
                          className="h-4 w-[2.5px] rounded-full bg-emerald-600 dark:bg-emerald-400"
                        />
                        <motion.span
                          animate={{ scaleY: [0.4, 0.95, 0.35, 0.8, 0.4] }}
                          transition={{ duration: 0.72, repeat: Infinity, ease: 'easeInOut', delay: 0.24 }}
                          style={{ transformOrigin: 'bottom center' }}
                          className="h-4 w-[2.5px] rounded-full bg-emerald-600 dark:bg-emerald-400"
                        />
                      </div>
                    ) : (
                      <span className="font-mono text-[11px] text-neutral-400 dark:text-zinc-500 tabular-nums">
                        {displayDuration}
                      </span>
                    )}

                    <a
                      href={appleLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      aria-label={`Open ${track.title} on Apple Music`}
                      title="Open on Apple Music"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-black/[0.08] bg-white/80 text-neutral-500 hover:border-black/25 hover:text-[#111111] dark:border-white/[0.1] dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-white/25 dark:hover:text-white transition-colors"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Column 2: Reading Shelf with Scroll-Animated Progress Bars */}
        <motion.div variants={cardVariants} className="editorial-card p-6 flex flex-col gap-5">
          <div>
            <h3 className="text-base font-bold tracking-tight text-[#111111] dark:text-[#FAFAFA]">
              Reading Shelf
            </h3>
            <p className="text-xs text-neutral-500 dark:text-zinc-400 mt-0.5">
              Architecture, craft &amp; durable habits
            </p>
          </div>

          <div className="divide-y divide-black/[0.06] dark:divide-white/[0.08]">
            {READING_SHELF.map((book, idx) => (
              <div key={book.id} className="py-3.5 first:pt-0 last:pb-0 space-y-2">
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#111111] dark:text-zinc-100">
                    {book.title}
                  </h4>
                  <span className="font-mono text-[11px] text-neutral-500 dark:text-zinc-400 tabular-nums whitespace-nowrap shrink-0">
                    {book.status === 'Reading' ? `Reading · ${book.progress}%` : 'Finished'}
                  </span>
                </div>
                <p className="text-xs text-neutral-500 dark:text-zinc-400">{book.author}</p>
                <div className="h-1.5 w-full rounded-full bg-neutral-200/75 dark:bg-zinc-800 overflow-hidden">
                  <motion.div
                    data-testid={`reading-progress-${book.id}`}
                    initial={{ width: '0%' }}
                    animate={{ width: shelfVisible ? `${book.progress}%` : '0%' }}
                    transition={{
                      duration: 1.05,
                      delay: 0.12 + idx * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`h-full rounded-full ${
                      book.status === 'Reading'
                        ? 'bg-emerald-600 dark:bg-emerald-400'
                        : 'bg-neutral-500 dark:bg-zinc-500'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Column 3: Series Watchlist with Hover Lift & Rating Badge Shine */}
        <motion.div variants={cardVariants} className="editorial-card p-6 flex flex-col gap-5">
          <div>
            <h3 className="text-base font-bold tracking-tight text-[#111111] dark:text-[#FAFAFA]">
              Series Watchlist
            </h3>
            <p className="text-xs text-neutral-500 dark:text-zinc-400 mt-0.5">
              Sharp writing &amp; technology stories
            </p>
          </div>

          <div className="space-y-2.5">
            {SERIES_WATCHLIST.map((show) => (
              <motion.div
                key={show.id}
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', ...FRAMER_SPRING }}
                className="group rounded-xl border border-black/[0.06] bg-neutral-50/75 p-3.5 hover:border-black/15 dark:border-white/[0.07] dark:bg-zinc-950/50 dark:hover:border-white/20 transition-colors space-y-1"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#111111] dark:text-zinc-100">
                    {show.title}
                  </h4>
                  <span className="relative overflow-hidden rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums shrink-0">
                    <span className="relative z-10">{show.rating}</span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/55 to-transparent transition-transform duration-700 group-hover:translate-x-full dark:via-emerald-300/25"
                    />
                  </span>
                </div>
                <div className="font-mono text-[11px] text-neutral-500 dark:text-zinc-400">
                  {show.genre}
                </div>
                <p className="text-xs text-neutral-600 dark:text-zinc-400 leading-relaxed">
                  {show.note}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Sub-section: Beyond Code & Community (3-Column Horizontal Grid) */}
      <div className="pt-4 space-y-5">
        <BlurReveal className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-neutral-500 dark:text-zinc-400">
              /Leadership &amp; Creative Ops
            </p>
            <h3 className="mt-1 text-lg sm:text-xl font-bold tracking-tight text-[#111111] dark:text-[#FAFAFA]">
              Beyond Code &amp; Community
            </h3>
          </div>
          <p className="text-xs text-neutral-500 dark:text-zinc-400">
            Campus organizations, partnerships &amp; creative campaigns
          </p>
        </BlurReveal>

        <motion.div
          ref={communityRef}
          initial="hidden"
          animate={communityVisible ? 'visible' : 'hidden'}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch"
        >
          {COMMUNITY_ACTIVITIES.map((activity) => (
            <motion.article
              key={activity.id}
              variants={cardVariants}
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', ...FRAMER_SPRING }}
              className="group editorial-card rounded-2xl border border-black/[0.08] bg-white/70 backdrop-blur-md p-6 flex flex-col justify-between gap-4 hover:border-black/15 dark:border-white/[0.08] dark:bg-zinc-900/60 dark:hover:border-white/20 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-400 truncate">
                    {activity.organization}
                  </span>
                  <span className="relative overflow-hidden rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums whitespace-nowrap shrink-0">
                    <span className="relative z-10">{activity.period}</span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/55 to-transparent transition-transform duration-700 group-hover:translate-x-full dark:via-emerald-300/25"
                    />
                  </span>
                </div>

                <h4 className="text-sm sm:text-base font-bold tracking-tight text-[#111111] dark:text-[#FAFAFA] leading-snug">
                  {activity.role}
                </h4>
              </div>

              <p className="text-xs leading-relaxed text-neutral-600 dark:text-zinc-400">
                {activity.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
