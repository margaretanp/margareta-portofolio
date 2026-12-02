import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateContributionGrid,
  getContributionLevel,
  filterProjectsByCategory,
  getVisibleProjects,
  formatFileSize,
  isAcceptedPortfolioFile,
  resolveDocumentKind,
  stepCatCursor,
  buildContactActionPayload,
  computeWordRevealRange,
  computeHeroCardFlipMetrics,
  type CatCursorState,
  type ProjectItem,
} from './portfolioLogic';

test('generateContributionGrid builds exact 52x7 matrix with valid levels and totals', () => {
  const summary = generateContributionGrid(new Date('2026-11-30T12:00:00Z'), 20261130);
  assert.equal(summary.weeks.length, 52);
  let sum = 0;
  for (const week of summary.weeks) {
    assert.equal(week.length, 7);
    for (const day of week) {
      sum += day.count;
      assert.equal(day.level, getContributionLevel(day.count));
      assert.match(day.dateISO, /^\d{4}-\d{2}-\d{2}$/);
    }
  }
  assert.equal(summary.totalCommits, sum);
  assert.ok(summary.totalCommits > 200);
  assert.equal(summary.weeks[51][6].dateISO, '2026-11-30');
});

test('filterProjectsByCategory returns expected subsets for All, Backend, Frontend, Data', () => {
  const sampleProjects: ProjectItem[] = [
    {
      id: 'sweetbrew',
      title: 'SweetBrew',
      subtitle: 'Forecasting',
      categories: ['Data', 'Backend', 'Frontend'],
      badges: ['Data', 'Full-Stack'],
      stack: ['Laravel 11', 'Vue 3'],
      summary: 'Inventory forecasting',
      architectureLine: 'SES + MySQL row locking',
      reliabilityLine: 'Zero negative stock',
      year: '2026',
      role: 'Full-Stack',
      metrics: [],
      caseStudy: { problem: '', architecture: [], reliabilityQa: [], outcome: '' },
    },
    {
      id: 'bale-banjar',
      title: 'Bale Banjar',
      subtitle: 'Billing',
      categories: ['Backend'],
      badges: ['Backend'],
      stack: ['Laravel'],
      summary: 'Billing engine',
      architectureLine: 'Webhooks + Cron',
      reliabilityLine: 'Idempotent ledger',
      year: '2025',
      role: 'Backend',
      metrics: [],
      caseStudy: { problem: '', architecture: [], reliabilityQa: [], outcome: '' },
    },
    {
      id: 'akasia',
      title: 'Akasia Credit',
      subtitle: 'QA',
      categories: ['Data'],
      badges: ['Data & QA'],
      stack: ['UAT'],
      summary: 'QA documentation',
      architectureLine: 'Traceability matrix',
      reliabilityLine: 'Multi-role UAT sign-off',
      year: '2025',
      role: 'QA',
      metrics: [],
      caseStudy: { problem: '', architecture: [], reliabilityQa: [], outcome: '' },
    },
  ];

  assert.equal(filterProjectsByCategory(sampleProjects, 'All').length, 3);
  assert.equal(filterProjectsByCategory(sampleProjects, 'Backend').length, 2);
  assert.equal(filterProjectsByCategory(sampleProjects, 'Frontend').length, 1);
  assert.equal(filterProjectsByCategory(sampleProjects, 'Data').length, 2);
});

test('getVisibleProjects returns 4 featured on initial load, all 8 when showAll is true, and filters across all 8', () => {
  const makeItem = (id: string, featured: boolean, categories: ProjectItem['categories']): ProjectItem => ({
    id,
    title: id,
    subtitle: id,
    featured,
    categories,
    badges: categories,
    stack: [],
    summary: '',
    architectureLine: '',
    reliabilityLine: '',
    year: '2026',
    role: 'Engineer',
    metrics: [],
    caseStudy: { problem: '', architecture: [], reliabilityQa: [], outcome: '' },
  });

  const allEight: ProjectItem[] = [
    makeItem('1', true, ['Backend', 'Frontend', 'Data']),
    makeItem('2', true, ['Backend', 'Frontend']),
    makeItem('3', true, ['Backend']),
    makeItem('4', true, ['Data', 'QA']),
    makeItem('5', false, ['Backend']),
    makeItem('6', false, ['Backend', 'Data']),
    makeItem('7', false, ['Frontend', 'QA']),
    makeItem('8', false, ['Data', 'Backend']),
  ];

  assert.equal(getVisibleProjects(allEight, 'All', false).length, 4);
  assert.equal(getVisibleProjects(allEight, 'All', true).length, 8);
  assert.equal(getVisibleProjects(allEight, 'Backend', false).length, 6);
  assert.equal(getVisibleProjects(allEight, 'Frontend', false).length, 3);
  assert.equal(getVisibleProjects(allEight, 'Data', false).length, 4);
  assert.equal(getVisibleProjects(allEight, 'QA', false).length, 2);
});

