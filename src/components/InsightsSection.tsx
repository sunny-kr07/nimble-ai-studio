import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { INSIGHTS } from '../data/insights';
import { EditorialReveal, TextReveal } from './TextReveal';
import { scrollToPageTop } from '../utils/scroll';

export const InsightsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [featured, ...secondary] = INSIGHTS;

  return (
    <section
      id="insights"
      className="relative flex min-h-[100svh] scroll-mt-20 flex-col justify-center overflow-hidden border-t border-[#080808]/8 bg-[#F5F5F2] py-20 sm:py-24 lg:snap-start"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* Top Editorial Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <TextReveal
              as="h2"
              className="font-display text-[clamp(2.25rem,4.8vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.04em] text-[#080808]"
              segments={[
                { text: 'Studio', className: 'text-[#080808]/38' },
                { text: 'Insights', className: 'text-[#080808]' },
              ]}
            />
            <EditorialReveal delay={0.12}>
              <p className="mt-3 max-w-[38ch] font-display text-[clamp(1.45rem,2.6vw,2.4rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#080808]">
                Engineering notes,{' '}
                <span className="text-[#080808]/42">blueprints,</span>{' '}
                <span className="text-[#244B59]">and AI research.</span>
              </p>
            </EditorialReveal>
          </div>

          <EditorialReveal delay={0.18} className="self-start md:self-auto">
            <Link
              to="/insights"
              onClick={() => scrollToPageTop(true)}
              className="group inline-flex min-h-[44px] items-center gap-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#080808] transition-colors hover:text-[#F16A24]"
            >
              <span>Explore All Insights</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#080808]/10 bg-white text-[#080808] transition-all duration-200 group-hover:border-[#F16A24] group-hover:bg-[#F16A24] group-hover:text-white sm:h-9 sm:w-9">
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </EditorialReveal>
        </div>

        {/* Asymmetric Editorial Grid: Featured Essay + 3-Article Stack */}
        <div className="mt-8 grid gap-4 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Featured Editorial Card */}
          {featured && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <Link
                to={`/insights/${featured.slug}`}
                onClick={() => scrollToPageTop(true)}
                className="group flex h-full flex-col justify-between rounded-[1.75rem] border border-[#080808] bg-[#080808] p-6 text-[#F5F5F2] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#244B59] sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#F16A24]">
                      Featured • {featured.category}
                    </span>
                    <span className="font-mono text-[11px] text-[#F5F5F2]/55">
                      {featured.readTime}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-[2rem]">
                    {featured.title}
                  </h3>

                  <p className="mt-4 max-w-[46ch] text-sm leading-[1.65] text-[#F5F5F2]/72 sm:text-[15px]">
                    {featured.excerpt}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap gap-2">
                    {featured.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-[#F5F5F2]/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-2.5 text-xs font-semibold text-white transition-colors group-hover:text-[#F16A24]">
                    <span>Read Article</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-all duration-200 group-hover:border-[#F16A24] group-hover:bg-[#F16A24]">
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </span>
                </div>
              </Link>
            </motion.div>
          )}

          {/* Right: 3-Article Editorial Stack */}
          <div className="flex flex-col justify-between gap-3.5 lg:col-span-6">
            {secondary.slice(0, 3).map((article, idx) => (
              <motion.div
                key={article.slug}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex-1"
              >
                <Link
                  to={`/insights/${article.slug}`}
                  onClick={() => scrollToPageTop(true)}
                  className="group flex h-full items-center justify-between gap-4 rounded-[1.35rem] border border-[#080808]/10 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#244B59]/35 sm:px-6 sm:py-5"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#244B59]">
                      <span>0{idx + 2}</span>
                      <span className="text-[#080808]/20">/</span>
                      <span>{article.category}</span>
                      <span className="text-[#080808]/20">•</span>
                      <span className="font-normal text-[#080808]/50">{article.readTime}</span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold leading-[1.2] tracking-[-0.025em] text-[#080808] transition-colors group-hover:text-[#244B59] sm:text-[1.25rem]">
                      {article.title}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#080808]/68 sm:text-[13px]">
                      {article.excerpt}
                    </p>
                  </div>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#080808]/10 bg-[#F5F5F2] text-[#080808] transition-all duration-200 group-hover:border-[#F16A24] group-hover:bg-[#F16A24] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
