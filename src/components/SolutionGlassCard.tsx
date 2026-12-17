import React from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  MotionStyle,
  MotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { SolutionCapability } from '../data/solutions';

const SOLUTION_CARD_META: Record<
  string,
  { tag: string; codeLeft: string; codeRight: string }
> = {
  'workflow-automation': { tag: 'Automation', codeLeft: '01', codeRight: 'OPS' },
  'ai-agents': { tag: 'Intelligent Agents', codeLeft: '02', codeRight: 'AI' },
  'custom-software': { tag: 'Custom Software', codeLeft: '03', codeRight: 'STACK' },
  'integrations-consulting': { tag: 'Advisory', codeLeft: '04', codeRight: 'BUILD' },
};

interface CardBodyProps {
  capability: SolutionCapability;
  index: number;
  isFocused: boolean;
  isCompact: boolean;
  stackStyle?: MotionStyle;
}

const SolutionGlassCardBody: React.FC<CardBodyProps> = ({
  capability,
  index,
  isFocused,
  isCompact,
  stackStyle,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const meta = SOLUTION_CARD_META[capability.id] ?? {
    tag: capability.tag.split('/')[1]?.trim() || 'Practice',
    codeLeft: `0${index + 1}`,
    codeRight: 'CORE',
  };

  const useReveal = !prefersReducedMotion && !stackStyle;

  return (
    <motion.article
      initial={useReveal ? { opacity: 0, y: 20 } : false}
      whileInView={useReveal ? { opacity: 1, y: 0 } : undefined}
      viewport={useReveal ? { once: true, amount: 0.14 } : undefined}
      transition={{ duration: 0.48, delay: isCompact ? index * 0.08 : 0, ease: [0.22, 1, 0.36, 1] }}
      style={{
        ...stackStyle,
        background: isFocused
          ? 'linear-gradient(155deg, rgba(24, 42, 52, 0.94) 0%, rgba(10, 16, 20, 0.98) 100%)'
          : 'linear-gradient(155deg, rgba(16, 28, 35, 0.92) 0%, rgba(8, 12, 15, 0.96) 100%)',
        boxShadow: isFocused
          ? 'inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 28px 64px -18px rgba(8, 8, 8, 0.5)'
          : 'inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 16px 40px -14px rgba(8, 8, 8, 0.34)',
      }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] border p-2.5 text-[#F5F5F2] backdrop-blur-xl transition-[border-color,box-shadow] duration-300 will-change-transform sm:rounded-[1.75rem] ${
        index === 0 && !isCompact ? '!mt-0' : ''
      } ${
        isCompact ? 'h-full sm:p-2.5' : 'sm:p-3 lg:sticky'
      } ${isFocused ? 'border-white/[0.08]' : 'border-white/[0.05] hover:border-white/[0.12]'}`}
    >
      {/* Top Editorial Copy Zone */}
      <div
        className={`flex flex-1 flex-col justify-between ${
          isCompact ? 'px-4 pb-4 pt-4' : 'px-4 pb-4 pt-4 sm:px-7 sm:pb-7 sm:pt-6'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F16A24]">
              {meta.codeLeft} — {meta.tag}
            </span>

            <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#F5F5F2]/45">
              {meta.codeRight}
            </span>
          </div>

          <h3
            className={`mt-4 font-display font-bold tracking-[-0.035em] text-white ${
              isCompact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-[2.2rem] sm:leading-[1.06]'
            }`}
          >
            {capability.title}
          </h3>

          <p
            className={`mt-3 leading-[1.6] text-[#F5F5F2]/70 ${
              isCompact ? 'min-h-[3.2rem] text-xs sm:text-sm' : 'max-w-[50ch] text-sm sm:text-[15px]'
            }`}
          >
            {capability.description}
          </p>
        </div>

        {/* Clean 3-Column Spec Strip */}
        <div
          className={`border-t border-white/[0.06] ${
            isCompact ? 'mt-5 pt-4' : 'mt-6 pt-5'
          }`}
        >
          <div
            className={
              isCompact ? 'grid grid-cols-2 gap-3' : 'grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4'
            }
          >
            <div className={isCompact ? 'min-w-0' : 'col-span-2 min-w-0 sm:col-span-1'}>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#F5F5F2]/45">
                Core Engine
              </div>
              <div className="mt-1 font-display text-xs font-semibold leading-snug text-white">
                {capability.architectureStack[0]}
              </div>
            </div>
            {!isCompact && (
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#F5F5F2]/45">
                  Runtime
                </div>
                <div className="mt-1 font-display text-xs font-semibold leading-snug text-white">
                  {capability.architectureStack[1] || 'API Layer'}
                </div>
              </div>
            )}
            <div className="min-w-0">
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#F5F5F2]/45">
                Control
              </div>
              <div className="mt-1 font-display text-xs font-semibold text-[#F16A24]">
                Human Gate
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Recessed Outcome Module with Single Clear Action */}
      <div
        className={`relative overflow-hidden rounded-[1.15rem] border border-white/[0.06] bg-white/[0.035] text-white sm:rounded-[1.25rem] ${
          isCompact ? 'p-4' : 'p-4 sm:p-6'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5F5F2]/55">
            {capability.outcomes[0]}
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-white/75">
            <ShieldCheck className="h-3.5 w-3.5 text-[#F16A24]" />
            <span>Governed</span>
          </span>
        </div>

        <div
          className={`mt-3.5 flex gap-3.5 sm:mt-4 sm:gap-4 ${
            isCompact
              ? 'flex-col items-stretch'
              : 'flex-col items-stretch sm:flex-row sm:items-end sm:justify-between'
          }`}
        >
          <div className="min-w-0 flex-1">
            <div className="font-mono text-[10px] uppercase tracking-wider text-white/45">
              Verified Output
            </div>
            <div
              className={`mt-1 font-medium leading-snug text-white ${
                isCompact ? 'min-h-[2.5rem] text-xs' : 'text-xs sm:text-sm'
              }`}
            >
              {capability.traceOutput}
            </div>
          </div>

          <Link
            to={`/solutions/${capability.slug}`}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-between gap-2.5 rounded-full bg-white py-2 pl-4 pr-2 text-xs font-semibold text-[#080808] transition-colors duration-200 hover:bg-[#F16A24] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24] sm:min-h-0 sm:py-1.5 sm:pr-1.5"
          >
            <span>View Specification</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#080808] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-6 sm:w-6">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

interface StackedCardProps {
  capability: SolutionCapability;
  index: number;
  total: number;
  isFocused: boolean;
  scrollYProgress: MotionValue<number>;
}

const StackedSolutionGlassCard: React.FC<StackedCardProps> = ({
  capability,
  index,
  total,
  isFocused,
  scrollYProgress,
}) => {
  const stackStart = Math.min(0.85, (index + 0.15) / total);
  const stackEnd = Math.min(1, stackStart + 0.45);
  const targetScale = 1 - (total - 1 - index) * 0.032;
  const targetOpacity = index === total - 1 ? 1 : 0.9;

  const scale = useTransform(scrollYProgress, [stackStart, stackEnd], [1, targetScale]);
  const opacity = useTransform(scrollYProgress, [stackStart, stackEnd], [1, targetOpacity]);

  return (
    <SolutionGlassCardBody
      capability={capability}
      index={index}
      isFocused={isFocused}
      isCompact={false}
      stackStyle={{
        top: `${112 + index * 18}px`,
        zIndex: 10 + index,
        scale,
        opacity,
        transformOrigin: 'top center',
      }}
    />
  );
};

interface SolutionGlassCardProps {
  capability: SolutionCapability;
  index: number;
  total?: number;
  isFocused?: boolean;
  scrollYProgress?: MotionValue<number>;
  enableStack?: boolean;
  variant?: 'stack' | 'compact';
}

export const SolutionGlassCard: React.FC<SolutionGlassCardProps> = ({
  capability,
  index,
  total = 4,
  isFocused = false,
  scrollYProgress,
  enableStack = false,
  variant = 'stack',
}) => {
  if (variant === 'stack' && enableStack && scrollYProgress) {
    return (
      <StackedSolutionGlassCard
        capability={capability}
        index={index}
        total={total}
        isFocused={isFocused}
        scrollYProgress={scrollYProgress}
      />
    );
  }

  return (
    <SolutionGlassCardBody
      capability={capability}
      index={index}
      isFocused={isFocused}
      isCompact={variant === 'compact'}
    />
  );
};
