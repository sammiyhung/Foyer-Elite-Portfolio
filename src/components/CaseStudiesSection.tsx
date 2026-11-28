import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import type { PortfolioCaseStudy } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface CaseStudiesSectionProps {
  heading: string;
  subheading: string;
  caseStudies: PortfolioCaseStudy[];
  onBookFromCase: (caseTitle: string) => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  heading,
  subheading,
  caseStudies,
  onBookFromCase,
}) => {
  const [activeSector, setActiveSector] = useState<string>('All');
  const [selectedCase, setSelectedCase] = useState<PortfolioCaseStudy | null>(null);
  const [showBaseline, setShowBaseline] = useState<boolean>(false);

  const sectors = ['All', ...Array.from(new Set(caseStudies.map((c) => c.sector)))];
  const filteredCases =
    activeSector === 'All'
      ? caseStudies
      : caseStudies.filter((c) => c.sector === activeSector);

  useEffect(() => {
    if (!selectedCase) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCase(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCase]);

  return (
    <section id="impact" className="relative z-10 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Row + Responsive Wrap-Safe Filter Tabs */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h2 className="font-serif-display text-balance text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-[var(--pf-ink)]">
              {heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--pf-ink-muted)]">
              {subheading}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:justify-end">
            {/* Before / After Baseline Comparison Toggle */}
            <button
              type="button"
              onClick={() => setShowBaseline((prev) => !prev)}
              className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap self-start sm:self-auto"
              style={{
                backgroundColor: showBaseline ? 'var(--pf-ink)' : 'var(--pf-surface)',
                borderColor: showBaseline ? 'var(--pf-ink)' : 'var(--pf-border)',
                color: showBaseline ? '#FFFFFF' : 'var(--pf-ink)',
              }}
            >
              <span>{showBaseline ? 'Showing Pre-Mandate Baseline' : 'Compare Pre-Mandate Baseline'}</span>
            </button>

            {/* Wrap-safe Responsive Sector Tabs (never overflows narrow mobile screens) */}
            <div
              className="grid w-full grid-cols-2 gap-1.5 rounded-xl border p-1 sm:inline-flex sm:w-auto sm:flex-wrap"
              style={{
                backgroundColor: 'var(--pf-surface)',
                borderColor: 'var(--pf-border)',
              }}
              role="group"
              aria-label="Filter case studies by sector"
            >
              {sectors.map((sector) => {
                const active = activeSector === sector;
                return (
                  <button
                    key={sector}
                    type="button"
                    onClick={() => setActiveSector(sector)}
                    className={`min-h-[38px] cursor-pointer rounded-lg px-3 py-1.5 text-center text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pf-accent)] truncate ${
                      active
                        ? 'text-white shadow-xs'
                        : 'text-[var(--pf-ink-muted)] hover:text-[var(--pf-ink)]'
                    }`}
                    style={active ? { backgroundColor: 'var(--pf-accent)' } : undefined}
                  >
                    {sector}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Asymmetric Bento Showcase Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {filteredCases.map((study, index) => {
            const isHeroSpan = filteredCases.length >= 3 && index === 0;
            return (
              <motion.article
                layout
                key={study.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border transition-shadow duration-200 hover:shadow-md ${
                  isHeroSpan ? 'lg:col-span-12 lg:grid lg:grid-cols-12' : 'lg:col-span-6'
                }`}
                style={{
                  backgroundColor: 'var(--pf-surface)',
                  borderColor: 'var(--pf-border)',
                }}
              >
                {/* Media Container (4:3 ratio) */}
                <div
                  className={`relative overflow-hidden ${
                    isHeroSpan ? 'aspect-[4/3] lg:aspect-auto lg:col-span-6 lg:h-full' : 'aspect-[4/3]'
                  }`}
                >
                  <ResilientImage
                    src={study.imageUrl}
                    alt={study.imageAlt}
                    fallbackTitle={study.client}
                    className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  {/* Subtle top-edge sector color bar */}
                  <div
                    className="absolute inset-x-0 top-0 h-1"
                    style={{ backgroundColor: study.accentColor }}
                    aria-hidden="true"
                  />
                </div>

                {/* Editorial Content Body */}
                <div
                  className={`flex min-w-0 flex-1 flex-col justify-between p-5 sm:p-8 ${
                    isHeroSpan ? 'lg:col-span-6' : ''
                  }`}
                >
                  <div>
                    {/* Clean unboxed metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--pf-ink-muted)]">
                      <span className="font-semibold text-[var(--pf-ink)]">{study.client}</span>
                      <span aria-hidden="true">·</span>
                      <span style={{ color: study.accentColor }} className="font-semibold">
                        {study.sector}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{study.year}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{study.duration}</span>
                    </div>

                    <h3 className="font-serif-display mt-3 text-xl sm:text-2xl font-medium tracking-tight text-[var(--pf-ink)]">
                      {study.title}
                    </h3>

                    <p
                      className="mt-2.5 text-sm font-semibold"
                      style={{ color: study.accentColor }}
                    >
                      {study.outcomeHeadline}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--pf-ink-muted)]">
                      {study.summary}
                    </p>
                  </div>

                  <div className="mt-6">
                    {/* 3-Column Tabular Metrics with optional Before Baseline */}
                    <div
                      className="grid grid-cols-3 gap-2 sm:gap-3 border-t pt-4"
                      style={{ borderColor: 'var(--pf-border)' }}
                    >
                      {study.metrics.map((m) => (
                        <div key={m.label} className="min-w-0">
                          <div
                            className="font-mono-tabular text-sm sm:text-lg font-semibold truncate"
                            style={{ color: study.accentColor }}
                          >
                            {m.value}
                          </div>
                          {showBaseline && m.beforeValue && (
                            <div className="font-mono-tabular text-[11px] text-[var(--pf-ink-muted)] line-through">
                              {m.beforeValue}
                            </div>
                          )}
                          <div className="mt-0.5 text-[11px] leading-snug text-[var(--pf-ink-muted)]">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedCase(study)}
                      className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{ color: study.accentColor }}
                    >
                      <span>Inspect Engagement Dossier</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Tactile Case Dossier Modal / Mobile Bottom Sheet */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm sm:items-center sm:p-6"
            onClick={() => setSelectedCase(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border sm:rounded-2xl"
              style={{
                backgroundColor: 'var(--pf-surface)',
                borderColor: 'var(--pf-border)',
              }}
            >
              <div
                className="sticky top-0 z-10 flex items-center justify-between border-b px-5 py-3.5 sm:px-7 sm:py-4 backdrop-blur-md"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--pf-surface) 92%, transparent)',
                  borderColor: 'var(--pf-border)',
                }}
              >
                <div className="flex items-center gap-2 text-xs text-[var(--pf-ink-muted)]">
                  <span className="font-semibold text-[var(--pf-ink)]">{selectedCase.client}</span>
                  <span aria-hidden="true">·</span>
                  <span style={{ color: selectedCase.accentColor }} className="font-semibold">
                    {selectedCase.sector}
                  </span>
                </div>

                <div
                  className="absolute top-2 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-black/15 sm:hidden"
                  aria-hidden="true"
                />

                <button
                  type="button"
                  onClick={() => setSelectedCase(null)}
                  aria-label="Close case dossier"
                  className="flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-lg text-[var(--pf-ink-muted)] transition-colors hover:bg-[var(--pf-recessed)] hover:text-[var(--pf-ink)]"
                >
                  <X className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>

              <div className="p-5 sm:p-7">
                <div className="aspect-[16/9] overflow-hidden rounded-xl">
                  <ResilientImage
                    src={selectedCase.imageUrl}
                    alt={selectedCase.imageAlt}
                    fallbackTitle={selectedCase.client}
                    className="h-full w-full"
                  />
                </div>

                <h3
                  id="case-modal-title"
                  className="font-serif-display mt-5 text-xl sm:text-2xl font-medium tracking-tight text-[var(--pf-ink)]"
                >
                  {selectedCase.title}
                </h3>

                <p
                  className="mt-2 text-sm font-semibold"
                  style={{ color: selectedCase.accentColor }}
                >
                  {selectedCase.outcomeHeadline}
                </p>

                <div
                  className="mt-5 grid grid-cols-3 gap-3 rounded-xl p-4"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${selectedCase.accentColor} 8%, var(--pf-recessed))`,
                  }}
                >
                  {selectedCase.metrics.map((m) => (
                    <div key={m.label}>
                      <div
                        className="font-mono-tabular text-base sm:text-lg font-semibold"
                        style={{ color: selectedCase.accentColor }}
                      >
                        {m.value}
                      </div>
                      {m.beforeValue && (
                        <div className="font-mono-tabular text-[11px] text-[var(--pf-ink-muted)]">
                          From {m.beforeValue}
                        </div>
                      )}
                      <div className="mt-0.5 text-[11px] text-[var(--pf-ink-muted)]">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 space-y-5">
                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-[var(--pf-ink)]">
                      Commercial Challenge
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--pf-ink-muted)]">
                      {selectedCase.challenge}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-[var(--pf-ink)]">
                      Advisory Intervention
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--pf-ink-muted)]">
                      {selectedCase.intervention}
                    </p>
                  </div>
                </div>

                <div
                  className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t pt-5"
                  style={{ borderColor: 'var(--pf-border)' }}
                >
                  <span className="font-mono-tabular text-xs text-[var(--pf-ink-muted)]">
                    Duration: {selectedCase.duration} · Year {selectedCase.year}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedCase.title;
                      setSelectedCase(null);
                      onBookFromCase(`Similar Mandate: ${selectedCase.sector} (${title})`);
                    }}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap"
                    style={{ backgroundColor: selectedCase.accentColor }}
                  >
                    <span>Discuss Similar Mandate</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
