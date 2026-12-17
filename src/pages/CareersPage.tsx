import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { scrollToPageTop } from '../utils/scroll';

export const CareersPage: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = 'Careers — Nimble AI Studio';
  }, []);

  return (
    <motion.main
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="flex min-h-[78svh] items-center justify-center border-b border-[#080808]/[0.06] bg-[#F5F5F2] px-5 pb-20 pt-32 text-[#080808] sm:min-h-[82svh] sm:px-8 sm:pb-24 sm:pt-40"
    >
      <div className="mx-auto max-w-2xl text-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center rounded-full border border-[#080808]/10 bg-white px-4 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#244B59]">
            Careers • Nimble AI Studio
          </span>
        </motion.div>

        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-display text-[clamp(2.4rem,5.2vw,4.35rem)] font-bold leading-[1.06] tracking-[-0.04em] text-[#080808]"
        >
          No Open Positions{' '}
          <span className="text-[#F16A24]">Currently</span>
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-5 max-w-[44ch] text-sm leading-[1.7] text-[#080808]/68 sm:text-base"
        >
          We don&apos;t have any active openings right now, as our team is focused on current
          client systems and SaaS builds. Please check back later—or share your resume with us
          for future opportunities.
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-5"
        >
          <Link
            to="/contact"
            onClick={() => scrollToPageTop(true)}
            className="group inline-flex items-center gap-2 rounded-full border border-[#080808]/15 bg-white px-6 py-2.5 text-xs font-semibold text-[#080808] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#F16A24] hover:bg-[#F16A24] hover:text-white active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24] sm:text-sm"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <a
            href="mailto:nimbleaistudio@gmail.com?subject=Future%20Opportunity%20%E2%80%94%20Resume"
            className="border-b border-[#080808]/25 pb-0.5 text-xs font-semibold text-[#244B59] transition-colors duration-200 hover:border-[#F16A24] hover:text-[#F16A24] sm:text-sm"
          >
            Send resume directly
          </a>
        </motion.div>
      </div>
    </motion.main>
  );
};
