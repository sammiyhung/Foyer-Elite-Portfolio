import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import type { ProcessPhase } from '../types/portfolio';

interface ProcessTimelineProps {
  heading: string;
  subheading: string;
  phases: ProcessPhase[];
}

export const ProcessTimeline: React.FC<ProcessTimelineProps> = ({
  heading,
  subheading,
  phases,
}) => {
  const [activePhaseId, setActivePhaseId] = useState<string>(phases[0]?.id ?? '');
  const activeIndex = Math.max(
    0,
    phases.findIndex((p) => p.id === activePhaseId)
  );
  const activePhase = phases[activeIndex] ?? phases[0];

  if (!phases.length || !activePhase) return null;

  const goPrev = () => {
    const prevIdx = (activeIndex - 1 + phases.length) % phases.length;
    setActivePhaseId(phases[prevIdx].id);
  };

  const goNext = () => {
    const nextIdx = (activeIndex + 1) % phases.length;
    setActivePhaseId(phases[nextIdx].id);
  };

  return (
    <section
      id="method"
      className="relative z-10 overflow-hidden py-14 sm:py-20 lg:py-24 text-white"
      style={{ backgroundColor: 'var(--pf-dark-surface)' }}
    >
      {/* Subtle dark-mode atmospheric color accent */}
      <div
        className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{
          background: `radial-gradient(circle, ${activePhase.accentColor} 0%, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-serif-display text-balance text-2xl sm:text-3xl lg:text-4xl font-medium tracking-wide text-white">
              {heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed tracking-[0.01em] text-slate-300">
              {subheading}
            </p>
          </div>
          <div className="font-mono-tabular text-xs text-slate-400">
            Standard Horizon · 12 Weeks
          </div>
        </div>

        {/* MOBILE COMPACT PHASE BAR (< lg): Placed directly above Spotlight so zero scrolling is needed */}
        <div className="mt-7 grid grid-cols-4 gap-2 lg:hidden" role="tablist" aria-label="Mandate phases">
          {phases.map((phase, idx) => {
            const isActive = phase.id === activePhase.id;
            return (
              <button
                key={phase.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActivePhaseId(phase.id)}
                className="flex min-h-[54px] cursor-pointer flex-col items-center justify-center rounded-xl border px-1.5 py-2 text-center transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                style={{
                  borderColor: isActive ? phase.accentColor : 'rgba(255,255,255,0.14)',
                  backgroundColor: isActive
                    ? `color-mix(in srgb, ${phase.accentColor} 18%, rgba(255,255,255,0.04))`
                    : 'rgba(255,255,255,0.03)',
                }}
              >
                <span
                  className="font-mono-tabular text-xs font-semibold"
                  style={{ color: isActive ? phase.accentColor : '#CBD5E1' }}
                >
                  0{idx + 1}
                </span>
                <span className="font-mono-tabular mt-0.5 text-[10px] text-slate-300 truncate max-w-full">
                  {phase.timeframe.replace('Weeks ', 'Wk ')}
                </span>
              </button>
            );
          })}
        </div>

        {/* DESKTOP 4-Phase Interactive Stepper Grid (lg+) */}
        <div className="mt-10 hidden lg:grid lg:grid-cols-4 lg:gap-3">
          {phases.map((phase) => {
            const isActive = phase.id === activePhase.id;
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => setActivePhaseId(phase.id)}
                className="group flex min-h-[124px] cursor-pointer flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                style={{
                  borderColor: isActive ? phase.accentColor : 'rgba(255,255,255,0.12)',
                  backgroundColor: isActive
                    ? `color-mix(in srgb, ${phase.accentColor} 14%, rgba(255,255,255,0.03))`
                    : 'rgba(255,255,255,0.02)',
                }}
              >
                <div className="flex w-full items-center justify-between gap-2 text-xs">
                  <span
                    className="font-mono-tabular font-semibold"
                    style={{ color: isActive ? phase.accentColor : '#CBD5E1' }}
                  >
                    {phase.phaseNumber}
                  </span>
                  <span className="font-mono-tabular text-slate-400">
                    {phase.timeframe}
                  </span>
                </div>
                <div className="mt-4 text-base font-semibold tracking-[0.01em] text-white">
                  {phase.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Phase Artifact Spotlight (Immediately visible below compact tabs on mobile!) */}
        <div
          className="mt-4 lg:mt-6 rounded-2xl border bg-white/[0.05] p-5 sm:p-8"
          style={{
            borderColor: `color-mix(in srgb, ${activePhase.accentColor} 45%, rgba(255,255,255,0.12))`,
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activePhase.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2.5 text-xs font-mono-tabular">
                  <span style={{ color: activePhase.accentColor }} className="font-semibold">
                    {activePhase.phaseNumber}
                  </span>
                  <span className="text-slate-500" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-300">{activePhase.timeframe}</span>
                </div>
                <h3 className="font-serif-display mt-2 text-xl sm:text-2xl font-medium tracking-wide text-white">
                  {activePhase.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed tracking-[0.01em] text-slate-300">
                  {activePhase.summary}
                </p>
              </div>

              <div className="rounded-xl border border-white/15 bg-black/30 p-5 lg:col-span-5">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  <FileText
                    className="h-4 w-4"
                    style={{ color: activePhase.accentColor }}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <span>Primary Executive Artifact</span>
                </div>
                <div className="mt-2 text-sm sm:text-base font-semibold text-white">
                  {activePhase.executiveArtifact}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {activePhase.deliverableHighlight}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Quick Previous / Next Phase Navigation inside card */}
          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              <span>Previous Phase</span>
            </button>

            <span className="font-mono-tabular text-[11px] text-slate-400">
              {activeIndex + 1} / {phases.length}
            </span>

            <button
              type="button"
              onClick={goNext}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <span>Next Phase</span>
              <ChevronRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
