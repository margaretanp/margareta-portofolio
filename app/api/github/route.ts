import { NextResponse } from 'next/server';
import {
  generateContributionGrid,
  type ContributionDay,
  type ContributionSummary,
} from '../../../utils/portfolioLogic';

const GITHUB_USERNAME = 'margaretanp';
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatDateLabel(dateISO: string): string {
  const [yearStr, monthStr, dayStr] = dateISO.split('-');
  const monthIdx = Number(monthStr) - 1;
  const dayNum = Number(dayStr);
  const monthShort = MONTH_NAMES[monthIdx] ?? 'Jan';
  return `${monthShort} ${dayNum}, ${yearStr}`;
}

function parseGithubContributionsHtml(html: string): ContributionSummary | null {
  const tooltipCounts = new Map<string, number>();
  const tooltipRegex = /<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g;

  for (const match of html.matchAll(tooltipRegex)) {
    const id = match[1];
    const text = match[2].trim();
    const countMatch = text.match(/^(\d+)\s+contribution/i);
    tooltipCounts.set(id, countMatch ? Number(countMatch[1]) : 0);
  }

  const daysByDate = new Map<string, ContributionDay>();
  const cellRegex = /<td\b[^>]*>/g;

  for (const match of html.matchAll(cellRegex)) {
    const tag = match[0];
    const dateMatch = tag.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/);
    const levelMatch = tag.match(/\bdata-level="([0-4])"/);
    const idMatch = tag.match(/\bid="(contribution-day-component-\d+-\d+)"/);

    if (!dateMatch || !levelMatch || !idMatch) continue;

    const dateISO = dateMatch[1];
    const level = Number(levelMatch[1]) as 0 | 1 | 2 | 3 | 4;
    const count = tooltipCounts.get(idMatch[1]) ?? 0;

    const [y, m, d] = dateISO.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    const monthShort = MONTH_NAMES[dt.getUTCMonth()] ?? 'Jan';

    daysByDate.set(dateISO, {
      dateISO,
      dateLabel: formatDateLabel(dateISO),
      monthShort,
      dayOfWeek: dt.getUTCDay(),
      count,
      level,
    });
  }

  const sortedDays = Array.from(daysByDate.values()).sort((a, b) =>
    a.dateISO.localeCompare(b.dateISO)
  );

  if (sortedDays.length < 7) return null;

  // Group into columns of 7 days starting on Sunday (aligned to GitHub's calendar)
  const weeks: ContributionDay[][] = [];
  let currentWeek: ContributionDay[] = [];

  for (const day of sortedDays) {
    if (day.dayOfWeek === 0 && currentWeek.length > 0) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
    currentWeek.push(day);
  }
  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }

  // Keep up to the most recent 52 weeks for clean grid rendering
  const visibleWeeks = weeks.slice(-52);

  const monthMarkers: { weekIndex: number; label: string }[] = [];
  let lastMonthSeen = '';
  let activeDays = 0;
  let currentStreak = 0;
  let longestStreak = 0;
  let summedCommits = 0;

  visibleWeeks.forEach((week, wIdx) => {
    const firstDay = week[0];
    if (firstDay && firstDay.monthShort !== lastMonthSeen) {
      if (monthMarkers.length === 0 || wIdx - monthMarkers[monthMarkers.length - 1].weekIndex >= 3) {
        monthMarkers.push({ weekIndex: wIdx, label: firstDay.monthShort });
      }
      lastMonthSeen = firstDay.monthShort;
    }

    for (const day of week) {
      summedCommits += day.count;
      if (day.count > 0) {
        activeDays += 1;
        currentStreak += 1;
        if (currentStreak > longestStreak) longestStreak = currentStreak;
      } else {
        currentStreak = 0;
      }
    }
  });

  const headingMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
  const headingTotal = headingMatch ? Number(headingMatch[1].replace(/,/g, '')) : NaN;
  const totalCommits = Number.isFinite(headingTotal) ? headingTotal : summedCommits;

  return {
    weeks: visibleWeeks,
    monthMarkers,
    totalCommits,
    activeDays,
    longestStreak,
  };
}

export async function GET() {
  try {
    const res = await fetch(`https://github.com/users/${GITHUB_USERNAME}/contributions`, {
      headers: {
        'User-Agent': 'margareta-portfolio',
        Accept: 'text/html',
      },
      signal: AbortSignal.timeout(6000),
    });

    if (res.ok) {
      const html = await res.text();
      const parsed = parseGithubContributionsHtml(html);
      if (parsed) {
        return NextResponse.json(
          { ...parsed, username: GITHUB_USERNAME, source: 'github' },
          {
            headers: {
              'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
            },
          }
        );
      }
    }
  } catch {
    // Fall back to deterministic grid below when GitHub is unreachable
  }

  const fallback = generateContributionGrid(new Date('2026-11-30T12:00:00Z'), 20261130);
  return NextResponse.json({
    ...fallback,
    username: GITHUB_USERNAME,
    source: 'fallback',
  });
}
