import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface NimbleContinuumVideoProps {
  mode?: 'fullbleed' | 'contained' | 'card';
  className?: string;
  src?: string;
  poster?: string;
}

export const NimbleContinuumVideo: React.FC<NimbleContinuumVideoProps> = ({
  mode = 'contained',
  className = '',
  src = '/assets/minivis.mp4',
  poster,
}) => {
  const resolvedPoster = poster || undefined;
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 105, damping: 22, mass: 0.55 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    // @ts-expect-error Network Information API is optional
    const saveData = Boolean(navigator.connection?.saveData);
    setReducedMotion(mq.matches || saveData);

    const onChange = () => setReducedMotion(mq.matches || saveData);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Pause video automatically when scrolled out of viewport
  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container || reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        if (visible) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [reducedMotion]);

  // Smooth spring cursor-following planar translation toward pointer without Safari 3D subpixel blur
  useEffect(() => {
    if (reducedMotion) return;
    const rangeX = mode === 'fullbleed' ? 32 : mode === 'card' ? 10 : 18;
    const rangeY = mode === 'fullbleed' ? 22 : mode === 'card' ? 8 : 14;

    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      rawX.set(nx * rangeX);
      rawY.set(ny * rangeY);
    };

    const onPointerLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [reducedMotion, mode, rawX, rawY]);

  const isCenteredCard = mode === 'card';

  const videoFilterStyle: React.CSSProperties = {
    filter: isCenteredCard
      ? 'brightness(1.14) contrast(1.2) saturate(1.06)'
      : 'brightness(1.13) contrast(1.14) saturate(1.06)',
  };

  const centeredCardMask =
    'radial-gradient(ellipse 45% 47% at 50% 52%, #000 70%, rgba(0,0,0,0.72) 85%, transparent 97%)';

  if (reducedMotion) {
    return (
      <div
        className={`relative flex items-center ${
          mode === 'fullbleed' ? 'justify-end pr-[4%]' : 'justify-center'
        } ${mode === 'card' ? 'h-full w-full' : ''} ${className}`}
        style={mode === 'card' ? undefined : { mixBlendMode: 'multiply' }}
      >
        {resolvedPoster ? (
          <img
            src={resolvedPoster}
            alt="Nimble Continuum 3D Sculpture"
            style={videoFilterStyle}
            className={
              mode === 'card'
                ? 'max-h-[210px] w-auto object-contain'
                : 'h-auto w-full max-w-[520px] object-contain'
            }
          />
        ) : (
          <video
            src={src}
            muted
            playsInline
            controls={false}
            disablePictureInPicture
            disableRemotePlayback
            controlsList="nodownload noplaybackrate nofullscreen"
            tabIndex={-1}
            aria-hidden="true"
            preload="metadata"
            style={
              isCenteredCard
                ? {
                    ...videoFilterStyle,
                    WebkitMaskImage: centeredCardMask,
                    maskImage: centeredCardMask,
                  }
                : videoFilterStyle
            }
            className={`pointer-events-none select-none ${
              isCenteredCard
                ? 'h-full w-full object-contain'
                : 'h-auto w-full max-w-[520px] object-contain'
            }`}
          />
        )}
      </div>
    );
  }

  const maskGradient =
    mode === 'fullbleed'
      ? 'radial-gradient(ellipse 76% 78% at 69% 46%, #000 58%, rgba(0,0,0,0.68) 78%, transparent 94%)'
      : mode === 'card'
        ? undefined
        : 'radial-gradient(ellipse 74% 76% at 50% 48%, #000 55%, rgba(0,0,0,0.65) 76%, transparent 94%)';

  const videoInlineStyle: React.CSSProperties = isCenteredCard
    ? {
        ...videoFilterStyle,
        WebkitMaskImage: centeredCardMask,
        maskImage: centeredCardMask,
      }
    : videoFilterStyle;

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full ${isCenteredCard ? '' : 'overflow-hidden'} ${className}`}
      style={{
        ...(isCenteredCard ? {} : { mixBlendMode: 'multiply' }),
        ...(maskGradient
          ? {
              WebkitMaskImage: maskGradient,
              maskImage: maskGradient,
            }
          : {}),
      }}
    >
      <motion.div
        className="relative h-full w-full"
        style={{
          x,
          y,
        }}
      >
        <video
          ref={videoRef}
          src={src}
          poster={resolvedPoster}
          autoPlay
          loop
          muted
          playsInline
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          controlsList="nodownload noplaybackrate nofullscreen"
          tabIndex={-1}
          aria-hidden="true"
          preload="auto"
          style={videoInlineStyle}
          className={`pointer-events-none select-none ${
            mode === 'fullbleed'
              ? 'h-full w-full object-cover object-[83%_48%]'
              : isCenteredCard
                ? 'h-full w-full object-contain'
                : 'h-full w-full object-cover object-[72%_50%]'
          }`}
        />
      </motion.div>
    </div>
  );
};
