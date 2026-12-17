import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { ContactSection } from '../components/ContactSection';

const EXPECTATIONS = [
  {
    icon: Clock,
    step: '01',
    title: 'Workflow-First Review',
    desc: 'We start by mapping your bottlenecks, existing software stack, and approval boundaries.',
  },
  {
    icon: ShieldCheck,
    step: '02',
    title: 'Confidentiality Respected',
    desc: 'Every brief, architecture discussion, and internal process stays strictly confidential.',
  },
  {
    icon: CheckCircle2,
    step: '03',
    title: 'Practical Recommendations',
    desc: 'Clear build-vs-automate guidance focused on measurable business reliability.',
  },
];

export const ContactPage: React.FC = () => {
  const location = useLocation();
  const state = location.state as { preselectedArea?: string } | null;

  useEffect(() => {
    document.title = 'Contact — Nimble AI Studio';
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      className="bg-[#F5F5F2]"
    >
      {/* Above-the-Fold Split Contact Experience with Layered Wave */}
      <ContactSection preselectedArea={state?.preselectedArea} isPageHero />

      {/* Discovery Commitments Strip Below the Fold */}
      <section className="border-t border-[#080808]/8 bg-[#F5F5F2] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F16A24]">
                What Happens Next
              </span>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.5vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[#080808]">
                Structured from{' '}
                <span className="text-[#244B59]">the first conversation.</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-5 text-xs font-semibold text-[#244B59]">
              <Link
                to="/solutions"
                className="inline-flex min-h-[44px] items-center gap-1 py-2 transition-colors hover:text-[#F16A24] sm:min-h-0 sm:py-0"
              >
                <span>Explore Solutions</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/products"
                className="inline-flex min-h-[44px] items-center gap-1 py-2 transition-colors hover:text-[#F16A24] sm:min-h-0 sm:py-0"
              >
                <span>Explore Products</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {EXPECTATIONS.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-[#080808]/10 bg-white p-7 shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F5F2] text-[#F16A24]">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-[#244B59]/45">{item.step}</span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.025em] text-[#080808] sm:text-[1.6rem]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#080808]/72 sm:text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.main>
  );
};
