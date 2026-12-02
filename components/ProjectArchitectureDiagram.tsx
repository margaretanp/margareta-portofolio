'use client';

import { motion } from 'motion/react';
import { Lock, GraduationCap } from 'lucide-react';
import { VIEWPORT_ONCE_SOME } from './MotionPrimitives';

interface ProjectArchitectureDiagramProps {
  projectId: string;
  ndaProtected?: boolean;
  confidentialityTag?: string;
  compact?: boolean;
}

/**
 * Bespoke animated SVG System Architecture Diagrams & Abstracted Wireframes
 * designed specifically for NDA-safe engineering showcases.
 */
export function ProjectArchitectureDiagram({
  projectId,
  ndaProtected = false,
  confidentialityTag,
  compact = false,
}: ProjectArchitectureDiagramProps) {
  const renderDiagramSvg = () => {
    switch (projectId) {
      case 'sweetbrew':
        return <SweetBrewDiagram />;
      case 'console-netwerk':
      case 'console-netwerk-v2':
        return <ConsoleNetwerkDiagram />;
      case 'bale-banjar':
        return <BaleBanjarDiagram />;
      case 'akasia':
      case 'akasia-credit':
        return <AkasiaCreditDiagram />;
      case 'sistem-akreditasi':
        return <SistemAkreditasiDiagram />;
      case 'plantscan-ai':
        return <PlantScanDiagram />;
      case 'smart-queue-polinema':
        return <SmartQueueDiagram />;
      case 'flight-analysis-prestify':
        return <FlightPrestifyDiagram />;
      default:
        return <SistemAkreditasiDiagram />;
    }
  };

  return (
    <div
      data-testid={`arch-diagram-${projectId}`}
      className={`relative w-full overflow-hidden bg-gradient-to-br from-[#F4F3EE] via-[#FAF9F6] to-[#EEF1EC] dark:from-[#121215] dark:via-[#0E0E11] dark:to-[#101714] ${
        compact ? 'aspect-[21/9]' : 'aspect-[16/9]'
      }`}
    >
      {/* Subtle architectural dot-grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.45] dark:opacity-[0.22]"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(17,17,17,0.16) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Diagram Vector Canvas */}
      <div className="relative z-10 flex h-full w-full items-center justify-center px-4 pt-11 pb-10 sm:px-6 sm:pt-12 sm:pb-11 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
        {renderDiagramSvg()}
      </div>

      {/* Subtle Confidentiality / NDA Badge */}
      {confidentialityTag && (
        <div
          data-testid={`nda-badge-${projectId}`}
          className="pointer-events-none absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white/90 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wide text-neutral-700 backdrop-blur-md dark:border-white/[0.1] dark:bg-zinc-950/85 dark:text-zinc-300"
        >
          {ndaProtected ? (
            <Lock className="h-3 w-3 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
          ) : (
            <GraduationCap className="h-3 w-3 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
          )}
          <span>{confidentialityTag}</span>
        </div>
      )}
    </div>
  );
}

/**
 * 1. SweetBrew: Animated SES Demand Forecasting Curve + Safety Stock / ROP Gauge + 3-Col Kanban
 */
