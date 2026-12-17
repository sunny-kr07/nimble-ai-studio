import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { PRODUCTS, ProductSpec } from '../data/products';
import { EditorialReveal, TextReveal } from './TextReveal';

interface ProductsSectionProps {
  hideExploreAllLink?: boolean;
}

const COMPACT_MODULES: Record<string, Array<[string, string]>> = {
  edupilot: [
    ['01', 'Admissions'],
    ['02', 'Fee Ledger'],
    ['03', 'Attendance'],
  ],
  'creator-os': [
    ['01', 'Brand CRM'],
    ['02', 'Voice Copilot'],
    ['03', 'Invoices'],
  ],
  'ai-career-copilot': [
    ['01', 'Resume Audit'],
    ['02', 'Skill Gaps'],
    ['03', 'Mock Studio'],
  ],
};

/**
 * Crisp dark product preview viewport tailored in Nimble AI Studio's palette
 * (#244B59 Dark Slate, #F16A24 Orange, #080808 Black, #F5F5F2).
 */
const ProductEditorialVisual: React.FC<{ product: ProductSpec }> = ({ product }) => {
  if (product.id === 'edupilot') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#244B59]/45 bg-[#10252E] p-3.5 text-[#F5F5F2] shadow-[0_14px_30px_-18px_rgba(8,8,8,0.35)] sm:p-4 xl:p-5">
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5F5F2]/75 whitespace-nowrap">
            AI Ops Centre
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#F16A24]/40 bg-[#F16A24] px-2 py-0.5 font-mono text-[10px] font-semibold text-white whitespace-nowrap">
            <ShieldCheck className="h-3 w-3" />
            Approval Gate
          </span>
        </div>

        <div className="relative z-10 my-auto space-y-2 py-2 sm:space-y-2.5 sm:py-3">
          <div className="rounded-xl border border-white/[0.14] bg-white/[0.08] p-3 text-[#F5F5F2] sm:p-3.5">
            <div className="text-xs font-bold text-white">
              Fee &amp; Attendance Digest
            </div>
            <p className="mt-1 text-[11px] leading-snug text-[#F5F5F2]/75">
              14 guardian reminders drafted for counselor review.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {['Admissions', 'Attendance', 'Fees'].map((item) => (
              <div
                key={item}
                className="flex min-w-0 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.06] px-1.5 py-2 text-center font-mono text-[9.5px] font-medium tracking-tight text-white/90"
              >
                <span className="truncate">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2 border-t border-white/[0.1] pt-2.5 font-mono text-[10px] text-[#F5F5F2]/68">
          <span className="whitespace-nowrap">Tenant-Isolated</span>
          <span className="whitespace-nowrap text-white">8 Roles</span>
        </div>
      </div>
    );
  }

  if (product.id === 'creator-os') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#244B59]/40 bg-[#0B0E11] p-3.5 text-[#F5F5F2] shadow-[0_14px_30px_-18px_rgba(8,8,8,0.4)] sm:p-4 xl:p-5">
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F16A24] whitespace-nowrap">
            Deal → Campaign
          </span>
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F16A24]" />
        </div>

        <div className="relative z-10 my-auto space-y-2 py-2 sm:space-y-2.5 sm:py-3">
          <div className="rounded-xl border border-white/[0.14] bg-white/[0.07] p-3 sm:p-3.5">
            <div className="text-xs font-bold text-white">Brand Partnership</div>
            <p className="mt-1 text-[11px] leading-snug text-[#F5F5F2]/75">
              Brief converted into milestone &amp; invoice schedule.
            </p>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/12">
              <div className="h-full w-2/3 rounded-full bg-[#F16A24]" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <div className="min-w-0 truncate rounded-lg border border-white/[0.12] bg-white/[0.06] px-2 py-2 text-center font-mono text-[9.5px] tracking-tight text-[#F5F5F2]/90">
              Voice Profile
            </div>
            <div className="min-w-0 truncate rounded-lg border border-white/[0.12] bg-white/[0.06] px-2 py-2 text-center font-mono text-[9.5px] tracking-tight text-[#F5F5F2]/90">
              Creator CRM
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2 border-t border-white/[0.1] pt-2.5 font-mono text-[10px] text-[#F5F5F2]/65">
          <span className="whitespace-nowrap">Zero Re-Entry</span>
          <span className="whitespace-nowrap text-white">Invoice Linked</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#244B59]/40 bg-[#0E181D] p-3.5 text-[#F5F5F2] shadow-[0_14px_30px_-18px_rgba(8,8,8,0.35)] sm:p-4 xl:p-5">
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5F5F2]/80 whitespace-nowrap">
          Role Diagnostics
        </span>
      </div>

      <div className="relative z-10 my-auto py-2 sm:py-3">
        <div className="rounded-xl border border-white/[0.14] bg-white/[0.07] p-3 sm:p-3.5">
          <div className="flex items-center justify-between gap-2 text-xs font-bold text-white">
            <span className="whitespace-nowrap">Resume vs. Role</span>
            <span className="font-mono text-[10px] font-semibold text-[#F16A24] whitespace-nowrap">
              Verified
            </span>
          </div>
          <div className="mt-3 space-y-2.5">
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-[#F5F5F2]/75">
                <span className="whitespace-nowrap">Role Fit</span>
                <span className="whitespace-nowrap text-white">Strong</span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/12">
                <div className="h-full w-4/5 rounded-full bg-[#4E92A8]" />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-[#F5F5F2]/75">
                <span className="whitespace-nowrap">Skill Gaps</span>
                <span className="whitespace-nowrap text-white">2 Areas</span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/12">
                <div className="h-full w-2/5 rounded-full bg-[#F16A24]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2 border-t border-white/[0.1] pt-2.5 font-mono text-[10px] text-[#F5F5F2]/68">
        <span className="whitespace-nowrap">Evidence-First</span>
        <span className="whitespace-nowrap text-white">Mock Studio</span>
      </div>
    </div>
  );
};

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  hideExploreAllLink = false,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="products"
      className="relative flex min-h-[100svh] scroll-mt-20 flex-col justify-center overflow-hidden border-t border-[#080808]/8 bg-[#F5F5F2] py-20 sm:py-28 lg:snap-start"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* Top Editorial Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <TextReveal
              as="h2"
              className="font-display text-[clamp(2.2rem,4.8vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.04em] text-[#080808]"
              segments={[
                { text: 'Our', className: 'text-[#080808]/38' },
                { text: 'Products', className: 'text-[#080808]' },
              ]}
            />
            <EditorialReveal delay={0.12}>
              <p className="mt-3 max-w-[38ch] font-display text-[clamp(1.45rem,2.6vw,2.4rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#080808]">
                Independent SaaS{' '}
                <span className="text-[#080808]/42">platforms in</span>{' '}
                <span className="text-[#F16A24]">active development.</span>
              </p>
            </EditorialReveal>
          </div>

          {!hideExploreAllLink && (
            <EditorialReveal delay={0.18} className="self-start md:self-auto">
              <Link
                to="/products"
                className="group inline-flex min-h-[44px] items-center gap-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#080808] transition-colors hover:text-[#F16A24]"
              >
                <span>Explore Portfolio</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#080808]/10 bg-white/75 text-[#080808] backdrop-blur-md transition-all duration-200 group-hover:border-[#F16A24] group-hover:bg-[#F16A24] group-hover:text-white sm:h-9 sm:w-9">
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </EditorialReveal>
          )}
        </div>

        {/* Desktop Interactive Frosted Glass Accordion Row (Fixed-Column Curtain Reveal) */}
        <div className="mt-10 hidden h-[385px] gap-3.5 lg:flex xl:h-[405px] xl:gap-5">
          {PRODUCTS.map((product, idx) => {
            const isActive = idx === activeIndex;
            const compactGlassTone =
              product.id === 'edupilot'
                ? 'border-[#244B59]/[0.12] bg-[#244B59]/[0.08] hover:border-[#244B59]/[0.22] hover:bg-[#244B59]/[0.12]'
                : product.id === 'creator-os'
                  ? 'border-[#F16A24]/[0.14] bg-[#F16A24]/[0.07] hover:border-[#F16A24]/[0.24] hover:bg-[#F16A24]/[0.11]'
                  : 'border-[#080808]/[0.08] bg-white/55 hover:border-[#080808]/[0.14] hover:bg-white/72';
            const modules = COMPACT_MODULES[product.id] ?? [];

            return (
              <div
                key={product.id}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => {
                  if (!isActive) setActiveIndex(idx);
                }}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                aria-expanded={isActive}
                style={{
                  transitionProperty: 'flex-grow, background-color, border-color, box-shadow',
                }}
                className={`group relative flex min-w-0 cursor-pointer overflow-hidden rounded-[1.75rem] border transition-all ${prefersReducedMotion ? 'duration-0' : 'duration-[560ms]'} ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24] ${
                  isActive
                    ? 'flex-[2.65] border-[#080808]/[0.07] bg-white/68 p-5 shadow-[0_20px_48px_-28px_rgba(36,75,89,0.2)] backdrop-blur-2xl backdrop-saturate-150 xl:p-7'
                    : `flex-[1] p-5 shadow-[0_12px_30px_-24px_rgba(8,8,8,0.1)] backdrop-blur-xl backdrop-saturate-150 xl:p-6 ${compactGlassTone}`
                }`}
              >
                {/* Fixed-Width Left Copy + Smooth Curtain Right Visual (Zero reflow or unmount jumps) */}
                <div className="relative z-10 flex h-full w-full items-stretch justify-between gap-4 xl:gap-6">
                  {/* Persistent Left Column: Fixed width keeps title & paragraph rock-steady */}
                  <div className="flex h-full w-[175px] shrink-0 flex-col justify-between xl:w-[235px]">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#244B59]/80 whitespace-nowrap">
                          {product.statusLabel}
                        </span>
                        <span className="font-mono text-[10px] font-medium text-[#080808]/35">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-[1.25rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#080808] xl:text-[1.6rem]">
                        {product.name}
                      </h3>

                      {/* Cross-dissolving body slot: compact modules <-> active description */}
                      <div className="relative mt-2.5 h-[168px] xl:h-[184px]">
                        <p
                          aria-hidden={!isActive}
                          className={`absolute inset-x-0 top-0 text-[12.5px] leading-[1.52] text-[#080808]/72 transition-opacity duration-300 xl:text-[13.5px] xl:leading-[1.56] ${
                            isActive ? 'opacity-100 delay-100' : 'pointer-events-none opacity-0'
                          }`}
                        >
                          {product.description}
                        </p>

                        <div
                          aria-hidden={isActive}
                          className={`absolute inset-x-0 top-0 flex h-full flex-col justify-between transition-opacity duration-250 ${
                            isActive ? 'pointer-events-none opacity-0' : 'opacity-100 delay-75'
                          }`}
                        >
                          <p className="line-clamp-2 text-xs leading-relaxed text-[#080808]/62">
                            {product.tagline}
                          </p>
                          <div className="pb-2">
                            {modules.map(([num, label]) => (
                              <div
                                key={num}
                                className="flex items-center justify-between border-t border-[#080808]/[0.08] py-2 font-mono text-[10px] text-[#080808]/72"
                              >
                                <span className="truncate pr-2">{label}</span>
                                <span className="shrink-0 text-[#244B59]/55">{num}</span>
                              </div>
                            ))}
                            <div className="border-t border-[#080808]/[0.08]" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Persistent Bottom CTA Slot */}
                    <div className="relative h-10">
                      <Link
                        to={`/products/${product.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        tabIndex={isActive ? 0 : -1}
                        className={`group/btn absolute left-0 top-0 inline-flex items-center gap-3 rounded-full bg-[#080808] py-1.5 pl-4 pr-1.5 text-[12.5px] font-semibold text-white shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#F16A24] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24] ${
                          isActive
                            ? 'opacity-100 delay-100'
                            : 'pointer-events-none opacity-0'
                        }`}
                      >
                        <span className="whitespace-nowrap">View Product</span>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F16A24] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0.5 group-hover/btn:bg-white group-hover/btn:text-[#F16A24]">
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </Link>

                      <div
                        aria-hidden={isActive}
                        className={`absolute inset-x-0 top-0.5 flex items-center justify-between transition-opacity duration-200 ${
                          isActive ? 'pointer-events-none opacity-0' : 'opacity-100 delay-75'
                        }`}
                      >
                        <span className="text-xs font-semibold text-[#080808]/80 transition-colors group-hover:text-[#080808]">
                          Read More
                        </span>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#080808]/[0.08] bg-white/85 text-[#080808] shadow-sm backdrop-blur-md transition-all duration-200 group-hover:border-[#F16A24] group-hover:bg-[#F16A24] group-hover:text-white">
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Persistent Fixed-Width Right Visual Curtain (Reveals cleanly as card expands) */}
                  <div
                    className={`h-full w-[250px] shrink-0 transition-[opacity,transform] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] xl:w-[310px] ${
                      isActive
                        ? 'translate-x-0 opacity-100 delay-75'
                        : 'pointer-events-none translate-x-3 opacity-0'
                    }`}
                  >
                    <ProductEditorialVisual product={product} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tablet & Mobile Clean Frosted Glass Stack (< lg) */}
        <div className="mt-8 grid gap-4 sm:gap-5 lg:hidden">
          {PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="relative grid gap-4 overflow-hidden rounded-[1.5rem] border border-[#080808]/[0.07] bg-white/68 p-5 shadow-[0_18px_40px_-28px_rgba(36,75,89,0.2)] backdrop-blur-2xl backdrop-saturate-150 sm:grid-cols-12 sm:items-center sm:gap-5 sm:rounded-[1.75rem] sm:p-7"
            >
              <div className="flex flex-col justify-between sm:col-span-7">
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#244B59]">
                    {product.statusLabel}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.03em] text-[#080808] sm:mt-2 sm:text-3xl">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#080808]/72">
                    {product.description}
                  </p>
                </div>

                <div className="mt-5 sm:mt-6">
                  <Link
                    to={`/products/${product.slug}`}
                    className="group/btn inline-flex min-h-[44px] items-center gap-3 rounded-full bg-[#080808] py-2 pl-5 pr-2 text-[13px] font-semibold text-white shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#F16A24] active:scale-[0.98]"
                  >
                    <span>View Product</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F16A24] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0.5 group-hover/btn:bg-white group-hover/btn:text-[#F16A24]">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </div>
              </div>

              <div className="min-h-[190px] sm:col-span-5 sm:h-[260px]">
                <ProductEditorialVisual product={product} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
