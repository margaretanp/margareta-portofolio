import type { ProjectItem, PortfolioDocument } from '../utils/portfolioLogic';

export const PROFILE_PHOTO_DEFAULT = '/src/assets/images/profile_marga_reta_1796097685588.jpg';

export const PROFILE_INFO = {
  brandMark: 'Reta.',
  wordmark: 'MARGARETA',
  name: 'Marga Reta Novia Putri',
  handle: '@margareta',
  metaLeft: 'SOFTWARE & DATA ENGINEER',
  metaCenter: '©2026',
  metaRight: '/CREATING SINCE 2023',
  availability: 'Available for Work',
  intro:
    "I'm Marga Reta, a Software & Data Engineer based in Malang, Indonesia. I build reliable backend architectures, full-stack Laravel & Vue web applications, and data forecasting pipelines.",
  heroRightSummary:
    'Focused on transactional integrity, maintainable API design, structured UAT validation, and calm interfaces built for real-world operations.',
  statement:
    'From idea to production. Clean, scalable digital systems built to automate workflows, stay reliable under pressure, and perform in real-world use.',
  footerTagline: 'Building Systems with Clarity.',
  whatsappDisplay: '+62 812-3456-7890',
  whatsappDigits: '6281234567890',
  email: 'margareta@example.com',
  cvUrl: 'https://drive.google.com',
  links: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    instagram: 'https://instagram.com',
  },
};

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
  tags: string[];
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'netwerk-intern',
    role: 'Software Developer Intern (Backend, Full-Stack & QA)',
    company: 'PT Digital Netwerk Venture Indonesia',
    period: 'Aug 2026 – Present',
    location: 'Malang, Indonesia',
    highlights: [
      'Architected internal operational modules using Laravel 11 & Vue 3, including Kanban project pipelines, quotation approval flows, and role-based audit logging.',
      'Engineered backend billing automation with payment gateway integrations, real-time webhook verification, and scheduled Artisan reminders.',
      'Conducted structured User Acceptance Testing (UAT), negative edge-case testing, and authored multi-role technical user manuals for client applications.',
    ],
    tags: ['Laravel 11', 'Vue 3', 'Webhooks', 'Artisan Cron', 'UAT & QA'],
  },
];

export interface ServiceRow {
  number: string;
  title: string;
  pills: string[];
}

export const SERVICE_ROWS: ServiceRow[] = [
  {
    number: '01',
    title: 'Backend & API Architecture',
    pills: ['PHP', 'Laravel 11', 'REST API', 'Payment Webhooks', 'MySQL & PostgreSQL'],
  },
  {
    number: '02',
    title: 'Full-Stack Web Development',
    pills: ['Vue 3', 'Tailwind CSS', 'Vuetify', 'Responsive UI'],
  },
  {
    number: '03',
    title: 'Data Engineering & Forecasting',
    pills: ['Python (Pandas)', 'PySpark', 'Pentaho PDI', 'Power BI', 'SES Forecasting'],
  },
  {
    number: '04',
    title: 'Quality Assurance & Documentation',
    pills: ['UAT', 'Negative Testing', 'Test Scenarios', 'User Manuals'],
  },
];

export const COLLABORATION_SCOPES: string[] = [
  'Backend & API',
  'Full-Stack Web',
  'Data & Forecasting',
  'QA & Testing',
  'Internship / Freelance',
];

