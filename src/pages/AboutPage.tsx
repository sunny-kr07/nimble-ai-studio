import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Cpu,
  Layers,
  Lock,
  type LucideIcon,
  Repeat,
  ShieldCheck,
} from 'lucide-react';
import { ActionButton } from '../components/ActionButton';
import { EditorialReveal } from '../components/TextReveal';
import { ThreeOrbitalBackdrop } from '../components/ThreeOrbitalBackdrop';
import { WhyNimbleSection } from '../components/WhyNimbleSection';

const TECH_STACK = [
  { area: 'Web Applications', tools: 'React / Next.js / TypeScript' },
  { area: 'Backend & APIs', tools: 'Python / FastAPI / Node.js' },
  { area: 'Database & Vectors', tools: 'PostgreSQL / Supabase / pgvector' },
  { area: 'Workflow Automation', tools: 'n8n & Application-Owned Queues' },
  { area: 'AI Models', tools: 'OpenAI / Gemini / Anthropic' },
  { area: 'Hosting & Monitoring', tools: 'Managed Cloud / Vercel / Sentry' },
];

const OPERATING_PRINCIPLES = [
  {
    title: 'Validate First',
    desc: 'Confirm the operational bottleneck with real users before building.',
  },
  {
    title: 'Separate Workstreams',
    desc: 'Keep SaaS product engineering independent from urgent client builds.',
  },
  {
    title: 'Ship Outcomes',
    desc: 'Focus on fewer missed follow-ups and faster work—never flashy demos.',
  },
  {
    title: 'Protect Data',
    desc: 'Enforce strict tenant isolation, RBAC, and explicit consent everywhere.',
  },
];

interface PillarTriadCard {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  iconColor: string;
  featured?: boolean;
  waveBackFill: string;
  waveBackOpacity: number;
  waveFrontColor: string;
  bodyGradient: string;
  wavePaths: { back: string; front: string };
  keywords?: { label: string; underlineColor: string }[];
  ctaHref?: string;
}

const VISION_MISSION_TRIAD: PillarTriadCard[] = [
  {
    id: 'vision',
    title: 'Our Vision',
    description:
      'Simplify operations through practical software and dependable workflow automation.',
    icon: Compass,
    iconColor: 'text-[#244B59]',
    waveBackFill: '#244B59',
    waveBackOpacity: 0.28,
    waveFrontColor: '#244B59',
    bodyGradient: 'linear-gradient(180deg, #244B59 0%, #16313B 100%)',
    wavePaths: {
      back: 'M0 28 C 95 6, 200 42, 315 16 C 355 7, 382 18, 400 22 L 400 52 L 0 52 Z',
      front: 'M0 22 C 85 40, 185 10, 285 26 C 340 34, 372 20, 400 16 L 400 52 L 0 52 Z',
    },
    keywords: [
      { label: 'Clarity', underlineColor: '#F16A24' },
      { label: 'Simplicity', underlineColor: '#F16A24' },
    ],
  },
  {
    id: 'mission',
    title: 'Our Mission',
    description:
      'Resolve real operational bottlenecks with reliable software and accessible applied AI.',
    icon: Cpu,
    iconColor: 'text-[#F16A24]',
    featured: true,
    waveBackFill: '#F16A24',
    waveBackOpacity: 0.28,
    waveFrontColor: '#F16A24',
    bodyGradient: 'linear-gradient(180deg, #F16A24 0%, #D6510F 100%)',
    wavePaths: {
      back: 'M0 30 C 90 8, 190 42, 300 16 C 348 6, 378 20, 400 24 L 400 52 L 0 52 Z',
      front: 'M0 18 C 78 38, 175 10, 275 24 C 334 32, 372 14, 400 10 L 400 52 L 0 52 Z',
    },
    ctaHref: '/solutions',
  },
  {
    id: 'architecture',
    title: 'Brand Architecture',
    description:
      'One studio uniting client AI engineering with EduPilot, Creator OS, and AI Career Copilot.',
    icon: Layers,
    iconColor: 'text-[#080808]',
    waveBackFill: '#244B59',
    waveBackOpacity: 0.42,
    waveFrontColor: '#14191D',
    bodyGradient: 'linear-gradient(180deg, #14191D 0%, #080808 100%)',
    wavePaths: {
      back: 'M0 20 C 92 40, 198 8, 308 28 C 352 36, 382 22, 400 16 L 400 52 L 0 52 Z',
      front: 'M0 26 C 85 10, 185 38, 288 18 C 342 8, 374 20, 400 24 L 400 52 L 0 52 Z',
    },
    keywords: [
      { label: 'Solutions', underlineColor: '#F16A24' },
      { label: 'Products', underlineColor: '#244B59' },
    ],
  },
];

