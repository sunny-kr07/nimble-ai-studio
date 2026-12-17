export interface ProductModule {
  title: string;
  summary: string;
  aiRole: string;
}

export interface ProductDemoStep {
  label: string;
  actor: string;
  summary: string;
  gate: 'Automated' | 'Policy-Assisted' | 'Approval Required';
}

export interface ProductSpec {
  id: string;
  slug: string;
  name: string;
  endorsement: string;
  category: string;
  tagline: string;
  description: string;
  longDescription: string;
  statusLabel: string;
  inquiryArea: string;
  primaryAudience: string;
  accentColor: string;
  secondaryAccent: string;
  surfaceTheme: 'slate' | 'obsidian' | 'light';
  roles: string[];
  integrations: string[];
  highlights: string[];
  workflowFlow: string[];
  demoSteps: ProductDemoStep[];
  modules: ProductModule[];
  governanceNote: string;
}

export const PRODUCTS: ProductSpec[] = [
  {
    id: 'edupilot',
    slug: 'edupilot',
    name: 'EduPilot',
    endorsement: 'EduPilot by Nimble AI Studio',
    category: 'Education Technology • B2B SaaS',
    tagline: 'AI Operations for Coaching Institutes',
    description:
      'Admissions, attendance, fees, academics, and guardian updates in one policy-controlled institute platform.',
    longDescription:
      'Replace fragmented spreadsheets and manual follow-ups. EduPilot gives staff unified operations and turns exceptions into human-approved workflows.',
    statusLabel: 'In Development',
    inquiryArea: 'EduPilot Inquiry',
    primaryAudience: 'Coaching Institutes, Owners, Counsellors, Faculty & Guardians',
    accentColor: '#244B59',
    secondaryAccent: '#F16A24',
    surfaceTheme: 'slate',
    roles: [
      'Owner / Director',
      'Administrator',
      'Admissions Counsellor',
      'Accountant / Fee Manager',
      'Faculty Member',
      'Academic Coordinator',
      'Student',
      'Parent / Guardian',
    ],
    integrations: [
      'WhatsApp Business Platform',
      'Razorpay Webhooks',
      'Google Sheets & Drive',
      'Tally Accounting Export',
      'Custom MCP Tools',
      'CSV / Secure APIs',
    ],
    highlights: [
      'AI Operations Centre with Priority Inbox & Approval Queue',
      'End-to-end Enquiry to Admission lifecycle & dedupe',
      'Deterministic fee schedules & verified receipt reconciliation',
      '3-tier AI autonomy with strict human approval gates',
      'Tenant-isolated MCP tools with role-based access',
    ],
    workflowFlow: [
      'Enquiry Captured',
      'Counsellor Triage',
      'Batch & Fee Setup',
      'Attendance & Exams',
      'Verified Parent Alerts',
    ],
    demoSteps: [
      {
        label: 'Enquiry to Admission',
        actor: 'Admissions Counsellor + AI Assist',
        summary:
          'Enquiries are deduped, summarized, and routed to a counsellor. Admission initializes student IDs, batches, and fee plans.',
        gate: 'Policy-Assisted',
      },
      {
        label: 'Repeated Absence Intervention',
        actor: 'Attendance Engine + Guardian Policy',
        summary:
          'Rules detect consecutive absences, attach date evidence, assign review tasks, and draft consent-checked parent alerts.',
        gate: 'Approval Required',
      },
      {
        label: 'Verified Fee Follow-Up',
        actor: 'Fee Ledger + Webhook Verification',
        summary:
          'Overdue instalments are checked against verified payment records before reminders; adjustments await staff sign-off.',
        gate: 'Approval Required',
      },
      {
        label: 'Management Intelligence',
        actor: 'Owner / Director Copilot',
        summary:
          'Natural-language operational queries run over trusted queries and return cited evidence with date ranges.',
        gate: 'Automated',
      },
    ],
    modules: [
      {
        title: 'Admissions & Lead Pipeline',
        summary:
          'Unified enquiry capture across forms, calls, and walk-ins with conversion tracking.',
        aiRole:
          'Summarizes threads, flags stale leads, and drafts follow-ups.',
      },
      {
        title: 'Attendance & Intervention Engine',
        summary:
          'Manual, bulk, or QR check-in across student batches and faculty schedules.',
        aiRole:
          'Flags absence patterns, creates tasks, and drafts guardian updates.',
      },
      {
        title: 'Fees, Instalments & Reconciliation',
        summary:
          'Course fee plans, discounts, instalments, and verified payment webhooks.',
        aiRole:
          'Prioritizes overdue follow-ups while keeping payment truth deterministic.',
      },
      {
        title: 'Academics & Management Intelligence',
        summary:
          'Deterministic exam scoring, ranks, substitutions, and multi-branch dashboards.',
        aiRole:
          'Answers operational questions grounded in trusted, date-bounded queries.',
      },
    ],
    governanceNote:
      'Role-based tenant isolation restricts guardian visibility, while financial and parent communications require staff approval.',
  },
  {
    id: 'creator-os',
    slug: 'creator-os',
    name: 'Creator OS',
    endorsement: 'Creator OS by Nimble AI Studio',
    category: 'Creator Technology • Operating Workspace',
    tagline: 'Your Creator Business. One Intelligent OS.',
    description:
      'Operating workspace uniting content studio, brand CRM, deliverables, and creator invoicing.',
    longDescription:
      'Built for creators scaling beyond manual ops. Confirmed deals auto-initialize deliverables and invoices while Creator Copilot works inside your context.',
    statusLabel: 'In Development',
    inquiryArea: 'Creator OS Inquiry',
    primaryAudience: 'Micro-Influencers, UGC Creators, Full-Time Creators & Talent Studios',
    accentColor: '#F16A24',
    secondaryAccent: '#244B59',
    surfaceTheme: 'obsidian',
    roles: [
      'Emerging Micro-Influencer',
      'Growing Creator',
      'UGC Creator',
      'Full-Time Creator',
      'Talent Studio / Agency',
    ],
    integrations: [
      'Official Meta Instagram APIs',
      'Gmail Authorised Drafts',
      'Google Calendar & Drive',
      'Razorpay / Stripe',
      'n8n Orchestration',
      'CSV Finance Exports',
    ],
    highlights: [
      'AI Content Studio tuned to your personal voice profile',
      'Brand CRM with deal memory, rate history & follow-up alerts',
      'Zero-re-entry Deal-to-Campaign & Finance links',
      'Baseline-relative Creator Analytics built on observed facts',
      'Explainable Copilot with approval gates before sends',
    ],
    workflowFlow: [
      'Brand Discovery & Pitch',
      'Deal Negotiation',
      'Content Studio & Calendar',
      'Deliverables & Approval',
      'Invoice & Baseline Review',
    ],
    demoSteps: [
      {
        label: 'Brand Lead to Pitch',
        actor: 'Brand CRM + Creator Copilot',
        summary:
          'Captures brand enquiries, pulls rate history from Deal Memory, and drafts tailored pitches in your voice profile.',
        gate: 'Approval Required',
      },
      {
        label: 'Deal-to-Campaign Sync',
        actor: 'Campaign & Project Manager',
        summary:
          'Confirmed deals extract deliverables, due dates, hashtags, and usage rights from briefs—no manual re-entry.',
        gate: 'Policy-Assisted',
      },
      {
        label: 'Content Idea to Calendar',
        actor: 'AI Content Studio + Calendar',
        summary:
          'Generates hooks, scripts, and carousels tuned to your voice profile and schedules drafts against deadlines.',
        gate: 'Policy-Assisted',
      },
      {
        label: 'Campaign-to-Finance & Review',
        actor: 'Finance Manager + Analytics',
        summary:
          'Links completed deliverables to branded invoices and benchmarks reach against your historical baseline.',
        gate: 'Automated',
      },
    ],
    modules: [
      {
        title: 'AI Content Studio & Calendar',
        summary:
          'Draft Reel scripts, hooks, and carousels tied directly to campaign calendars.',
        aiRole:
          'Matches your reviewed voice profile and spots content gaps from history.',
      },
      {
        title: 'Brand Collaboration CRM',
        summary:
          'Track brand leads, rates, usage rights, exclusivity, and message timelines.',
        aiRole:
          'Drafts pitches from deal memory and alerts before follow-ups slip.',
      },
      {
        title: 'Campaign & Finance Manager',
        summary:
          'Structured briefs, checklists, branded invoices, expenses, and CSV exports.',
        aiRole:
          'Extracts dates, deliverables, and terms from briefs for creator review.',
      },
      {
        title: 'Creator Copilot & Memory Controls',
        summary:
          'Daily briefing surfacing urgent replies, due deliverables, and receivables.',
        aiRole:
          'Handles read-only analysis and drafts; sends and edits require approval.',
      },
    ],
    governanceNote:
      'No scraping or autonomous posting—integrations use official permissions, and creators can inspect or delete AI memory anytime.',
  },
  {
    id: 'ai-career-copilot',
    slug: 'ai-career-copilot',
    name: 'AI Career Copilot',
    endorsement: 'AI Career Copilot by Nimble AI Studio',
    category: 'Career Technology • Intelligent Assistant',
    tagline: 'From Resume Analysis to Interview Readiness.',
    description:
      'Evidence-led career workspace mapping resumes, role fit, skill gaps, and interview prep.',
    longDescription:
      'Structure your job search with evidence, not generic templates—comparing your track record to real roles and rehearsing answers grounded in your work.',
    statusLabel: 'Coming Soon',
    inquiryArea: 'AI Career Copilot',
    primaryAudience: 'Job Seekers, Early-Career Engineers, Career Switchers & Graduates',
    accentColor: '#244B59',
    secondaryAccent: '#F16A24',
    surfaceTheme: 'light',
    roles: [
      'Students & Graduates',
      'Early-Career Professionals',
      'Software & Product Builders',
      'Career Switchers',
    ],
    integrations: [
      'PDF / Structured Resume Import',
      'Job Description Parsing',
      'Application Tracker',
      'Interview Rubric Studio',
    ],
    highlights: [
      'Structured resume diagnostics grounded in role specs',
      'Transparent role-matching highlighting strengths & gaps',
      'Focused upskilling roadmaps tied to target roles',
      'Tailored application framing without fabricated claims',
      'Role-specific interview practice with structured feedback',
    ],
    workflowFlow: [
      'Resume Ingestion',
      'Role & JD Matching',
      'Skill Gap Mapping',
      'Tailored Positioning',
      'Interview Readiness',
    ],
    demoSteps: [
      {
        label: 'Resume Signal Extraction',
        actor: 'Resume Analyzer',
        summary:
          'Structures verified projects, roles, and skills into a clear inventory without fabricating claims.',
        gate: 'Automated',
      },
      {
        label: 'Target Role Alignment',
        actor: 'Role Match Engine',
        summary:
          'Benchmarks your background against target descriptions, separating core criteria from secondary signals.',
        gate: 'Automated',
      },
      {
        label: 'Skill Gap Roadmap',
        actor: 'Learning & Gap Planner',
        summary:
          'Surfaces concrete skill gaps and maps focused study topics or portfolio proofs to close them.',
        gate: 'Policy-Assisted',
      },
      {
        label: 'Interview Practice Studio',
        actor: 'Interview Coach + Rubric',
        summary:
          'Runs behavioral and technical practice prompts with rubric feedback tied to your project work.',
        gate: 'Approval Required',
      },
    ],
    modules: [
      {
        title: 'Resume Signal Analyzer',
        summary:
          'Parses experience, projects, and technical stack into a verified skill inventory.',
        aiRole:
          'Highlights unclear impact framing without fabricating credentials.',
      },
      {
        title: 'Role Match & Gap Diagnostic',
        summary:
          'Benchmarks your profile against target descriptions for high-leverage alignment.',
        aiRole:
          'Separates must-have skills from preferences and prioritizes study focus.',
      },
      {
        title: 'Application Workspace',
        summary:
          'Manage active applications, cover notes, and role-specific resume versions.',
        aiRole:
          'Drafts concise tailoring grounded strictly in verified history.',
      },
      {
        title: 'Interview Preparation Studio',
        summary:
          'Structured behavioral and technical checklists tailored to each role.',
        aiRole:
          'Runs realistic follow-ups and rubric feedback on practice answers.',
      },
    ],
    governanceNote:
      'Built on honest representation: articulates real experience clearly and never invents fake credentials.',
  },
];
