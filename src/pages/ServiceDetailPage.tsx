import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { SOLUTION_CAPABILITIES } from '../data/solutions';
import { APPROACH_STAGES } from '../data/approach';
import { ActionButton } from '../components/ActionButton';
import { ThreeOrbitalBackdrop } from '../components/ThreeOrbitalBackdrop';
import { SolutionGlassCard } from '../components/SolutionGlassCard';
import { NotFoundPage } from './NotFoundPage';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const service = SOLUTION_CAPABILITIES.find((s) => s.slug === slug);

  useEffect(() => {
    if (service) {
      document.title = `${service.title} — Nimble AI Studio`;
    }
  }, [service]);

  if (!service) {
    return <NotFoundPage />;
  }

  const otherServices = SOLUTION_CAPABILITIES.filter((s) => s.slug !== service.slug);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      className="bg-[#F5F5F2] pb-24"
    >
      {/* Hero Banner */}
      <section
        data-nav-theme="dark"
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#244B59] pt-28 text-[#F5F5F2] sm:pt-32"
      >
        <ThreeOrbitalBackdrop theme="dark" className="opacity-50" />
        <div className="relative mx-auto my-auto w-full max-w-7xl px-5 py-8 sm:px-8 lg:py-12">
          <Link
            to="/solutions"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.08] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/[0.14]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Practice Areas</span>
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="rounded-full bg-[#F16A24] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                {service.tag}
              </span>
              <h1 className="mt-5 font-display text-[clamp(2.15rem,4.7vw,4.35rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-white">
                {service.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F5F5F2]/85 sm:text-lg">
                {service.longDescription}
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-3xl border border-white/[0.07] bg-white/[0.07] p-6 backdrop-blur-xl">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F16A24]">
                  Governance Standard
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white">{service.governanceTier}</p>
                <div className="mt-5">
                  <ActionButton
                    variant="primary"
                    onClick={() =>
                      navigate('/contact', {
                        state: { preselectedArea: service.inquiryArea },
                      })
                    }
                    className="w-full"
                  >
                    <span>Scope This Engagement</span>
                    <ArrowRight className="h-4 w-4" />
                  </ActionButton>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative border-t border-white/[0.06] bg-white/[0.04] backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F16A24]">
              Technical Specification
            </span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#F5F5F2]/80">
              {service.outcomes.map((o) => (
                <span key={o}>{o}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables, Ideal Fit & Architecture */}
      <section className="mx-auto max-w-7xl px-5 pt-16 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-[2rem] border border-[#080808]/10 bg-white p-8 shadow-soft lg:col-span-7">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F16A24]">
              Deliverables
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#080808] sm:text-[2.65rem]">
              What we <span className="text-[#244B59]">architect and ship</span>
            </h2>
            <ul className="mt-6 space-y-3.5">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl bg-[#F5F5F2] p-4 text-sm text-[#080808]/85"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F16A24]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[2rem] border border-[#080808]/10 bg-white p-8 shadow-soft">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#244B59]">
                Ideal Use Cases
              </span>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#080808]/78">
                {service.idealFor.map((use) => (
                  <li key={use} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F16A24]" />
                    <span>{use}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[2rem] border border-[#080808]/10 bg-[#080808] p-8 text-[#F5F5F2] shadow-elevated">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#F16A24]">
                <Cpu className="h-4 w-4" />
                Technology Stack
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.architectureStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/[0.07] bg-white/8 px-3 py-1.5 font-mono text-xs text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Example Execution Preview */}
        <div className="mt-10 overflow-hidden rounded-[2rem] border border-[#080808]/10 bg-[#080808] p-7 text-[#F5F5F2] shadow-elevated sm:p-10">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#F16A24]">
            <Terminal className="h-4 w-4" />
            Execution Preview
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="rounded-2xl border border-white/[0.06] bg-white/5 p-4 lg:col-span-3">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#F16A24]">
                Input Event
              </div>
              <div className="mt-2 text-sm font-medium text-white">{service.traceInput}</div>
            </div>
            <div className="space-y-2.5 lg:col-span-6">
              {service.traceSteps.map((step, i) => (
                <div
                  key={step}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-[#244B59]/30 px-4 py-3 text-xs sm:text-sm"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F16A24]/20 font-mono text-xs font-bold text-[#F16A24]">
                    0{i + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-[#F16A24]/35 bg-[#F16A24]/10 p-4 lg:col-span-3">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#F16A24]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Verified Output
              </div>
              <div className="mt-2 text-sm font-medium text-white">{service.traceOutput}</div>
            </div>
          </div>
        </div>

        {/* Delivery Rhythm */}
        <div className="mt-12 rounded-[2rem] border border-[#080808]/10 bg-white p-8 shadow-soft">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#244B59]">
            Delivery Rhythm
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-4">
            {APPROACH_STAGES.map((stage) => (
              <div key={stage.step} className="rounded-2xl bg-[#F5F5F2] p-4">
                <div className="font-mono text-xs font-bold text-[#F16A24]">{stage.step}</div>
                <div className="mt-1 font-display text-base font-bold text-[#080808]">
                  {stage.title}
                </div>
                <p className="mt-1.5 text-xs text-[#080808]/70">{stage.subtitle}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Practice Areas (Dark Frosted Liquid Glass Cards) */}
        <div className="relative mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F16A24]">
                Continue Exploring
              </div>
              <h2 className="mt-2 font-display text-[clamp(2.15rem,3.6vw,3.25rem)] font-bold tracking-[-0.03em] text-[#080808]">
                Related <span className="text-[#244B59]">Capabilities</span>
              </h2>
            </div>
            <Link
              to="/solutions"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#244B59] transition-colors hover:text-[#F16A24]"
            >
              <span>View all capabilities</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="relative mt-6 grid gap-6 md:grid-cols-3">
            {otherServices.map((item, idx) => (
              <SolutionGlassCard
                key={item.slug}
                capability={item}
                index={idx}
                variant="compact"
              />
            ))}
          </div>
        </div>
      </section>
    </motion.main>
  );
};