export const ENGINEERING_PROJECTS: ProjectItem[] = [
  {
    id: 'sweetbrew',
    title: 'SweetBrew — Inventory & Demand Forecasting',
    subtitle: 'Single Exponential Smoothing (SES) demand modeling & transactional stock locking',
    categories: ['Data', 'Backend', 'Frontend'],
    badges: ['Data', 'Full-Stack'],
    stack: ['Laravel 11', 'Vue 3', 'MySQL'],
    summary:
      'Single Exponential Smoothing (SES) demand forecasting, dynamic safety stock & reorder point calculation, transactional DB stock locking to prevent negative stock, and a 3-column Kanban restock pipeline.',
    architectureLine: 'Laravel 11 SES engine + MySQL row-level locking + Vue 3 Kanban',
    reliabilityLine: 'Zero negative stock under concurrent checkout bursts',
    year: '2026',
    role: 'Full-Stack & Data Engineer',
    ndaProtected: false,
    confidentialityTag: 'Thesis Project',
    coverImage: '/src/assets/images/project_sweetbrew_cover_1796101446977.jpg',
    metrics: [
      { label: 'Stockout Reduction', value: '-42%' },
      { label: 'Concurrency Safety', value: '0 Negative Rows' },
      { label: 'Restock Pipeline', value: '3-Column Kanban' },
    ],
    caseStudy: {
      problem:
        'Manual spreadsheet replenishment led to frequent stockouts of high-turnover beverage ingredients and over-ordering on slow-moving SKUs. Concurrent cashier checkouts raced against warehouse deductions, producing negative stock balances.',
      architecture: [
        'Laravel 11 forecasting service executing Single Exponential Smoothing (SES) across rolling SKU demand windows.',
        'Dynamic Safety Stock and Reorder Point (ROP) formulas recalculating restock thresholds automatically when vendor lead times shift.',
        'Pessimistic MySQL row-level locking (SELECT ... FOR UPDATE inside DB::transaction) eliminating negative stock race conditions.',
        'Vue 3 Composition API operational dashboard featuring a 3-column Kanban restock pipeline (Draft → Ordered → Received).',
      ],
      reliabilityQa: [
        'Automated concurrency stress tests simulating parallel order deductions to verify atomic transactional rollback.',
        'Forecast accuracy back-testing comparing MAPE across historical seasonal peaks before enabling restock alerts.',
        'Negative-path validation covering zero-lead-time vendors, missing sales weeks, and duplicate purchase-order submissions.',
      ],
      outcome:
        'Eliminated negative inventory anomalies across daily operations and reduced manual procurement calculation time from hours to minutes.',
    },
  },
  {
    id: 'console-netwerk-v2',
    title: 'Console-Netwerk-V2 — Project & Operations Suite',
    subtitle: '5-stage Kanban pipeline, inline legal/project attachment vault & audit logs',
    categories: ['Frontend', 'Backend'],
    badges: ['Full-Stack', 'Frontend'],
    stack: ['Laravel', 'Vue 3'],
    summary:
      '5-stage drag-and-drop Kanban pipeline board, legal/project attachment management with inline PDF/image preview, quotation approval workflows, and audit logs.',
    architectureLine: 'Vue 3 drag-and-drop Kanban + inline attachment modal + observers',
    reliabilityLine: 'Role-gated approvals with immutable diff audit logging',
    year: '2026',
    role: 'Full-Stack Web Developer',
    ndaProtected: true,
    confidentialityTag: 'NDA Protected • Architecture View',
    coverImage: '/src/assets/images/project_netwerk_cover_1796101448235.jpg',
    metrics: [
      { label: 'Delivery Stages', value: '5-Stage Kanban' },
      { label: 'Document Vault', value: 'Inline PDF & Image' },
      { label: 'Governance', value: '100% Audit Logged' },
    ],
    caseStudy: {
      problem:
        'Delivery teams and operations managers tracked project deliverables, legal attachments, and client quotations across scattered chat threads and folders, causing version drift and slow approvals.',
      architecture: [
        'Vue 3 5-stage drag-and-drop Kanban pipeline board with optimistic UI transitions and server-validated stage rules.',
        'Centralized legal/project document manager featuring inline PDF and image modal previews with signed download links.',
        'Quotation approval workflow computing line items, tax snapshots, and multi-step sign-offs.',
        'Laravel model observers capturing immutable actor, timestamp, and field-level diff audit logs.',
      ],
      reliabilityQa: [
        'Role-based permission matrix testing verifying approval transitions and confidential attachment visibility.',
        'Strict MIME and file-size validation protecting attachment storage against malformed uploads.',
        'Cross-viewport testing confirming smooth Kanban interaction and inline previews across desktop and tablet.',
      ],
      outcome:
        'Consolidated internal project pipelines, legal attachments, and quotation approvals into one auditable source of truth.',
    },
  },
  {
    id: 'bale-banjar',
    title: 'Bale Banjar — Automated Billing & Dues Engine',
    subtitle: 'Payment gateway webhooks, duplicate-safe broadcasts & Artisan cron reminders',
    categories: ['Backend'],
    badges: ['Backend'],
    stack: ['Laravel', 'Webhooks', 'Cron'],
    summary:
      'Payment gateway integration, real-time webhook verification, duplicate-safe mass billing broadcasts, and automated Artisan cron payment reminders.',
    architectureLine: 'Payment gateway service + HMAC webhooks + queued Artisan crons',
    reliabilityLine: 'Idempotent ledger updates with zero duplicate broadcasts',
    year: '2025',
    role: 'Backend Engineer',
    ndaProtected: true,
    confidentialityTag: 'NDA Protected • Architecture View',
    coverImage: '/src/assets/images/project_balebanjar_cover_1796101450417.jpg',
    metrics: [
      { label: 'Webhook Integrity', value: 'Signature Verified' },
      { label: 'Broadcasts', value: 'Duplicate-Safe Queue' },
      { label: 'Scheduler', value: 'Artisan Cron Jobs' },
    ],
    caseStudy: {
      problem:
        'Community dues collection relied on manual transfer screenshots and ad-hoc chat follow-ups, delaying reconciliation and occasionally causing duplicate billing reminders.',
      architecture: [
        'Dedicated payment gateway integration layer managing virtual accounts, invoice lifecycles, and retry-safe timeouts.',
        'Cryptographically verified real-time webhook handler backed by idempotency keys to guarantee single-credit ledger reconciliation.',
        'Duplicate-safe queued mass billing broadcast dispatcher with per-invoice dispatch locks.',
        'Automated Laravel Artisan cron scheduler firing tiered pre-due and overdue payment reminders.',
      ],
      reliabilityQa: [
        'Simulated webhook replay, out-of-order callback, and tampered-signature tests confirming strict ledger integrity.',
        'Queue failure recovery tests verifying exponential backoff during third-party gateway timeouts.',
        'Timezone-aware scheduler boundary tests preventing duplicate notifications on job retries.',
      ],
      outcome:
        'Automated 100% of dues reconciliation and improved on-time monthly collections with zero duplicate broadcasts.',
    },
  },
  {
    id: 'akasia-credit',
    title: 'Akasia Credit Dashboard — QA & User Manuals',
    subtitle: 'Structured UAT execution, negative verification testing & multi-role documentation',
    categories: ['Data'],
    badges: ['Data & QA'],
    stack: ['UAT', 'Negative Testing', 'Power BI'],
    summary:
      'Structured User Acceptance Testing (UAT), negative testing across verification flows, and multi-role system user documentation.',
    architectureLine: 'Requirement traceability matrix + SQL-to-BI KPI audits',
    reliabilityLine: 'Caught critical verification edge cases before launch',
    year: '2025',
    role: 'QA & Business Information Systems Analyst',
    ndaProtected: true,
    confidentialityTag: 'NDA Protected • Architecture View',
    coverImage: '/src/assets/images/project_akasia_cover_1796101450416.jpg',
    metrics: [
      { label: 'Testing Scope', value: 'UAT + Negative Flows' },
      { label: 'KPI Audit', value: 'SQL ↔ Dashboard' },
      { label: 'Documentation', value: 'Multi-Role Manuals' },
    ],
    caseStudy: {
      problem:
        'Prior to enterprise rollout, the credit verification dashboard required thorough validation across analyst, supervisor, and auditor roles alongside clear operational documentation.',
      architecture: [
        'Constructed a requirements traceability matrix mapping credit approval rules and KPI metrics to concrete UAT scenarios.',
        'Authored negative-testing scripts targeting boundary loan limits, incomplete KYC uploads, and unauthorized role escalations.',
        'Audited dashboard KPI aggregations directly against source SQL tables to verify executive reporting accuracy.',
        'Produced illustrated multi-role system user manuals tailored for Credit Analysts, Branch Supervisors, and Compliance Auditors.',
      ],
      reliabilityQa: [
        'Executed multi-cycle UAT sign-off checklists logging reproducible defects with payload traces and regression verification.',
        'Validated form error states, input sanitization, and session expiration recovery across verification endpoints.',
        'Conducted role-based walkthrough sessions confirming unambiguous production SOP handoffs.',
      ],
      outcome:
        'Caught high-impact verification edge cases ahead of launch and delivered role-specific documentation that accelerated onboarding.',
    },
  },
];

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  coverTone: string;
  coverInitials: string;
}

