import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Sliders } from 'lucide-react';
import type { PortfolioService } from '../types/portfolio';

interface ImpactEstimatorSectionProps {
  heading: string;
  subheading: string;
  ctaLabel: string;
  services: PortfolioService[];
  onAttachScenario: (mandateTitle: string, modeledContext: string) => void;
}

export const ImpactEstimatorSection: React.FC<ImpactEstimatorSectionProps> = ({
  heading,
  subheading,
  ctaLabel,
  services,
  onAttachScenario,
}) => {
  const [arrMillions, setArrMillions] = useState<number>(18);
  const [cycleMonths, setCycleMonths] = useState<number>(11);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(services[0]?.id ?? '');

  const activeService =
    services.find((s) => s.id === selectedServiceId) ?? services[0];

  const projection = useMemo(() => {
    const upliftPct =
      selectedServiceId === 'pricing-architecture'
        ? 0.24
        : selectedServiceId === 'gtm-turnaround'
        ? 0.29
        : selectedServiceId === 'post-merger'
        ? 0.21
        : 0.34;

    const cycleReductionPct =
      selectedServiceId === 'gtm-turnaround' ? 0.38 : 0.28;

    const projectedArr = +(arrMillions * (1 + upliftPct)).toFixed(1);
    const incrementalArr = +(projectedArr - arrMillions).toFixed(1);
    const newCycle = +(cycleMonths * (1 - cycleReductionPct)).toFixed(1);
    const monthsSaved = +(cycleMonths - newCycle).toFixed(1);

    return {
      upliftPct: Math.round(upliftPct * 100),
      projectedArr,
      incrementalArr,
      newCycle,
      monthsSaved,
      barBaselinePct: Math.round((arrMillions / projectedArr) * 100),
    };
  }, [arrMillions, cycleMonths, selectedServiceId]);

  const activeColor = activeService?.accentColor ?? 'var(--pf-accent)';

  return (
    <section
      id="estimator"
      className="relative z-10 border-t py-14 sm:py-20 lg:py-24"
      style={{
        borderColor: 'var(--pf-border)',
        background:
          'linear-gradient(180deg, var(--pf-canvas) 0%, color-mix(in srgb, var(--pf-accent) 4%, var(--pf-recessed)) 100%)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div
            className="flex items-center gap-2 text-xs font-semibold tracking-wide"
            style={{ color: 'var(--pf-accent)' }}
          >
            <Sliders className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            <span>Interactive Projection Tool</span>
          </div>
          <h2 className="font-serif-display text-balance mt-2 text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-[var(--pf-ink)]">
            {heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--pf-ink-muted)]">
            {subheading}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Controls Panel */}
          <div
            className="flex flex-col justify-between gap-6 rounded-2xl border p-5 sm:p-7 lg:col-span-6"
            style={{
              backgroundColor: 'var(--pf-surface)',
              borderColor: 'var(--pf-border)',
            }}
          >
            {/* Mandate Focus Selector */}
            <div>
              <span className="block text-xs font-semibold text-[var(--pf-ink)]">
                1. Primary Mandate Focus
              </span>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {services.map((svc) => {
                  const active = svc.id === activeService?.id;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => setSelectedServiceId(svc.id)}
                      className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{
                        borderColor: active ? svc.accentColor : 'var(--pf-border)',
                        backgroundColor: active
                          ? `color-mix(in srgb, ${svc.accentColor} 10%, var(--pf-surface))`
                          : 'transparent',
                        color: active ? svc.accentColor : 'var(--pf-ink)',
                      }}
                    >
                      <span
                        className="font-mono-tabular shrink-0 text-[11px]"
                        style={{ color: svc.accentColor }}
                      >
                        {svc.index}
                      </span>
                      <span className="truncate">{svc.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Current ARR Slider */}
            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="arr-slider" className="font-semibold text-[var(--pf-ink)]">
                  2. Current Annual Recurring Revenue (ARR)
                </label>
                <span
                  className="font-mono-tabular text-sm font-semibold"
                  style={{ color: activeColor }}
                >
                  €{arrMillions}M
                </span>
              </div>
              <input
                id="arr-slider"
                type="range"
                min={5}
                max={80}
                step={1}
                value={arrMillions}
                onChange={(e) => setArrMillions(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[var(--pf-recessed)] accent-[var(--pf-accent)]"
                style={{ accentColor: activeColor }}
              />
              <div className="font-mono-tabular mt-1.5 flex justify-between text-[11px] text-[var(--pf-ink-muted)]">
                <span>€5M</span>
                <span>€40M</span>
                <span>€80M</span>
              </div>
            </div>

            {/* Current Sales Cycle Slider */}
            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="cycle-slider" className="font-semibold text-[var(--pf-ink)]">
                  3. Average Enterprise Sales Cycle
                </label>
                <span
                  className="font-mono-tabular text-sm font-semibold"
                  style={{ color: activeColor }}
                >
                  {cycleMonths} Months
                </span>
              </div>
              <input
                id="cycle-slider"
                type="range"
                min={4}
                max={18}
                step={1}
                value={cycleMonths}
                onChange={(e) => setCycleMonths(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[var(--pf-recessed)]"
                style={{ accentColor: activeColor }}
              />
              <div className="font-mono-tabular mt-1.5 flex justify-between text-[11px] text-[var(--pf-ink-muted)]">
                <span>4 mo</span>
                <span>11 mo</span>
                <span>18 mo</span>
              </div>
            </div>
          </div>

          {/* Live Output & Visual Bar Comparison */}
          <div
            className="flex flex-col justify-between rounded-2xl border p-5 sm:p-7 lg:col-span-6"
            style={{
              backgroundColor: 'var(--pf-surface)',
              borderColor: 'var(--pf-border)',
            }}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--pf-ink-muted)]">
                <span>12-Month Modeled Impact</span>
                <span className="font-mono-tabular font-semibold" style={{ color: activeColor }}>
                  +{projection.upliftPct}% Benchmark Expansion
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div
                  className="rounded-xl p-4"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${activeColor} 8%, var(--pf-recessed))`,
                  }}
                >
                  <div className="text-[11px] font-medium text-[var(--pf-ink-muted)]">
                    Incremental ARR
                  </div>
                  <div
                    className="font-mono-tabular mt-1 text-2xl font-semibold"
                    style={{ color: activeColor }}
                  >
                    +€{projection.incrementalArr}M
                  </div>
                </div>

                <div
                  className="rounded-xl p-4"
                  style={{ backgroundColor: 'var(--pf-recessed)' }}
                >
                  <div className="text-[11px] font-medium text-[var(--pf-ink-muted)]">
                    Target Year-End ARR
                  </div>
                  <div className="font-mono-tabular mt-1 text-2xl font-semibold text-[var(--pf-ink)]">
                    €{projection.projectedArr}M
                  </div>
                </div>

                <div
                  className="rounded-xl p-4"
                  style={{
                    backgroundColor:
                      'color-mix(in srgb, var(--pf-accent-secondary) 10%, var(--pf-recessed))',
                  }}
                >
                  <div className="text-[11px] font-medium text-[var(--pf-ink-muted)]">
                    Cycle Speedup
                  </div>
                  <div
                    className="font-mono-tabular mt-1 text-2xl font-semibold"
                    style={{ color: 'var(--pf-accent-secondary)' }}
                  >
                    -{projection.monthsSaved} mo
                  </div>
                </div>
              </div>

              {/* Animated Visual Bar Comparison */}
              <div className="mt-6 space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--pf-ink-muted)]">Current Baseline Trajectory</span>
                    <span className="font-mono-tabular font-semibold text-[var(--pf-ink)]">
                      €{arrMillions}M · {cycleMonths} mo cycle
                    </span>
                  </div>
                  <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-[var(--pf-recessed)]">
                    <motion.div
                      className="h-full rounded-full bg-slate-400"
                      initial={false}
                      animate={{ width: `${projection.barBaselinePct}%` }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[var(--pf-ink)]">
                      Post-Mandate Target ({activeService?.shortLabel})
                    </span>
                    <span className="font-mono-tabular font-semibold" style={{ color: activeColor }}>
                      €{projection.projectedArr}M · {projection.newCycle} mo cycle
                    </span>
                  </div>
                  <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-[var(--pf-recessed)]">
                    <motion.div
                      className="h-full rounded-full"
                      initial={false}
                      animate={{ width: '100%' }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      style={{
                        background: `linear-gradient(90deg, ${activeColor} 0%, var(--pf-accent-secondary) 100%)`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div
              className="mt-6 flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between"
              style={{ borderColor: 'var(--pf-border)' }}
            >
              <span className="text-xs text-[var(--pf-ink-muted)]">
                Modeled from historical {activeService?.shortLabel} engagements.
              </span>
              <button
                type="button"
                onClick={() =>
                  onAttachScenario(
                    activeService?.title ?? '',
                    `Modeled Scenario: €${arrMillions}M current ARR, ${cycleMonths}-month sales cycle. Exploring ${activeService?.title} (+€${projection.incrementalArr}M projected ARR uplift).`
                  )
                }
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5"
                style={{ backgroundColor: activeColor }}
              >
                <span>{ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
