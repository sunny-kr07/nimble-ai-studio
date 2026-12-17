import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { EditorialReveal, TextReveal } from './TextReveal';

const LEDGER_ITEMS = [
  {
    label: 'VISION',
    title: 'Simplify daily operations',
    body: 'Practical AI and clean software that remove coordination overhead.',
  },
  {
    label: 'MISSION',
    title: 'Solve concrete bottlenecks',
    body: 'Turn fragile handoffs and disconnected tools into dependable software.',
  },
  {
    label: 'STRUCTURE',
    title: 'Two engines, one core',
    body: 'Client AI automation alongside dedicated SaaS products on shared infrastructure.',
  },
];

export const AboutSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative flex min-h-[100svh] scroll-mt-20 flex-col justify-center overflow-hidden bg-white py-20 sm:py-28 lg:py-32 lg:snap-start"
    >
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* Top Monumental Editorial Statement */}
        <div className="max-w-5xl">
          <TextReveal
            as="h2"
            className="font-display text-[clamp(2.25rem,5.5vw,5.25rem)] font-bold leading-[1.04] tracking-[-0.04em] text-[#080808]"
            segments={[
              { text: 'About', className: 'text-[#080808]' },
              { text: 'Nimble', className: 'text-[#244B59]' },
            ]}
          />

          <EditorialReveal delay={0.14}>
            <p className="mt-4 max-w-[36ch] font-display text-[clamp(1.45rem,3.3vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.035em] text-[#080808] sm:mt-5">
              Software systems designed around{' '}
              <span className="text-[#F16A24]">clarity</span>{' '}
              <span className="text-[#080808]/42">and execution.</span>
            </p>
          </EditorialReveal>
        </div>

        {/* Lower Asymmetric Editorial Composition */}
        <div className="mt-14 grid gap-12 border-t border-[#080808]/10 pt-12 lg:grid-cols-12 lg:items-start">
          {/* Left Concise Studio Framing */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <p className="max-w-[36ch] text-base leading-[1.65] text-[#080808]/72 sm:text-lg">
              Two complementary engines—bespoke AI systems for teams and independent SaaS IP on
              one shared engineering core.
            </p>

            {/* Clean Architectural Dual-Engine Legend */}
            <div className="mt-8 flex items-center gap-6 border-t border-[#080808]/8 pt-6">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#244B59]" />
                <span className="font-mono text-xs font-medium text-[#080808]/80">
                  AI Solutions
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F16A24]" />
                <span className="font-mono text-xs font-medium text-[#080808]/80">
                  SaaS Products
                </span>
              </div>
            </div>

            <div className="mt-8">
              <Link
                to="/about"
                className="group inline-flex min-h-[44px] items-center gap-2 border-b border-[#080808]/25 py-2 text-sm font-semibold text-[#080808] transition-colors hover:border-[#F16A24] hover:text-[#F16A24]"
              >
                <span>Company Story &amp; Architecture</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>

          {/* Right Typographic Ledger */}
          <div className="divide-y divide-[#080808]/10 border-b border-[#080808]/10 lg:col-span-7 lg:col-start-6">
            {LEDGER_ITEMS.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.52, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={`grid gap-3 py-7 sm:grid-cols-12 sm:gap-6 sm:py-8 ${
                  idx === 0 ? 'pt-0 sm:pt-0' : ''
                }`}
              >
                <div className="sm:col-span-5">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F16A24]">
                    {item.label}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold leading-[1.15] tracking-[-0.03em] text-[#080808] sm:text-[1.75rem]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm leading-[1.65] text-[#080808]/72 sm:col-span-7 sm:text-[15px]">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