export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: 'my-tears-ricochet',
    title: 'my tears ricochet',
    artist: 'Taylor Swift',
    album: 'folklore',
    duration: '4:15',
    coverTone: 'from-zinc-500 to-zinc-700',
    coverInitials: 'FL',
  },
  {
    id: 'letter-to-13',
    title: 'Letter to My 13 Year Old Self',
    artist: 'Laufey',
    album: 'Bewitched',
    duration: '4:22',
    coverTone: 'from-indigo-500 to-slate-700',
    coverInitials: 'BW',
  },
  {
    id: 'i-know-its-over',
    title: "I Know It's Over",
    artist: 'The Smiths',
    album: 'The Queen Is Dead',
    duration: '5:49',
    coverTone: 'from-emerald-700 to-teal-900',
    coverInitials: 'QD',
  },
];

export interface BookItem {
  id: string;
  title: string;
  author: string;
  status: 'Reading' | 'Finished';
  progress: number;
}

export const READING_SHELF: BookItem[] = [
  {
    id: 'clean-architecture',
    title: 'Clean Architecture',
    author: 'Robert C. Martin',
    status: 'Reading',
    progress: 68,
  },
  {
    id: 'pragmatic-programmer',
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt & David Thomas',
    status: 'Finished',
    progress: 100,
  },
  {
    id: 'atomic-habits',
    title: 'Atomic Habits',
    author: 'James Clear',
    status: 'Finished',
    progress: 100,
  },
];

