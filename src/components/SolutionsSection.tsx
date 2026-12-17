import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SOLUTION_CAPABILITIES } from '../data/solutions';
import { ActionButton } from './ActionButton';
import { EditorialReveal, TextReveal } from './TextReveal';
import { SolutionGlassCard } from './SolutionGlassCard';
import { scrollToSectionId } from '../utils/scroll';

interface SolutionsSectionProps {
  onNavigateSection: (id: string) => void;
  hideExploreAllLink?: boolean;
}

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({
  onNavigateSection,
  hideExploreAllLink = false,
}) => {
  const stackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    setIsDesktop(mq.matches);
    const onChange = () => setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start 20%', 'end 88%'],
  });

  const smoothStackProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const slots = SOLUTION_CAPABILITIES.map((c) =>
      document.getElementById(`solution-slot-${c.id}`)
    ).filter(Boolean) as HTMLElement[];

    if (!slots.length) return;

    let rafId: number | null = null;

    const onScrollFocus = () => {
      const targetLine = window.innerHeight * 0.36;
      let activeIdx = 0;
      slots.forEach((slot, idx) => {
        if (slot.getBoundingClientRect().top <= targetLine) {
          activeIdx = idx;
        }
      });
      setFocusedIndex((prev) => (prev === activeIdx ? prev : activeIdx));
    };

    const scheduleFocus = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        onScrollFocus();
      });
    };

    onScrollFocus();
    window.addEventListener('scroll', scheduleFocus, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleFocus);
    };
  }, []);

  const jumpToCard = (id: string) => {
    scrollToSectionId(`solution-slot-${id}`);
  };

  const enableStack = isDesktop && !prefersReducedMotion;
  const indexProgress = (focusedIndex + 1) / SOLUTION_CAPABILITIES.length;

  return (
    <section
      id="solutions"
      className="relative scroll-mt-20 border-t border-[#080808]/8 bg-[#F5F5F2] py-20 sm:py-28 lg:py-32 lg:snap-start"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Storytelling Heading Column */}
          <div className="lg:sticky lg:top-28 lg:col-span-5 [transform:translate3d(0,0,0)]">
            <TextReveal
              as="h2"
              className="font-display text-[clamp(2.25rem,5vw,4.75rem)] font-bold leading-[1.04] tracking-[-0.04em] text-[#080808]"
              segments={[
                { text: 'AI', className: 'text-[#F16A24]' },
                { text: 'Solutions', className: 'text-[#080808]' },
              ]}
            />

            <EditorialReveal delay={0.12}>
              <p className="mt-4 max-w-[28ch] font-display text-[clamp(1.45rem,2.85vw,2.65rem)] font-bold leading-[1.1] tracking-[-0.035em] text-[#080808] sm:mt-5">
                Practical AI systems{' '}
                <span className="text-[#080808]/42">built around</span>{' '}
                <span className="text-[#244B59]">real work.</span>
              </p>

              <p className="mt-4 max-w-[38ch] text-sm leading-[1.65] text-[#080808]/68 sm:text-base">
                Clear business rules and human review before any critical action ships.
              </p>
            </EditorialReveal>

            {/* Sticky Scroll Progress Index */}
            <div className="relative mt-8 hidden space-y-2 border-l border-[#080808]/12 pl-4 lg:block">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-[1px] w-[2px] overflow-hidden"
              >
                <motion.div
                  animate={{ scaleY: indexProgress }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'top' }}
                  className="h-full w-full bg-[#F16A24]"
                />
              </div>
              {SOLUTION_CAPABILITIES.map((cap, idx) => {
                const active = idx === focusedIndex;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => jumpToCard(cap.id)}
                    className={`flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24] ${
                      active ? 'text-[#080808]' : 'text-[#080808]/55 hover:text-[#244B59]'
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] font-bold ${
                        active ? 'text-[#F16A24]' : 'text-[#080808]/40'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span>{cap.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ActionButton variant="dark" onClick={() => onNavigateSection('contact')}>
                <span>Discuss a Custom Solution</span>
                <ArrowRight className="h-4 w-4" />
              </ActionButton>
              {!hideExploreAllLink && (
                <Link
                  to="/solutions"
                  className="inline-flex min-h-[44px] items-center py-2 text-sm font-semibold text-[#244B59] transition-colors hover:text-[#F16A24]"
                >
                  Explore All Solutions →
                </Link>
              )}
            </div>
          </div>

          {/* Right Sticky Stacking Architectural Service Cards */}
          <div ref={stackRef} className="relative space-y-5 sm:space-y-6 lg:col-span-7 lg:space-y-14 lg:pb-12">
            {SOLUTION_CAPABILITIES.map((cap, idx) => (
              <React.Fragment key={cap.id}>
                <div
                  id={`solution-slot-${cap.id}`}
                  aria-hidden="true"
                  className="!mt-0 h-0 scroll-mt-28"
                />
                <SolutionGlassCard
                  capability={cap}
                  index={idx}
                  total={SOLUTION_CAPABILITIES.length}
                  isFocused={idx === focusedIndex}
                  scrollYProgress={smoothStackProgress}
                  enableStack={enableStack}
                />
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
