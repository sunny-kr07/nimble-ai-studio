import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { APPROACH_STAGES } from '../data/approach';
import { ThreeOrbitalBackdrop } from './ThreeOrbitalBackdrop';
import { EditorialReveal, TextReveal } from './TextReveal';

export const ApproachSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const manualScrollYRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : false
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [userSelected, setUserSelected] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    setIsDesktop(mq.matches);
    const onChange = () => setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: isDesktop ? ['start start', 'end end'] : ['start 65%', 'end 35%'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const backdropY = useTransform(smoothScroll, [0, 1], [-18, 18]);

  const targetTrack = useMotionValue(0);
  const smoothTrack = useSpring(targetTrack, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const nodeProgress = (idx: number) =>
    APPROACH_STAGES.length > 1 ? idx / (APPROACH_STAGES.length - 1) : 1;

  // Map [0..0.75] continuously across the 4 timeline node centers [0, 1/3, 2/3, 1]
  // so each milestone fills dead-center as its stage activates, then holds cleanly over [0.75..1].
  const mapProgressToTrack = (p: number) => {
    const clamped = Math.max(0, Math.min(1, p));
    if (clamped >= 0.75) return 1;
    return clamped / 0.75;
  };

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (prefersReducedMotion) return;

    if (userSelected && manualScrollYRef.current !== null) {
      if (Math.abs(window.scrollY - manualScrollYRef.current) < 90) {
        return;
      }
      manualScrollYRef.current = null;
      setUserSelected(false);
    }

    const clamped = Math.max(0, Math.min(1, latest));
    targetTrack.set(mapProgressToTrack(clamped));
    const step = Math.min(
      APPROACH_STAGES.length - 1,
      Math.max(0, Math.floor(clamped * APPROACH_STAGES.length))
    );
    setActiveIndex((prev) => (prev === step ? prev : step));
  });

  // Sync manual track position cleanly when user clicks or prefers-reduced-motion is active
  useEffect(() => {
    if (userSelected || prefersReducedMotion) {
      targetTrack.set(nodeProgress(activeIndex));
    }
  }, [activeIndex, userSelected, prefersReducedMotion, targetTrack]);

  // Reset manual lock once the section exits view completely
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !userSelected) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0] && !entries[0].isIntersecting) {
          manualScrollYRef.current = null;
          setUserSelected(false);
        }
      },
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [userSelected]);

  const selectStage = (idx: number) => {
    manualScrollYRef.current = window.scrollY;
    setUserSelected(true);
    setActiveIndex(idx);
    targetTrack.set(nodeProgress(idx));
  };

  const currentStage = APPROACH_STAGES[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="approach"
      data-nav-theme="dark"
      className="relative scroll-mt-20 overflow-x-clip bg-[#080808] text-[#F5F5F2] lg:min-h-[260svh] lg:snap-start"
    >
      <div className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-20 pt-24 sm:pb-24 sm:pt-28 lg:sticky lg:top-0 lg:h-[100svh] lg:pb-12 lg:pt-24">
        {/* Selective Cinematic Three.js Revolving Rings Backdrop */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: backdropY }}
          className="pointer-events-none absolute inset-0"
        >
          <ThreeOrbitalBackdrop theme="dark" className="opacity-55" />
        </motion.div>

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <TextReveal
              as="h2"
              className="font-display text-[clamp(2.25rem,5.2vw,4.95rem)] font-bold leading-[1.03] tracking-[-0.04em] text-white"
              segments={[
                { text: 'Our', className: 'text-[#F5F5F2]/42' },
                { text: 'Approach', className: 'text-white' },
              ]}
            />
          </div>
          <EditorialReveal delay={0.14} className="max-w-xl">
            <p className="font-display text-[clamp(1.45rem,2.9vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.035em] text-white">
              Four stages built for{' '}
              <span className="text-[#F16A24]">durable</span>{' '}
              <span className="text-[#F5F5F2]/45">execution.</span>
            </p>
            <p className="mt-2.5 text-sm leading-[1.6] text-[#F5F5F2]/65">
              Map operations first, set review boundaries upfront, build cleanly, and iterate on real usage.
            </p>
          </EditorialReveal>
        </div>

        {/* Horizontal 4-Stage Sequential Process Timeline */}
        <div className="mt-8 sm:mt-10 lg:mt-11">
          {/* Connecting Timeline Track & Nodes */}
          <div className="relative mb-6 hidden items-center justify-between px-4 sm:flex">
            <div className="absolute inset-x-7 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden bg-white/12">
              <motion.div
                className="h-full w-full origin-left bg-gradient-to-r from-[#244B59] via-[#F16A24] to-[#F16A24]"
                style={{ scaleX: smoothTrack }}
              />
            </div>

            {APPROACH_STAGES.map((stage, idx) => {
              const isReached = idx <= activeIndex;
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => selectStage(idx)}
                  aria-label={`Jump to stage ${stage.step} ${stage.title}`}
                  className="relative z-10 flex items-center justify-center focus:outline-none"
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[10px] font-bold transition-all duration-300 ${
                      isCurrent
                        ? 'scale-110 border-[#F16A24] bg-[#F16A24] text-white'
                        : isReached
                        ? 'border-[#F16A24]/60 bg-[#244B59] text-white'
                        : 'border-white/20 bg-[#080808] text-white/45 hover:border-white/40'
                    }`}
                  >
                    {idx + 1}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tablist"
            aria-label="Engineering approach stages"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3"
          >
            {APPROACH_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => selectStage(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight') {
                      e.preventDefault();
                      selectStage((idx + 1) % APPROACH_STAGES.length);
                    } else if (e.key === 'ArrowLeft') {
                      e.preventDefault();
                      selectStage((idx - 1 + APPROACH_STAGES.length) % APPROACH_STAGES.length);
                    }
                  }}
                  className={`group rounded-2xl border p-3.5 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24] sm:p-5 ${
                    isActive
                      ? 'border-[#F16A24]/70 bg-[#244B59]/45'
                      : 'border-white/[0.06] bg-white/[0.03] hover:border-white/[0.12] hover:bg-white/[0.06]'
                  }`}
                >
                  <span
                    className={`block font-mono text-xs font-bold ${
                      isActive ? 'text-[#F16A24]' : 'text-[#F5F5F2]/45'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <div className="mt-2 font-display text-lg font-bold text-white sm:mt-2.5 sm:text-xl">
                    {stage.title}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-[#F5F5F2]/60">
                    {stage.subtitle}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Specification Panel */}
        <div className="mt-5 rounded-3xl border border-white/[0.06] bg-white/[0.035] p-5 backdrop-blur-xl sm:mt-6 sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStage.step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.26 }}
              className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              <div className="lg:col-span-7">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F16A24]">
                  Stage {currentStage.step} — {currentStage.title}
                </div>
                <h3 className="mt-2.5 font-display text-2xl font-bold tracking-[-0.03em] text-white sm:mt-3 sm:text-[2.45rem] sm:leading-[1.08]">
                  {currentStage.subtitle}
                </h3>
                <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-[#F5F5F2]/78 sm:text-base">
                  {currentStage.description}
                </p>

                <div className="mt-5 border-l-2 border-[#F16A24] pl-4 sm:mt-6">
                  <p className="text-xs leading-relaxed text-[#F5F5F2]/85 sm:text-sm">
                    <span className="font-semibold text-white">Guiding Principle: </span>
                    {currentStage.principle}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-white/[0.06] bg-[#080808]/80 p-5 sm:p-6">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F5F5F2]/55">
                    Stage Artifacts &amp; Outcomes
                  </div>
                  <ul className="mt-4 space-y-3">
                    {currentStage.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm text-[#F5F5F2]/90">
                        <Check className="h-4 w-4 shrink-0 text-[#F16A24]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-4 sm:mt-7 sm:pt-5">
            <Link
              to="/approach"
              className="inline-flex min-h-[44px] items-center gap-1.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F16A24] transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24]"
            >
              <span>Full Engineering Process</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  selectStage((activeIndex - 1 + APPROACH_STAGES.length) % APPROACH_STAGES.length)
                }
                aria-label="Previous approach stage"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.04] text-white transition-colors hover:border-[#F16A24] hover:text-[#F16A24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24] sm:h-9 sm:w-9"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[54px] text-center font-mono text-[11px] text-[#F5F5F2]/65">
                0{activeIndex + 1} / 0{APPROACH_STAGES.length}
              </span>
              <button
                type="button"
                onClick={() => selectStage((activeIndex + 1) % APPROACH_STAGES.length)}
                aria-label="Next approach stage"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.04] text-white transition-colors hover:border-[#F16A24] hover:text-[#F16A24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24] sm:h-9 sm:w-9"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};
