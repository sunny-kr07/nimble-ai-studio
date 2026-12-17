import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { ENGAGEMENT_MODELS } from '../data/solutions';
import { SolutionsSection } from '../components/SolutionsSection';
import { ThreeOrbitalBackdrop } from '../components/ThreeOrbitalBackdrop';
import { EditorialReveal } from '../components/TextReveal';
import { ActionButton } from '../components/ActionButton';

export const SolutionsPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'AI Solutions & Services — Nimble AI Studio';
  }, []);

  const scrollToSolutions = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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
        className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden border-b border-[#080808]/8 bg-[#080808] pb-16 pt-28 text-[#F5F5F2] sm:pt-32"
      >
        <ThreeOrbitalBackdrop theme="dark" className="opacity-55" />
        <div className="relative mx-auto w-full max-w-5xl px-5 py-8 text-center sm:px-8 lg:py-12">
          <EditorialReveal immediate delay={0} y={10}>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F16A24]">
              Division 01 • Client Engineering
            </span>
          </EditorialReveal>
          <EditorialReveal immediate delay={0.07} y={18}>
            <h1 className="mt-6 font-display text-[clamp(2.85rem,5.8vw,5.4rem)] font-bold leading-[1.03] tracking-[-0.045em] text-white">
              Custom automation, <span className="text-[#F16A24]">bounded agents,</span>{' '}
              <span className="text-[#F5F5F2]/52">and software built to run.</span>
            </h1>
          </EditorialReveal>
          <EditorialReveal immediate delay={0.16} y={14}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#F5F5F2]/78 sm:text-xl">
              Practical automation and accountable AI integrated cleanly into your existing tools.
            </p>
          </EditorialReveal>
          <EditorialReveal immediate delay={0.24} y={14}>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link to="/contact">
                <ActionButton variant="primary">
                  <span>Book a Discovery Call</span>
                  <ArrowRight className="h-4 w-4" />
                </ActionButton>
              </Link>
              <ActionButton
                variant="outline"
                onClick={() => scrollToSolutions('solutions')}
              >
                <span>Browse Capabilities</span>
              </ActionButton>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* Sticky Stacking Dark Frosted Capability Cards */}
      <SolutionsSection hideExploreAllLink onNavigateSection={() => navigate('/contact')} />

      {/* Engagement Models */}
      <section className="border-t border-[#080808]/8 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F16A24]">
              Engagement Models
            </span>
            <h2 className="mt-3 font-display text-[clamp(2.25rem,4.1vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#080808]">
              Flexible ways to <span className="text-[#244B59]">partner with Nimble.</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.title}
                className="flex flex-col justify-between rounded-[2rem] border border-[#080808]/[0.08] bg-[#F5F5F2] p-8 shadow-soft"
              >
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#080808] sm:text-[1.65rem]">{model.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#080808]/72">{model.summary}</p>
                </div>
                <ul className="mt-6 space-y-2.5 border-t border-[#080808]/8 pt-5">
                  {model.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs font-medium text-[#080808]/85"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#F16A24]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.main>
  );
};
