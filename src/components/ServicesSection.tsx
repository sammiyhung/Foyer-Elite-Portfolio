import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Check, ChevronDown, ChevronRight } from 'lucide-react';
import type { PortfolioService } from '../types/portfolio';

interface ServicesSectionProps {
  heading: string;
  subheading: string;
  ctaLabel: string;
  services: PortfolioService[];
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  heading,
  subheading,
  ctaLabel,
  services,
  onSelectServiceForBooking,
}) => {
  const [activeId, setActiveId] = useState<string>(services[0]?.id ?? '');
  const mobileListStartRef = useRef<HTMLDivElement>(null);

  const activeService = services.find((s) => s.id === activeId) ?? services[0];

  if (!services.length || !activeService) return null;

  // On mobile view, move the active/dropped mandate immediately to the start of the content
  const mobileOrderedServices = [
    activeService,
    ...services.filter((s) => s.id !== activeService.id),
  ];

  const handleMobileSelect = (serviceId: string) => {
    setActiveId(serviceId);
    // Scroll the start of the mandate dropdown list cleanly into view below sticky header
    requestAnimationFrame(() => {
      mobileListStartRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  return (
    <section
      id="mandates"
      className="relative z-10 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <h2 className="font-serif-display text-balance text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-[var(--pf-ink)]">
            {heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--pf-ink-muted)]">
            {subheading}
          </p>
        </div>

        {/* MOBILE VIEW (< lg): Active dropped mandate moves to the start of the content */}
        <div
          ref={mobileListStartRef}
          className="mt-8 flex flex-col gap-3 scroll-mt-20 lg:hidden"
        >
          {mobileOrderedServices.map((service) => {
            const isSelected = service.id === activeService.id;
            return (
              <motion.div
                layout
                key={service.id}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden rounded-2xl border transition-shadow"
                style={{
                  backgroundColor: 'var(--pf-surface)',
                  borderColor: isSelected ? service.accentColor : 'var(--pf-border)',
                  boxShadow: isSelected
                    ? `0 10px 28px -12px color-mix(in srgb, ${service.accentColor} 28%, transparent)`
                    : undefined,
                }}
              >
                <button
                  type="button"
                  aria-expanded={isSelected}
                  onClick={() => handleMobileSelect(service.id)}
                  className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-3 p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--pf-accent)]"
                  style={
                    isSelected
                      ? {
                          background: `linear-gradient(90deg, color-mix(in srgb, ${service.accentColor} 8%, transparent) 0%, transparent 100%)`,
                        }
                      : undefined
                  }
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <span
                      className="font-mono-tabular flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-semibold"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${service.accentColor} 12%, transparent)`,
                        color: service.accentColor,
                      }}
                    >
                      {service.index}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[var(--pf-ink-muted)]">
                        <span>{service.duration}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">{service.investmentRange}</span>
                      </div>
                      <div className="mt-0.5 text-sm font-semibold text-[var(--pf-ink)]">
                        {service.title}
                      </div>
                    </div>
                  </div>

                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isSelected ? 'rotate-180' : ''
                    }`}
                    style={{
                      color: isSelected ? service.accentColor : 'var(--pf-ink-muted)',
                    }}
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div
                        className="border-t p-4 sm:p-5"
                        style={{ borderColor: 'var(--pf-border)' }}
                      >
                        <ServiceFolioContent
                          service={service}
                          ctaLabel={ctaLabel}
                          onSelect={() => onSelectServiceForBooking(service.title)}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* DESKTOP VIEW (lg+): Clean Static Index Column + Elevated Right Folio Sheet */}
        <div className="mt-10 hidden lg:grid lg:grid-cols-12 lg:gap-10">
          <div
            className="flex flex-col gap-3 lg:col-span-5"
            role="tablist"
            aria-label="Advisory mandates"
          >
            {services.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(service.id)}
                  className="group relative flex min-h-[74px] w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pf-accent)]"
                  style={{
                    backgroundColor: isSelected ? 'var(--pf-surface)' : 'transparent',
                    borderColor: isSelected ? service.accentColor : 'var(--pf-border)',
                    boxShadow: isSelected
                      ? `0 10px 26px -14px color-mix(in srgb, ${service.accentColor} 35%, transparent)`
                      : undefined,
                  }}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3.5">
                    <span
                      className="font-mono-tabular flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-semibold transition-colors"
                      style={{
                        backgroundColor: isSelected
                          ? service.accentColor
                          : `color-mix(in srgb, ${service.accentColor} 11%, transparent)`,
                        color: isSelected ? '#FFFFFF' : service.accentColor,
                      }}
                    >
                      {service.index}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-xs text-[var(--pf-ink-muted)]">
                        <span className="truncate">{service.duration}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular truncate">{service.investmentRange}</span>
                      </div>
                      <div className="mt-1 text-base font-semibold text-[var(--pf-ink)]">
                        {service.title}
                      </div>
                    </div>
                  </div>

                  <ChevronRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isSelected ? 'translate-x-0.5' : 'group-hover:translate-x-0.5'
                    }`}
                    style={{
                      color: isSelected ? service.accentColor : 'var(--pf-ink-muted)',
                    }}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div
              className="sticky top-24 rounded-2xl border p-8 shadow-sm"
              style={{
                backgroundColor: 'var(--pf-surface)',
                borderColor: 'var(--pf-border)',
              }}
              role="tabpanel"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ServiceFolioContent
                    service={activeService}
                    ctaLabel={ctaLabel}
                    onSelect={() => onSelectServiceForBooking(activeService.title)}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface ServiceFolioContentProps {
  service: PortfolioService;
  ctaLabel: string;
  onSelect: () => void;
}

const ServiceFolioContent: React.FC<ServiceFolioContentProps> = ({
  service,
  ctaLabel,
  onSelect,
}) => (
  <div>
    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--pf-ink-muted)]">
      <div className="flex items-center gap-2">
        <span
          className="font-mono-tabular font-semibold"
          style={{ color: service.accentColor }}
        >
          Mandate {service.index}
        </span>
        <span aria-hidden="true">·</span>
        <span>{service.cadence}</span>
      </div>
      <span className="font-mono-tabular font-semibold text-[var(--pf-ink)]">
        {service.investmentRange}
      </span>
    </div>

    <h3 className="font-serif-display mt-3 text-xl sm:text-2xl font-medium tracking-tight text-[var(--pf-ink)]">
      {service.title}
    </h3>

    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[var(--pf-ink-muted)]">
      {service.summary}
    </p>

    {/* Deliverables List */}
    <div
      className="mt-5 border-t pt-5"
      style={{ borderColor: 'var(--pf-border)' }}
    >
      <h4 className="text-xs font-semibold tracking-wide text-[var(--pf-ink)]">
        Core Deliverables
      </h4>
      <ul className="mt-3 space-y-2.5">
        {service.deliverables.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm text-[var(--pf-ink)]">
            <Check
              className="mt-0.5 h-4 w-4 shrink-0"
              style={{ color: service.accentColor }}
              strokeWidth={2.2}
              aria-hidden="true"
            />
            <span className="leading-snug">{item}</span>
          </li>
        ))}
      </ul>
    </div>

    {/* Ideal Fit & Outcome Strip */}
    <div
      className="mt-6 grid grid-cols-1 gap-4 rounded-xl p-4 sm:grid-cols-2"
      style={{
        backgroundColor: `color-mix(in srgb, ${service.accentColor} 7%, var(--pf-recessed))`,
      }}
    >
      <div>
        <div className="text-xs font-semibold text-[var(--pf-ink)]">Ideal Organization</div>
        <p className="mt-1 text-xs leading-relaxed text-[var(--pf-ink-muted)]">
          {service.idealFor}
        </p>
      </div>
      <div>
        <div className="text-xs font-semibold text-[var(--pf-ink)]">Benchmark Outcome</div>
        <p
          className="mt-1 text-xs font-semibold leading-relaxed"
          style={{ color: service.accentColor }}
        >
          {service.outcomeMetric}
        </p>
      </div>
    </div>

    {/* Action CTA */}
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
      <button
        type="button"
        onClick={onSelect}
        className="inline-flex min-h-[44px] w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{ backgroundColor: service.accentColor }}
      >
        <span>{ctaLabel}</span>
        <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
      </button>
      <span className="font-mono-tabular hidden sm:inline text-xs text-[var(--pf-ink-muted)]">
        {service.duration}
      </span>
    </div>
  </div>
);
