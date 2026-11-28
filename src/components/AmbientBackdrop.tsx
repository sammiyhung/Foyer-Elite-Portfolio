import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const AmbientBackdrop: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Colorful top scroll-progress gradient hairline */}
      <motion.div
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2.5px] origin-left"
        style={{
          scaleX,
          background:
            'linear-gradient(90deg, var(--pf-accent) 0%, var(--pf-accent-secondary) 55%, var(--pf-accent-warm) 100%)',
        }}
        aria-hidden="true"
      />

      {/* GPU-composited architectural coordinate grid and multi-tone atmospheric light fields */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="architectural-grid absolute inset-0 opacity-75" />

        <div
          className="animate-pf-float absolute -top-36 right-[-8%] h-[520px] w-[520px] rounded-full opacity-[0.12] blur-3xl"
          style={{
            background:
              'radial-gradient(circle at center, var(--pf-accent) 0%, transparent 70%)',
          }}
        />
        <div
          className="animate-pf-float absolute top-[35%] -left-40 h-[460px] w-[460px] rounded-full opacity-[0.10] blur-3xl"
          style={{
            animationDelay: '-6s',
            background:
              'radial-gradient(circle at center, var(--pf-accent-secondary) 0%, transparent 72%)',
          }}
        />
        <div
          className="animate-pf-float absolute right-[10%] bottom-[12%] h-[420px] w-[420px] rounded-full opacity-[0.08] blur-3xl"
          style={{
            animationDelay: '-11s',
            background:
              'radial-gradient(circle at center, var(--pf-accent-warm) 0%, transparent 72%)',
          }}
        />
      </div>
    </>
  );
};