export interface SeriesItem {
  id: string;
  title: string;
  genre: string;
  rating: string;
  note: string;
}

export const SERIES_WATCHLIST: SeriesItem[] = [
  {
    id: 'severance',
    title: 'Severance',
    genre: 'Sci-Fi / Thriller',
    rating: '9.5/10',
    note: 'Precision art direction & tense corporate mystery',
  },
  {
    id: 'mr-robot',
    title: 'Mr. Robot',
    genre: 'Tech / Drama',
    rating: '9.2/10',
    note: 'Authentic terminal craft & psychological storytelling',
  },
  {
    id: 'silicon-valley',
    title: 'Silicon Valley',
    genre: 'Tech / Comedy',
    rating: '9.0/10',
    note: 'Sharp engineering satire on scaling systems',
  },
];

export interface CommunityItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
}

export const COMMUNITY_ACTIVITIES: CommunityItem[] = [
  {
    id: 'itdec-humas',
    role: 'Public Relations & Partnerships (Sie Humas)',
    organization: 'ITDEC Polinema',
    period: '2025',
    description:
      'Mengoordinasikan sponsorship outreach dan komunikasi mitra eksternal untuk acara Onboarding ITDEC 2025.',
  },
  {
    id: 'ukm-polinema',
    role: 'Divisi Rumah Tangga',
    organization: 'UKM Politeknik Negeri Malang',
    period: '2024 – 2026',
    description:
      'Mengelola operasional internal, logistik perlengkapan, dan kelancaran kegiatan organisasi selama dua periode kepengurusan.',
  },
  {
    id: 'halloween-popup',
    role: 'Event Concept & Visual Promotion',
    organization: 'Coffee Shop Halloween Pop-Up',
    period: 'Oct 2026',
    description:
      'Merancang konsep promosi gimmick acara serta tata letak visual kampanye publikasi untuk meningkatkan interaksi pengunjung.',
  },
];

export const INITIAL_SAMPLE_DOCUMENT: PortfolioDocument = {
  id: 'sample-portfolio-2026',
  name: 'Portfolio_MargaReta_2026.pdf',
  sizeLabel: '4.2 MB',
  sizeBytes: Math.round(4.2 * 1024 * 1024),
  kind: 'pdf',
  uploadedAt: 'Dec 2026',
  url: '',
  isSample: true,
};
