import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Search } from 'lucide-react';
import { INSIGHTS, InsightCategory } from '../data/insights';
import { ThreeOrbitalBackdrop } from '../components/ThreeOrbitalBackdrop';

const CATEGORIES: ('All' | InsightCategory)[] = [
  'All',
  'Engineering',
  'Product Updates',
  'AI Research',
];

export const InsightsPage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | InsightCategory>('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = 'Insights & Research — Nimble AI Studio';
  }, []);

  const filtered = INSIGHTS.filter((article) => {
    const matchesCat = filter === 'All' || article.category === filter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  const featured = INSIGHTS[0];

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      className="bg-[#F5F5F2] pb-24"
    >
      {/* Header Banner + Featured Essay Split */}
      <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden border-b border-[#080808]/8 bg-[#F5F5F2] pb-16 pt-28 sm:pt-32">
        <ThreeOrbitalBackdrop theme="light" className="opacity-45" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 lg:py-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#244B59]">
                Editorial &amp; Research
              </span>
              <h1 className="mt-5 font-display text-[clamp(2.3rem,4.3vw,3.9rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-[#080808]">
                Engineering notes,{' '}
                <span className="text-[#244B59]">product blueprints</span>{' '}
                <span className="text-[#080808]/45">&amp; AI research.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#080808]/72">
                Inside our architecture decisions, human-in-the-loop agent patterns, and lessons
                from building EduPilot, Creator OS, and AI Career Copilot.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 font-mono text-xs text-[#244B59]">
                <span className="rounded-lg border border-[#080808]/10 bg-white px-3 py-1.5">
                  Engineering
                </span>
                <span className="rounded-lg border border-[#080808]/10 bg-white px-3 py-1.5">
                  Product Updates
                </span>
                <span className="rounded-lg border border-[#080808]/10 bg-white px-3 py-1.5">
                  AI Research
                </span>
              </div>
            </div>

            {/* Right Featured Editorial Card */}
            <div className="lg:col-span-6">
              <Link
                data-nav-theme="dark"
                to={`/insights/${featured.slug}`}
                className="group block overflow-hidden rounded-3xl border border-[#244B59] bg-[#244B59] p-7 text-[#F5F5F2] shadow-elevated transition-transform duration-300 hover:-translate-y-1 sm:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-[#F16A24] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                    Featured • {featured.category}
                  </span>
                  <span className="font-mono text-xs text-[#F5F5F2]/75">
                    {featured.publishedAt} • {featured.readTime}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-2xl font-extrabold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl">
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#F5F5F2]/82">
                  {featured.excerpt}
                </p>
                <div className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#F16A24] group-hover:text-white transition-colors">
                  <BookOpen className="h-4 w-4" />
                  <span>Read Featured Essay</span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-12 sm:px-8">

        {/* Search & Category Controls */}
        <div className="mt-10 flex flex-col justify-between gap-4 sm:mt-14 md:flex-row md:items-center">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`inline-flex min-h-[42px] items-center rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:min-h-0 ${
                  filter === cat
                    ? 'bg-[#080808] text-[#F5F5F2]'
                    : 'border border-[#080808]/12 bg-white text-[#080808]/75 hover:border-[#244B59]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#080808]/40" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles or tags..."
              aria-label="Search insights"
              className="min-h-[44px] w-full rounded-full border border-[#080808]/12 bg-white py-2.5 pl-10 pr-4 text-xs text-[#080808] placeholder:text-[#080808]/40 focus:border-[#244B59] focus:outline-none sm:min-h-0"
            />
          </div>
        </div>

        {/* Articles Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-[#080808]/10 bg-white p-12 text-center">
            <p className="text-sm font-medium text-[#080808]/70">
              No insights matched &ldquo;{query}&rdquo;. Try another keyword or category.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filtered.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col justify-between rounded-[2rem] border border-[#080808]/[0.08] bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-[#244B59]/40 hover:shadow-elevated"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#244B59]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#244B59]">
                      {article.category}
                    </span>
                    <span className="font-mono text-xs text-[#080808]/55">
                      {article.publishedAt} • {article.readTime}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold leading-[1.15] tracking-[-0.025em] text-[#080808] group-hover:text-[#244B59] sm:text-[1.75rem]">
                    <Link to={`/insights/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#080808]/72">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#080808]/8 pt-5">
                  <div className="flex flex-wrap gap-2">
                    {article.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#080808]/8 bg-[#F5F5F2] px-2.5 py-1 text-[11px] font-medium text-[#080808]/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/insights/${article.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 py-2 text-xs font-semibold text-[#F16A24] hover:text-[#244B59] sm:min-h-0 sm:py-0"
                  >
                    <span>Read Article</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </motion.main>
  );
};
