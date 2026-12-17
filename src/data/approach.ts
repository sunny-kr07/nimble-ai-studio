export interface ApproachStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  principle: string;
}

export const APPROACH_STAGES: ApproachStage[] = [
  {
    step: '01',
    title: 'Discover',
    subtitle: 'Operational Truth Before Code',
    description:
      'We shadow daily workflows and isolate where manual handoffs cause delays or leakage.',
    deliverables: ['Bottleneck audit', 'ROI & problem framing', 'Permission boundary map'],
    principle: 'Validate the real operational bottleneck before writing prompts or code.',
  },
  {
    step: '02',
    title: 'Strategize',
    subtitle: 'Architecture & AI Governance',
    description:
      'We define clean data models and set explicit autonomy tiers for human sign-off.',
    deliverables: ['Schema architecture', 'Observe / Assist / Approve policy', 'Product & UX blueprint'],
    principle: 'AI illuminates decisions; accountability always stays clear.',
  },
  {
    step: '03',
    title: 'Build',
    subtitle: 'Engineering & Integration',
    description:
      'Full-stack TypeScript, React, Python, and PostgreSQL apps wired cleanly to official APIs.',
    deliverables: ['Tenant-isolated app', 'Scoped MCP & tool layer', 'Official webhooks & audit logs'],
    principle: 'Application code owns numbers and permissions; models handle synthesis.',
  },
  {
    step: '04',
    title: 'Evolve',
    subtitle: 'Telemetry & Scalability',
    description:
      'Track production task completion, tighten edge-case checks, and expand proven workflows.',
    deliverables: ['Usage & accuracy telemetry', 'Edge-case hardening', 'Continuous engineering support'],
    principle: 'Systems compound in reliability through real production feedback.',
  },
];
