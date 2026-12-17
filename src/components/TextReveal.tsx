import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export interface TextSegment {
  text: string;
  className?: string;
}

const PREMIUM_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface TextRevealProps {
  children?: string;
  segments?: TextSegment[];
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
  variant?: 'slide' | 'blur' | 'editorial';
}

/**
 * Editorial typographic reveal with optical blur-to-focus settling and native font kerning.
 * Uses GPU-composited transform, opacity, and soft blur without harsh rectangular word clipping.
 */
export const TextReveal: React.FC<TextRevealProps> = ({
  children = '',
  segments,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  stagger = 0.065,
  immediate = false,
  variant = 'editorial',
}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(containerRef, { once: true, amount: 0.12 });
  const shouldReveal = immediate || isInView;

  const renderStaticContent = () =>
    segments
      ? segments.map((seg, i) => (
          <React.Fragment key={`${seg.text}-${i}`}>
            {i > 0 && ' '}
            <span className={seg.className}>{seg.text}</span>
          </React.Fragment>
        ))
      : children;

  if (prefersReducedMotion) {
    return <Tag className={className}>{renderStaticContent()}</Tag>;
  }

  // Unified optical settle without fuzzy filter blur lag
  if (variant === 'blur' || !segments || segments.length <= 1) {
    const MotionTag = motion[Tag];
    return (
      <MotionTag
        ref={containerRef as React.Ref<HTMLHeadingElement>}
        initial={{ opacity: 0, y: 16 }}
        animate={shouldReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.62, delay, ease: PREMIUM_EASE }}
        className={`${className} will-change-[transform,opacity]`}
      >
        {renderStaticContent()}
      </MotionTag>
    );
  }

  // Phrase-level editorial stagger: preserves natural font kerning inside each phrase
  return (
    <Tag ref={containerRef as React.Ref<HTMLHeadingElement>} className={className}>
      {segments.map((seg, idx) => (
        <React.Fragment key={`${seg.text}-${idx}`}>
          {idx > 0 && ' '}
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={shouldReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{
              duration: 0.6,
              delay: delay + idx * stagger,
              ease: PREMIUM_EASE,
            }}
            className={`inline-block will-change-[transform,opacity] ${seg.className ?? ''}`}
          >
            {seg.text}
          </motion.span>
        </React.Fragment>
      ))}
    </Tag>
  );
};

interface EditorialRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
}

/**
 * Coordinated display subheading & body block reveal synchronized to TextReveal.
 */
export const EditorialReveal: React.FC<EditorialRevealProps> = ({
  children,
  className = '',
  delay = 0.08,
  y = 14,
  immediate = false,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const shouldReveal = immediate || isInView;

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={shouldReveal ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.58, delay, ease: PREMIUM_EASE }}
      className={`${className} will-change-[transform,opacity]`}
    >
      {children}
    </motion.div>
  );
};
