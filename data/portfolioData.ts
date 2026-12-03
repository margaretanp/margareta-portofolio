import type { ProjectItem, PortfolioDocument } from '../utils/portfolioLogic';

export const PROFILE_PHOTO_DEFAULT = '/images/profile_marga_reta_1796097685588.jpeg';

export const PROFILE_INFO = {
  brandMark: 'Reta.',
  wordmark: 'MARGARETA',
  name: 'Marga Reta Novia Putri',
  handle: '@margaretanp',
  metaLeft: 'SOFTWARE & DATA ENGINEER',
  metaCenter: '©2026',
  metaRight: '/CREATING SINCE 2023',
  intro:
    "I'm Marga Reta, a Software & Data Engineer based in Malang, Indonesia. I build reliable backend architectures, full-stack Laravel & Vue web applications, and data forecasting pipelines.",
  heroRightSummary:
    'Focused on clean API design, data integrity, thorough QA testing, and intuitive interfaces built for real-world operations.',
  statement:
  'I build web applications that hold up in daily use — structuring clean databases and backend logic, shaping intuitive interfaces, and testing edge cases before release.',
  footerTagline: 'Building Systems with Clarity.',
  // WhatsApp target URL (nomor tidak ditampilkan terbuka sebagai teks di UI demi privasi)
  whatsappDigits: '6289529518500',
  whatsappUrl: 'https://wa.me/6289529518500',
  email: 'margaretanp1911@gmail.com',
  cvUrl: 'https://drive.google.com/file/d/1V4-UBqwi3Sg_AHZIX3r0cv4m3DxwfA5_/view?usp=sharing',
  links: {
    github: 'https://github.com/margaretanp',
    linkedin: 'https://www.linkedin.com/in/margareta-novia-putri/',
    instagram: 'https://instagram.com',
  },
};

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  credentialId: string;
  year: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'dts-associate-data-scientist',
    title: 'Associate Data Scientist',
    issuer: 'Digital Talent Scholarship (Komdigi)',
    credentialId: '193106171160-30',
    year: '2025',
  },
];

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
    period: 'Aug 2026 – Dec 2026',
    location: 'Malang, Indonesia',
    highlights: [
      'Developed internal operational modules using Laravel & Vue 3, including Kanban project pipelines, quotation approval flows, document attachment previews, and role-based audit logging.',
      'Built backend billing automation with payment gateway integrations, real-time webhook verification, mass email broadcasts, and scheduled Artisan reminders.',
      'Conducted structured User Acceptance Testing (UAT), negative edge-case testing, and structured QA documentation across multi-role client applications.',
    ],
    tags: ['Laravel', 'Vue 3', 'Webhooks', 'Artisan Cron', 'Structured QA'],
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
  'Full-Time / Internship',
  'General Inquiry',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sweetbrew',
    title: 'SweetBrew: Inventory & Demand Forecasting System',
    subtitle: 'Single Exponential Smoothing (SES) demand modeling & transactional stock locking',
    featured: true,
    githubUrl: 'https://github.com/margaretanp/inventory-forecasting-app',
    categories: ['Backend', 'Frontend', 'Data'],
    badges: ['Backend', 'Frontend', 'Data'],
    stack: ['Laravel 11', 'Vue 3', 'Tailwind CSS', 'MySQL', 'SES Forecasting'],
    summary:
      'Single Exponential Smoothing (SES) demand forecasting, dynamic safety stock & reorder point calculation, transactional DB stock locking to prevent negative stock, and a 3-column Kanban restock pipeline.',
    architectureLine: 'Laravel 11 SES engine + MySQL row-level locking + Vue 3 Kanban',
    reliabilityLine: 'Zero negative stock under concurrent checkout bursts',
    year: '2026',
    role: 'Full-Stack Developer',
    ndaProtected: false,
    confidentialityTag: 'Thesis Project',
    coverImage: '/images/project_sweetbrew_cover_1796101446977.jpg',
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
        'Vue 3 & Tailwind CSS operational dashboard featuring a 3-column Kanban restock pipeline (Draft → Ordered → Received).',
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
    id: 'console-netwerk',
    title: 'Console-Netwerk-V2: Internal Operations & CRM',
    subtitle: '5-stage Kanban pipeline, inline legal/project attachment vault & audit logs',
    featured: true,
    categories: ['Backend', 'Frontend'],
    badges: ['Backend', 'Frontend'],
    stack: ['Laravel', 'Vue.js', 'REST API', 'MySQL'],
    summary:
      '5-stage drag-and-drop Kanban pipeline board, legal/project attachment management with inline PDF/image preview, quotation approval workflows, and audit logs.',
    architectureLine: 'Vue.js drag-and-drop Kanban + inline attachment modal + observers',
    reliabilityLine: 'Role-gated approvals with immutable diff audit logging',
    year: '2026',
    role: 'Software Developer Intern',
    ndaProtected: true,
    confidentialityTag: 'NDA Protected • Architecture View',
    coverImage: '/images/project_netwerk_cover_1796101448235.jpg',
    metrics: [
      { label: 'Delivery Stages', value: '5-Stage Kanban' },
      { label: 'Document Vault', value: 'Inline PDF & Image' },
      { label: 'Governance', value: '100% Audit Logged' },
    ],
    caseStudy: {
      problem:
        'Delivery teams and operations managers tracked project deliverables, legal attachments, and client quotations across scattered chat threads and folders, causing version drift and slow approvals.',
      architecture: [
        'Vue.js 5-stage drag-and-drop Kanban pipeline board with optimistic UI transitions and server-validated stage rules.',
        'Centralized legal/project document manager featuring inline PDF and image modal previews with signed download links.',
        'REST API quotation approval workflow computing line items, tax snapshots, and multi-step sign-offs backed by MySQL.',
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
    title: 'Bale Banjar: Neighborhood Billing & Payment System',
    subtitle: 'Payment gateway webhooks, duplicate-safe broadcasts & Laravel Scheduler reminders',
    featured: true,
    categories: ['Backend'],
    badges: ['Backend'],
    stack: ['Laravel', 'Payment Webhook', 'Laravel Scheduler', 'MySQL'],
    summary:
      'Payment gateway integration, real-time webhook verification, duplicate-safe mass billing broadcasts, and automated Laravel Scheduler payment reminders.',
    architectureLine: 'Payment gateway service + HMAC webhooks + Laravel Scheduler',
    reliabilityLine: 'Idempotent ledger updates with zero duplicate broadcasts',
    year: '2026',
    role: 'Backend Developer',
    ndaProtected: true,
    confidentialityTag: 'NDA Protected • Architecture View',
    coverImage: '/images/project_balebanjar_cover_1796101450417.jpg',
    metrics: [
      { label: 'Webhook Integrity', value: 'Signature Verified' },
      { label: 'Broadcasts', value: 'Duplicate-Safe Queue' },
      { label: 'Scheduler', value: 'Laravel Scheduler' },
    ],
    caseStudy: {
      problem:
        'Neighborhood dues collection relied on manual transfer screenshots and ad-hoc chat follow-ups, delaying reconciliation and occasionally causing duplicate billing reminders.',
      architecture: [
        'Dedicated payment gateway integration layer managing virtual accounts, invoice lifecycles, and retry-safe timeouts.',
        'Cryptographically verified real-time payment webhook handler backed by idempotency keys for single-credit MySQL ledger reconciliation.',
        'Duplicate-safe queued mass billing broadcast dispatcher with per-invoice dispatch locks.',
        'Automated Laravel Scheduler jobs firing tiered pre-due and overdue payment reminders.',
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
    id: 'akasia',
    title: 'Akasia: Credit & Loan Application QA & Dashboard',
    subtitle: 'Structured UAT documentation, API testing & verification test scenarios',
    featured: true,
    categories: ['Data', 'QA'],
    badges: ['Data', 'QA'],
    stack: ['UAT Documentation', 'API Testing', 'Test Scenarios'],
    summary:
      'Structured User Acceptance Testing (UAT), API & negative-path verification across credit workflows, and multi-role operational test scenarios.',
    architectureLine: 'UAT traceability matrix + API contract & boundary checks',
    reliabilityLine: 'Caught critical verification edge cases before launch',
    year: '2026',
    role: 'QA & System Validation',
    ndaProtected: true,
    confidentialityTag: 'NDA Protected • Architecture View',
    coverImage: '/images/project_akasia_cover_1796101450416.jpg',
    metrics: [
      { label: 'Testing Scope', value: 'UAT + API Scenarios' },
      { label: 'Validation', value: 'Negative Edge Cases' },
      { label: 'Documentation', value: 'Multi-Role UAT' },
    ],
    caseStudy: {
      problem:
        'Prior to enterprise rollout, the credit and loan application dashboard required thorough validation across analyst, supervisor, and auditor roles alongside clear UAT sign-off documentation.',
      architecture: [
        'Constructed a requirements traceability matrix mapping credit approval rules and dashboard KPIs to concrete UAT scenarios.',
        'Authored negative-testing and boundary scripts covering loan limits, incomplete KYC uploads, and unauthorized role escalations.',
        'Executed API testing across credit verification endpoints to verify payload schemas, status codes, and calculation accuracy.',
        'Produced structured multi-role UAT documentation and verification guides for Credit Analysts, Branch Supervisors, and Auditors.',
      ],
      reliabilityQa: [
        'Executed multi-cycle UAT sign-off checklists logging reproducible defects with payload traces and regression verification.',
        'Validated form error states, input sanitization, and session expiration recovery across verification endpoints.',
        'Conducted role-based walkthrough sessions confirming unambiguous production SOP handoffs.',
      ],
      outcome:
        'Caught high-impact verification edge cases ahead of launch and delivered structured UAT documentation that accelerated rollout.',
    },
  },
  {
    id: 'sistem-akreditasi',
    title: 'Sistem Akreditasi JTI Polinema',
    subtitle: 'Academic accreditation data management, REST endpoints & MVC document workflow',
    featured: false,
    githubUrl: 'https://github.com/margaretanp/pbl-akreditasi',
    categories: ['Backend'],
    badges: ['Backend'],
    stack: ['Laravel 10', 'PHP', 'MySQL', 'Postman', 'MVC'],
    summary:
      'Backend architecture for JTI Polinema accreditation workflows, organizing department evidence submissions, criteria validation, and structured MySQL schemas.',
    architectureLine: 'Laravel 10 MVC controllers + normalized MySQL schema + Postman suite',
    reliabilityLine: 'Verified endpoint contracts and role-based evidence access',
    year: '2025',
    role: 'Backend Developer',
    ndaProtected: false,
    confidentialityTag: 'Academic Project • Open Source',
    metrics: [
      { label: 'Architecture', value: 'Laravel 10 MVC' },
      { label: 'API Testing', value: 'Postman Collections' },
      { label: 'Database', value: 'Normalized MySQL' },
    ],
    caseStudy: {
      problem:
        'Department accreditation preparation involved fragmented spreadsheets and manual evidence tracking across multiple criteria teams, making completeness audits time-consuming.',
      architecture: [
        'Built clean Laravel 10 MVC controllers, form request validators, and service layers in PHP.',
        'Designed normalized MySQL tables linking accreditation criteria, faculty evidence uploads, and review statuses.',
        'Documented and tested backend endpoints using structured Postman collections for team integration.',
      ],
      reliabilityQa: [
        'Validated role-scoped access controls between administrators, reviewers, and faculty contributors.',
        'Tested file upload limits, status transitions, and invalid payload responses in Postman.',
      ],
      outcome:
        'Delivered a centralized accreditation backend that streamlined criteria evidence tracking and departmental review.',
    },
  },
  {
    id: 'plantscan-ai',
    title: 'PlantScan AI: Plant Disease Detection Research',
    subtitle: 'System analysis, UML/ERD modeling & authentication backend architecture',
    featured: false,
    categories: ['Backend', 'Data'],
    badges: ['Backend', 'Data'],
    stack: ['UML & ERD', 'System Architecture', 'Backend Auth'],
    summary:
      'System analysis and backend authentication design for a plant disease detection research platform, establishing clear data models and API auth flows.',
    architectureLine: 'UML use-case/sequence specs + ERD schema + token auth backend',
    reliabilityLine: 'Consistent data modeling and secure authentication boundaries',
    year: '2025 – 2026',
    role: 'System Analyst & Backend Auth',
    ndaProtected: false,
    confidentialityTag: 'Research Platform • Architecture',
    metrics: [
      { label: 'Modeling', value: 'UML & ERD' },
      { label: 'Auth Layer', value: 'Token & Role Guard' },
      { label: 'Timeline', value: '2025 – 2026' },
    ],
    caseStudy: {
      problem:
        'Research collaboration between mobile/web clients and AI inference services required unambiguous system specifications, entity relationships, and secure user authentication.',
      architecture: [
        'Authored comprehensive UML diagrams (use-case, activity, sequence) and normalized Entity-Relationship Diagrams (ERD).',
        'Designed system architecture separating client image capture, backend authentication/session management, and inference storage.',
        'Implemented secure backend authentication flows with validation and protected history endpoints.',
      ],
      reliabilityQa: [
        'Reviewed ERD foreign-key integrity and edge cases for anonymous vs. authenticated scan histories.',
        'Tested token expiration, invalid credential handling, and role-guard middleware.',
      ],
      outcome:
        'Established a well-documented system blueprint and reliable authentication foundation for the research team.',
    },
  },
  {
    id: 'smart-queue-polinema',
    title: 'Aplikasi Antrean Poliklinik (Smart Queue Polinema)',
    subtitle: 'End-to-end QA testing, Firebase sync checks & patient queue flowcharts',
    featured: false,
    githubUrl: 'https://github.com/JohnatanDavid/smart-queue-polinema',
    categories: ['Frontend', 'QA'],
    badges: ['Frontend', 'QA'],
    stack: ['Flutter', 'Firebase', 'E2E & API Testing', 'Flowchart'],
    summary:
      'Comprehensive QA validation, flowchart modeling, and E2E/API testing for Polinema campus clinic queue management built with Flutter and Firebase.',
    architectureLine: 'User flowcharts + E2E queue state tests + Firebase sync checks',
    reliabilityLine: 'Verified real-time ticket ordering and edge-case recovery',
    year: '2025',
    role: 'Software QA Tester',
    ndaProtected: false,
    confidentialityTag: 'Campus Clinic • QA & Mobile',
    metrics: [
      { label: 'Test Scope', value: 'E2E & API Testing' },
      { label: 'Platform', value: 'Flutter + Firebase' },
      { label: 'Artifacts', value: 'Flowcharts & Bug Logs' },
    ],
    caseStudy: {
      problem:
        'Campus clinic queuing required strict ordering guarantees and clear patient/staff state transitions across mobile screens backed by real-time Firebase updates.',
      architecture: [
        'Mapped patient registration, queue ticket generation, and doctor call flows into detailed operational flowcharts.',
        'Executed end-to-end (E2E) and API integration tests across Flutter client states and Firebase listeners.',
        'Compiled structured defect reports and regression verification checklists for sprint fixes.',
      ],
      reliabilityQa: [
        'Tested duplicate queue booking attempts, network drop recovery, and out-of-hours clinic state handling.',
        'Verified real-time status synchronization between patient mobile views and admin queue controls.',
      ],
      outcome:
        'Improved queue state reliability and eliminated critical booking/sync edge cases prior to release.',
    },
  },
  {
    id: 'flight-analysis-prestify',
    title: 'Flight Data Analysis & Prestify',
    subtitle: 'Interactive Power BI flight analytics, Python/SQL cleaning & Laravel 10 backend',
    featured: false,
    githubUrl: 'https://github.com/Lavina-23/Prestify',
    categories: ['Data', 'Backend'],
    badges: ['Data', 'Backend'],
    stack: ['Power BI', 'Python', 'SQL', 'Laravel 10'],
    summary:
      'Combined data analytics and web engineering work featuring Python/SQL flight dataset preparation, Power BI dashboards, and Laravel 10 backend modules for Prestify.',
    architectureLine: 'Python + SQL ETL prep → Power BI KPIs & Laravel 10 backend',
    reliabilityLine: 'Reconciled dashboard metrics directly against SQL queries',
    year: '2024 – 2025',
    role: 'Data Analyst & Backend',
    ndaProtected: false,
    confidentialityTag: 'Analytics & Backend • Open Source',
    metrics: [
      { label: 'BI & Analytics', value: 'Power BI + Python' },
      { label: 'Web Backend', value: 'Laravel 10 + SQL' },
      { label: 'Period', value: '2024 – 2025' },
    ],
    caseStudy: {
      problem:
        'Raw flight performance records contained missing values and inconsistent categories, while the Prestify web platform required structured SQL-backed Laravel 10 modules.',
      architecture: [
        'Cleaned and transformed multi-column flight datasets in Python and SQL to isolate delay patterns and route KPIs.',
        'Built interactive Power BI executive dashboards enabling drill-downs by carrier, route, and time window.',
        'Contributed Laravel 10 backend models, migrations, and query logic for the Prestify application.',
      ],
      reliabilityQa: [
        'Cross-checked Power BI DAX aggregations against raw SQL group-by queries to ensure metric consistency.',
        'Validated Laravel 10 migrations, relationships, and controller validation rules.',
      ],
      outcome:
        'Delivered actionable flight performance insights in Power BI alongside clean, maintainable Laravel 10 backend code.',
    },
  },
];

export const ENGINEERING_PROJECTS = PROJECTS;

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  coverTone: string;
  coverInitials: string;
  searchQuery: string;
  appleMusicUrl: string;
}

export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: 'call-it-fate-call-it-karma',
    title: 'Call It Fate, Call It Karma',
    artist: 'The Strokes',
    album: 'Comedown Machine',
    duration: '3:24',
    coverTone: 'from-zinc-600 to-zinc-800',
    coverInitials: 'TS',
    searchQuery: 'Call It Fate Call It Karma The Strokes',
    appleMusicUrl:
      'https://music.apple.com/id/search?term=Call%20It%20Fate%2C%20Call%20It%20Karma%20The%20Strokes',
  },
  {
    id: 'merry-christmas-i-miss-you',
    title: 'Merry Christmas, I Miss You',
    artist: 'Alex Crichton',
    album: 'Single',
    duration: '2:45',
    coverTone: 'from-indigo-500 to-slate-700',
    coverInitials: 'AC',
    searchQuery: 'Merry Christmas I Miss You Alex Crichton',
    appleMusicUrl:
      'https://music.apple.com/id/search?term=Merry%20Christmas%2C%20I%20Miss%20You%20Alex%20Crichton',
  },
  {
    id: 'happy-feat-mocca',
    title: 'Happy (feat. Mocca)',
    artist: 'Aldin',
    album: 'Single',
    duration: '3:12',
    coverTone: 'from-emerald-600 to-teal-800',
    coverInitials: 'AM',
    searchQuery: 'Happy Mocca Aldin',
    appleMusicUrl:
      'https://music.apple.com/id/search?term=Happy%20feat.%20Mocca%20Aldin',
  },
];

