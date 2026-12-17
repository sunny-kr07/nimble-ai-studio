export type InsightCategory = 'Engineering' | 'Product Updates' | 'AI Research';

export interface InsightArticle {
  slug: string;
  title: string;
  category: InsightCategory;
  publishedAt: string;
  readTime: string;
  author: {
    name: string;
    role: string;
  };
  excerpt: string;
  tags: string[];
  sections: {
    heading: string;
    body: string[];
  }[];
}

// CMS-ready schema: swap this static collection with any headless CMS fetch (Sanity, Contentful, Strapi, or MDX)
export const INSIGHTS: InsightArticle[] = [
  {
    slug: 'designing-human-controlled-ai-agents-with-approval-gates',
    title: 'Designing Human-Controlled AI Agents with Explicit Approval Gates',
    category: 'Engineering',
    publishedAt: 'December 2026',
    readTime: '6 min read',
    author: {
      name: 'Nimble Engineering Team',
      role: 'Systems & AI Architecture',
    },
    excerpt:
      'Why production business software needs tiered AI autonomy—separating observation, low-risk assistance, and human-approved execution.',
    tags: ['Agent Architecture', 'Approval Gates', 'MCP Tools'],
    sections: [
      {
        heading: 'The Reliability Gap in Unbounded Autonomy',
        body: [
          'Most early AI demos optimize for spectacle: an agent reads an inbox, edits a database, and sends an external message without pausing. In real businesses—whether a coaching institute managing fee reminders or a creator negotiating a brand contract—one unverified external action destroys trust immediately.',
          'At Nimble AI Studio, we treat autonomy as a configurable spectrum rather than a binary switch. Every action an agent can propose is classified by blast radius and reversibility.',
        ],
      },
      {
        heading: 'Three Practical Tiers of AI Autonomy',
        body: [
          'Level 1 (Observe): Agents read authorized records, summarize conversations, detect anomalies such as repeated student absences, and surface prioritized tasks in an inbox—making zero external state changes.',
          'Level 2 (Assist): Within strict administrator-defined policies, agents prepare drafts, assign internal follow-up tasks, and send pre-approved internal notifications.',
          'Level 3 (Approval Required): Financial adjustments, refunds, outbound parent communications, contract updates, or social publishing always stop at an explicit human preview with source evidence attached.',
        ],
      },
      {
        heading: 'Shared Service Layers Over Security Bypasses',
        body: [
          'Whether an action is triggered by a dashboard click or a Model Context Protocol (MCP) tool call, both paths invoke the exact same domain service layer—enforcing tenant isolation, role permissions, input validation, and immutable audit logs.',
        ],
      },
    ],
  },
  {
    slug: 'inside-edupilot-unifying-coaching-institute-operations',
    title: 'Inside EduPilot: Moving Institute Operations Beyond Spreadsheets and Chat Threads',
    category: 'Product Updates',
    publishedAt: 'December 2026',
    readTime: '5 min read',
    author: {
      name: 'Nimble Product Group',
      role: 'SaaS Product Strategy',
    },
    excerpt:
      'How an AI Operations Centre connects admissions, attendance, deterministic fee ledgers, and guardian communication into one role-aware workspace.',
    tags: ['EduPilot', 'B2B SaaS', 'Operations'],
    sections: [
      {
        heading: 'Why Fragmented Tools Break Operational Visibility',
        body: [
          'Private coaching institutes run surprisingly complex operations: walk-in enquiries sit in notebooks, follow-ups happen over personal WhatsApp chats, attendance lives in registers or disconnected sheets, and fee instalments are tracked across manual receipts.',
          'EduPilot is designed around a connected operational lifecycle. When an enquiry converts to an admission, student creation, batch allocation, fee schedules, and onboarding checklists initialize from one canonical record.',
        ],
      },
      {
        heading: 'Deterministic Truth, AI-Assisted Speed',
        body: [
          'In EduPilot, an LLM never invents payment status or exam ranks. Fee balances rely strictly on verified payment gateway webhooks or authorized manual reconciliation, and exam analytics compute deterministically.',
          'AI focuses on what language models do best: summarizing enquiry threads, spotting repeated absences early, drafting polite follow-ups, and answering natural-language management questions grounded in trusted queries.',
        ],
      },
    ],
  },
  {
    slug: 'creator-os-connected-workflows-from-brand-deal-to-invoice',
    title: 'Creator OS: Why Connected Workflows Matter More Than Another Caption Generator',
    category: 'Product Updates',
    publishedAt: 'December 2026',
    readTime: '5 min read',
    author: {
      name: 'Nimble Product Group',
      role: 'Creator Technology',
    },
    excerpt:
      'Turning an audience into a sustainable business requires linking content production, brand CRM, deliverables, and creator finances in one workspace.',
    tags: ['Creator OS', 'Workflow Design', 'Product Blueprint'],
    sections: [
      {
        heading: 'Operational Debt in the Creator Economy',
        body: [
          'Emerging and professional creators rarely struggle only with writing captions. They lose revenue to forgotten brand follow-ups, scattered campaign briefs, untracked deliverables, and overdue invoices.',
          'Creator OS approaches creator software as a lightweight business operating system rather than a standalone AI writer.',
        ],
      },
      {
        heading: 'Connected by Default',
        body: [
          'When a brand deal moves to Confirmed in the Brand CRM, Creator OS generates the campaign brief, deliverable deadlines, and calendar links without duplicate data entry. When deliverables are completed, expected revenue and invoice workflows update automatically.',
          'Combined with explainable analytics that benchmark posts against the creator’s own baseline—and transparent AI memory controls—creators gain clarity without sacrificing creative control.',
        ],
      },
    ],
  },
  {
    slug: 'the-dual-engine-studio-model-solutions-and-saas',
    title: 'The Dual-Engine AI Studio: How Client Solutions Sharpen SaaS Products',
    category: 'AI Research',
    publishedAt: 'December 2026',
    readTime: '4 min read',
    author: {
      name: 'Nimble Strategy & Architecture',
      role: 'Studio Philosophy',
    },
    excerpt:
      'Exploring the strategic loop between building custom AI solutions for businesses and incubating focused, domain-specific SaaS products.',
    tags: ['AI-Native', 'Strategy', 'Architecture'],
    sections: [
      {
        heading: 'Listening to Real Operational Friction',
        body: [
          'Pure product labs sometimes build solutions in search of a problem; pure service agencies often reinvent the same plumbing for every client. An AI-native studio bridges both worlds intentionally.',
          'Client AI Solutions engagements expose recurring, high-friction operational patterns across industries. When the same structural bottleneck appears repeatedly, it becomes a validated foundation for a dedicated SaaS product.',
        ],
      },
      {
        heading: 'Shared Infrastructure, Separate Product Identities',
        body: [
          'While our shared technical foundation—model orchestration, agent execution monitoring, authentication, security, and deployment tooling—accelerates every build, each SaaS product preserves its own isolated customer data, UX, and brand voice.',
        ],
      },
    ],
  },
];
