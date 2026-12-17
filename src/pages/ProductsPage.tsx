import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Layers, Lock, ShieldCheck } from 'lucide-react';
import { ProductsSection } from '../components/ProductsSection';
import { ThreeOrbitalBackdrop } from '../components/ThreeOrbitalBackdrop';
import { EditorialReveal } from '../components/TextReveal';
import { ActionButton } from '../components/ActionButton';

export const ProductsPage: React.FC = () => {

  useEffect(() => {
    document.title = 'SaaS Products — Nimble AI Studio';
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="bg-[#F5F5F2]"
    >
      {/* Hero */}
      <section
        data-nav-theme="dark"
        className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden border-b border-[#080808]/8 bg-[#244B59] pb-16 pt-28 text-[#F5F5F2] sm:pt-32"
      >
        <ThreeOrbitalBackdrop theme="dark" className="opacity-50" />
        <div className="relative mx-auto w-full max-w-5xl px-5 py-8 text-center sm:px-8 lg:py-12">
          <EditorialReveal immediate delay={0} y={10}>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F16A24]">
              Division 02 • Software Portfolio
            </span>
          </EditorialReveal>
          <EditorialReveal immediate delay={0.07} y={18}>
            <h1 className="mt-6 font-display text-[clamp(2.25rem,5.8vw,5.4rem)] font-bold leading-[1.03] tracking-[-0.045em] text-white">
              Focused SaaS products{' '}
              <span className="text-[#F5F5F2]/55">built for</span>{' '}
              <span className="text-[#F16A24]">distinct industries.</span>
            </h1>
          </EditorialReveal>
          <EditorialReveal immediate delay={0.16} y={14}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#F5F5F2]/82 sm:text-xl">
              Dedicated brands, isolated tenant databases, and human review gates built on shared engineering.
            </p>
          </EditorialReveal>

          <EditorialReveal immediate delay={0.24} y={14}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link to="/contact">
                <ActionButton variant="primary">
                  <span>Discuss Product Partnerships</span>
                  <ArrowRight className="h-4 w-4" />
                </ActionButton>
              </Link>
              <Link to="/about">
                <ActionButton variant="outline">
                  <span>Our Brand Architecture</span>
                </ActionButton>
              </Link>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* Full Interactive Product Showcases */}
      <ProductsSection hideExploreAllLink />

      {/* Shared Governance & Isolation Strip */}
      <section className="border-t border-[#080808]/8 bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Lock,
                title: 'Tenant Isolation',
                desc: 'Customer records, permissions, and domain logic stay strictly separated per workspace.',
              },
              {
                icon: ShieldCheck,
                title: 'Approval Gates',
                desc: 'AI drafts and triages; authorized staff approve external messages and financial edits.',
              },
              {
                icon: Layers,
                title: 'Focused Evolution',
                desc: 'Core workflows are validated with real users before expanding scope.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[1.75rem] border border-[#080808]/[0.07] bg-[#F5F5F2] p-7 sm:p-8"
              >
                <item.icon className="h-5 w-5 text-[#F16A24]" />
                <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.025em] text-[#080808] sm:text-[1.65rem]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#080808]/72">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.main>
  );
};
