import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Plus, X } from 'lucide-react';
import { FAQS, FaqCategory } from '../data/faqs';
import { scrollToPageTop } from '../utils/scroll';

const CATEGORIES: ('All' | FaqCategory)[] = [
  'All',
  'AI Solutions',
  'SaaS Products',
  'Company & Process',
  'Security & Ownership',
];

export const FaqsPage: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [category, setCategory] = useState<'All' | FaqCategory>('All');
  const [openId, setOpenId] = useState<string | null>(FAQS[1]?.id ?? FAQS[0]?.id ?? null);

  useEffect(() => {
    document.title = 'FAQs — Nimble AI Studio';
  }, []);

  const filteredFaqs = FAQS.filter(
    (item) => category === 'All' || item.category === category
  );

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="bg-[#080808] text-[#F5F5F2]"
    >
      {/* Monumental Dark Typographic Hero Band (Inspired by Reference 2) */}
      <section
        data-nav-theme="dark"
        className="relative overflow-hidden bg-[#080808] pb-16 pt-28 sm:pb-24 sm:pt-36"
      >
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <h1 className="sr-only">Frequently Asked Questions — Nimble AI Studio</h1>

          <div className="relative grid min-h-[420px] items-center gap-8 sm:min-h-[540px] lg:grid-cols-12">
            {/* Left Intro Note */}
            <div className="relative z-10 lg:col-span-4 lg:self-center">
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#F16A24]">
                Knowledge Base
              </span>
              <p className="mt-3 max-w-[30ch] text-sm leading-relaxed text-[#F5F5F2]/80 sm:text-[15px]">
                Clear, practical answers on how Nimble AI Studio builds custom AI systems, operates SaaS platforms, and structures production reliability.
              </p>
            </div>

            {/* Monumental F A Q Editorial Letterforms */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none font-display font-extrabold leading-[0.82] tracking-[-0.06em] lg:col-span-4"
            >
              <div className="flex items-start justify-center gap-4 sm:gap-8">
                <span
                  className="-rotate-6 text-[28vw] sm:text-[13rem] lg:text-[15rem]"
                  style={{
                    background:
                      'linear-gradient(155deg, rgba(245,245,242,0.95) 0%, rgba(245,245,242,0.35) 58%, rgba(8,8,8,0) 92%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  F
                </span>
                <span
                  className="mt-6 rotate-6 text-[28vw] sm:mt-10 sm:text-[13rem] lg:text-[15rem]"
                  style={{
                    background:
                      'linear-gradient(205deg, rgba(245,245,242,0.95) 0%, rgba(245,245,242,0.35) 58%, rgba(8,8,8,0) 92%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  A
                </span>
              </div>
              <div className="-mt-6 flex justify-center sm:-mt-10">
                <span
                  className="-rotate-3 text-[30vw] sm:text-[14rem] lg:text-[16rem]"
                  style={{
                    background:
                      'linear-gradient(190deg, rgba(245,245,242,0.96) 0%, rgba(245,245,242,0.32) 60%, rgba(8,8,8,0) 94%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Q
                </span>
              </div>
            </div>

            {/* Bottom-Right Context Paragraph */}
            <div className="relative z-10 lg:col-span-4 lg:self-end lg:pb-4">
              <p className="max-w-[34ch] text-xs leading-relaxed text-[#F5F5F2]/68 sm:text-sm">
                Whether you are evaluating workflow automation, adopting platforms like EduPilot or Creator OS, or verifying IP ownership and approval gates, start below.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Framed Light Editorial Accordion Card (Inspired by Reference 3) */}
      <section className="bg-[#080808] px-3 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-[#F5F5F2] px-5 py-12 text-[#080808] shadow-[0_28px_70px_-30px_rgba(0,0,0,0.65)] sm:rounded-[2.75rem] sm:px-10 sm:py-16 lg:px-16">
          <div className="text-center">
            <span className="inline-flex items-center rounded-full border border-[#080808]/10 bg-white px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#244B59]">
              01 • FAQS
            </span>

            <h2 className="mt-4 font-display text-[clamp(2.1rem,4.4vw,3.6rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#080808]">
              Common Questions
            </h2>
          </div>

          {/* Clean Category Filter Row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    const nextFirst = FAQS.find((item) => cat === 'All' || item.category === cat);
                    if (nextFirst && (category !== cat)) {
                      setOpenId(nextFirst.id);
                    }
                  }}
                  className={`inline-flex min-h-[42px] items-center rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:min-h-0 ${
                    active
                      ? 'bg-[#080808] text-[#F5F5F2]'
                      : 'border border-[#080808]/10 bg-white text-[#080808]/72 hover:border-[#244B59] hover:text-[#080808]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Numbered Accordion Stack */}
          <div className="mx-auto mt-9 max-w-3xl space-y-3">
            {filteredFaqs.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-[1.35rem] border transition-all duration-300 ${
                    isOpen
                      ? 'border-[#244B59]/25 bg-white shadow-soft'
                      : 'border-[#080808]/[0.07] bg-white/70 hover:border-[#080808]/15 hover:bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none sm:px-6 sm:py-5"
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#080808]/8 bg-[#F5F5F2] font-mono text-[11px] font-semibold text-[#244B59]">
                        {idx + 1}
                      </span>
                      <span className="font-display text-base font-bold leading-snug tracking-[-0.02em] text-[#080808] sm:text-lg">
                        {item.question}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                        isOpen
                          ? 'border-[#080808]/15 bg-[#F5F5F2] text-[#080808]'
                          : 'border-[#080808] bg-[#080808] text-white'
                      }`}
                    >
                      {isOpen ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-3 px-5 pb-5 text-sm leading-relaxed text-[#080808]/72 sm:px-6 sm:pb-6 sm:pl-[4.25rem]">
                          {item.answer.map((paragraph, pIdx) => (
                            <p key={pIdx}>{paragraph}</p>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Bottom Contact Prompt */}
          <div className="mt-12 text-center">
            <p className="text-xs font-medium text-[#080808]/55 sm:text-sm">
              Have any other questions?
            </p>
            <Link
              to="/contact"
              onClick={() => scrollToPageTop(true)}
              className="mt-2 inline-flex min-h-[44px] items-center gap-2 border-b border-[#080808] pb-0.5 text-sm font-semibold text-[#080808] transition-colors hover:border-[#F16A24] hover:text-[#F16A24]"
            >
              <span>Contact Us</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </motion.main>
  );
};
