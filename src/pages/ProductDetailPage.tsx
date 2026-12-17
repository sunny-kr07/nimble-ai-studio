import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Users,
  Workflow,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ActionButton } from '../components/ActionButton';
import { ThreeOrbitalBackdrop } from '../components/ThreeOrbitalBackdrop';
import { NotFoundPage } from './NotFoundPage';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = PRODUCTS.find((p) => p.slug === slug);
  const [activeModIdx, setActiveModIdx] = useState(0);
  const [activeDemoIdx, setActiveDemoIdx] = useState(0);

  useEffect(() => {
    setActiveModIdx(0);
    setActiveDemoIdx(0);
    if (product) {
      document.title = `${product.name} — ${product.endorsement}`;
    }
  }, [slug, product]);

  if (!product) {
    return <NotFoundPage />;
  }

  const isLightHero = product.surfaceTheme === 'light';
  const heroThemeBg =
    product.surfaceTheme === 'slate'
      ? 'bg-[#244B59] text-[#F5F5F2]'
      : product.surfaceTheme === 'obsidian'
      ? 'bg-[#080808] text-[#F5F5F2]'
      : 'bg-[#F5F5F2] text-[#080808] border-b border-[#080808]/10';

  const activeModule = product.modules[activeModIdx] || product.modules[0];
  const activeDemo = product.demoSteps[activeDemoIdx] || product.demoSteps[0];
  const otherProducts = PRODUCTS.filter((p) => p.slug !== product.slug);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      className="bg-[#F5F5F2] pb-24"
    >
      {/* Product-Specific Hero Banner */}
      <section
        data-nav-theme={isLightHero ? undefined : 'dark'}
        className={`relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-28 sm:pt-32 ${heroThemeBg}`}
      >
        <ThreeOrbitalBackdrop
          theme={isLightHero ? 'light' : 'dark'}
          className={isLightHero ? 'opacity-65' : 'opacity-55'}
        />

        <div className="relative mx-auto my-auto w-full max-w-7xl px-5 py-8 sm:px-8 lg:py-12">
          <Link
            to="/products"
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:min-h-0 sm:py-1.5 ${
              isLightHero
                ? 'border-[#080808]/12 bg-white text-[#080808] hover:border-[#244B59]'
                : 'border-white/[0.08] bg-white/[0.08] text-[#F5F5F2] hover:bg-white/[0.14]'
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Products</span>
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#F16A24] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                  {product.category}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 font-mono text-xs ${
                    isLightHero ? 'text-[#244B59]' : 'text-[#F5F5F2]/80'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5 text-[#F16A24]" />
                  {product.endorsement}
                </span>
              </div>

              <h1
                className={`mt-5 font-display text-[clamp(2.15rem,4.8vw,4.5rem)] font-extrabold leading-[1.04] tracking-[-0.04em] ${
                  isLightHero ? 'text-[#080808]' : 'text-white'
                }`}
              >
                {product.name}
              </h1>
              <p
                className={`mt-3 text-xl font-semibold sm:text-2xl ${
                  isLightHero ? 'text-[#244B59]' : 'text-[#F16A24]'
                }`}
              >
                {product.tagline}
              </p>
              <p
                className={`mt-5 max-w-2xl text-base leading-relaxed ${
                  isLightHero ? 'text-[#080808]/75' : 'text-[#F5F5F2]/82'
                }`}
              >
                {product.longDescription}
              </p>
            </div>

            <div className="lg:col-span-4">
              <div
                className={`rounded-3xl border p-6 backdrop-blur-xl ${
                  isLightHero
                    ? 'border-[#080808]/10 bg-white/90 text-[#080808] shadow-elevated'
                    : 'border-white/[0.07] bg-white/[0.07] text-white'
                }`}
              >
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F16A24]">
                  Primary Audience
                </div>
                <div className="mt-1.5 text-sm font-medium leading-snug">
                  {product.primaryAudience}
                </div>
                <div className="mt-5">
                  <ActionButton
                    variant="primary"
                    onClick={() =>
                      navigate('/', {
                        state: { scrollTo: 'contact', preselectedArea: product.inquiryArea },
                      })
                    }
                    className="w-full"
                  >
                    <span>Request Product Briefing</span>
                    <ArrowRight className="h-4 w-4" />
                  </ActionButton>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className={`relative border-t backdrop-blur-md ${
            isLightHero
              ? 'border-[#080808]/8 bg-white/55 text-[#080808]'
              : 'border-white/[0.06] bg-white/[0.04] text-[#F5F5F2]'
          }`}
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F16A24]">
              {product.endorsement}
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium opacity-80">
              {product.workflowFlow.map((w, idx) => (
                <React.Fragment key={w}>
                  <span>{w}</span>
                  {idx < product.workflowFlow.length - 1 && (
                    <span className="text-[#F16A24]">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive End-to-End Workflow Demonstration (Dark Architectural Stage) */}
      <section className="mx-auto max-w-7xl px-5 pt-16 sm:px-8">
        <div
          data-nav-theme="dark"
          style={{
            background:
              'linear-gradient(155deg, rgba(16, 28, 34, 0.98) 0%, rgba(8, 11, 14, 0.99) 100%)',
            boxShadow:
              'inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 28px 64px -20px rgba(8, 8, 8, 0.45)',
          }}
          className="rounded-[2rem] border border-white/[0.06] p-7 text-[#F5F5F2] sm:p-10"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-white/[0.06] pb-7 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F16A24]">
                <Workflow className="h-3.5 w-3.5" />
                Interactive Workflow Walkthrough
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-[2.85rem] sm:leading-[1.05]">
                How {product.name}{' '}
                <span className="text-[#F5F5F2]/50">executes end-to-end tasks</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {product.demoSteps.map((step, i) => {
                const isSelected = i === activeDemoIdx;
                return (
                  <button
                    key={step.label}
                    type="button"
                    onClick={() => setActiveDemoIdx(i)}
                    className={`inline-flex min-h-[40px] items-center rounded-full border px-3.5 py-2 font-mono text-[11px] font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24] sm:min-h-0 sm:py-1.5 ${
                      isSelected
                        ? 'border-[#F16A24] bg-[#F16A24] text-white shadow-glowOrange'
                        : 'border-white/[0.08] bg-white/[0.04] text-[#F5F5F2]/75 hover:border-white/[0.18] hover:text-white'
                    }`}
                  >
                    0{i + 1} • {step.label}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeDemo.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F5F5F2]/65">
                    {activeDemo.actor}
                  </span>
                  <span className="text-[#F5F5F2]/25">/</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#F16A24]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {activeDemo.gate}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-[2.45rem] sm:leading-[1.08]">
                  {activeDemo.label}
                </h3>
                <p className="mt-3 max-w-[54ch] text-sm leading-[1.65] text-[#F5F5F2]/75 sm:text-base">
                  {activeDemo.summary}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.04] p-5 sm:p-6">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F16A24]">
                      Pipeline Stages
                    </span>
                    <span className="font-mono text-[10px] text-[#F5F5F2]/45">
                      Stage 0{activeDemoIdx + 1} Active
                    </span>
                  </div>
                  <div className="mt-4 space-y-2">
                    {product.workflowFlow.map((w, idx) => {
                      const highlighted = idx === Math.min(activeDemoIdx, product.workflowFlow.length - 1);
                      return (
                        <div
                          key={w}
                          className={`flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                            highlighted
                              ? 'bg-[#244B59]/75 text-white'
                              : 'bg-white/[0.03] text-[#F5F5F2]/65'
                          }`}
                        >
                          <span>{w}</span>
                          <span
                            className={`font-mono text-[10px] ${
                              highlighted ? 'text-[#F16A24]' : 'text-[#F5F5F2]/35'
                            }`}
                          >
                            0{idx + 1}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Interactive Module Explorer */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-6 bg-[#F16A24]" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#244B59]">
              Core Architecture &amp; Modules
            </span>
          </div>
          <h2 className="mt-4 font-display text-[clamp(2.25rem,4.2vw,3.85rem)] font-bold leading-[1.02] tracking-[-0.04em] text-[#080808]">
            Modular design with{' '}
            <span className="text-[#244B59]">bounded AI assistance.</span>
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Module Selector Rail */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-5">
            {product.modules.map((mod, idx) => {
              const isSelected = idx === activeModIdx;
              return (
                <button
                  key={mod.title}
                  type="button"
                  onClick={() => setActiveModIdx(idx)}
                  className={`group flex flex-1 items-center justify-between gap-4 rounded-2xl border px-6 py-5 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24] ${
                    isSelected
                      ? 'border-[#080808] bg-[#080808] text-white shadow-elevated'
                      : 'border-[#080808]/10 bg-white text-[#080808] hover:border-[#244B59]/40'
                  }`}
                >
                  <div>
                    <span
                      className={`font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${
                        isSelected ? 'text-[#F16A24]' : 'text-[#244B59]/65'
                      }`}
                    >
                      MODULE 0{idx + 1}
                    </span>
                    <div className="mt-1 font-display text-lg font-bold tracking-tight">
                      {mod.title}
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isSelected
                        ? 'translate-x-0.5 text-[#F16A24]'
                        : 'text-[#080808]/30 group-hover:translate-x-0.5 group-hover:text-[#244B59]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right High-Contrast Dark Module Specification Canvas */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                style={{
                  background:
                    'linear-gradient(155deg, rgba(24, 46, 56, 0.98) 0%, rgba(10, 18, 23, 0.99) 100%)',
                  boxShadow:
                    'inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 28px 60px -18px rgba(8, 8, 8, 0.42)',
                }}
                className="flex h-full flex-col justify-between rounded-[2rem] border border-white/[0.06] p-8 text-[#F5F5F2] sm:p-10"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] pb-4">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F16A24]">
                      Module 0{activeModIdx + 1} • Specification
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#F5F5F2]/55">
                      {product.name}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-[2.45rem] sm:leading-[1.08]">
                    {activeModule.title}
                  </h3>
                  <p className="mt-3 text-base leading-[1.65] text-[#F5F5F2]/78">
                    {activeModule.summary}
                  </p>

                  <div className="mt-7 rounded-2xl border border-white/[0.07] bg-white/[0.05] p-5 sm:p-6">
                    <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F16A24]">
                      <Cpu className="h-4 w-4" />
                      AI Assistance Role
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                      {activeModule.aiRole}
                    </p>
                  </div>
                </div>

                <div className="mt-8 border-t border-white/[0.07] pt-6">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#F16A24]" />
                    <p className="text-xs leading-relaxed text-[#F5F5F2]/72">
                      <span className="font-semibold text-white">Governance &amp; Trust: </span>
                      {product.governanceNote}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Roles, Integrations (Slate Card) & Capabilities Ledger (Light Editorial Card) */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Dark Slate Ecosystem Card */}
          <div
            style={{
              background:
                'linear-gradient(155deg, rgba(36, 75, 89, 0.98) 0%, rgba(17, 39, 48, 0.99) 100%)',
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 24px 56px -18px rgba(36, 75, 89, 0.35)',
            }}
            className="flex flex-col justify-between rounded-[2rem] border border-[#244B59] p-8 text-[#F5F5F2] lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F16A24]">
                <Users className="h-4 w-4" />
                Supported Roles &amp; Segments
              </div>
              <h3 className="mt-2.5 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-[2.1rem]">
                Built around every stakeholder
              </h3>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {product.roles.map((r, i) => (
                  <div
                    key={r}
                    className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.06] px-3.5 py-2.5 text-xs font-medium text-white"
                  >
                    <span className="font-mono text-[10px] font-bold text-[#F16A24]">
                      0{i + 1}
                    </span>
                    <span className="leading-snug">{r}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F5F2]/60">
                Integrations &amp; Architecture
              </div>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {product.integrations.map((intg) => (
                  <span
                    key={intg}
                    className="rounded-lg border border-white/[0.07] bg-[#080808]/35 px-3 py-1.5 font-mono text-[11px] font-medium text-[#F5F5F2]/90"
                  >
                    {intg}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Clean Editorial Capabilities Ledger (Zero Orphan Grid Slots) */}
          <div className="flex flex-col justify-between rounded-[2rem] border border-[#080808]/[0.08] bg-white p-8 shadow-soft sm:p-10 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between border-b border-[#080808]/10 pb-4">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#244B59]">
                  Key Capabilities Included
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#F16A24]">
                  {product.highlights.length} Core Pillars
                </span>
              </div>

              <div className="divide-y divide-[#080808]/8">
                {product.highlights.map((hl, idx) => (
                  <div
                    key={hl}
                    className="flex items-start gap-4 py-4 first:pt-5 last:pb-2 sm:py-5"
                  >
                    <span className="mt-0.5 font-mono text-xs font-bold text-[#F16A24]">
                      0{idx + 1}
                    </span>
                    <p className="flex-1 text-sm font-medium leading-relaxed text-[#080808]/85 sm:text-[15px]">
                      {hl}
                    </p>
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#244B59]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Explore Other Nimble Products (Surface-Matched Showcase Cards) */}
        <div className="mt-16">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-6 bg-[#F16A24]" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#244B59]">
              More From Nimble AI Studio
            </span>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {otherProducts.map((other) => {
              const isSlate = other.surfaceTheme === 'slate';
              const isObsidian = other.surfaceTheme === 'obsidian';
              const isDarkCard = isSlate || isObsidian;

              return (
                <Link
                  key={other.id}
                  to={`/products/${other.slug}`}
                  style={
                    isSlate
                      ? {
                          background:
                            'linear-gradient(145deg, rgba(36, 75, 89, 0.96) 0%, rgba(16, 39, 48, 0.98) 100%)',
                        }
                      : isObsidian
                        ? {
                            background:
                              'linear-gradient(155deg, rgba(18, 22, 26, 0.96) 0%, rgba(8, 10, 12, 0.98) 100%)',
                          }
                        : undefined
                  }
                  className={`group flex items-center justify-between gap-5 rounded-[1.75rem] border p-7 transition-all duration-300 hover:-translate-y-1 sm:p-8 ${
                    isSlate
                      ? 'border-[#244B59] text-[#F5F5F2] shadow-elevated hover:border-[#F16A24]/50'
                      : isObsidian
                        ? 'border-white/[0.06] text-[#F5F5F2] shadow-elevated hover:border-[#F16A24]/50'
                        : 'border-[#080808]/10 bg-white text-[#080808] shadow-soft hover:border-[#244B59]/45'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                          isDarkCard ? 'text-[#F16A24]' : 'text-[#244B59]'
                        }`}
                      >
                        {other.category}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                          isDarkCard
                            ? 'bg-white/[0.08] text-[#F5F5F2]/85'
                            : 'bg-[#F5F5F2] text-[#244B59]'
                        }`}
                      >
                        {other.statusLabel}
                      </span>
                    </div>
                    <div className="mt-2.5 font-display text-2xl font-bold tracking-tight">
                      {other.name}
                    </div>
                    <div
                      className={`mt-1 text-xs leading-snug ${
                        isDarkCard ? 'text-[#F5F5F2]/70' : 'text-[#080808]/65'
                      }`}
                    >
                      {other.tagline}
                    </div>
                  </div>
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#F16A24] group-hover:text-white ${
                      isDarkCard
                        ? 'bg-white text-[#080808]'
                        : 'bg-[#080808] text-white'
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </motion.main>
  );
};
