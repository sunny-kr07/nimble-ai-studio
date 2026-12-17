import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Cpu, Eye, ShieldAlert, Workflow } from 'lucide-react';
import { ApproachSection } from '../components/ApproachSection';
import { ThreeOrbitalBackdrop } from '../components/ThreeOrbitalBackdrop';
import { EditorialReveal } from '../components/TextReveal';
import { ActionButton } from '../components/ActionButton';

const AUTONOMY_LEVELS = [
  {
    level: 'Level 01',
    name: 'Observe',
    icon: Eye,
    behavior: 'Read, summarize, and flag anomalies with zero state changes.',
    examples: 'Enquiry summaries, absence alerts, operational Q&A.',
  },
  {
    level: 'Level 02',
    name: 'Assist',
    icon: Workflow,
    behavior: 'Run pre-approved internal steps strictly within configured policy.',
    examples: 'Review task routing, message drafts, internal reminders.',
  },
  {
    level: 'Level 03',
    name: 'Approval Required',
    icon: ShieldAlert,
    behavior: 'Attach source evidence and pause for authorized human review.',
    examples: 'Refunds, fee edits, outbound parent or brand messages.',
  },
];

export const ApproachPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Our Approach — Nimble AI Studio';
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      className="bg-[#080808]"
    >
      {/* Hero */}
      <section
        data-nav-theme="dark"
        className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden border-b border-white/[0.06] bg-[#080808] pb-16 pt-28 text-[#F5F5F2] sm:pt-32"
      >
        <ThreeOrbitalBackdrop theme="dark" className="opacity-55" />
        <div className="relative mx-auto w-full max-w-5xl px-5 py-8 text-center sm:px-8 lg:py-12">
          <EditorialReveal immediate delay={0} y={10}>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F16A24]">
              Delivery Lifecycle
            </span>
          </EditorialReveal>
          <EditorialReveal immediate delay={0.07} y={18}>
            <h1 className="mt-6 font-display text-[clamp(2.85rem,5.8vw,5.4rem)] font-bold leading-[1.03] tracking-[-0.045em] text-white">
              Deterministic reliability{' '}
              <span className="text-[#F5F5F2]/48">paired with</span>{' '}
              <span className="text-[#F16A24]">bounded intelligence.</span>
            </h1>
          </EditorialReveal>
          <EditorialReveal immediate delay={0.16} y={14}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#F5F5F2]/78 sm:text-xl">
              Four structured stages from workflow audit to governed production deployment.
            </p>
          </EditorialReveal>

          <EditorialReveal immediate delay={0.24} y={14}>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link to="/contact">
                <ActionButton variant="primary">
                  <span>Start Discovery With Us</span>
                  <ArrowRight className="h-4 w-4" />
                </ActionButton>
              </Link>
              <Link to="/solutions">
                <ActionButton variant="outline">
                  <span>Explore AI Solutions</span>
                </ActionButton>
              </Link>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* Interactive 4-Stage Lifecycle */}
      <ApproachSection />

      {/* 3-Tier AI Autonomy & Deterministic Guardrails */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F16A24]">
              AI Autonomy &amp; Control
            </span>
            <h2 className="mt-3 font-display text-[clamp(2.25rem,4.1vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#080808]">
              Three practical tiers{' '}
              <span className="text-[#080808]/42">of</span>{' '}
              <span className="text-[#244B59]">human-controlled AI.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#080808]/72 sm:text-base">
              Keep deterministic truth in code while scoping AI review gates by action risk.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {AUTONOMY_LEVELS.map((tier) => (
              <div
                key={tier.level}
                className="flex flex-col justify-between rounded-3xl border border-[#080808]/10 bg-[#F5F5F2] p-8 shadow-soft"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#F16A24]">{tier.level}</span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#244B59]/10 text-[#244B59]">
                      <tier.icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-[#080808] sm:text-[2.1rem]">
                    {tier.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#080808]/75">{tier.behavior}</p>
                </div>

                <div className="mt-6 rounded-2xl border border-[#080808]/8 bg-white p-4">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#244B59]">
                    Typical Actions
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#080808]/75">
                    {tier.examples}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Application Code vs Intelligence Split Callout */}
          <div className="mt-10 rounded-[2rem] border border-[#244B59] bg-[#244B59] p-8 text-[#F5F5F2] shadow-elevated sm:p-10">
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F16A24]">
                  Application Code Layer
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl">
                  What code handles exclusively
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#F5F5F2]/85">
                  {[
                    'Payment status, invoices, and verified webhook reconciliation',
                    'Tenant isolation, role permissions, and guardian access checks',
                    'Exam score calculations, timetables, and constraint checks',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F16A24]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F16A24]">
                  Intelligence Layer
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl">
                  Where AI adds high-leverage speed
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#F5F5F2]/85">
                  {[
                    'Summarizing multi-channel enquiries and prioritizing stale leads',
                    'Extracting structured deliverables and dates from uploaded briefs',
                    'Drafting context-aware replies and surfacing operational exceptions',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[#F16A24]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Closing Methodology Bridge CTA */}
          <div className="mt-12 flex flex-col justify-between gap-6 rounded-[2rem] border border-[#080808]/10 bg-[#F5F5F2] p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#244B59]">
                Put This Lifecycle to Work
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-[#080808] sm:text-3xl">
                Ready to scope an automation or software build?
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact">
                <ActionButton variant="primary">
                  <span>Start Discovery</span>
                  <ArrowRight className="h-4 w-4" />
                </ActionButton>
              </Link>
              <Link to="/solutions">
                <ActionButton variant="outline">
                  <span>Browse Solutions</span>
                </ActionButton>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </motion.main>
  );
};
