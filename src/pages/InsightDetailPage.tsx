import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Check, Link2, User } from 'lucide-react';
import { INSIGHTS } from '../data/insights';
import { NotFoundPage } from './NotFoundPage';

export const InsightDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = INSIGHTS.find((item) => item.slug === slug);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (article) {
      document.title = `${article.title} — Nimble AI Studio Insights`;
    }
  }, [article]);

  const copyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (!article) {
    return <NotFoundPage />;
  }

  const related = INSIGHTS.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-[#F5F5F2] pt-32 pb-24"
    >
      <article className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            state={{ scrollTo: 'insights' }}
            className="inline-flex items-center gap-2 rounded-full border border-[#080808]/12 bg-white px-4 py-1.5 text-xs font-medium text-[#080808] hover:border-[#244B59]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Insights</span>
          </Link>

          <button
            type="button"
            onClick={copyShareUrl}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#080808]/12 bg-white px-4 py-1.5 text-xs font-medium text-[#080808] hover:border-[#244B59]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Link2 className="h-3.5 w-3.5 text-[#244B59]" />
                <span>Copy Link</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-[#244B59] px-3.5 py-1 font-mono text-[11px] font-semibold text-white">
            {article.category}
          </span>
          <span className="font-mono text-xs text-[#080808]/60">
            {article.publishedAt} • {article.readTime}
          </span>
        </div>

        <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight text-[#080808] sm:text-4xl lg:text-5xl">
          {article.title}
        </h1>

        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#080808]/75">{article.excerpt}</p>

        <div className="mt-7 flex items-center gap-3 border-y border-[#080808]/10 py-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#244B59]/10 text-[#244B59]">
            <User className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-semibold text-[#080808]">{article.author.name}</div>
            <div className="text-xs text-[#080808]/60">{article.author.role}</div>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Desktop Table of Contents */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28 rounded-2xl border border-[#080808]/10 bg-white p-5 shadow-soft">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F16A24]">
                In This Article
              </div>
              <ul className="mt-3 space-y-2.5 text-xs font-medium text-[#080808]/75">
                {article.sections.map((sec, idx) => (
                  <li key={sec.heading}>
                    <a
                      href={`#sec-${idx}`}
                      className="block leading-snug hover:text-[#244B59] transition-colors"
                    >
                      {idx + 1}. {sec.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Editorial Body */}
          <div className="space-y-10 rounded-[2rem] border border-[#080808]/8 bg-white p-8 shadow-soft sm:p-12 lg:col-span-9">
            {article.sections.map((section, idx) => (
              <section key={section.heading} id={`sec-${idx}`} className="scroll-mt-28">
                <h2 className="font-display text-2xl font-bold text-[#080808]">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#080808]/80">
                  {section.body.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}

            <div className="flex flex-wrap gap-2 border-t border-[#080808]/10 pt-6">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#F5F5F2] px-3 py-1 font-mono text-xs text-[#244B59]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Related Articles */}
        <div className="mt-16">
          <h3 className="font-display text-xl font-bold text-[#080808]">More from Nimble Insights</h3>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/insights/${item.slug}`}
                className="group rounded-3xl border border-[#080808]/10 bg-white p-6 transition-all hover:border-[#244B59]/40 hover:shadow-soft"
              >
                <span className="font-mono text-[11px] font-semibold text-[#F16A24]">
                  {item.category}
                </span>
                <div className="mt-2 font-display text-lg font-bold text-[#080808] group-hover:text-[#244B59]">
                  {item.title}
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#244B59]">
                  <span>Read more</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </motion.main>
  );
};
