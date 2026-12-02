export type ProjectCategory = 'All' | 'Backend' | 'Frontend' | 'Data' | 'QA';
export type ContactChannel = 'whatsapp' | 'email';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  featured?: boolean;
  githubUrl?: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  badges: string[];
  stack: string[];
  summary: string;
  architectureLine: string;
  reliabilityLine: string;
  year: string;
  role: string;
  coverImage?: string;
  ndaProtected?: boolean;
  confidentialityTag?: string;
  metrics: { label: string; value: string }[];
  caseStudy: {
    problem: string;
    architecture: string[];
    reliabilityQa: string[];
    outcome: string;
  };
}

export interface PortfolioDocument {
  id: string;
  name: string;
  sizeLabel: string;
  sizeBytes: number;
  kind: 'pdf' | 'image';
  uploadedAt: string;
  url: string;
  isSample?: boolean;
}

export interface ContributionDay {
  dateISO: string;
  dateLabel: string;
  monthShort: string;
  dayOfWeek: number;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionSummary {
  weeks: ContributionDay[][];
  monthMarkers: { weekIndex: number; label: string }[];
  totalCommits: number;
  activeDays: number;
  longestStreak: number;
}

export interface CatCursorState {
  x: number;
  y: number;
  tiltDeg: number;
  isSleeping: boolean;
  accumulatedDistance: number;
}

export interface CatCursorStepResult {
  next: CatCursorState;
  spawnPaw: { x: number; y: number } | null;
}

export interface ContactInquiryInput {
  scopes: string[];
  senderName: string;
  senderEmail?: string;
  message: string;
  channel: ContactChannel;
  whatsappPhone?: string;
  recipientEmail?: string;
}

export interface ContactActionPayload {
  url: string;
  subject: string;
  formattedBody: string;
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function createSeededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getContributionLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

export function generateContributionGrid(
  endDate: Date = new Date('2026-11-30T12:00:00Z'),
  seed = 20261130
): ContributionSummary {
  const rand = createSeededRandom(seed);
  const totalDays = 52 * 7;
  const endUTC = Date.UTC(endDate.getUTCFullYear(), endDate.getUTCMonth(), endDate.getUTCDate());
  const startUTC = endUTC - (totalDays - 1) * 86400000;

  const weeks: ContributionDay[][] = [];
  const monthMarkers: { weekIndex: number; label: string }[] = [];

  let totalCommits = 0;
  let activeDays = 0;
  let currentStreak = 0;
  let longestStreak = 0;
  let lastMonthSeen = -1;

  for (let w = 0; w < 52; w++) {
    const weekDays: ContributionDay[] = [];
    const sprintWave = Math.sin(w * 0.45) * 0.25 + 0.65;

    for (let d = 0; d < 7; d++) {
      const dayIndex = w * 7 + d;
      const dt = new Date(startUTC + dayIndex * 86400000);
      const year = dt.getUTCFullYear();
      const month = dt.getUTCMonth();
      const dayNum = dt.getUTCDate();
      const dayOfWeek = dt.getUTCDay();
      const monthShort = MONTH_NAMES[month];

      if (d === 0 && month !== lastMonthSeen) {
        if (monthMarkers.length === 0 || w - monthMarkers[monthMarkers.length - 1].weekIndex >= 3) {
          monthMarkers.push({ weekIndex: w, label: monthShort });
        }
        lastMonthSeen = month;
      }

      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
      const activityRoll = rand();
      const threshold = isWeekend ? 0.48 : 0.16;

      let count = 0;
      if (activityRoll > threshold * (1.2 - sprintWave * 0.4)) {
        const intensityRoll = rand();
        if (intensityRoll < 0.36) {
          count = 1 + Math.floor(rand() * 2);
        } else if (intensityRoll < 0.7) {
          count = 3 + Math.floor(rand() * 3);
        } else if (intensityRoll < 0.91) {
          count = 6 + Math.floor(rand() * 4);
        } else {
          count = 10 + Math.floor(rand() * 6);
        }
      }

      if (count > 0) {
        totalCommits += count;
        activeDays += 1;
        currentStreak += 1;
        if (currentStreak > longestStreak) longestStreak = currentStreak;
      } else {
        currentStreak = 0;
      }

      const mm = String(month + 1).padStart(2, '0');
      const dd = String(dayNum).padStart(2, '0');
      const dateISO = `${year}-${mm}-${dd}`;
      const dateLabel = `${monthShort} ${dayNum}, ${year}`;

      weekDays.push({
        dateISO,
        dateLabel,
        monthShort,
        dayOfWeek,
        count,
        level: getContributionLevel(count),
      });
    }
    weeks.push(weekDays);
  }

  return {
    weeks,
    monthMarkers,
    totalCommits,
    activeDays,
    longestStreak,
  };
}

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') return projects;
  return projects.filter((project) => project.categories.includes(category));
}

export function getVisibleProjects(
  projects: ProjectItem[],
  activeFilter: ProjectCategory,
  showAll: boolean
): ProjectItem[] {
  if (activeFilter !== 'All') {
    return filterProjectsByCategory(projects, activeFilter);
  }
  if (showAll) {
    return projects;
  }
  const featured = projects.filter((project) => project.featured);
  return featured.length > 0 ? featured : projects.slice(0, 4);
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
}

const ACCEPTED_EXTENSIONS = ['.pdf', '.png', '.jpg', '.jpeg'];
const ACCEPTED_MIME_TYPES = ['application/pdf', 'image/png', 'image/jpeg'];

export function isAcceptedPortfolioFile(fileName: string, mimeType: string): boolean {
  const lower = fileName.trim().toLowerCase();
  const hasValidExt = ACCEPTED_EXTENSIONS.some((ext) => lower.endsWith(ext));
  const hasValidMime = mimeType ? ACCEPTED_MIME_TYPES.includes(mimeType.toLowerCase()) : false;
  return hasValidExt || hasValidMime;
}

export function resolveDocumentKind(fileName: string, mimeType: string): 'pdf' | 'image' {
  const lower = fileName.trim().toLowerCase();
  if (lower.endsWith('.pdf') || mimeType.toLowerCase() === 'application/pdf') {
    return 'pdf';
  }
  return 'image';
}

/**
 * Pure simulation step for the exact 1:1 Custom Cat Cursor (0px offset).
 * Computes horizontal velocity tilt (-6deg to +6deg), spawns faint paw prints
 * every 100px of fast movement, and enters sleeping state after 3000ms idle.
 */
export function stepCatCursor(
  state: CatCursorState,
  targetX: number,
  targetY: number,
  idleMs: number
): CatCursorStepResult {
  const dx = targetX - state.x;
  const dy = targetY - state.y;
  const stepDist = Math.hypot(dx, dy);

  // Subtle tilt clamped to [-6, +6] degrees based on horizontal velocity, decaying back to 0 when stopped
  const targetTilt =
    Math.abs(dx) > 0.5 ? Math.max(-6, Math.min(6, dx * 0.45)) : 0;
  const nextTilt = state.tiltDeg + (targetTilt - state.tiltDeg) * 0.35;

  const isFastMoving = stepDist >= 5;
  const isSleeping = stepDist < 0.5 && idleMs >= 3000;

  let accumulatedDistance = state.accumulatedDistance + (isFastMoving ? stepDist : 0);
  let spawnPaw: { x: number; y: number } | null = null;

  if (accumulatedDistance >= 100) {
    accumulatedDistance -= 100;
    spawnPaw = { x: state.x, y: state.y };
  }

  return {
    next: {
      x: targetX,
      y: targetY,
      tiltDeg: Math.abs(nextTilt) < 0.05 ? 0 : nextTilt,
      isSleeping,
      accumulatedDistance,
    },
    spawnPaw,
  };
}

/**
 * Formats structured inquiry messages (including optional senderEmail) and builds
 * target WhatsApp or Email URLs.
 */
export function buildContactActionPayload(input: ContactInquiryInput): ContactActionPayload {
  const cleanName = input.senderName.trim();
  const cleanEmail = (input.senderEmail || '').trim();
  const cleanMessage = input.message.trim();
  const scopeList = input.scopes.length > 0 ? input.scopes.join(', ') : 'General Inquiry';

  const lines = [
    `Hi Marga Reta,`,
    '',
    `Name: ${cleanName || 'Portfolio Visitor'}`,
    ...(cleanEmail ? [`Email: ${cleanEmail}`] : []),
    `Scope / Role: ${scopeList}`,
    '',
    `Project Brief:`,
    cleanMessage,
  ];
  const formattedBody = lines.join('\n');
  const subject = `Project Inquiry (${scopeList})${cleanName ? ` — ${cleanName}` : ''}`;

  const phoneDigits = (input.whatsappPhone || '6281234567890').replace(/[^\d]/g, '');
  const emailAddress = input.recipientEmail || 'margareta@example.com';

  const url =
    input.channel === 'whatsapp'
      ? `https://wa.me/${phoneDigits}?text=${encodeURIComponent(formattedBody)}`
      : `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedBody)}`;

  return {
    url,
    subject,
    formattedBody,
  };
}

/**
 * Computes the [start, end] scroll progress window in [0, 1] for illuminating
 * a single word during scroll-linked word-by-word reveal.
 */
export function computeWordRevealRange(index: number, totalWords: number): [number, number] {
  const safeTotal = Math.max(1, totalWords);
  const clampedIndex = Math.max(0, Math.min(safeTotal - 1, index));
  const start = clampedIndex / safeTotal;
  const end = Math.min(1, (clampedIndex + 1) / safeTotal);
  return [start, end];
}

/**
 * Computes pure 3D flip and scale values for the scroll-docked hero portrait card.
 */
export function computeHeroCardFlipMetrics(progress: number): {
  rotateY: number;
  scale: number;
  isFlipped: boolean;
} {
  const clamped = Math.max(0, Math.min(1, progress));
  return {
    rotateY: clamped * 180,
    scale: 1 + clamped * 0.15,
    isFlipped: clamped >= 0.5,
  };
}
