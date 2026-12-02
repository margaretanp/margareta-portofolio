'use client';

import { useEffect, useRef, useState } from 'react';
import { stepCatCursor, type CatCursorState } from '../utils/portfolioLogic';

interface CatCompanionProps {
  enabled: boolean;
  isDarkMode: boolean;
}

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, [role="button"], label, [data-cursor="pointer"], [role="tab"], [role="gridcell"], [role="radio"]';

const IDLE_SLEEP_MS = 1500;

export function CatCompanion({ enabled, isDarkMode }: CatCompanionProps) {
  const [isFinePointer, setIsFinePointer] = useState<boolean>(true);

  const isActive = enabled && isFinePointer;

  const cursorNodeRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({
    x: -100,
    y: -100,
    visible: false,
    lastMoveTime: 0,
  });
  const stateRef = useRef<CatCursorState>({
    x: -100,
    y: -100,
    tiltDeg: 0,
    isSleeping: false,
    accumulatedDistance: 0,
  });

  const [isVisible, setIsVisible] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isSleeping, setIsSleeping] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  // Watch pointer capability so touch/mobile automatically disables custom cursor
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine)');
    const update = () => setIsFinePointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Globally hide OS cursor when Custom Cat Cursor is active on fine-pointer desktop
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    if (isActive) {
      root.classList.add('custom-cat-cursor');
      root.style.cursor = 'none';
      body.style.cursor = 'none';
    } else {
      root.classList.remove('custom-cat-cursor');
      root.style.cursor = '';
      body.style.cursor = '';
    }

    return () => {
      root.classList.remove('custom-cat-cursor');
      root.style.cursor = '';
      body.style.cursor = '';
    };
  }, [isActive]);

  useEffect(() => {
    if (!isActive) {
      return;
    }

    const pointer = pointerRef.current;

    const handleMouseMove = (event: MouseEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.lastMoveTime = Date.now();

      if (!pointer.visible) {
        pointer.visible = true;
        stateRef.current.x = event.clientX;
        stateRef.current.y = event.clientY;
        setIsVisible(true);
      }

      setIsSleeping(false);

      const target = event.target as HTMLElement | null;
      const interactive = Boolean(target && target.closest(INTERACTIVE_SELECTOR));
      setIsHoveringInteractive((prev) => (prev === interactive ? prev : interactive));
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);
    const handleMouseLeave = () => {
      pointer.visible = false;
      setIsVisible(false);
      setIsPressed(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    let rafId = 0;
    const tick = () => {
      if (pointer.visible) {
        const idleMs = Date.now() - pointer.lastMoveTime;
        const { next } = stepCatCursor(
          stateRef.current,
          pointer.x,
          pointer.y,
          idleMs
        );
        stateRef.current = next;

        if (cursorNodeRef.current) {
          cursorNodeRef.current.style.transform = `translate3d(${next.x}px, ${next.y}px, 0)`;
        }

        const nextSleeping = idleMs >= IDLE_SLEEP_MS;
        setIsSleeping((prev) => (prev === nextSleeping ? prev : nextSleeping));
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.cancelAnimationFrame(rafId);
      pointer.visible = false;
      queueMicrotask(() => {
        setIsVisible(false);
        setIsSleeping(false);
        setIsPressed(false);
      });
    };
  }, [isActive]);

  if (!isActive) return null;

  // Grey-and-white tabby sticker palette with crisp white outer border for Light & Dark Mode
  const greyCoat = '#8B93A1';
  const greyStripe = '#5E6675';
  const whiteFur = '#FFFFFF';
  const inkOutline = '#1F242D';
  const stickerBorder = '#FFFFFF';
  const pawPink = '#F48FB1';
  const padHighlight = '#FBCFE8';
  const accentAmber = '#F59E0B';
  const shadowColor = isDarkMode ? 'rgba(0, 0, 0, 0.55)' : 'rgba(15, 23, 42, 0.24)';

  const isPawMode = !isSleeping && (isHoveringInteractive || isPressed);

  const catState = isSleeping
    ? 'sleeping'
    : isPressed
      ? 'active'
      : isHoveringInteractive
        ? 'hovering'
        : 'default';

  // Exact click hotspot offsets so the pointer tip lands 1:1 on (x, y)
  const hotspotOffset = isSleeping
    ? 'translate(-28px, -24px)'
    : isPawMode
      ? 'translate(-24px, -13px)' // Top-center of the whole rounded cat paw
      : 'translate(-11px, -7px)'; // Top-left ear tip of the startled arrow cat

  const transformOrigin = isSleeping
    ? '28px 24px'
    : isPawMode
      ? '24px 13px'
      : '11px 7px';

  return (
    <div
      aria-hidden="true"
      data-testid="cat-companion"
      data-cat-state={catState}
      className="pointer-events-none fixed top-0 left-0 inset-0 z-[9999] overflow-hidden"
    >
      <div
        ref={cursorNodeRef}
        style={{
          opacity: isVisible ? 1 : 0,
          transform: 'translate3d(-100px, -100px, 0)',
        }}
        className="fixed left-0 top-0 will-change-transform transition-opacity duration-150"
      >
        <div
          className="relative transition-transform duration-100 ease-out"
          style={{
            transformOrigin,
            transform: isPressed
              ? `${hotspotOffset} scale(0.88)`
              : `${hotspotOffset} scale(1)`,
          }}
        >
          {isSleeping ? (
            /* STATE 4 — IDLE / SLEEPING (> 1.5s): Curled-up grey-and-white tabby sticker + Zzz */
            <div className="relative animate-cat-breathe" style={{ transformOrigin: '28px 30px' }}>
              <div className="pointer-events-none absolute -top-2 right-0 flex items-end gap-0.5 font-mono font-extrabold text-[#1F242D] dark:text-white select-none drop-shadow-[0_1px_1px_rgba(255,255,255,0.95)] dark:drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                <span className="animate-cat-zzz text-[11px] leading-none">Z</span>
                <span
                  className="animate-cat-zzz text-[9px] leading-none"
                  style={{ animationDelay: '0.45s' }}
                >
                  z
                </span>
                <span
                  className="animate-cat-zzz text-[7.5px] leading-none"
                  style={{ animationDelay: '0.9s' }}
                >
                  z
                </span>
              </div>

              <svg
                width="58"
                height="46"
                viewBox="0 0 58 46"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ filter: `drop-shadow(0 2px 5px ${shadowColor})` }}
              >
                {/* White sticker outer backing */}
                <g
                  stroke={stickerBorder}
                  strokeWidth="5.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                >
                  <ellipse cx="29" cy="28" rx="19" ry="11.5" />
                  <path d="M12 18L10 9.5L19 14Z" />
                  <path d="M26 14L33.5 9.5L32.5 18.5Z" />
                  <ellipse cx="22" cy="25.5" rx="11.5" ry="9.5" />
                  <path d="M44 33C48 30 48.5 22.5 42.5 20.5" />
                </g>

                {/* Curled-up tabby body */}
                <ellipse
                  cx="30.5"
                  cy="29.5"
                  rx="17.5"
                  ry="10.2"
                  fill={greyCoat}
                  stroke={inkOutline}
                  strokeWidth="1.6"
                />
                {/* Tabby stripes on sleeping back */}
                <path
                  d="M34 21.2C35.5 23 36 25.2 35.2 27.5M40.5 22.5C41.8 24.5 42 26.8 41 28.8"
                  stroke={greyStripe}
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
                {/* Curled tail tucked in front */}
                <path
                  d="M44.5 33.5C40.5 38.5 27.5 39.5 20 37.5"
                  stroke={inkOutline}
                  strokeWidth="4.6"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M44.5 33.5C40.5 38.5 27.5 39.5 20 37.5"
                  stroke={greyCoat}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Little white front paws */}
                <ellipse
                  cx="16"
                  cy="36"
                  rx="4.5"
                  ry="2.6"
                  fill={whiteFur}
                  stroke={inkOutline}
                  strokeWidth="1.4"
                />
                <ellipse
                  cx="24.5"
                  cy="36.8"
                  rx="4.2"
                  ry="2.5"
                  fill={whiteFur}
                  stroke={inkOutline}
                  strokeWidth="1.4"
                />

                {/* Sleeping cat head */}
                <path
                  d="M12.5 18.5L10.5 10L18.8 14.5Z"
                  fill={greyCoat}
                  stroke={inkOutline}
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M25.8 14.5L33 10L32 18.5Z"
                  fill={greyCoat}
                  stroke={inkOutline}
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path d="M13 17.2L12.1 12.2L16.6 15Z" fill={pawPink} />
                <path d="M27.6 15L31.4 12.2L30.8 17.2Z" fill={pawPink} />

                <ellipse
                  cx="22"
                  cy="24.8"
                  rx="11.2"
                  ry="9"
                  fill={greyCoat}
                  stroke={inkOutline}
                  strokeWidth="1.6"
                />
                {/* Forehead tabby mark */}
                <path
                  d="M20.5 16.5V19M23 16.5V19"
                  stroke={greyStripe}
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                {/* White muzzle & cheeks */}
                <path
                  d="M14.5 27.5C15.8 24 19 22.8 22 24.4C25 22.8 28.2 24 29.5 27.5C29.5 31 26 33.4 22 33.4C18 33.4 14.5 31 14.5 27.5Z"
                  fill={whiteFur}
                />
                {/* Peaceful closed eyes */}
                <path
                  d="M15.6 24.8C16.8 26.2 18.6 26.2 19.6 24.8"
                  stroke={inkOutline}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M24.4 24.8C25.4 26.2 27.2 26.2 28.4 24.8"
                  stroke={inkOutline}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                {/* Pink nose & serene smile */}
                <ellipse cx="22" cy="27.2" rx="1.4" ry="1" fill={pawPink} />
                <path
                  d="M20.4 28.8C21 29.6 21.8 29.6 22 28.6C22.2 29.6 23 29.6 23.6 28.8"
                  stroke={inkOutline}
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                {/* Thin whiskers */}
                <path
                  d="M12 25.5L8.5 25M12 27.5L8.5 28M32 25.5L35.5 25M32 27.5L35.5 28"
                  stroke={inkOutline}
                  strokeWidth="1"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          ) : isPawMode ? (
            /* STATE 2 (Hover Pointer) & STATE 3 (Active / Click): Whole cute chubby grey-and-white cat paw */
            <svg
              width="48"
              height="52"
              viewBox="0 0 48 52"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ filter: `drop-shadow(0 2px 5px ${shadowColor})` }}
            >
              {/* State 3: Soft pink click ripple expanding from center of main paw pad (24, 30) */}
              {isPressed ? (
                <g>
                  <circle
                    cx="24"
                    cy="30"
                    r="16"
                    fill="rgba(244, 143, 177, 0.24)"
                    stroke="rgba(244, 143, 177, 0.72)"
                    strokeWidth="1.6"
                    className="animate-cat-ripple"
                    style={{ transformOrigin: '24px 30px' }}
                  />
                  <circle
                    cx="24"
                    cy="30"
                    r="10.5"
                    fill="rgba(244, 143, 177, 0.32)"
                  />
                </g>
              ) : (
                /* State 2: 3 small sparkle accent lines above the rounded paw arch */
                <g stroke={accentAmber} strokeWidth="2" strokeLinecap="round">
                  <line x1="24" y1="3" x2="24" y2="7" />
                  <line x1="15.5" y1="5.5" x2="18" y2="8.6" />
                  <line x1="32.5" y1="5.5" x2="30" y2="8.6" />
                </g>
              )}

              {/* White sticker outer backing */}
              <g
                stroke={stickerBorder}
                strokeWidth="5.5"
                strokeLinejoin="round"
                strokeLinecap="round"
              >
                <path d="M14.5 48V38.5C10.8 36 8.5 31.8 8.5 26.8C8.5 21.8 11.2 18.2 14.5 17.5C15.5 14.5 18.5 13 21.2 14.2C22.2 12.8 25.8 12.8 26.8 14.2C29.5 13 32.5 14.5 33.5 17.5C36.8 18.2 39.5 21.8 39.5 26.8C39.5 31.8 37.2 36 33.5 38.5V48H14.5Z" />
              </g>

              {/* Whole chubby rounded paw base (white fur) */}
              <path
                d="M14.5 48V38.5C10.8 36 8.5 31.8 8.5 26.8C8.5 21.8 11.2 18.2 14.5 17.5C15.5 14.5 18.5 13 21.2 14.2C22.2 12.8 25.8 12.8 26.8 14.2C29.5 13 32.5 14.5 33.5 17.5C36.8 18.2 39.5 21.8 39.5 26.8C39.5 31.8 37.2 36 33.5 38.5V48H14.5Z"
                fill={whiteFur}
                stroke={inkOutline}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />

              {/* Grey tabby wrist with subtle stripes at bottom */}
              <path
                d="M15 40.2C19.5 39 28.5 39 33 41V47.4H15V40.2Z"
                fill={greyCoat}
              />
              <path
                d="M15.4 42.8H23.5M23 45.6H32.6"
                stroke={greyStripe}
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              {/* Clean ink outline over wrist */}
              <path
                d="M14.5 48V38.5C10.8 36 8.5 31.8 8.5 26.8C8.5 21.8 11.2 18.2 14.5 17.5C15.5 14.5 18.5 13 21.2 14.2C22.2 12.8 25.8 12.8 26.8 14.2C29.5 13 32.5 14.5 33.5 17.5C36.8 18.2 39.5 21.8 39.5 26.8C39.5 31.8 37.2 36 33.5 38.5V48H14.5Z"
                stroke={inkOutline}
                strokeWidth="1.6"
                strokeLinejoin="round"
                fill="none"
              />

              {/* 4 pastel pink oval toe beans arranged in a gentle curved arc */}
              <ellipse
                cx="13.5"
                cy="23"
                rx="2.2"
                ry="2.8"
                transform="rotate(-18 13.5 23)"
                fill={pawPink}
                stroke={inkOutline}
                strokeWidth="1.1"
              />
              <ellipse
                cx="20"
                cy="19.2"
                rx="2.3"
                ry="2.9"
                transform="rotate(-6 20 19.2)"
                fill={pawPink}
                stroke={inkOutline}
                strokeWidth="1.1"
              />
              <ellipse
                cx="28"
                cy="19.2"
                rx="2.3"
                ry="2.9"
                transform="rotate(6 28 19.2)"
                fill={pawPink}
                stroke={inkOutline}
                strokeWidth="1.1"
              />
              <ellipse
                cx="34.5"
                cy="23"
                rx="2.2"
                ry="2.8"
                transform="rotate(18 34.5 23)"
                fill={pawPink}
                stroke={inkOutline}
                strokeWidth="1.1"
              />

              {/* 1 soft pastel pink main central paw pad (rounded inverted heart / triangle) */}
              <path
                d="M17.5 31.5C17.5 28 20.5 25.2 24 25.2C27.5 25.2 30.5 28 30.5 31.5C30.5 34.2 28.2 35.6 25.8 34.8C24.6 34.4 23.4 34.4 22.2 34.8C19.8 35.6 17.5 34.2 17.5 31.5Z"
                fill={pawPink}
                stroke={inkOutline}
                strokeWidth="1.2"
              />
              <ellipse cx="21.8" cy="29.4" rx="1.8" ry="0.9" fill={padHighlight} opacity="0.85" />
            </svg>
          ) : (
            /* STATE 1 — DEFAULT CURSOR: Startled arrow-shaped grey-and-white tabby sticker */
            <svg
              width="54"
              height="52"
              viewBox="0 0 54 52"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ filter: `drop-shadow(0 2px 5px ${shadowColor})` }}
            >
              {/* White sticker outer backing */}
              <g
                stroke={stickerBorder}
                strokeWidth="5.5"
                strokeLinejoin="round"
                strokeLinecap="round"
              >
                <path d="M11 7L19 14L27 7L29 18L39 22L32 29L35 42L24 35L14 43L14 29L7 22L10 15Z" />
                <ellipse cx="19.5" cy="21.5" rx="11.5" ry="9.5" />
                <path d="M35 33C40 31.5 43.5 27 42 23.5" />
              </g>

              {/* Cute curled grey tail */}
              <path
                d="M34.5 33.5C39.5 32.5 44 28 42.5 23.5C41.5 21 38.5 22.5 39.2 25.5C39.6 27.5 37.5 30 34 30.5"
                fill={greyCoat}
                stroke={inkOutline}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Arrow-angled tiny tabby body (pointing top-left) */}
              <path
                d="M12.5 27.5L13.5 42.5L23.5 34.5L35 42L31.5 24.5L22 20.5Z"
                fill={greyCoat}
                stroke={inkOutline}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* Tabby stripes on body */}
              <path
                d="M28 27.5L32 26.5M29 31.5L33 30.8"
                stroke={greyStripe}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              {/* Tiny white front & back paws */}
              <ellipse
                cx="14.5"
                cy="40.5"
                rx="2.8"
                ry="2.1"
                fill={whiteFur}
                stroke={inkOutline}
                strokeWidth="1.3"
              />
              <ellipse
                cx="33.5"
                cy="40.5"
                rx="2.8"
                ry="2.1"
                fill={whiteFur}
                stroke={inkOutline}
                strokeWidth="1.3"
              />

              {/* Left ear (exact pointer hotspot tip at 11, 7) */}
              <path
                d="M11 7L19.5 14L10.5 18.5Z"
                fill={greyCoat}
                stroke={inkOutline}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* Right ear */}
              <path
                d="M27.5 7.5L29.5 18.5L21 14.5Z"
                fill={greyCoat}
                stroke={inkOutline}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* Pink inner ears */}
              <path d="M12.2 10.2L17 13.8L12.2 16Z" fill={pawPink} />
              <path d="M26.2 10.5L27.4 16L23 14.2Z" fill={pawPink} />

              {/* Cat head */}
              <ellipse
                cx="20"
                cy="21.8"
                rx="11.2"
                ry="9.2"
                fill={greyCoat}
                stroke={inkOutline}
                strokeWidth="1.6"
              />
              {/* Forehead tabby stripes */}
              <path
                d="M18.5 13.2V15.5M21 13.2V15.5"
                stroke={greyStripe}
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              {/* White startled muzzle */}
              <path
                d="M12.5 24.5C13.8 21.5 17 20.5 20 22C23 20.5 26.2 21.5 27.5 24.5C27.5 28 24 30.2 20 30.2C16 30.2 12.5 28 12.5 24.5Z"
                fill={whiteFur}
              />

              {/* Startled round white eyes with small pupils */}
              <circle
                cx="15.4"
                cy="20.6"
                r="3.2"
                fill={whiteFur}
                stroke={inkOutline}
                strokeWidth="1.4"
              />
              <circle
                cx="24.6"
                cy="20.6"
                r="3.2"
                fill={whiteFur}
                stroke={inkOutline}
                strokeWidth="1.4"
              />
              <circle cx="15.4" cy="20.6" r="1.2" fill={inkOutline} />
              <circle cx="24.6" cy="20.6" r="1.2" fill={inkOutline} />

              {/* Pink nose & startled open oval mouth */}
              <ellipse cx="20" cy="23.2" rx="1.2" ry="0.9" fill={pawPink} />
              <ellipse
                cx="20"
                cy="26.2"
                rx="1.8"
                ry="2.2"
                fill="#F87171"
                stroke={inkOutline}
                strokeWidth="1.2"
              />

              {/* Thin whiskers */}
              <path
                d="M10.5 22.8L6.5 22.2M10.5 24.8L6.5 25.5M29.5 22.8L33.5 22.2M29.5 24.8L33.5 25.5"
                stroke={inkOutline}
                strokeWidth="1.05"
                strokeLinecap="round"
              />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}
