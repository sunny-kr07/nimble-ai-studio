import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { EditorialReveal, TextReveal } from './TextReveal';
import { NimbleContinuumVideo } from './NimbleContinuumVideo';

const PILLARS = [
  {
    number: '01',
    title: 'Intelligence at the core',
    description:
      'Models handle synthesis and triage; application code owns math, permissions, and sign-off.',
  },
  {
    number: '02',
    title: 'Execution over novelty',
    description:
      'Clean interfaces and daily operational reliability instead of fragile demos.',
  },
  {
    number: '03',
    title: 'Scalable architecture',
    description:
      'Multi-model routing and isolated schemas built to grow without rewrites.',
  },
  {
    number: '04',
    title: 'Grounded in real friction',
    description:
      'Every build targets missed follow-ups, duplicate sheets, and slow approvals.',
  },
];

export const WhyNimbleSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.001,
  });

  const floatY = useTransform(smoothProgress, [0, 1], [14, -14]);
  const floatRotate = useTransform(smoothProgress, [0, 1], [-1.8, 1.8]);
  const gridY = useTransform(smoothProgress, [0, 1], [16, -12]);

  return (
    <section
      ref={sectionRef}
      id="why-nimble"
      className="relative flex min-h-[100svh] scroll-mt-20 flex-col justify-center overflow-hidden bg-[#F5F5F2] py-20 sm:py-28 lg:snap-start"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Bold Typography + Polished 3D Ribbon Sculpture Card */}
          <div className="lg:col-span-5">
            <TextReveal
              as="h2"
              className="font-display text-[clamp(2.25rem,5vw,4.75rem)] font-bold leading-[1.03] tracking-[-0.04em] text-[#080808]"
              segments={[
                { text: 'Why', className: 'text-[#244B59]' },
                { text: 'Nimble', className: 'text-[#080808]' },
              ]}
            />

            <EditorialReveal delay={0.12}>
              <p className="mt-4 max-w-[28ch] font-display text-[clamp(1.45rem,2.85vw,2.65rem)] font-bold leading-[1.08] tracking-[-0.035em] text-[#080808] sm:mt-5">
                Built on clarity,{' '}
                <span className="text-[#080808]/42">discipline,</span>{' '}
                <span className="text-[#F16A24]">and control.</span>
              </p>

              <p className="mt-4 max-w-[34ch] text-sm leading-[1.65] text-[#080808]/68 sm:text-base">
                Core principles behind every client build and SaaS product.
              </p>
            </EditorialReveal>

            {/* Seamless Mini Continuum Video Sculpture Blended Into #F5F5F2 with Subtle Scroll Float & Ground Shadow */}
            <div className="relative mx-auto mt-6 aspect-video w-full max-w-[390px] sm:mx-0 sm:mt-7 sm:max-w-[420px]">
              {/* Subtle Grounding Studio Shadow Below Sculpture */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-[8.5%] flex justify-center"
              >
                <div className="relative h-6 w-[52%]">
                  <div
                    className="absolute inset-0 rounded-full blur-lg"
                    style={{
                      background:
                        'radial-gradient(ellipse at center, rgba(36, 75, 89, 0.16) 0%, rgba(8, 8, 8, 0.09) 48%, transparent 78%)',
                    }}
                  />
                  <div
                    className="absolute left-1/2 top-[15%] h-3 w-[54%] -translate-x-1/2 rounded-full blur-sm"
                    style={{
                      background:
                        'radial-gradient(ellipse at center, rgba(8, 8, 8, 0.2) 0%, rgba(8, 8, 8, 0.06) 55%, transparent 80%)',
                    }}
                  />
                </div>
              </div>

              <div className="relative h-full w-full" style={{ mixBlendMode: 'multiply' }}>
                <motion.div
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { y: floatY, rotate: floatRotate }
                  }
                  className="h-full w-full"
                >
                  <NimbleContinuumVideo
                    mode="card"
                    src="/assets/minivis.mp4"
                    className="h-full w-full"
                  />
                </motion.div>
              </div>
            </div>
          </div>

          {/* Right Framed 2x2 Philosophy Grid with Smooth Stagger & Scroll Depth */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: gridY }}
            className="grid overflow-hidden rounded-[2rem] border border-[#080808]/[0.08] bg-white shadow-[0_20px_50px_-20px_rgba(8,8,8,0.1)] md:grid-cols-2 lg:col-span-7 will-change-transform"
          >
            {PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 20, scale: 0.96 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{
                  duration: 0.54,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: 'center bottom' }}
                className={`group flex flex-col justify-between p-7 transition-colors hover:bg-[#F5F5F2]/60 sm:p-9 ${
                  idx < 2 ? 'border-b border-[#080808]/10' : ''
                } ${idx % 2 === 0 ? 'md:border-r md:border-[#080808]/10' : ''} ${
                  idx === 2 ? 'border-b border-[#080808]/10 md:border-b-0' : ''
                }`}
              >
                <div>
                  <span className="font-display text-3xl font-extrabold tracking-tight text-[#244B59]/24 transition-colors group-hover:text-[#F16A24] sm:text-4xl">
                    {pillar.number}
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.03em] text-[#080808] sm:text-[1.7rem]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#080808]/72">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
