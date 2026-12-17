import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { scrollToPageTop } from '../utils/scroll';

export const NotFoundPage: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = '404 Page Not Found — Nimble AI Studio';
  }, []);

  return (
    <motion.main
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-[82svh] flex-col justify-between overflow-hidden border-b border-[#080808]/[0.06] bg-[#F5F5F2] pt-36 sm:min-h-[86svh] sm:pt-44"
    >
      {/* Centered Minimal Editorial Message */}
      <div className="relative z-10 mx-auto max-w-2xl px-5 text-center sm:px-8">
        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(2.5rem,5.5vw,4.35rem)] font-bold leading-[1.05] tracking-[-0.04em] text-[#080808]"
        >
          Page not found
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-4 max-w-[34ch] text-sm leading-relaxed text-[#080808]/62 sm:text-base"
        >
          Oops! The page you&apos;re looking for may have been moved or no longer exists.
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7"
        >
          <Link
            to="/"
            onClick={() => scrollToPageTop(true)}
            className="inline-flex items-center justify-center rounded-full bg-[#F16A24] px-7 py-3 text-xs font-semibold text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#080808] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24] focus-visible:ring-offset-2 sm:text-sm"
          >
            Back to Home
          </Link>
        </motion.div>
      </div>

      {/* Oversized Subtle 404 Watermark — Cropped Cleanly by Bottom Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none mt-12 w-full select-none overflow-hidden px-2 text-center sm:mt-16"
      >
        <div className="mx-auto -mb-[0.18em] font-display text-[38vw] font-extrabold leading-[0.76] tracking-[-0.06em] text-[#080808]/[0.05] sm:text-[31vw] lg:text-[23rem] xl:text-[26rem]">
          404
        </div>
      </div>
    </motion.main>
  );
};
