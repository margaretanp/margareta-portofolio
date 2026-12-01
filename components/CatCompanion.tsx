'use client';

import { useEffect, useRef, useState } from 'react';
import { stepCatCursor, type CatCursorState } from '../utils/portfolioLogic';

interface PawPrint {
  id: number;
  x: number;
  y: number;
  angle: number;
}

interface CatCompanionProps {
  enabled: boolean;
  isDarkMode: boolean;
}

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, [role="button"], [role="tab"], [role="gridcell"], [role="radio"]';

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
  const pawIdRef = useRef(0);

  const [isVisible, setIsVisible] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isSleeping, setIsSleeping] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [pawPrints, setPawPrints] = useState<PawPrint[]>([]);

  // Watch pointer capability so touch/mobile automatically disables custom cursor
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: coarse)');
    const update = () => setIsFinePointer(!mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Globally hide OS cursor when Custom Cat Cursor is active on fine-pointer desktop
  useEffect(() => {
    const root = document.documentElement;
    if (isActive) {
      root.classList.add('custom-cat-cursor-active');
    } else {
      root.classList.remove('custom-cat-cursor-active');
    }
    return () => {
      root.classList.remove('custom-cat-cursor-active');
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

      const target = event.target as HTMLElement | null;
      const interactive = Boolean(target && target.closest(INTERACTIVE_SELECTOR));
      setIsHoveringInteractive((prev) => (prev === interactive ? prev : interactive));
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);
    const handleMouseLeave = () => {
      pointer.visible = false;
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    let rafId = 0;
    const tick = () => {
      if (pointer.visible) {
        const idleMs = Date.now() - pointer.lastMoveTime;
        const { next, spawnPaw } = stepCatCursor(
          stateRef.current,
          pointer.x,
          pointer.y,
          idleMs
        );
        const prevSleeping = stateRef.current.isSleeping;
        stateRef.current = next;

        if (cursorNodeRef.current) {
          // Exact 1:1 pointer hotspot tracking (0px offset) + subtle horizontal tilt
          cursorNodeRef.current.style.transform = `translate3d(${next.x}px, ${next.y}px, 0) rotate(${next.tiltDeg.toFixed(2)}deg)`;
        }

        if (prevSleeping !== next.isSleeping) {
          setIsSleeping(next.isSleeping);
        }

        if (spawnPaw) {
          const id = ++pawIdRef.current;
          const angle = next.tiltDeg >= 0 ? 18 : -18;
          setPawPrints((current) => [
            ...current.slice(-8),
            { id, x: spawnPaw.x, y: spawnPaw.y, angle },
          ]);
          window.setTimeout(() => {
            setPawPrints((current) => current.filter((item) => item.id !== id));
          }, 1050);
        }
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
        setPawPrints([]);
      });
    };
  }, [isActive]);

  if (!isActive) return null;

  const fillColor = isDarkMode ? '#FAFAFA' : '#111111';
  const strokeColor = isDarkMode ? '#0A0A0B' : '#FFFFFF';
  const eyeColor = isDarkMode ? '#0A0A0B' : '#FAFAFA';
  const earPink = '#FF85B3';
  const sparkleColor = '#10B981';

  const catState = isSleeping
    ? 'sleeping'
    : isHoveringInteractive
      ? 'hovering'
      : 'active';

  return (
    <div
      aria-hidden="true"
      data-testid="cat-companion"
      data-cat-state={catState}
      className="fixed inset-0 z-[99999] pointer-events-none overflow-hidden"
    >
      {/* Fading paw prints on fast movement (every 100px) */}
      {pawPrints.map((paw) => (
        <span
          key={paw.id}
          className="animate-paw-fade fixed left-0 top-0 text-[11px] select-none"
          style={{
            left: `${paw.x + 12}px`,
            top: `${paw.y + 18}px`,
            transform: `rotate(${paw.angle}deg)`,
          }}
        >
          🐾
        </span>
      ))}

      {/* Exact 1:1 Pointer Hotspot SVG Cat Cursor (top-left ear tip at 0,0) */}
      <div
        ref={cursorNodeRef}
        style={{
          opacity: isVisible ? 1 : 0,
          transformOrigin: '2px 2px',
          transform: 'translate3d(-100px, -100px, 0)',
        }}
        className="fixed left-0 top-0 will-change-transform transition-opacity duration-150"
      >
        <div
          className="relative transition-transform duration-150 ease-out"
          style={{
            transformOrigin: '2px 2px',
            transform: isPressed
              ? 'scale(0.92)'
              : isHoveringInteractive
                ? 'scale(1.15)'
                : 'scale(1)',
          }}
        >
          {/* Floating zZz when idle for 3 seconds */}
          {isSleeping && (
            <span className="animate-zzz absolute -top-4 left-5 font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400 select-none">
              zZz
            </span>
          )}

          {/* Tiny sparkle on hover tap pose */}
          {isHoveringInteractive && !isSleeping && (
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              className="animate-sparkle absolute -top-2.5 left-5"
            >
              <path
                d="M6 0.5L7.3 4.7L11.5 6L7.3 7.3L6 11.5L4.7 7.3L0.5 6L4.7 4.7L6 0.5Z"
                fill={sparkleColor}
              />
            </svg>
          )}

          {/* Minimalist SVG Cat with top-left ear tip aligned cleanly at (1, 1) click hotspot */}
          <svg
            width="30"
            height="30"
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.22)]"
          >
            {isSleeping ? (
              /* Curled sleeping cat pose right at cursor */
              <g>
                <ellipse cx="14" cy="17" rx="11" ry="8" fill={fillColor} stroke={strokeColor} strokeWidth="1.3" />
                {/* Tucked ears */}
                <path d="M5 13L3.5 7.5L9.5 10.5Z" fill={fillColor} stroke={strokeColor} strokeWidth="1.2" strokeLinejoin="round" />
                <path d="M13 10.5L17.5 8L17.5 13Z" fill={fillColor} stroke={strokeColor} strokeWidth="1.2" strokeLinejoin="round" />
                {/* Curled tail */}
                <path d="M22.5 19.5C25.5 18 25.5 13 21.5 12" stroke={fillColor} strokeWidth="2.6" strokeLinecap="round" />
                {/* Closed peaceful eyes */}
                <path d="M7.8 16.5C8.5 17.5 9.8 17.5 10.5 16.5" stroke={eyeColor} strokeWidth="1.3" strokeLinecap="round" />
                <path d="M12.5 16.5C13.2 17.5 14.5 17.5 15.2 16.5" stroke={eyeColor} strokeWidth="1.3" strokeLinecap="round" />
                <circle cx="11.5" cy="18.3" r="1" fill={earPink} />
              </g>
            ) : (
              /* Alert pointer cat head + tiny raised tap paw; left ear tip sits at (2, 1.5) exact click hotspot */
              <g>
                {/* Left pointer ear tip right at top-left click hotspot */}
                <path
                  d="M2 1.5L11.5 6.8L5.2 14.5Z"
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                {/* Right perked ear */}
                <path
                  d="M23.5 4.2L15.2 7.5L22.2 15.2Z"
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                {/* Cat head */}
                <ellipse
                  cx="13.8"
                  cy="16.2"
                  rx="9.8"
                  ry="8.6"
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeWidth="1.4"
                />
                {/* Inner ears */}
                <path d="M4.6 4.7L8.8 7.4L6.3 10.6Z" fill={earPink} />
                <path d="M21 6.7L17.2 8.4L20.3 11.4Z" fill={earPink} />
                {/* Alert eyes (widened slightly on interactive hover tap pose) */}
                <circle cx="10.2" cy="15.5" r={isHoveringInteractive ? 1.75 : 1.45} fill={eyeColor} />
                <circle cx="17.4" cy="15.5" r={isHoveringInteractive ? 1.75 : 1.45} fill={eyeColor} />
                <circle cx="10.7" cy="15" r="0.55" fill={sparkleColor} />
                <circle cx="17.9" cy="15" r="0.55" fill={sparkleColor} />
                {/* Cute pink nose */}
                <circle cx="13.8" cy="18.3" r="1.15" fill={earPink} />
                {/* Tiny raised tap paw when hovering clickable elements */}
                {isHoveringInteractive && (
                  <circle
                    cx="7"
                    cy="24.2"
                    r="3"
                    fill={fillColor}
                    stroke={sparkleColor}
                    strokeWidth="1.2"
                  />
                )}
              </g>
            )}
          </svg>
        </div>
      </div>
    </div>
  );
}