function SweetBrewDiagram() {
  return (
    <svg
      viewBox="0 0 460 176"
      fill="none"
      role="img"
      aria-label="SweetBrew SES demand forecasting curve, safety stock gauge, and 3-column restock Kanban diagram"
      className="h-full w-full max-w-[460px] text-[#111111] dark:text-[#FAFAFA]"
    >
      {/* Left Panel: SES Forecasting Curve */}
      <rect
        x="8"
        y="10"
        width="248"
        height="156"
        rx="12"
        className="fill-white/90 stroke-black/10 dark:fill-zinc-900/90 dark:stroke-white/12"
        strokeWidth="1"
      />
      <text
        x="22"
        y="29"
        className="fill-neutral-500 dark:fill-zinc-400 font-mono text-[8.5px] uppercase"
      >
        SES DEMAND FORECAST (α=0.35)
      </text>
      <circle cx="238" cy="26" r="3" className="fill-emerald-500" />

      {/* Horizontal guide lines */}
      <line x1="22" y1="54" x2="242" y2="54" stroke="currentColor" strokeOpacity="0.08" strokeDasharray="3 3" />
      <line x1="22" y1="86" x2="242" y2="86" stroke="currentColor" strokeOpacity="0.08" strokeDasharray="3 3" />
      <line x1="22" y1="118" x2="242" y2="118" stroke="currentColor" strokeOpacity="0.08" />

      {/* Reorder Point (ROP) dashed threshold */}
      <line x1="22" y1="98" x2="242" y2="98" stroke="#10B981" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="4 3" />
      <text x="196" y="94" className="fill-emerald-600 dark:fill-emerald-400 font-mono text-[7.5px]">
        ROP THRESHOLD
      </text>

      {/* Historical actual series */}
      <motion.path
        d="M24 106 L58 84 L92 94 L126 66 L160 76 L194 52"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={VIEWPORT_ONCE_SOME}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Smoothed SES forecast curve */}
      <motion.path
        d="M24 102 C54 92, 82 90, 114 78 C146 66, 174 62, 238 44"
        stroke="#10B981"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={VIEWPORT_ONCE_SOME}
        transition={{ duration: 1.35, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Animated data pulse traveling along forecast curve */}
      <motion.circle
        cx={24}
        cy={102}
        r="3.5"
        fill="#10B981"
        initial={{ cx: 24, cy: 102, opacity: 0 }}
        animate={{
          cx: [24, 92, 160, 238],
          cy: [102, 84, 65, 44],
          opacity: [0, 1, 1, 0],
        }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Safety Stock Gauge Bar */}
      <text x="22" y="138" className="fill-neutral-500 dark:fill-zinc-400 font-mono text-[7.5px] uppercase">
        SAFETY STOCK &bull; DB ROW LOCK
      </text>
      <text x="206" y="138" className="fill-emerald-600 dark:fill-emerald-400 font-mono text-[7.5px] font-semibold">
        82% SAFE
      </text>
      <rect x="22" y="144" width="220" height="8" rx="4" className="fill-black/[0.06] dark:fill-white/[0.08]" />
      <motion.rect
        x="22"
        y="144"
        width={178}
        height="8"
        rx="4"
        fill="#10B981"
        initial={{ width: 0 }}
        whileInView={{ width: 178 }}
        viewport={VIEWPORT_ONCE_SOME}
        transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Connector pulse from Forecast to Kanban */}
      <line x1="256" y1="88" x2="274" y2="88" stroke="#10B981" strokeWidth="1.4" strokeDasharray="3 3" />
      <motion.circle
        cx={256}
        cy={88}
        r="2.5"
        fill="#10B981"
        initial={{ cx: 256, opacity: 0.3 }}
        animate={{ cx: [256, 274], opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
      />

      {/* Right Panel: Mini 3-Column Restock Kanban */}
      <rect
        x="274"
        y="10"
        width="178"
        height="156"
        rx="12"
        className="fill-white/90 stroke-black/10 dark:fill-zinc-900/90 dark:stroke-white/12"
        strokeWidth="1"
      />
      <text x="286" y="29" className="fill-neutral-500 dark:fill-zinc-400 font-mono text-[8.5px] uppercase">
        3-COL RESTOCK KANBAN
      </text>

      {(['DRAFT', 'ORDER', 'RECV'] as const).map((col, idx) => {
        const x = 286 + idx * 53;
        return (
          <g key={col}>
            <rect
              x={x}
              y="40"
              width="48"
              height="114"
              rx="6"
              className="fill-black/[0.03] stroke-black/[0.07] dark:fill-white/[0.03] dark:stroke-white/[0.08]"
              strokeWidth="1"
            />
            <text
              x={x + 24}
              y="53"
              textAnchor="middle"
              className="fill-neutral-500 dark:fill-zinc-400 font-mono text-[7px] font-semibold"
            >
              {col}
            </text>
            <rect
              x={x + 5}
              y="62"
              width="38"
              height="22"
              rx="4"
              className={
                idx === 1
                  ? 'fill-emerald-500/15 stroke-emerald-500/45'
                  : 'fill-white stroke-black/10 dark:fill-zinc-800 dark:stroke-white/10'
              }
              strokeWidth="1"
            />
            <rect
              x={x + 9}
              y="68"
              width="24"
              height="3.5"
              rx="1.5"
              className={idx === 1 ? 'fill-emerald-600 dark:fill-emerald-400' : 'fill-current opacity-25'}
            />
            <rect
              x={x + 9}
              y="75"
              width="16"
              height="3"
              rx="1.5"
              className="fill-current opacity-15"
            />
            <rect
              x={x + 5}
              y="90"
              width="38"
              height="20"
              rx="4"
              className="fill-white stroke-black/10 dark:fill-zinc-800 dark:stroke-white/10"
              strokeWidth="1"
            />
            <rect
              x={x + 9}
              y="97"
              width="20"
              height="3"
              rx="1.5"
              className="fill-current opacity-20"
            />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * 2. Console-Netwerk-V2: Abstracted 5-Stage Kanban & Document Approval Node Diagram
 */
function ConsoleNetwerkDiagram() {
  const stages = [
    { label: '01 INTAKE', x: 14 },
    { label: '02 QUOTE', x: 102 },
    { label: '03 BUILD', x: 190 },
    { label: '04 LEGAL', x: 278 },
    { label: '05 SHIP', x: 366 },
  ];

  return (
    <svg
      viewBox="0 0 460 176"
      fill="none"
      role="img"
      aria-label="Console-Netwerk-V2 5-stage Kanban and document approval architecture diagram"
      className="h-full w-full max-w-[460px] text-[#111111] dark:text-[#FAFAFA]"
    >
      {/* Pipeline connector rail */}
      <line x1="54" y1="54" x2="406" y2="54" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.5" />
      {/* Animated data pulse across all 5 Kanban stages */}
      <motion.circle
        cx={54}
        cy={54}
        r="3.5"
        fill="#10B981"
        initial={{ cx: 54, opacity: 0.2 }}
        animate={{ cx: [54, 142, 230, 318, 406], opacity: [0.2, 1, 1, 1, 0.2] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* 5 Stage Nodes */}
      {stages.map((stage, idx) => (
        <g key={stage.label}>
          <rect
            x={stage.x}
            y="20"
            width="80"
            height="68"
            rx="10"
            className={
              idx === 3
                ? 'fill-emerald-500/10 stroke-emerald-500/50 dark:fill-emerald-500/15'
                : 'fill-white/95 stroke-black/10 dark:fill-zinc-900/95 dark:stroke-white/12'
            }
            strokeWidth="1"
          />
          <text
            x={stage.x + 10}
            y="36"
            className={
              idx === 3
                ? 'fill-emerald-700 dark:fill-emerald-400 font-mono text-[7.5px] font-semibold'
                : 'fill-neutral-500 dark:fill-zinc-400 font-mono text-[7.5px] font-semibold'
            }
          >
            {stage.label}
          </text>
          {/* Abstract card rows */}
          <rect x={stage.x + 10} y="46" width="60" height="12" rx="3.5" className="fill-black/[0.05] dark:fill-white/[0.07]" />
          <rect x={stage.x + 10} y="63" width="44" height="12" rx="3.5" className="fill-black/[0.04] dark:fill-white/[0.05]" />
        </g>
      ))}

      {/* Vertical drops to Document Vault & Audit Observer */}
      <path d="M142 88 L142 118" stroke="#10B981" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="3 3" />
      <path d="M318 88 L318 118" stroke="#10B981" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="3 3" />
      <motion.circle
        cx={142}
        cy={88}
        r="2.5"
        fill="#10B981"
        initial={{ cy: 88, opacity: 0.2 }}
        animate={{ cy: [88, 118], opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.circle
        cx={318}
        cy={88}
        r="2.5"
        fill="#10B981"
        initial={{ cy: 88, opacity: 0.2 }}
        animate={{ cy: [88, 118], opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 1.8, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Bottom Governance Row: Inline Document Vault + Immutable Audit Observer */}
      <rect
        x="18"
        y="118"
        width="206"
        height="46"
        rx="10"
        className="fill-white/95 stroke-black/10 dark:fill-zinc-900/95 dark:stroke-white/12"
        strokeWidth="1"
      />
      <text x="32" y="137" className="fill-current font-mono text-[8.5px] font-semibold">
        DOCUMENT VAULT &bull; PDF/IMG
      </text>
      <text x="32" y="152" className="fill-neutral-500 dark:fill-zinc-400 font-mono text-[7px]">
        Signed URLs &bull; Inline Preview Modal
      </text>

      <rect
        x="236"
        y="118"
        width="206"
        height="46"
        rx="10"
        className="fill-white/95 stroke-emerald-500/35 dark:fill-zinc-900/95 dark:stroke-emerald-400/35"
        strokeWidth="1"
      />
      <text x="250" y="137" className="fill-emerald-700 dark:fill-emerald-400 font-mono text-[8.5px] font-semibold">
        LARAVEL AUDIT OBSERVER
      </text>
      <text x="250" y="152" className="fill-neutral-500 dark:fill-zinc-400 font-mono text-[7px]">
        Role Gate &bull; Immutable Field Diffs
      </text>
    </svg>
  );
}

/**
 * 3. Bale Banjar: Animated Backend Sequence Flow (Client Search -> Payment Gateway -> Webhook Verify -> Cron Reminder)
 */
function BaleBanjarDiagram() {
  const nodes = [
    { x: 14, title: 'CLIENT', sub: 'Search & Bill', tag: 'REST API' },
    { x: 126, title: 'GATEWAY', sub: 'Virtual Acct', tag: 'INVOICE' },
    { x: 238, title: 'WEBHOOK', sub: 'HMAC Verify', tag: 'IDEMPOTENT' },
    { x: 350, title: 'ARTISAN', sub: 'Cron Remind', tag: 'DEDUP QUEUE' },
  ];

  return (
    <svg
      viewBox="0 0 460 176"
      fill="none"
      role="img"
      aria-label="Bale Banjar backend sequence flow from Client Search to Payment Gateway, Webhook Verify, and Cron Reminder"
      className="h-full w-full max-w-[460px] text-[#111111] dark:text-[#FAFAFA]"
    >
      {/* Main Sequence Bus */}
      <line x1="62" y1="68" x2="398" y2="68" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.6" />

      {/* Animated flow packet */}
      <motion.circle
        cx={62}
        cy={68}
        r="4"
        fill="#10B981"
        initial={{ cx: 62, opacity: 0.25 }}
        animate={{ cx: [62, 174, 286, 398], opacity: [0.25, 1, 1, 0.25] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {nodes.map((node, idx) => (
        <g key={node.title}>
          <rect
            x={node.x}
            y="26"
            width="96"
            height="84"
            rx="12"
            className={
              idx === 2
                ? 'fill-emerald-500/10 stroke-emerald-500/50 dark:fill-emerald-500/15'
                : 'fill-white/95 stroke-black/10 dark:fill-zinc-900/95 dark:stroke-white/12'
            }
            strokeWidth="1"
          />
          <text
            x={node.x + 12}
            y="45"
            className={
              idx === 2
                ? 'fill-emerald-700 dark:fill-emerald-400 font-mono text-[8.5px] font-bold'
                : 'fill-current font-mono text-[8.5px] font-bold'
            }
          >
            {node.title}
          </text>
          <text x={node.x + 12} y="62" className="fill-neutral-500 dark:fill-zinc-400 font-mono text-[8px]">
            {node.sub}
          </text>
          <rect
            x={node.x + 12}
            y="78"
            width="72"
            height="18"
            rx="9"
            className={
              idx === 2
                ? 'fill-emerald-500/20'
                : 'fill-black/[0.05] dark:fill-white/[0.07]'
            }
          />
          <text
            x={node.x + 48}
            y="90"
            textAnchor="middle"
            className={
              idx === 2
                ? 'fill-emerald-700 dark:fill-emerald-300 font-mono text-[7px] font-semibold'
                : 'fill-neutral-600 dark:fill-zinc-300 font-mono text-[7px]'
            }
          >
            {node.tag}
          </text>
        </g>
      ))}

      {/* Return Ledger Reconciliation Loop */}
      <path
        d="M286 110 L286 142 L174 142 L174 110"
        stroke="#10B981"
        strokeOpacity="0.45"
        strokeWidth="1.3"
        strokeDasharray="4 3"
      />
      <motion.circle
        cx={286}
        cy={142}
        r="3"
        fill="#10B981"
        initial={{ cx: 286, opacity: 0.3 }}
        animate={{ cx: [286, 174], opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
      />
      <rect
        x="154"
        y="130"
        width="152"
        height="24"
        rx="12"
        className="fill-white/95 stroke-emerald-500/30 dark:fill-zinc-900/95"
        strokeWidth="1"
      />
      <text
        x="230"
        y="145"
        textAnchor="middle"
        className="fill-emerald-700 dark:fill-emerald-400 font-mono text-[7.5px] font-semibold"
      >
        SINGLE-CREDIT LEDGER SYNC
      </text>
    </svg>
  );
}

/**
 * 4. Akasia Credit Dashboard: Animated QA Test Coverage & Negative-Testing Matrix Graphic
 */
function AkasiaCreditDiagram() {
  const rows = [
    { label: 'KYC VERIFY', cases: ['PASS', 'NEG-OK', 'PASS', 'PASS'] },
    { label: 'LOAN LIMIT', cases: ['PASS', 'PASS', 'NEG-OK', 'PASS'] },
    { label: 'ROLE AUTH', cases: ['NEG-OK', 'PASS', 'PASS', 'PASS'] },
    { label: 'SQL ↔ BI', cases: ['PASS', 'PASS', 'PASS', '100%'] },
  ];

  return (
    <svg
      viewBox="0 0 460 176"
      fill="none"
      role="img"
      aria-label="Akasia Credit Dashboard QA test coverage and negative-testing matrix graphic"
      className="h-full w-full max-w-[460px] text-[#111111] dark:text-[#FAFAFA]"
    >
      {/* Left: Negative-Testing & UAT Matrix */}
      <rect
        x="10"
        y="12"
        width="292"
        height="152"
        rx="12"
        className="fill-white/95 stroke-black/10 dark:fill-zinc-900/95 dark:stroke-white/12"
        strokeWidth="1"
      />
      <text x="24" y="31" className="fill-neutral-500 dark:fill-zinc-400 font-mono text-[8.5px] uppercase">
        UAT &amp; NEGATIVE-TEST MATRIX
      </text>

      {rows.map((row, rIdx) => {
        const y = 44 + rIdx * 28;
        return (
          <g key={row.label}>
            <text x="24" y={y + 13} className="fill-neutral-600 dark:fill-zinc-300 font-mono text-[7.5px] font-semibold">
              {row.label}
            </text>
            {row.cases.map((status, cIdx) => {
              const x = 96 + cIdx * 49;
              const isNeg = status === 'NEG-OK';
              return (
                <motion.g
                  key={`${row.label}-${cIdx}`}
                  initial={{ opacity: 0.35 }}
                  whileInView={{ opacity: 1 }}
                  viewport={VIEWPORT_ONCE_SOME}
                  transition={{ duration: 0.4, delay: (rIdx * 4 + cIdx) * 0.045 }}
                >
                  <rect
                    x={x}
                    y={y}
                    width="43"
                    height="20"
                    rx="5"
                    className={
                      isNeg
                        ? 'fill-amber-500/15 stroke-amber-500/45'
                        : 'fill-emerald-500/14 stroke-emerald-500/35'
                    }
                    strokeWidth="1"
                  />
                  <text
                    x={x + 21.5}
                    y={y + 13}
                    textAnchor="middle"
                    className={
                      isNeg
                        ? 'fill-amber-700 dark:fill-amber-300 font-mono text-[7px] font-semibold'
                        : 'fill-emerald-700 dark:fill-emerald-300 font-mono text-[7px] font-semibold'
                    }
                  >
                    {status}
                  </text>
                </motion.g>
              );
            })}
          </g>
        );
      })}

      {/* Right: Coverage & Role Manuals Card */}
      <rect
        x="314"
        y="12"
        width="136"
        height="152"
        rx="12"
        className="fill-white/95 stroke-black/10 dark:fill-zinc-900/95 dark:stroke-white/12"
        strokeWidth="1"
      />
      <text x="328" y="31" className="fill-neutral-500 dark:fill-zinc-400 font-mono text-[8px] uppercase">
        KPI AUDIT SYNC
      </text>

      {/* Circular progress gauge */}
      <circle cx="382" cy="82" r="30" stroke="currentColor" strokeOpacity="0.1" strokeWidth="6" />
      <motion.circle
        cx="382"
        cy="82"
        r="30"
        stroke="#10B981"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="188.5"
        initial={{ strokeDashoffset: 188.5 }}
        whileInView={{ strokeDashoffset: 12 }}
        viewport={VIEWPORT_ONCE_SOME}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        transform="rotate(-90 382 82)"
      />
      <text
        x="382"
        y="85"
        textAnchor="middle"
        className="fill-current font-mono text-[12px] font-bold"
      >
        98%
      </text>
      <text
        x="382"
        y="132"
        textAnchor="middle"
        className="fill-neutral-500 dark:fill-zinc-400 font-mono text-[7.5px]"
      >
        ANALYST &bull; SUPV &bull; AUDIT
      </text>
      <text
        x="382"
        y="146"
        textAnchor="middle"
        className="fill-emerald-700 dark:fill-emerald-400 font-mono text-[7.5px] font-semibold"
      >
        3 ROLE MANUALS READY
      </text>
    </svg>
  );
}

/**
 * 5. Sistem Akreditasi JTI Polinema: Laravel 10 MVC Pipeline + MySQL Criteria Vault + Postman Contract Checks
 */
function SistemAkreditasiDiagram() {
  const layers = [
    { x: 16, title: 'REQUEST', sub: 'REST Endpoint', tag: 'AUTH + ROLE' },
    { x: 162, title: 'LARAVEL MVC', sub: 'Controller + Val', tag: 'PHP 8.2' },
    { x: 308, title: 'MYSQL SCHEMA', sub: 'Criteria & Docs', tag: 'NORMALIZED' },
  ];

  return (
    <svg
      viewBox="0 0 460 176"
      fill="none"
      role="img"
      aria-label="Sistem Akreditasi JTI Polinema Laravel 10 MVC and MySQL architecture diagram"
      className="h-full w-full max-w-[460px] text-[#111111] dark:text-[#FAFAFA]"
    >
      <line x1="84" y1="62" x2="376" y2="62" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.6" />
      <motion.circle
        cx={84}
        cy={62}
        r="3.8"
        fill="#10B981"
        initial={{ cx: 84, opacity: 0.3 }}
        animate={{ cx: [84, 230, 376], opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {layers.map((layer, idx) => (
        <g key={layer.title}>
          <rect
            x={layer.x}
            y="22"
            width="136"
            height="80"
            rx="12"
            className={
              idx === 1
                ? 'fill-emerald-500/10 stroke-emerald-500/50 dark:fill-emerald-500/15'
                : 'fill-white/95 stroke-black/10 dark:fill-zinc-900/95 dark:stroke-white/12'
            }
            strokeWidth="1"
          />
          <text
            x={layer.x + 14}
            y="42"
            className={
              idx === 1
                ? 'fill-emerald-700 dark:fill-emerald-400 font-mono text-[8.5px] font-bold'
                : 'fill-current font-mono text-[8.5px] font-bold'
            }
          >
            {layer.title}
          </text>
          <text x={layer.x + 14} y="58" className="fill-neutral-500 dark:fill-zinc-400 font-mono text-[8px]">
            {layer.sub}
          </text>
          <rect
            x={layer.x + 14}
            y="72"
            width="108"
            height="18"
            rx="9"
            className={idx === 1 ? 'fill-emerald-500/20' : 'fill-black/[0.05] dark:fill-white/[0.07]'}
          />
          <text
            x={layer.x + 68}
            y="84"
            textAnchor="middle"
            className={
              idx === 1
                ? 'fill-emerald-700 dark:fill-emerald-300 font-mono text-[7px] font-semibold'
                : 'fill-neutral-600 dark:fill-zinc-300 font-mono text-[7px]'
            }
          >
            {layer.tag}
          </text>
        </g>
      ))}

      <rect
        x="16"
        y="120"
        width="428"
        height="42"
        rx="10"
        className="fill-white/95 stroke-black/10 dark:fill-zinc-900/95 dark:stroke-white/12"
        strokeWidth="1"
      />
      <text x="32" y="138" className="fill-current font-mono text-[8.5px] font-semibold">
        POSTMAN API CONTRACT SUITE &bull; EVIDENCE AUDIT
      </text>
      <text x="32" y="152" className="fill-emerald-700 dark:fill-emerald-400 font-mono text-[7.5px]">
        200 OK &bull; 422 VALIDATION &bull; 403 ROLE-SCOPED ACCESS VERIFIED
      </text>
    </svg>
  );
}

/**
 * 6. PlantScan AI: UML / ERD System Blueprint + Secure Backend Auth Guard
 */
function PlantScanDiagram() {
  return (
    <svg
      viewBox="0 0 460 176"
      fill="none"
      role="img"
      aria-label="PlantScan AI UML, ERD, and backend authentication system architecture diagram"
      className="h-full w-full max-w-[460px] text-[#111111] dark:text-[#FAFAFA]"
    >
      {/* Left: UML & ERD Spec Block */}
      <rect
        x="12"
        y="14"
        width="196"
        height="148"
        rx="12"
        className="fill-white/95 stroke-black/10 dark:fill-zinc-900/95 dark:stroke-white/12"
        strokeWidth="1"
      />
      <text x="26" y="34" className="fill-neutral-500 dark:fill-zinc-400 font-mono text-[8px] uppercase">
        SYSTEM MODELING &bull; UML &amp; ERD
      </text>
      {[
        { y: 46, name: 'USERS_ENTITY', pk: 'PK id_user' },
        { y: 84, name: 'SCAN_SESSIONS', pk: 'FK user_id' },
        { y: 122, name: 'DISEASE_DIAGNOSIS', pk: 'FK scan_id' },
      ].map((entity, idx) => (
        <g key={entity.name}>
          <rect
            x="26"
            y={entity.y}
            width="168"
            height="28"
            rx="6"
            className={
              idx === 1
                ? 'fill-emerald-500/12 stroke-emerald-500/45'
                : 'fill-black/[0.03] stroke-black/10 dark:fill-white/[0.04] dark:stroke-white/10'
            }
            strokeWidth="1"
          />
          <text x="34" y={entity.y + 17} className="fill-current font-mono text-[7.5px] font-semibold">
            {entity.name}
          </text>
          <text
            x="184"
            y={entity.y + 17}
            textAnchor="end"
            className="fill-emerald-700 dark:fill-emerald-400 font-mono text-[7px]"
          >
            {entity.pk}
          </text>
        </g>
      ))}

      {/* Connector */}
      <line x1="208" y1="88" x2="246" y2="88" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" />
      <motion.circle
        cx={208}
        cy={88}
        r="3"
        fill="#10B981"
        initial={{ cx: 208, opacity: 0.3 }}
        animate={{ cx: [208, 246], opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Right: Backend Auth & Inference Gateway */}
      <rect
        x="246"
        y="14"
        width="202"
        height="148"
        rx="12"
        className="fill-white/95 stroke-emerald-500/35 dark:fill-zinc-900/95 dark:stroke-emerald-400/35"
        strokeWidth="1"
      />
      <text x="262" y="34" className="fill-emerald-700 dark:fill-emerald-400 font-mono text-[8px] font-bold uppercase">
        BACKEND AUTH &amp; API GATEWAY
      </text>
      <rect x="262" y="48" width="170" height="38" rx="8" className="fill-emerald-500/10 stroke-emerald-500/30" strokeWidth="1" />
      <text x="274" y="65" className="fill-current font-mono text-[8px] font-semibold">
        TOKEN GUARD &bull; SESSION AUTH
      </text>
      <text x="274" y="78" className="fill-neutral-500 dark:fill-zinc-400 font-mono text-[7px]">
        Credential Validation &amp; Role Scope
      </text>

      <rect x="262" y="98" width="170" height="50" rx="8" className="fill-black/[0.03] stroke-black/10 dark:fill-white/[0.04] dark:stroke-white/10" strokeWidth="1" />
      <text x="274" y="116" className="fill-current font-mono text-[8px] font-semibold">
        LEAF SCAN HISTORY STORE
      </text>
      <text x="274" y="131" className="fill-neutral-500 dark:fill-zinc-400 font-mono text-[7px]">
        Protected Routes &bull; Inference Log
      </text>
    </svg>
  );
}

/**
 * 7. Smart Queue Polinema: Flutter + Firebase Realtime Queue & E2E QA Flowchart
 */
function SmartQueueDiagram() {
  const steps = [
    { x: 14, label: '01 CHECK-IN', sub: 'Flutter App' },
    { x: 126, label: '02 TICKET', sub: 'Queue Sync' },
    { x: 238, label: '03 FIREBASE', sub: 'Live Stream' },
    { x: 350, label: '04 CLINIC QA', sub: 'E2E Verified' },
  ];

  return (
    <svg
      viewBox="0 0 460 176"
      fill="none"
      role="img"
      aria-label="Smart Queue Polinema Flutter, Firebase, and E2E QA flowchart diagram"
      className="h-full w-full max-w-[460px] text-[#111111] dark:text-[#FAFAFA]"
    >
      <line x1="62" y1="62" x2="398" y2="62" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.5" />
      <motion.circle
        cx={62}
        cy={62}
        r="3.5"
        fill="#10B981"
        initial={{ cx: 62, opacity: 0.25 }}
        animate={{ cx: [62, 174, 286, 398], opacity: [0.25, 1, 1, 0.25] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {steps.map((step, idx) => (
        <g key={step.label}>
          <rect
            x={step.x}
            y="24"
            width="96"
            height="76"
            rx="11"
            className={
              idx === 3
                ? 'fill-emerald-500/10 stroke-emerald-500/50 dark:fill-emerald-500/15'
                : 'fill-white/95 stroke-black/10 dark:fill-zinc-900/95 dark:stroke-white/12'
            }
            strokeWidth="1"
          />
          <text
            x={step.x + 12}
            y="45"
            className={
              idx === 3
                ? 'fill-emerald-700 dark:fill-emerald-400 font-mono text-[8px] font-bold'
                : 'fill-current font-mono text-[8px] font-bold'
            }
          >
            {step.label}
          </text>
          <text x={step.x + 12} y="62" className="fill-neutral-500 dark:fill-zinc-400 font-mono text-[7.5px]">
            {step.sub}
          </text>
          <rect x={step.x + 12} y="76" width="72" height="12" rx="6" className="fill-emerald-500/15" />
          <text x={step.x + 48} y="85" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[6.5px] font-semibold">
            PASS
          </text>
        </g>
      ))}

      <rect
        x="14"
        y="118"
        width="432"
        height="42"
        rx="10"
        className="fill-white/95 stroke-black/10 dark:fill-zinc-900/95 dark:stroke-white/12"
        strokeWidth="1"
      />
      <text x="30" y="136" className="fill-current font-mono text-[8.5px] font-semibold">
        FLOWCHART &bull; E2E QUEUE ORDERING &amp; API REGRESSION
      </text>
      <text x="30" y="150" className="fill-neutral-500 dark:fill-zinc-400 font-mono text-[7.5px]">
        Duplicate Booking Guard &bull; Offline Recovery &bull; Real-Time Listener Sync
      </text>
    </svg>
  );
}

/**
 * 8. Flight Data Analysis & Prestify: Python/SQL ETL -> Power BI Analytics & Laravel 10 Backend
 */
function FlightPrestifyDiagram() {
  const bars = [44, 72, 58, 92, 66, 84];
  return (
    <svg
      viewBox="0 0 460 176"
      fill="none"
      role="img"
      aria-label="Flight Data Analysis and Prestify Power BI, Python, SQL, and Laravel 10 diagram"
      className="h-full w-full max-w-[460px] text-[#111111] dark:text-[#FAFAFA]"
    >
      {/* Left: Power BI Flight Analytics */}
      <rect
        x="12"
        y="14"
        width="236"
        height="148"
        rx="12"
        className="fill-white/95 stroke-black/10 dark:fill-zinc-900/95 dark:stroke-white/12"
        strokeWidth="1"
      />
      <text x="26" y="33" className="fill-neutral-500 dark:fill-zinc-400 font-mono text-[8px] uppercase">
        POWER BI &bull; FLIGHT DELAY KPI
      </text>
      <line x1="26" y1="134" x2="234" y2="134" stroke="currentColor" strokeOpacity="0.14" />
      {bars.map((height, idx) => {
        const x = 34 + idx * 32;
        const y = 134 - height * 0.85;
        return (
          <motion.rect
            key={idx}
            x={x}
            y={y}
            width="20"
            height={height * 0.85}
            rx="4"
            className={idx === 3 || idx === 5 ? 'fill-emerald-500' : 'fill-black/15 dark:fill-white/20'}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: `${x + 10}px 134px` }}
          />
        );
      })}
      <text x="26" y="150" className="fill-emerald-700 dark:fill-emerald-400 font-mono text-[7.5px] font-semibold">
        PYTHON + SQL CLEANED &bull; 100% KPI AUDIT
      </text>

      {/* Right: Laravel 10 Prestify Backend */}
      <rect
        x="262"
        y="14"
        width="186"
        height="148"
        rx="12"
        className="fill-white/95 stroke-black/10 dark:fill-zinc-900/95 dark:stroke-white/12"
        strokeWidth="1"
      />
      <text x="276" y="33" className="fill-neutral-500 dark:fill-zinc-400 font-mono text-[8px] uppercase">
        PRESTIFY &bull; LARAVEL 10
      </text>
      <rect x="276" y="48" width="158" height="44" rx="8" className="fill-emerald-500/12 stroke-emerald-500/40" strokeWidth="1" />
      <text x="288" y="67" className="fill-emerald-700 dark:fill-emerald-400 font-mono text-[8px] font-bold">
        ELOQUENT + SQL
      </text>
      <text x="288" y="81" className="fill-neutral-500 dark:fill-zinc-400 font-mono text-[7px]">
        Models &bull; Migrations &bull; Queries
      </text>

      <rect x="276" y="102" width="158" height="44" rx="8" className="fill-black/[0.03] stroke-black/10 dark:fill-white/[0.04] dark:stroke-white/10" strokeWidth="1" />
      <text x="288" y="121" className="fill-current font-mono text-[8px] font-semibold">
        VALIDATION &amp; ROUTES
      </text>
      <text x="288" y="135" className="fill-neutral-500 dark:fill-zinc-400 font-mono text-[7px]">
        Structured Web Controllers
      </text>
    </svg>
  );
}
