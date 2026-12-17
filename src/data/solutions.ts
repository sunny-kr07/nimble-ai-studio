export interface SolutionCapability {
  id: string;
  slug: string;
  tag: string;
  title: string;
  description: string;
  longDescription: string;
  outcomes: string[];
  idealFor: string[];
  deliverables: string[];
  architectureStack: string[];
  governanceTier: string;
  traceInput: string;
  traceSteps: string[];
  traceOutput: string;
  inquiryArea: string;
}

export const ENGAGEMENT_MODELS = [
  {
    title: 'Automation Sprints',
    summary:
      'Fixed-scope builds connecting your tools to eliminate manual admin and follow-up delays.',
    includes: ['Workflow & bottleneck audit', 'Event-driven API pipelines', 'Retry & error alerting'],
  },
  {
    title: 'Custom AI Systems',
    summary:
      'Full-stack dashboards, portals, and internal software powered by bounded AI tools.',
    includes: ['React / Next.js / FastAPI', 'Tenant-isolated PostgreSQL', 'Scoped LLM & MCP layer'],
  },
  {
    title: 'Advisory & Stewardship',
    summary:
      'Architecture reviews and ongoing retainers for monitoring, evaluations, and scaling.',
    includes: ['Cost & autonomy governance', 'Regression & accuracy checks', 'API maintenance & upgrades'],
  },
];

export const SOLUTION_CAPABILITIES: SolutionCapability[] = [
  {
    id: 'workflow-automation',
    slug: 'ai-workflow-automation',
    tag: '01 / AUTOMATION',
    title: 'Workflow Automation',
    description:
      'Connect forms, messaging, and databases into reliable pipelines with full audit trails.',
    longDescription:
      'Stop losing time between disconnected tools. We build event-driven pipelines that capture requests, catch duplicates, summarize context, and route tasks automatically.',
    outcomes: ['Event-triggered routing', 'Duplicate detection', 'Reliable webhook retries'],
    idealFor: [
      'Operations managing leads across web forms, calls, and WhatsApp',
      'Finance teams reconciling invoices, sheets, and payment alerts',
      'Multi-branch teams needing standardized SLA escalation',
    ],
    deliverables: [
      'Event schema & deduplication rules',
      'Queue-backed orchestration with retry handling',
      'Exception inbox & execution logs',
      'Role-aware alerts & manual fallbacks',
    ],
    architectureStack: ['n8n', 'TypeScript / Node.js', 'PostgreSQL', 'Redis Queues', 'Webhooks'],
    governanceTier: 'Policy-Controlled Assist with auditable state transitions',
    traceInput: 'New admission enquiry via web form & WhatsApp',
    traceSteps: [
      'Validate payload and check for duplicate student records',
      'Classify course intent and summarize chat context',
      'Assign regional counsellor with SLA follow-up timer',
    ],
    traceOutput: 'Record synced • Draft reply ready for review',
    inquiryArea: 'AI Automation & Workflows',
  },
  {
    id: 'ai-agents',
    slug: 'ai-agents',
    tag: '02 / AGENTS',
    title: 'Bounded AI Agents',
    description:
      'Source-grounded agents that triage requests, draft replies, and pause for human approval.',
    longDescription:
      'Replace risky open-ended bots with bounded agents grounded in verified records—enforcing Observe, Assist, and Approval Required tiers on sensitive actions.',
    outcomes: ['3-tier autonomy control', 'Source-cited drafts', 'Clean human handoff'],
    idealFor: [
      'Support teams handling repetitive policy, status, and schedule queries',
      'Admissions or sales desks triaging high-volume inbound leads',
      'Ops teams needing bilingual drafts grounded in live records',
    ],
    deliverables: [
      'RBAC-scoped MCP & tool integration layer',
      'Priority inbox & human approval queue',
      'Structured lead & ticket summarization',
      'Consent, opt-out & escalation guardrails',
    ],
    architectureStack: ['OpenAI / Gemini / Anthropic', 'MCP Layer', 'FastAPI / Next.js', 'pgvector'],
    governanceTier: 'Human Approval Gate before outbound messages or financial edits',
    traceInput: 'Parent requests fee instalment update & batch switch',
    traceSteps: [
      'Verify guardian-to-student linkage & permissions',
      'Read deterministic fee ledger and active timetable',
      'Draft bilingual reply citing exact verified due date',
    ],
    traceOutput: 'Reply drafted • Fee adjustment awaiting staff approval',
    inquiryArea: 'AI Agents & Systems',
  },
  {
    id: 'custom-software',
    slug: 'custom-ai-software',
    tag: '03 / SOFTWARE',
    title: 'Custom Software & APIs',
    description:
      'Full-stack TypeScript and Python applications connected cleanly to your core systems.',
    longDescription:
      'Bespoke AI-native web apps engineered around your domain logic—separating deterministic calculations from language models with strict tenant isolation.',
    outcomes: ['Modular full-stack APIs', 'Postgres + vector search', 'Zero rip-and-replace'],
    idealFor: [
      'Founders launching vertical B2B SaaS or AI-native platforms',
      'Teams replacing brittle spreadsheets with role-based workspaces',
      'Stacks connecting WhatsApp, Razorpay/Stripe, Google & Tally',
    ],
    deliverables: [
      'Tenant-isolated domain schema & RBAC',
      'Responsive React / Next.js workspace UI',
      'Official API & payment webhook integrations',
      'Automated test coverage & cloud deployment',
    ],
    architectureStack: ['React / Next.js / TypeScript', 'Python / FastAPI', 'PostgreSQL / Supabase', 'MCP'],
    governanceTier: 'Tenant-isolated access with source-cited AI outputs',
    traceInput: '12-page campaign brief PDF + billing webhook stream',
    traceSteps: [
      'Extract deliverables, usage rights, and due dates',
      'Link each field to its exact source page citation',
      'Initialize campaign checklist & invoice schedule',
    ],
    traceOutput: 'Workspace synced • Creator review pending',
    inquiryArea: 'Custom AI Software',
  },
  {
    id: 'integrations-consulting',
    slug: 'integrations-consulting',
    tag: '04 / ADVISORY',
    title: 'Architecture & Implementation',
    description:
      'Workflow audits, governance blueprints, and production rollouts that ship maintainable AI.',
    longDescription:
      'Turn scattered AI experiments into measurable operations—with build-vs-automate roadmaps, permission boundaries, and monitored production rollouts.',
    outcomes: ['Workflow & ROI audit', 'Governance blueprint', 'Production rollout'],
    idealFor: [
      'Leadership scoping practical AI roadmaps & cost controls',
      'Organizations migrating manual work to auditable pipelines',
      'Engineering teams exposing core services safely to agents',
    ],
    deliverables: [
      'Workflow audit & build-vs-automate roadmap',
      'Observe / Assist / Approve security blueprint',
      'Production deployment & observability setup',
      'Model evaluation & continuous tuning',
    ],
    architectureStack: ['Architecture Advisory', 'Evaluation Suites', 'Observability', 'Encrypted Vaults'],
    governanceTier: 'Zero-bypass architecture enforcing existing permissions & consent',
    traceInput: 'Multi-branch workflow review & legacy stack audit',
    traceSteps: [
      'Pinpoint duplicate entry, handoffs, and latency gaps',
      'Separate deterministic ledgers from AI autonomy tiers',
      'Launch phased rollout with telemetry & staff training',
    ],
    traceOutput: 'Production roadmap live • Measurable time saved',
    inquiryArea: 'AI Consulting',
  },
];
