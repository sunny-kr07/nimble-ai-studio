import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { ActionButton } from './ActionButton';
import { TextReveal } from './TextReveal';
import { NimbleContinuumVideo } from './NimbleContinuumVideo';

interface HeroSectionProps {
  onNavigateSection: (id: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigateSection }) => {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  const visualOpacity = useTransform(smoothProgress, [0, 0.72, 1], [1, 0.35, 0]);
  const visualScale = useTransform(smoothProgress, [0, 1], [1, 0.88]);
  const visualY = useTransform(smoothProgress, [0, 1], [0, 48]);
  const indicatorOpacity = useTransform(smoothProgress, [0, 0.28], [1, 0]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#F5F5F2] pt-20 sm:pt-24 lg:snap-start"
    >
      {/* Grounded Studio Contact Shadow + Ambient Depth (Desktop) */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : { opacity: visualOpacity, scale: visualScale, y: visualY }
        }
        className="pointer-events-none absolute inset-0 hidden lg:block"
      >
        <div
          className="absolute left-[62.5%] top-[19%] h-[440px] w-[440px] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(36, 75, 89, 0.14) 0%, rgba(241, 106, 36, 0.06) 44%, transparent 72%)',
          }}
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [0.94, 1.04, 0.94], opacity: [0.84, 1, 0.84] }
          }
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[14.5%] left-[62.5%] h-[56px] w-[460px] -translate-x-1/2"
        >
          <div
            className="absolute inset-0 rounded-full blur-xl"
            style={{
              background:
                'radial-gradient(ellipse 68% 62% at 50% 50%, rgba(36, 75, 89, 0.28) 0%, rgba(8, 8, 8, 0.14) 48%, transparent 78%)',
            }}
          />
          <div
            className="absolute inset-x-16 inset-y-2.5 rounded-full blur-md"
            style={{
              background:
                'radial-gradient(ellipse 62% 58% at 50% 50%, rgba(8, 8, 8, 0.36) 0%, rgba(8, 8, 8, 0.14) 52%, transparent 80%)',
            }}
          />
        </motion.div>
      </motion.div>

      {/* Full-Bleed Blended Desktop Video Backdrop — Fades & Scales on Scroll */}
      <motion.div
        aria-hidden="true"
        style={{
          mixBlendMode: 'multiply',
          ...(prefersReducedMotion
            ? {}
            : { opacity: visualOpacity, scale: visualScale, y: visualY }),
        }}
        className="pointer-events-none absolute inset-0 hidden lg:block"
      >
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [-4, 4, -4] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-full"
        >
          <NimbleContinuumVideo
            mode="fullbleed"
            src="/assets/newvis.mp4"
            className="h-full w-full"
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[44%] bg-gradient-to-r from-[#F5F5F2] via-[#F5F5F2]/85 to-transparent" />
      </motion.div>

      {/* Main Hero Foreground Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-5 py-4 sm:px-8 lg:py-6">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left Editorial Column (Reserved for Headline, Copy & CTAs) */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between gap-2 sm:gap-4 lg:block">
              <div className="min-w-0 flex-1">
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                  className="mb-3 sm:mb-4"
                >
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#244B59] sm:text-[11px]">
                    Nimble AI Studio
                  </span>
                </motion.div>

                <h1 className="font-display text-[clamp(1.65rem,7.1vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.045em] text-[#080808] lg:text-[clamp(2.2rem,5.7vw,5.75rem)]">
                  <TextReveal as="span" immediate delay={0.04} className="block text-[#080808]">
                    Building
                  </TextReveal>
                  <TextReveal
                    as="span"
                    immediate
                    delay={0.1}
                    className="block text-[#244B59]"
                  >
                    Intelligence.
                  </TextReveal>
                  <TextReveal
                    as="span"
                    immediate
                    delay={0.16}
                    className="block text-[#080808]"
                  >
                    Creating
                  </TextReveal>
                  <TextReveal
                    as="span"
                    immediate
                    delay={0.22}
                    className="block text-[#080808]"
                  >
                    Possibilities.
                  </TextReveal>
                </h1>
              </div>

              {/* Mobile / Tablet Video Stage on Right Side of Main Text (< lg) */}
              <div className="pointer-events-none relative shrink-0 select-none bg-[#F5F5F2] lg:hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 left-1/2 h-6 w-[76%] -translate-x-1/2"
                >
                  <div
                    className="absolute inset-0 rounded-full blur-md"
                    style={{
                      background:
                        'radial-gradient(ellipse 68% 60% at 50% 50%, rgba(36, 75, 89, 0.22) 0%, rgba(8, 8, 8, 0.1) 50%, transparent 80%)',
                    }}
                  />
                </div>

                <motion.div
                  style={{
                    mixBlendMode: 'multiply',
                    WebkitMaskImage:
                      'radial-gradient(ellipse 74% 74% at 50% 50%, #000 58%, rgba(0,0,0,0.7) 78%, transparent 98%)',
                    maskImage:
                      'radial-gradient(ellipse 74% 74% at 50% 50%, #000 58%, rgba(0,0,0,0.7) 78%, transparent 98%)',
                    ...(prefersReducedMotion
                      ? {}
                      : { opacity: visualOpacity, scale: visualScale }),
                  }}
                  className="relative h-[124px] w-[124px] min-[375px]:h-[154px] min-[375px]:w-[154px] sm:h-[225px] sm:w-[225px]"
                >
                  <NimbleContinuumVideo
                    mode="contained"
                    src="/assets/newvis.mp4"
                    className="h-full w-full"
                  />
                </motion.div>
              </div>
            </div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-[42ch] text-base leading-[1.48] text-[#080808] sm:mt-5 sm:text-[1.35rem]"
            >
              Independent SaaS products and tailored AI workflows{' '}
              <span className="text-[#080808]/50">
                for teams replacing manual coordination with dependable software.
              </span>
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <ActionButton
                variant="primary"
                onClick={() => onNavigateSection('solutions')}
                className="w-full !px-6 !py-3.5 sm:w-auto sm:!px-7 sm:!py-4"
              >
                <span>Explore Our Solutions</span>
                <ArrowRight className="h-4 w-4" />
              </ActionButton>

              <ActionButton
                variant="outline"
                onClick={() => onNavigateSection('products')}
                className="w-full !px-6 !py-3.5 sm:w-auto sm:!px-7 sm:!py-4"
              >
                <span>Discover Our Products</span>
              </ActionButton>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Studio Strip with Subtle Scroll-Down Indicator */}
      <div className="relative z-10 border-t border-[#080808]/8 bg-[#F5F5F2]/80 pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-3 sm:gap-4 sm:px-8 sm:py-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#080808]/68">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#244B59]">
              Two Divisions
            </span>
            <span className="hidden sm:inline text-[#080808]/20">/</span>
            <span>AI Solutions</span>
            <span className="text-[#F16A24]">/</span>
            <span>SaaS Products</span>
          </div>

          <motion.button
            type="button"
            style={prefersReducedMotion ? undefined : { opacity: indicatorOpacity }}
            onClick={() => onNavigateSection('about')}
            className="group inline-flex min-h-[44px] items-center gap-2 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#244B59] transition-colors hover:text-[#F16A24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24]"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};