export const ON_ROTATION = MUSIC_TRACKS;

export interface SeriesItem {
  id: string;
  title: string;
  genre: string;
  rating: string;
  note: string;
}

export const SERIES_WATCHLIST: SeriesItem[] = [
  {
    id: 'bojack-horseman',
    title: 'BoJack Horseman',
    genre: 'Animation / Drama',
    rating: '9.4/10',
    note: 'Dark comedy & raw character study',
  },
  {
    id: 'end-of-the-fucking-world',
    title: 'The End of the F***ing World',
    genre: 'Dark Comedy / Drama',
    rating: '9.0/10',
    note: 'Offbeat road-trip drama & indie soundtrack',
  },
  {
    id: 'stranger-things',
    title: 'Stranger Things',
    genre: 'Sci-Fi / Mystery',
    rating: '9.1/10',
    note: '80s sci-fi mystery & ensemble storytelling',
  },
];

export interface CommunityItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  highlights: string[];
  tags: string[];
}

export const COMMUNITY_ACTIVITIES: CommunityItem[] = [
  {
    id: 'itdec-humas',
    role: 'Public Relations & Partnerships',
    organization: 'ITDEC Polinema',
    period: '2025',
    description:
      'Coordinated sponsorship outreach and external partner communications for Onboarding ITDEC 2025.',
    highlights: [
      'Prepared sponsorship proposals, outreach briefs, and partnership benefit tiers for external sponsors.',
      'Managed formal communication channels, follow-up schedules, and partner coordination ahead of Onboarding ITDEC 2025.',
      'Collaborated with internal event and publication teams to ensure sponsor deliverables were fulfilled accurately on event day.',
    ],
    tags: ['Sponsorship Outreach', 'External Relations', 'Partnership Ops', 'Onboarding ITDEC 2025'],
  },
  {
    id: 'ukm-polinema',
    role: 'Internal Operations & Logistics',
    organization: 'UKM Politeknik Negeri Malang',
    period: '2024 – 2026',
    description:
      'Managed internal operations, equipment logistics, and event execution across two organizational terms.',
    highlights: [
      'Maintained inventory tracking, venue readiness, and equipment allocation for regular club activities and campus events.',
      'Coordinated cross-division operational checklists across two consecutive organizational terms (2024–2026).',
      'Streamlined procurement and post-event logistics handoffs to reduce preparation bottlenecks for committee teams.',
    ],
    tags: ['Internal Operations', 'Logistics', 'Inventory Management', 'Event Execution'],
  },
  {
    id: 'halloween-popup',
    role: 'Event Concept & Visual Promotion',
    organization: 'Coffee Shop Halloween Pop-Up',
    period: 'Oct 2026',
    description:
      'Designed promotional event gimmicks and visual campaign layouts to boost visitor engagement.',
    highlights: [
      'Conceptualized themed pop-up visitor gimmicks tailored to drive foot traffic and social sharing.',
      'Designed cohesive promotional layouts and visual campaign materials aligned with the seasonal coffee shop aesthetic.',
      'Coordinated rollout timing with on-site staff to keep customer flow smooth during peak pop-up hours.',
    ],
    tags: ['Event Concept', 'Visual Promotion', 'Campaign Design', 'Visitor Engagement'],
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
