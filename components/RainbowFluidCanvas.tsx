'use client';

import { useEffect, useRef } from 'react';

interface RainbowFluidCanvasProps {
  isDarkMode: boolean;
}

interface RGB {
  r: number;
  g: number;
  b: number;
}

interface FluidPuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  maxRadius: number;
  life: number;
  decay: number;
  curl: number;
  phase: number;
  color: RGB;
}

const PASTEL_STOPS: RGB[] = [
  { r: 255, g: 133, b: 179 }, // Soft Pink #FF85B3
  { r: 192, g: 132, b: 252 }, // Lavender #C084FC
  { r: 125, g: 211, b: 252 }, // Sky Blue #7DD3FC
  { r: 110, g: 231, b: 183 }, // Mint #6EE7B7
  { r: 253, g: 230, b: 138 }, // Warm Peach #FDE68A
];

function sampleRainbowColor(t: number): RGB {
  const wrapped = ((t % 1) + 1) % 1;
  const scaled = wrapped * PASTEL_STOPS.length;
  const i0 = Math.floor(scaled) % PASTEL_STOPS.length;
  const i1 = (i0 + 1) % PASTEL_STOPS.length;
  const frac = scaled - Math.floor(scaled);
  const c0 = PASTEL_STOPS[i0];
  const c1 = PASTEL_STOPS[i1];
  return {
    r: Math.round(c0.r + (c1.r - c0.r) * frac),
    g: Math.round(c0.g + (c1.g - c0.g) * frac),
    b: Math.round(c0.b + (c1.b - c0.b) * frac),
  };
}

export function RainbowFluidCanvas({ isDarkMode }: RainbowFluidCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const darkRef = useRef(isDarkMode);

  useEffect(() => {
    darkRef.current = isDarkMode;
  }, [isDarkMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const puffs: FluidPuff[] = [];
    let hueCursor = 0.04;
    let lastX: number | null = null;
    let lastY: number | null = null;
    let rafId: number | null = null;

    const injectFluid = (x: number, y: number, dx: number, dy: number) => {
      if (prefersReducedMotion) return;
      const speed = Math.min(Math.hypot(dx, dy), 48);
      const steps = Math.max(1, Math.min(4, Math.ceil(speed / 12)));

      for (let s = 0; s < steps; s++) {
        const ratio = (s + 1) / steps;
        const px = x - dx * (1 - ratio);
        const py = y - dy * (1 - ratio);

        hueCursor = (hueCursor + 0.0045 + speed * 0.00025) % 1;
        const color = sampleRainbowColor(hueCursor);

        // Perpendicular curl impulse for organic watercolor swirl dispersion
        const angle = Math.atan2(dy, dx);
        const swirlSign = (puffs.length % 2 === 0 ? 1 : -1) * (0.45 + Math.random() * 0.55);
        const perpX = -Math.sin(angle) * swirlSign;
        const perpY = Math.cos(angle) * swirlSign;

        puffs.push({
          x: px + (Math.random() - 0.5) * 8,
          y: py + (Math.random() - 0.5) * 8,
          vx: dx * 0.16 + perpX * (0.55 + speed * 0.035),
          vy: dy * 0.16 + perpY * (0.55 + speed * 0.035),
          radius: 34 + Math.min(speed * 0.75, 26),
          maxRadius: 135 + Math.random() * 55,
          life: 1,
          decay: 0.0085 + Math.random() * 0.0045,
          curl: swirlSign * (0.048 + Math.random() * 0.036),
          phase: Math.random() * Math.PI * 2,
          color,
        });
      }

      if (puffs.length > 180) {
        puffs.splice(0, puffs.length - 180);
      }

      if (rafId === null) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const handlePointerMove = (event: MouseEvent) => {
      const x = event.clientX;
      const y = event.clientY;
      if (lastX === null || lastY === null) {
        lastX = x;
        lastY = y;
        injectFluid(x, y, 4, -2);
        return;
      }
      const dx = x - lastX;
      const dy = y - lastY;
      if (Math.hypot(dx, dy) < 1.5) return;
      injectFluid(x, y, dx, dy);
      lastX = x;
      lastY = y;
    };

    const handleTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      const x = touch.clientX;
      const y = touch.clientY;
      if (lastX === null || lastY === null) {
        lastX = x;
        lastY = y;
        return;
      }
      const dx = x - lastX;
      const dy = y - lastY;
      injectFluid(x, y, dx, dy);
      lastX = x;
      lastY = y;
    };

    const handlePointerLeave = () => {
      lastX = null;
      lastY = null;
    };

    const render = () => {
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, width, height);

      const dark = darkRef.current;
      ctx.globalCompositeOperation = dark ? 'screen' : 'source-over';

      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];

        // Organic curl advection & soft viscous drag
        p.phase += 0.06;
        const swirlForce = Math.sin(p.phase) * p.curl;
        const nextVx = p.vx * 0.96 - p.vy * swirlForce;
        const nextVy = p.vy * 0.96 + p.vx * swirlForce;
        p.vx = nextVx;
        p.vy = nextVy;

        p.x += p.vx;
        p.y += p.vy;
        p.radius += (p.maxRadius - p.radius) * 0.04;
        p.life -= p.decay;

        if (p.life <= 0.01) {
          puffs.splice(i, 1);
          continue;
        }

        const easeLife = p.life * p.life;
        const peakAlpha = dark ? easeLife * 0.15 : easeLife * 0.22;
        const midAlpha = peakAlpha * 0.48;
        const { r, g, b } = p.color;

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${peakAlpha.toFixed(4)})`);
        grad.addColorStop(0.52, `rgba(${r}, ${g}, ${b}, ${midAlpha.toFixed(4)})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (puffs.length > 0) {
        rafId = window.requestAnimationFrame(render);
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.clearRect(0, 0, width, height);
        rafId = null;
      }
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('mouseleave', handlePointerLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#F7F6F2] dark:bg-[#0A0A0B] theme-transition"
    >
      <canvas
        ref={canvasRef}
        data-testid="rainbow-fluid-canvas"
        className="pointer-events-none block h-full w-full"
      />
    </div>
  );
}