export const AboutPage: React.FC = () => {
  useEffect(() => {
    document.title = 'About — Nimble AI Studio';
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      className="bg-[#F5F5F2]"
    >
      {/* Hero */}
      <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden border-b border-[#080808]/8 bg-[#F5F5F2] pb-16 pt-28 sm:pt-32">
        <ThreeOrbitalBackdrop theme="light" className="opacity-55" />
        <div className="relative mx-auto w-full max-w-5xl px-5 py-8 text-center sm:px-8 lg:py-12">
          <EditorialReveal immediate delay={0} y={10}>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#244B59]">
              About Nimble
            </span>
          </EditorialReveal>
          <EditorialReveal immediate delay={0.07} y={18}>
            <h1 className="mt-6 font-display text-[clamp(2.85rem,5.8vw,5.4rem)] font-bold leading-[1.03] tracking-[-0.045em] text-[#080808]">
              Intelligent products{' '}
              <span className="text-[#244B59]">and practical AI systems</span>{' '}
              <span className="text-[#080808]/45">under one roof.</span>
            </h1>
          </EditorialReveal>
          <EditorialReveal immediate delay={0.16} y={14}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#080808]/75 sm:text-xl">
              Custom AI workflows for clients alongside independent SaaS products on one shared stack.
            </p>
          </EditorialReveal>
          <EditorialReveal immediate delay={0.24} y={14}>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link to="/solutions">
                <ActionButton variant="primary">
                  <span>Explore AI Solutions</span>
                  <ArrowRight className="h-4 w-4" />
                </ActionButton>
              </Link>
              <Link to="/contact">
                <ActionButton variant="outline">
                  <span>Start a Conversation</span>
                </ActionButton>
              </Link>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* Vision, Mission & Brand Architecture — Sculpted Layered Wave Triad */}
      <section className="bg-[#F8F8F6] py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid items-center gap-7 lg:grid-cols-3 lg:gap-8">
            {VISION_MISSION_TRIAD.map((card) => {
              const Icon = card.icon;
              const isFeatured = Boolean(card.featured);

              return (
                <article
                  key={card.id}
                  className={`group flex flex-col overflow-hidden rounded-[1.75rem] bg-white transition-transform duration-300 ${
                    isFeatured
                      ? 'min-h-[430px] border border-[#F16A24]/18 shadow-[0_32px_72px_-18px_rgba(241,106,36,0.34)] hover:-translate-y-1.5 lg:-translate-y-3'
                      : 'min-h-[385px] border border-[#080808]/[0.06] shadow-[0_24px_56px_-18px_rgba(8,8,8,0.12)] hover:-translate-y-1'
                  }`}
                >
                  {/* Crisp White Header Crown — In-Flow Above Wave */}
                  <div
                    className={`bg-white px-7 text-center ${
                      isFeatured ? 'pb-5 pt-10' : 'pb-5 pt-9'
                    }`}
                  >
                    <div className={`mx-auto flex h-12 w-12 items-center justify-center ${card.iconColor}`}>
                      <Icon className="h-9 w-9" strokeWidth={1.5} />
                    </div>
                    {!isFeatured && (
                      <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em] text-[#080808]">
                        {card.title}
                      </h2>
                    )}
                  </div>

                  {/* Seamless In-Flow Layered SVG Wave */}
                  <svg
                    viewBox="0 0 400 50"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="-mb-px block h-11 w-full shrink-0"
                  >
                    <path
                      d={card.wavePaths.back}
                      fill={card.waveBackFill}
                      fillOpacity={card.waveBackOpacity}
                    />
                    <path d={card.wavePaths.front} fill={card.waveFrontColor} />
                  </svg>

                  {/* Rich Colored Lower Body */}
                  <div
                    style={{ background: card.bodyGradient }}
                    className={`flex flex-1 flex-col justify-between text-center text-[#F5F5F2] ${
                      isFeatured ? 'px-8 pb-9 pt-4 text-white' : 'px-7 pb-8 pt-5'
                    }`}
                  >
                    <div>
                      {isFeatured && (
                        <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white">
                          {card.title}
                        </h2>
                      )}
                      <p
                        className={`text-sm leading-relaxed ${
                          isFeatured
                            ? 'mt-4 text-white/92 sm:text-[15px]'
                            : 'text-[#F5F5F2]/88'
                        }`}
                      >
                        {card.description}
                      </p>
                    </div>

                    {card.keywords && (
                      <div className="mt-7 grid grid-cols-2 gap-4 pt-2">
                        {card.keywords.map((kw) => (
                          <div key={kw.label} className="flex flex-col items-center">
                            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
                              {kw.label}
                            </span>
                            <span
                              style={{ backgroundColor: kw.underlineColor }}
                              className="mt-1.5 h-[2px] w-7 rounded-full"
                            />
                          </div>
                        ))}
                      </div>
                    )}

                    {card.ctaHref && (
                      <div className="mt-8 flex justify-center">
                        <Link
                          to={card.ctaHref}
                          aria-label="Explore AI Solutions"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/18 text-white transition-all duration-200 hover:bg-white hover:text-[#F16A24] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Strategic Loop + Technology Approach */}
          <div className="mt-16 grid gap-8 lg:grid-cols-12">
            <div
              data-nav-theme="dark"
              className="rounded-[2rem] border border-[#080808]/10 bg-[#080808] p-8 text-[#F5F5F2] shadow-elevated sm:p-10 lg:col-span-6"
            >
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#F16A24]">
                <Repeat className="h-4 w-4" />
                The Strategic Loop
              </div>
              <h3 className="mt-4 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-[2.65rem]">
                How client work <span className="text-[#F16A24]">and SaaS products</span>{' '}
                <span className="text-[#F5F5F2]/50">strengthen each other.</span>
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#F5F5F2]/75 sm:text-base">
                Client builds uncover recurring operational bottlenecks. When a structural gap
                repeats across teams, we productize it into standalone SaaS IP on our shared stack.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {OPERATING_PRINCIPLES.map((p) => (
                  <div
                    key={p.title}
                    className="rounded-2xl border border-white/[0.06] bg-white/5 p-4"
                  >
                    <div className="text-xs font-bold text-white">{p.title}</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#F5F5F2]/70">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-[#080808]/10 bg-[#F5F5F2] p-8 shadow-soft sm:p-10 lg:col-span-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#244B59]">
                  Technology Approach
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#080808] border border-[#080808]/8">
                  <Lock className="h-3 w-3 text-[#F16A24]" />
                  Isolated Per Product
                </span>
              </div>
              <h3 className="mt-4 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[#080808] sm:text-[2.65rem]">
                Shared infrastructure,{' '}
                <span className="text-[#244B59]">strict data separation.</span>
              </h3>
              <p className="mt-2 text-sm text-[#080808]/72">
                Every application keeps customer data, permissions, and domain logic separated while
                reusing proven internal tooling.
              </p>

              <div className="mt-6 space-y-2.5">
                {TECH_STACK.map((row) => (
                  <div
                    key={row.area}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#080808]/8 bg-white px-4 py-3"
                  >
                    <span className="text-xs font-semibold text-[#080808]">{row.area}</span>
                    <span className="font-mono text-xs text-[#244B59]">{row.tools}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#244B59]/15 bg-white p-4 text-xs text-[#080808]/75">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#F16A24]" />
                <span>
                  Shared internal layers power AI routing, execution telemetry, auth, billing, and audit logs.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyNimbleSection />
    </motion.main>
  );
};