test('file validation and formatting handle accepted and rejected uploads', () => {
  assert.equal(isAcceptedPortfolioFile('Portfolio_2026.pdf', 'application/pdf'), true);
  assert.equal(isAcceptedPortfolioFile('wireframe.PNG', 'image/png'), true);
  assert.equal(isAcceptedPortfolioFile('deck.jpeg', 'image/jpeg'), true);
  assert.equal(isAcceptedPortfolioFile('script.exe', 'application/octet-stream'), false);

  assert.equal(resolveDocumentKind('case-study.pdf', ''), 'pdf');
  assert.equal(resolveDocumentKind('mockup.jpg', 'image/jpeg'), 'image');

  assert.equal(formatFileSize(512), '512 B');
  assert.equal(formatFileSize(2048), '2.0 KB');
  assert.equal(formatFileSize(4.2 * 1024 * 1024), '4.2 MB');
});

test('stepCatCursor tracks exact 1:1 coordinates (0px offset), tilts [-6,+6], spawns paw every 100px fast move, and sleeps after 3s idle', () => {
  let state: CatCursorState = {
    x: 0,
    y: 0,
    tiltDeg: 0,
    isSleeping: false,
    accumulatedDistance: 0,
  };

  let pawCount = 0;
  for (let i = 1; i <= 12; i++) {
    const res = stepCatCursor(state, i * 25, 0, 0);
    state = res.next;
    assert.equal(state.x, i * 25);
    assert.equal(state.y, 0);
    assert.ok(state.tiltDeg >= -6 && state.tiltDeg <= 6);
    if (res.spawnPaw) pawCount += 1;
  }

  assert.ok(state.tiltDeg > 0, 'Expected positive tilt moving right');
  assert.equal(pawCount, 3, 'Expected 3 paw prints across 300px of fast motion');

  // Move left rapidly -> negative tilt
  const leftRes = stepCatCursor(state, 220, 0, 0);
  assert.equal(leftRes.next.x, 220);
  assert.ok(leftRes.next.tiltDeg < state.tiltDeg);

  // Idle 3100ms at exact position -> sleeping state
  const sleepRes = stepCatCursor(leftRes.next, 220, 0, 3100);
  assert.equal(sleepRes.next.isSleeping, true);
});

test('buildContactActionPayload includes name, email, roles, and brief in wa.me and mailto links', () => {
  const waPayload = buildContactActionPayload({
    scopes: ['Backend & API', 'Data & Forecasting'],
    senderName: 'Budi Santoso',
    senderEmail: 'budi@company.id',
    message: 'Looking for a Laravel + SES forecasting engineer.',
    channel: 'whatsapp',
  });

  assert.ok(waPayload.url.startsWith('https://wa.me/6281234567890?text='));
  assert.ok(waPayload.formattedBody.includes('Budi Santoso'));
  assert.ok(waPayload.formattedBody.includes('budi@company.id'));
  assert.ok(waPayload.formattedBody.includes('Backend & API, Data & Forecasting'));

  const emailPayload = buildContactActionPayload({
    scopes: ['Internship / Freelance'],
    senderName: 'Siti',
    senderEmail: 'siti@studio.co',
    message: 'Let us discuss an internship role.',
    channel: 'email',
  });

  assert.ok(emailPayload.url.startsWith('mailto:margareta@example.com?subject='));
  assert.ok(emailPayload.subject.includes('Internship / Freelance'));
  assert.ok(emailPayload.formattedBody.includes('siti@studio.co'));
});

test('computeWordRevealRange produces monotonic non-overlapping [start, end] scroll ranges within [0, 1]', () => {
  const total = 10;
  let prevEnd = 0;
  for (let i = 0; i < total; i++) {
    const [start, end] = computeWordRevealRange(i, total);
    assert.ok(start >= 0 && start < end && end <= 1);
    assert.ok(Math.abs(start - prevEnd) < 1e-9);
    prevEnd = end;
  }
  assert.equal(prevEnd, 1);
});

test('computeHeroCardFlipMetrics maps scroll progress [0..1] to rotateY [0..180] and scale [1..1.15]', () => {
  const start = computeHeroCardFlipMetrics(0);
  assert.equal(start.rotateY, 0);
  assert.equal(start.scale, 1);
  assert.equal(start.isFlipped, false);

  const mid = computeHeroCardFlipMetrics(0.5);
  assert.equal(mid.rotateY, 90);
  assert.ok(Math.abs(mid.scale - 1.075) < 1e-9);
  assert.equal(mid.isFlipped, true);

  const end = computeHeroCardFlipMetrics(1.4); // clamped
  assert.equal(end.rotateY, 180);
  assert.ok(Math.abs(end.scale - 1.15) < 1e-9);
  assert.equal(end.isFlipped, true);
});
