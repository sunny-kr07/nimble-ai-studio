import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { PRODUCTS } from '../data/products';
import { scrollToPageTop } from '../utils/scroll';

const STUDIO_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Careers', to: '/careers' },
  { label: 'FAQs', to: '/faqs' },
];

const CONNECT_LINKS = [
  { label: 'X', href: 'https://x.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  { label: 'GitHub', href: 'https://github.com' },
];

export const Footer: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer className="bg-white px-3 py-5 text-[#F5F5F2] sm:px-6 sm:py-8 lg:px-8 lg:py-10 lg:snap-end">
      <motion.div
        data-nav-theme="dark"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#080808] shadow-[0_28px_70px_-30px_rgba(8,8,8,0.45)] sm:rounded-[2.75rem]"
      >
        {/* Subtle Dark Slate Ambient Depth Within Brand Palette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#244B59]/25 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#244B59]/15 blur-[120px]"
        />

        {/* Editorial Content Frame */}
        <div className="relative z-10 px-6 pt-10 sm:px-12 sm:pt-14 lg:px-16 lg:pt-16">
          {/* Top Focal Band: Statement + Prominent Contact Pill CTA */}
          <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end sm:gap-10">
            <h2 className="max-w-sm font-display text-[1.75rem] font-medium leading-[1.12] tracking-[-0.035em] text-[#F5F5F2] sm:text-[2.1rem] lg:text-[2.25rem]">
              Your practical AI
              <br />
              engineering partner
            </h2>

            <Link
              to="/contact"
              onClick={() => scrollToPageTop(true)}
              className="inline-flex w-fit items-center justify-center rounded-full border border-[#F5F5F2]/30 px-10 py-3 font-display text-2xl font-medium tracking-[-0.03em] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#F16A24] hover:bg-[#F16A24] hover:text-white active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24] sm:px-14 sm:py-4 sm:text-[2.25rem]"
            >
              Contact
            </Link>
          </div>

          {/* Minimal Editorial Navigation & Direct Inquiry Band */}
          <div className="mt-11 border-t border-white/[0.08] pt-10 sm:mt-14 sm:pt-12 lg:mt-16 lg:pt-14">
            <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-8">
              {/* Left Anchor: Direct Email + Editorial Whitespace */}
              <div className="lg:col-span-5">
                <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#F5F5F2]/40">
                  Direct
                </div>
                <a
                  href="mailto:nimbleaistudio@gmail.com"
                  className="mt-3.5 inline-block text-sm font-medium tracking-[-0.01em] text-[#F5F5F2]/80 transition-colors duration-200 hover:text-[#F16A24]"
                >
                  nimbleaistudio@gmail.com
                </a>
              </div>

              {/* Right Columns: 3 Clean Editorial Link Groups */}
              <div className="grid grid-cols-2 gap-x-8 gap-y-9 sm:grid-cols-3 lg:col-span-7">
                {/* Group 1: Studio */}
                <div>
                  <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#F5F5F2]/40">
                    Studio
                  </div>
                  <ul className="mt-3 space-y-1.5 text-sm font-medium text-[#F5F5F2]/75 sm:mt-4 sm:space-y-3">
                    {STUDIO_LINKS.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          onClick={() => scrollToPageTop(true)}
                          className="inline-block py-1 transition-colors duration-200 hover:text-white sm:py-0"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Group 2: Products */}
                <div>
                  <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#F5F5F2]/40">
                    Products
                  </div>
                  <ul className="mt-3 space-y-1.5 text-sm font-medium text-[#F5F5F2]/75 sm:mt-4 sm:space-y-3">
                    <li>
                      <Link
                        to="/products"
                        onClick={() => scrollToPageTop(true)}
                        className="inline-block py-1 transition-colors duration-200 hover:text-white sm:py-0"
                      >
                        All Products
                      </Link>
                    </li>
                    {PRODUCTS.map((product) => (
                      <li key={product.id}>
                        <Link
                          to={`/products/${product.slug}`}
                          onClick={() => scrollToPageTop(true)}
                          className="inline-block py-1 transition-colors duration-200 hover:text-white sm:py-0"
                        >
                          {product.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Group 3: Connect */}
                <div className="col-span-2 sm:col-span-1">
                  <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#F5F5F2]/40">
                    Connect
                  </div>
                  <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm font-medium text-[#F5F5F2]/75 sm:mt-4 sm:block sm:space-y-3">
                    {CONNECT_LINKS.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-block py-1 transition-colors duration-200 hover:text-white sm:py-0"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Quiet Legal Line */}
          <div className="mt-14 flex flex-col items-start justify-between gap-2 text-[11px] font-mono text-[#F5F5F2]/35 sm:mt-16 sm:flex-row sm:items-center lg:mt-20">
            <span>© {new Date().getFullYear()} Nimble AI Studio</span>
            <span>AI Solutions • SaaS Products</span>
          </div>
        </div>

        {/* Oversized Editorial Bottom Brand Wordmark — Cropped Cleanly by Footer Edge */}
        <div
          aria-hidden="true"
          className="relative z-10 mt-7 w-full select-none overflow-hidden px-1 text-center sm:mt-8 sm:px-4 lg:mt-10"
        >
          <div className="mx-auto -mb-[0.14em] font-display text-[26vw] font-extrabold leading-[0.74] tracking-[-0.06em] text-[#F5F5F2] sm:text-[25vw] lg:text-[21rem] xl:text-[23.5rem]">
            nimble
          </div>
        </div>
      </motion.div>
    </footer>
  );
};
