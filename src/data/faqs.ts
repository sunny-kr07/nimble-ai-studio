export type FaqCategory =
  | 'AI Solutions'
  | 'SaaS Products'
  | 'Company & Process'
  | 'Security & Ownership';

export interface FaqItem {
  id: string;
  question: string;
  category: FaqCategory;
  answer: string[];
}

export const FAQS: FaqItem[] = [
  {
    id: 'industries',
    question: 'What industries and teams do you work with?',
    category: 'AI Solutions',
    answer: [
      'We partner with operations-heavy businesses across education, creator commerce, B2B services, and fast-growing digital teams looking to replace manual spreadsheets and disconnected chat follow-ups with reliable software.',
      'Whether automating admissions workflows, building bounded support and triage agents, or integrating CRMs and payment webhooks, every engagement starts from your real operational bottlenecks.',
    ],
  },
  {
    id: 'timeline',
    question: 'How long does a typical implementation take?',
    category: 'AI Solutions',
    answer: [
      'Focused automation sprints—such as connecting WhatsApp Business or CRM triage with structured internal dashboards—typically ship in 2 to 4 weeks.',
      'More comprehensive engagements involving custom AI-native web applications, multi-system ERP/billing integrations, and approval-gated agent pipelines generally take 4 to 8 weeks from discovery to production rollout.',
    ],
  },
  {
    id: 'technical-knowledge',
    question: 'Do we need an internal engineering team to work with Nimble?',
    category: 'Company & Process',
    answer: [
      'No. We operate as an end-to-end engineering partner—handling workflow discovery, system architecture, interface design, deployment, and ongoing stewardship.',
      'If you already have an engineering team, we integrate seamlessly alongside your stack, codebases, and internal APIs with clean documentation and clear handoff boundaries.',
    ],
  },
  {
    id: 'security-governance',
    question: 'How does Nimble keep AI agents safe and reliable in production?',
    category: 'Security & Ownership',
    answer: [
      'Models never bypass application permissions or invent deterministic state like fee balances, payment statuses, or permissions. Critical business rules stay enforced in verified application code.',
      'We tier AI autonomy intentionally: agents observe and prepare drafts automatically, while financial edits, external customer communications, and policy-sensitive actions stop at explicit human approval gates with audit logs.',
    ],
  },
  {
    id: 'dual-engine-model',
    question: 'What is the difference between your AI Solutions and SaaS Products divisions?',
    category: 'Company & Process',
    answer: [
      'AI Solutions is our client-facing engineering practice—building custom workflows, bounded agents, and integrations tailored around an organization’s specific stack.',
      'SaaS Products is our in-house software portfolio (EduPilot, Creator OS, and AI Career Copilot), where we incubate standalone multi-tenant products around repeatable industry problems on a shared AI infrastructure layer.',
    ],
  },
  {
    id: 'saas-availability',
    question: 'Can businesses and creators adopt EduPilot, Creator OS, or AI Career Copilot today?',
    category: 'SaaS Products',
    answer: [
      'EduPilot and Creator OS are actively in development with structured early-access pilots for coaching institutes and creators, while AI Career Copilot is upcoming.',
      'Each platform has its own dedicated roadmap, isolated customer workspaces, and inquiry track—reach out via Contact and select the specific product to request an onboarding walkthrough or pilot.',
    ],
  },
  {
    id: 'pricing-models',
    question: 'How are client engagements scoped and priced?',
    category: 'AI Solutions',
    answer: [
      'We structure work around transparent engagement tiers: fixed-scope Automation Sprints for fast operational wins, milestone-based Custom AI Systems for full applications, and ongoing Advisory & Stewardship retainers.',
      'Every project begins with a focused workflow review so scope, success criteria, and expected business ROI are aligned before build engineering starts.',
    ],
  },
  {
    id: 'ip-ownership',
    question: 'Who owns the custom code, workflows, and data built for our business?',
    category: 'Security & Ownership',
    answer: [
      'For custom AI Solutions client engagements, you retain full ownership of your bespoke application code, business workflows, integrations, and operational data—and we never train shared models on confidential client records.',
    ],
  },
];
