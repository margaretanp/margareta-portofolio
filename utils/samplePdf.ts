/**
 * Builds a minimal, valid PDF 1.4 Blob for downloading the pre-populated
 * Portfolio_MargaReta_2026.pdf sample file, plus an inline HTML srcDoc
 * portfolio deck preview so iframe previewing works reliably in every browser.
 */
export function createSamplePortfolioPdfBlobUrl(): string {
  const lines = [
    'MARGA RETA NOVIA PUTRI',
    'Engineering Portfolio Deck (2026 Edition)',
    'Full-Stack Web Developer (Laravel & Vue) | Data & BIS | QA',
    '------------------------------------------------------------',
    '01. SweetBrew - Inventory & Demand Forecasting System',
    '    Laravel 11, Vue 3, MySQL, Single Exponential Smoothing (SES)',
    '    Transactional DB locking + 3-column Kanban restock pipeline',
    '',
    '02. Console-Netwerk-V2 - Internal Project & Operations Suite',
    '    Laravel, Vue 3, 5-stage Kanban board, inline previews & audit logs',
    '',
    '03. Bale Banjar - Automated Billing & Dues Engine',
    '    NetwerkPaymentService, HMAC webhooks, Artisan cron reminders',
    '',
    '04. Akasia Credit Dashboard - End-to-End QA & Documentation',
    '    Structured UAT, negative testing & multi-role user manuals',
    '------------------------------------------------------------',
    'Contact: +62 812-3456-7890 | Updated Dec 2026',
  ];

  const escapedLines = lines.map((line) =>
    line.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
  );

  const textOps = escapedLines
    .map((line, idx) => {
      const y = 740 - idx * 24;
      const fontSize = idx === 0 ? 18 : idx === 1 ? 13 : 10.5;
      return `BT /F1 ${fontSize} Tf 54 ${y} Td (${line}) Tj ET`;
    })
    .join('\n');

  const streamLength = textOps.length;
  const pdf = `%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>
endobj
4 0 obj
<< /Length ${streamLength} >>
stream
${textOps}
endstream
endobj
5 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
xref
0 6
0000000000 65535 f 
0000000010 00000 n 
0000000060 00000 n 
0000000117 00000 n 
0000000241 00000 n 
0000000400 00000 n 
trailer
<< /Size 6 /Root 1 0 R >>
startxref
470
%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  return URL.createObjectURL(blob);
}

export const SAMPLE_DECK_IFRAME_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #0f172a;
      color: #e2e8f0;
      padding: 28px;
      line-height: 1.55;
    }
    .page {
      max-width: 720px;
      margin: 0 auto;
      background: #ffffff;
      color: #0f172a;
      border-radius: 12px;
      padding: 36px 40px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #10b981;
      padding-bottom: 18px;
      margin-bottom: 22px;
      gap: 16px;
    }
    .name { font-size: 22px; font-weight: 800; letter-spacing: -0.02em; color: #09090b; }
    .role { font-size: 12.5px; color: #475569; margin-top: 4px; }
    .meta { text-align: right; font-size: 11.5px; color: #64748b; font-family: ui-monospace, monospace; }
    .section-title {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #059669;
      margin: 18px 0 10px;
    }
    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }
    .card {
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 14px;
      background: #f8fafc;
    }
    .card h4 { font-size: 13px; font-weight: 700; color: #0f172a; margin-bottom: 4px; }
    .card p { font-size: 11.5px; color: #475569; }
    .stack { font-size: 10.5px; font-family: ui-monospace, monospace; color: #0284c7; margin-top: 8px; }
    .footer-note {
      margin-top: 22px;
      padding-top: 14px;
      border-top: 1px solid #e2e8f0;
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      color: #64748b;
    }
  </style>
</head>
<body>
  <div class="page">
    <div class="header">
      <div>
        <div class="name">Marga Reta Novia Putri</div>
        <div class="role">Full-Stack Web Developer (Laravel &amp; Vue) &middot; Data &amp; BIS &middot; Quality Assurance</div>
      </div>
      <div class="meta">
        Portfolio Deck 2026<br/>
        +62 812-3456-7890<br/>
        Updated Dec 2026
      </div>
    </div>

    <div class="section-title">Selected Engineering Case Studies</div>
    <div class="grid">
      <div class="card">
        <h4>01. SweetBrew Forecasting</h4>
        <p>Single Exponential Smoothing (SES) demand forecasting, dynamic safety stock &amp; reorder point calculation, transactional DB locking, and 3-column Kanban restock board.</p>
        <div class="stack">Laravel 11 &middot; Vue 3 &middot; MySQL</div>
      </div>
      <div class="card">
        <h4>02. Console-Netwerk-V2</h4>
        <p>5-stage drag-and-drop Kanban pipeline, inline PDF/image attachment vault, client quotation engine, and full operational audit logging.</p>
        <div class="stack">Laravel &middot; Vue 3 &middot; REST API</div>
      </div>
      <div class="card">
        <h4>03. Bale Banjar Billing Engine</h4>
        <p>NetwerkPaymentService integration, cryptographically verified webhooks, queued mass broadcasts, and automated Artisan cron payment reminders.</p>
        <div class="stack">Laravel &middot; Webhooks &middot; Cron</div>
      </div>
      <div class="card">
        <h4>04. Akasia Credit QA &amp; Docs</h4>
        <p>Structured UAT cycles, negative-path verification testing across multi-role credit workflows, and comprehensive operational user manuals.</p>
        <div class="stack">UAT &middot; Negative Testing &middot; Power BI</div>
      </div>
    </div>

    <div class="footer-note">
      <span>Portfolio_MargaReta_2026.pdf &middot; Slide 1 of 12 (Executive Summary)</span>
      <span>Verified Engineering Portfolio</span>
    </div>
  </div>
</body>
</html>`;

export function resolveGoogleDrivePreviewUrl(url: string): string | null {
  const match = url.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
  if (!match || !match[1]) return null;
  return `https://drive.google.com/file/d/${match[1]}/preview`;
}

export const CV_IFRAME_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #0f172a;
      color: #0f172a;
      padding: 24px;
      line-height: 1.5;
    }
    .page {
      max-width: 760px;
      margin: 0 auto;
      background: #ffffff;
      border-radius: 12px;
      padding: 36px 40px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #10b981;
      padding-bottom: 16px;
      margin-bottom: 20px;
      gap: 16px;
      flex-wrap: wrap;
    }
    .name { font-size: 22px; font-weight: 800; letter-spacing: -0.02em; color: #09090b; }
    .role { font-size: 12.5px; color: #475569; margin-top: 4px; }
    .meta {
      text-align: right;
      font-size: 11px;
      color: #64748b;
      font-family: ui-monospace, monospace;
    }
    .section { margin-top: 18px; }
    .section-title {
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #059669;
      margin-bottom: 8px;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 4px;
    }
    .summary { font-size: 12px; color: #334155; }
    .exp-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 12px;
      flex-wrap: wrap;
    }
    .exp-role { font-size: 13px; font-weight: 700; color: #0f172a; }
    .exp-company { font-size: 12px; font-weight: 600; color: #059669; }
    .exp-period { font-size: 11px; font-family: ui-monospace, monospace; color: #64748b; }
    ul { margin: 6px 0 0 16px; }
    li { font-size: 11.5px; color: #334155; margin-bottom: 4px; }
    .grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
      margin-top: 8px;
    }
    .card {
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 10px 12px;
      background: #f8fafc;
    }
    .card h4 { font-size: 12px; font-weight: 700; color: #0f172a; margin-bottom: 3px; }
    .card p { font-size: 11px; color: #475569; }
    .stack { font-size: 10px; font-family: ui-monospace, monospace; color: #0284c7; margin-top: 5px; }
    .skills {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 6px;
    }
    .pill {
      font-size: 10.5px;
      font-family: ui-monospace, monospace;
      background: #f1f5f9;
      border: 1px solid #e2e8f0;
      border-radius: 999px;
      padding: 3px 9px;
      color: #1e293b;
    }
    .footer-note {
      margin-top: 20px;
      padding-top: 12px;
      border-top: 1px solid #e2e8f0;
      display: flex;
      justify-content: space-between;
      font-size: 10.5px;
      font-family: ui-monospace, monospace;
      color: #64748b;
    }
    @media (max-width: 600px) {
      .page { padding: 22px 20px; }
      .grid { grid-template-columns: 1fr; }
      .meta { text-align: left; }
    }
  </style>
</head>
<body>
  <div class="page">
    <div class="header">
      <div>
        <div class="name">Marga Reta Novia Putri</div>
        <div class="role">Software &amp; Data Engineer &middot; Full-Stack (Laravel &amp; Vue) &middot; QA</div>
      </div>
      <div class="meta">
        Malang, Indonesia<br/>
        margaretanp1911@gmail.com<br/>
        github.com/margaretanp
      </div>
    </div>

    <div class="section">
      <div class="section-title">Profile</div>
      <p class="summary">
        Software &amp; Data Engineer focused on transactional integrity, maintainable REST APIs,
        full-stack Laravel 11 &amp; Vue 3 operations suites, demand forecasting pipelines, and
        structured UAT validation.
      </p>
    </div>

    <div class="section">
      <div class="section-title">Work &amp; Internship Experience</div>
      <div class="exp-head">
        <div>
          <div class="exp-role">Software Developer Intern (Backend, Full-Stack &amp; QA)</div>
          <div class="exp-company">PT Digital Netwerk Venture Indonesia &middot; Malang, Indonesia</div>
        </div>
        <div class="exp-period">Aug 2026 &ndash; Present</div>
      </div>
      <ul>
        <li>Developed internal operational modules using Laravel &amp; Vue 3, including Kanban pipelines, quotation approvals, document attachment previews, and role-based audit logging.</li>
        <li>Built backend billing automation with payment gateway integrations, real-time webhook verification, mass email broadcasts, and scheduled Artisan reminders.</li>
        <li>Conducted structured User Acceptance Testing (UAT), negative edge-case testing, and structured QA documentation across client applications.</li>
      </ul>
    </div>

    <div class="section">
      <div class="section-title">Selected Engineering Projects</div>
      <div class="grid">
        <div class="card">
          <h4>SweetBrew &mdash; Demand Forecasting</h4>
          <p>SES demand modeling, safety stock &amp; ROP automation, MySQL row-level locking, and 3-column Kanban restock board.</p>
          <div class="stack">Laravel 11 &middot; Vue 3 &middot; MySQL</div>
        </div>
        <div class="card">
          <h4>Console-Netwerk-V2</h4>
          <p>5-stage drag-and-drop Kanban pipeline, inline attachment vault, quotation approvals, and audit observers.</p>
          <div class="stack">Laravel &middot; Vue 3 &middot; REST API</div>
        </div>
        <div class="card">
          <h4>Bale Banjar &mdash; Billing Engine</h4>
          <p>Payment gateway integration, HMAC webhook verification, duplicate-safe broadcasts, and Artisan cron reminders.</p>
          <div class="stack">Laravel &middot; Webhooks &middot; Cron</div>
        </div>
        <div class="card">
          <h4>Akasia Credit Dashboard QA</h4>
          <p>Structured UAT execution, negative-path verification testing, SQL-to-BI KPI audits, and multi-role user manuals.</p>
          <div class="stack">UAT &middot; Negative Testing &middot; Power BI</div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">Core Capabilities</div>
      <div class="skills">
        <span class="pill">PHP / Laravel 11</span>
        <span class="pill">Vue 3 / Vuetify</span>
        <span class="pill">Tailwind CSS</span>
        <span class="pill">MySQL / PostgreSQL</span>
        <span class="pill">Python (Pandas)</span>
        <span class="pill">PySpark / Pentaho PDI</span>
        <span class="pill">Power BI</span>
        <span class="pill">UAT &amp; Negative Testing</span>
      </div>
    </div>

    <div class="section">
      <div class="section-title">Certifications &amp; Credentials</div>
      <p class="summary">
        <strong>Associate Data Scientist</strong> &mdash; Digital Talent Scholarship (Komdigi) &middot; Credential ID: 193106171160-30
      </p>
    </div>

    <div class="footer-note">
      <span>Curriculum Vitae &middot; Updated Dec 2026</span>
      <span>Hosted on Google Drive</span>
    </div>
  </div>
</body>
</html>`;
