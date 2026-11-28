import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from 'motion/react';
import { ArrowDownRight, Calendar, SlidersHorizontal } from 'lucide-react';
import type { PortfolioConfig } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  config: PortfolioConfig;
  onBookBriefing: () => void;
  onOpenCustomizer: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  config,
  onBookBriefing,
  onOpenCustomizer,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [dossierTab, setDossierTab] = useState<'availability' | 'mix'>('availability');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, 26]
  );
  const floatingCardY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, -18]
  );

  const { hero, identity, metrics } = config;

  const getMetricColor = (tone?: 'primary' | 'secondary' | 'warm') => {
    if (tone === 'secondary') return 'var(--pf-accent-secondary)';
    if (tone === 'warm') return 'var(--pf-accent-warm)';
    return 'var(--pf-accent)';
  };

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative z-10 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Architectural Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-7 lg:py-2">
            <div>
              {/* Unboxed location & practice context */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-sm font-semibold tracking-wide"
                style={{ color: 'var(--pf-accent-secondary)' }}
              >
                {hero.eyebrowLocation}
              </motion.p>

              {/* Editorial Display Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif-display text-balance mt-4 font-medium tracking-tight text-[var(--pf-ink)]"
                style={{
                  fontSize: 'clamp(2.1rem, 4.1vw, 3.65rem)',
                  lineHeight: 1.08,
                }}
              >
                {hero.headline}
              </motion.h1>

              {/* Role & Principal Attribution */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-[var(--pf-ink)]"
              >
                <span>{identity.fullName}</span>
                <span className="text-[var(--pf-ink-muted)]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[var(--pf-ink-muted)]">{identity.role}</span>
              </motion.div>

              {/* Value Proposition Copy */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 max-w-xl text-base leading-relaxed text-[var(--pf-ink-muted)] sm:text-[17px]"
              >
                {hero.leadCopy}
              </motion.p>

              {/* Primary CTA & Secondary Anchor */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
              >
                <button
                  type="button"
                  onClick={onBookBriefing}
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl px-5 sm:px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pf-accent)]"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--pf-accent) 0%, var(--pf-accent-hover) 100%)',
                  }}
                >
                  <Calendar className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  <span>{hero.primaryCtaLabel}</span>
                </button>

                <a
                  href="#impact"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border px-4 sm:px-5 py-3 text-sm font-medium text-[var(--pf-ink)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[var(--pf-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pf-accent)]"
                  style={{ borderColor: 'var(--pf-border)' }}
                >
                  <span>{hero.secondaryCtaLabel}</span>
                  <ArrowDownRight className="h-4 w-4 text-[var(--pf-ink-muted)]" strokeWidth={1.75} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenCustomizer}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-medium text-[var(--pf-ink-muted)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[var(--pf-recessed)] hover:text-[var(--pf-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pf-accent)]"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                  <span>Customize Template</span>
                </button>
              </motion.div>
            </div>

            {/* Quiet Credentials Line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 border-t pt-5 text-xs sm:text-sm text-[var(--pf-ink-muted)]"
              style={{ borderColor: 'var(--pf-border)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span>{identity.credentialsNote}</span>
                <span
                  className="font-mono-tabular text-xs font-medium"
                  style={{ color: 'var(--pf-accent)' }}
                >
                  {identity.nextWindowLabel}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Layered Architectural Portrait & Interactive Mandate Dossier */}
          <div className="relative min-w-0 lg:col-span-5">
            <div className="relative flex h-full flex-col justify-between gap-4 sm:block sm:min-h-[480px] lg:min-h-[540px]">
              {/* Subtle Colorful Offset Backing Layer */}
              <div
                className="pointer-events-none hidden sm:block sm:absolute sm:top-4 sm:right-0 sm:bottom-0 sm:left-4 rounded-2xl border"
                style={{
                  borderColor: 'var(--pf-border)',
                  background:
                    'linear-gradient(145deg, color-mix(in srgb, var(--pf-accent) 10%, var(--pf-recessed)), color-mix(in srgb, var(--pf-accent-secondary) 10%, var(--pf-recessed)))',
                }}
                aria-hidden="true"
              />

              {/* Portrait Container */}
              <motion.div
                style={{ y: portraitY }}
                className="relative overflow-hidden rounded-2xl border shadow-sm sm:mr-3 sm:mb-3 sm:h-[calc(100%-12px)]"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <ResilientImage
                  src={identity.portraitUrl}
                  alt={identity.portraitAlt}
                  fallbackTitle={identity.fullName}
                  priority
                  className="aspect-[4/5] w-full sm:aspect-auto sm:h-full sm:min-h-[470px] lg:min-h-[530px]"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                  aria-hidden="true"
                />
                <div className="pointer-events-none absolute right-4 bottom-3.5 left-4 flex items-center justify-between text-xs text-white/95 sm:hidden">
                  <span className="font-medium">{identity.location}</span>
                  <span className="font-mono-tabular">{identity.dossierReference}</span>
                </div>
              </motion.div>

              {/* Interactive Layered Mandate Dossier Card (Visible on Mobile inline & Desktop floating) */}
              <motion.div
                style={{
                  y: floatingCardY,
                  backgroundColor: 'var(--pf-surface)',
                  borderColor: 'var(--pf-border)',
                }}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-2xl border p-4 sm:p-5 shadow-lg shadow-black/[0.05] sm:absolute sm:-bottom-5 sm:-left-6 sm:w-[318px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-1 rounded-lg bg-[var(--pf-recessed)] p-0.5">
                    <button
                      type="button"
                      onClick={() => setDossierTab('availability')}
                      className={`min-h-[30px] cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                        dossierTab === 'availability'
                          ? 'bg-white text-[var(--pf-ink)] shadow-xs'
                          : 'text-[var(--pf-ink-muted)] hover:text-[var(--pf-ink)]'
                      }`}
                    >
                      Availability
                    </button>
                    <button
                      type="button"
                      onClick={() => setDossierTab('mix')}
                      className={`min-h-[30px] cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                        dossierTab === 'mix'
                          ? 'bg-white text-[var(--pf-ink)] shadow-xs'
                          : 'text-[var(--pf-ink-muted)] hover:text-[var(--pf-ink)]'
                      }`}
                    >
                      Sector Mix
                    </button>
                  </div>
                  <span className="font-mono-tabular text-[11px] text-[var(--pf-ink-muted)]">
                    {identity.dossierReference}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  {dossierTab === 'availability' ? (
                    <motion.div
                      key="availability"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="mt-3"
                    >
                      <div className="text-xs font-semibold text-[var(--pf-ink)]">
                        {identity.dossierTitle}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--pf-ink-muted)]">
                        {identity.dossierSubtitle}
                      </p>

                      <div
                        className="mt-3 grid grid-cols-3 gap-2 border-t pt-3"
                        style={{ borderColor: 'var(--pf-border)' }}
                      >
                        {hero.dossierHighlights.map((item) => (
                          <div key={item.label}>
                            <div className="text-[10px] text-[var(--pf-ink-muted)] truncate">
                              {item.label}
                            </div>
                            <div className="font-mono-tabular mt-0.5 text-xs font-semibold text-[var(--pf-ink)] truncate">
                              {item.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="mix"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="mt-3 space-y-2.5"
                    >
                      <div className="text-xs font-semibold text-[var(--pf-ink)]">
                        2024–2026 Mandate Allocation
                      </div>
                      {[
                        { label: 'Industrial & Robotics', pct: '45%', color: 'var(--pf-accent)' },
                        { label: 'Clean Energy & Grid', pct: '30%', color: 'var(--pf-accent-secondary)' },
                        { label: 'B2B FinTech / PE', pct: '25%', color: 'var(--pf-accent-warm)' },
                      ].map((row) => (
                        <div key={row.label}>
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-[var(--pf-ink-muted)]">{row.label}</span>
                            <span className="font-mono-tabular font-semibold text-[var(--pf-ink)]">
                              {row.pct}
                            </span>
                          </div>
                          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[var(--pf-recessed)]">
                            <div
                              className="h-full rounded-full"
                              style={{ width: row.pct, backgroundColor: row.color }}
                            />
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Colorful Quantitative Proof Strip Below Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 sm:mt-16 overflow-hidden rounded-2xl border shadow-xs"
          style={{
            backgroundColor: 'var(--pf-surface)',
            borderColor: 'var(--pf-border)',
          }}
        >
          <div className="grid grid-cols-1 divide-y sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x divide-[var(--pf-border)]">
            {metrics.map((metric, idx) => {
              const toneColor = getMetricColor(metric.accentTone);
              return (
                <div
                  key={metric.id}
                  className={`relative p-5 sm:p-6 ${
                    idx === 1 ? 'sm:border-l lg:border-l-0 border-[var(--pf-border)]' : ''
                  } ${
                    idx >= 2 ? 'sm:border-t lg:border-t-0 border-[var(--pf-border)]' : ''
                  } ${
                    idx === 3 ? 'sm:border-l lg:border-l border-[var(--pf-border)]' : ''
                  }`}
                >
                  <div
                    className="mb-3 h-1 w-8 rounded-full"
                    style={{ backgroundColor: toneColor }}
                    aria-hidden="true"
                  />
                  <div
                    className="font-mono-tabular text-2xl sm:text-3xl font-semibold tracking-tight"
                    style={{ color: toneColor }}
                  >
                    {metric.value}
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-[var(--pf-ink)]">
                    {metric.label}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--pf-ink-muted)]">
                    {metric.context}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
