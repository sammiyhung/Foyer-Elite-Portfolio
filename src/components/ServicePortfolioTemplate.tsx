import React, { useEffect, useState } from 'react';
import type { PortfolioConfig } from '../types/portfolio';
import { AmbientBackdrop } from './AmbientBackdrop';
import { HeaderNav } from './HeaderNav';
import { HeroSection } from './HeroSection';
import { EditorialMarquee } from './EditorialMarquee';
import { ServicesSection } from './ServicesSection';
import { CaseStudiesSection } from './CaseStudiesSection';
import { ImpactEstimatorSection } from './ImpactEstimatorSection';
import { ProcessTimeline } from './ProcessTimeline';
import { TestimonialsSection } from './TestimonialsSection';
import { BookingSection } from './BookingSection';
import { FooterSection } from './FooterSection';
import { MobileThumbDock } from './MobileThumbDock';

interface ServicePortfolioTemplateProps {
  config: PortfolioConfig;
  onOpenCustomizer?: () => void;
}

export const ServicePortfolioTemplate: React.FC<ServicePortfolioTemplateProps> = ({
  config,
  onOpenCustomizer = () => {},
}) => {
  const [preselectedMandate, setPreselectedMandate] = useState<string | undefined>(undefined);
  const [preselectedNote, setPreselectedNote] = useState<string | undefined>(undefined);
  const [activeSection, setActiveSection] = useState<string>('top');

  // Track visible section for mobile thumb dock active highlight
  useEffect(() => {
    const sectionIds = ['top', 'mandates', 'impact', 'briefing'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToBriefing = (mandateContext?: string, modeledNote?: string) => {
    if (mandateContext) {
      setPreselectedMandate(mandateContext);
    }
    if (modeledNote) {
      setPreselectedNote(modeledNote);
    }
    const target = document.getElementById('briefing');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Inject dynamic multi-tone theme variables cleanly onto the portable template root
  const themeStyle = {
    '--pf-canvas': config.theme.canvasBg,
    '--pf-surface': config.theme.surfaceBg,
    '--pf-recessed': config.theme.recessedBg,
    '--pf-ink': config.theme.inkPrimary,
    '--pf-ink-muted': config.theme.inkSecondary,
    '--pf-accent': config.theme.accent,
    '--pf-accent-hover': config.theme.accentHover,
    '--pf-accent-secondary': config.theme.accentSecondary,
    '--pf-accent-warm': config.theme.accentWarm,
    '--pf-dark-surface': config.theme.darkSurface,
    backgroundColor: 'var(--pf-canvas)',
    color: 'var(--pf-ink)',
  } as React.CSSProperties;

  return (
    <div style={themeStyle} className="relative min-h-screen overflow-x-clip font-sans-body">
      <AmbientBackdrop />

      <HeaderNav
        brandWordmark={config.identity.brandWordmark}
        links={config.navigation.links}
        primaryCtaLabel={config.navigation.primaryCtaLabel}
        onPrimaryCtaClick={() => scrollToBriefing()}
      />

      <main>
        <HeroSection
          config={config}
          onBookBriefing={() => scrollToBriefing()}
          onOpenCustomizer={onOpenCustomizer}
        />

        <EditorialMarquee items={config.marqueeItems} />

        <ServicesSection
          heading={config.servicesSection.heading}
          subheading={config.servicesSection.subheading}
          ctaLabel={config.servicesSection.ctaLabel}
          services={config.services}
          onSelectServiceForBooking={(title) => scrollToBriefing(title)}
        />

        <CaseStudiesSection
          heading={config.caseStudiesSection.heading}
          subheading={config.caseStudiesSection.subheading}
          caseStudies={config.caseStudies}
          onBookFromCase={(title) => scrollToBriefing(title)}
        />

        <ImpactEstimatorSection
          heading={config.estimatorSection.heading}
          subheading={config.estimatorSection.subheading}
          ctaLabel={config.estimatorSection.ctaLabel}
          services={config.services}
          onAttachScenario={(title, note) => scrollToBriefing(title, note)}
        />

        <ProcessTimeline
          heading={config.processSection.heading}
          subheading={config.processSection.subheading}
          phases={config.processPhases}
        />

        <TestimonialsSection
          heading={config.testimonialsSection.heading}
          subheading={config.testimonialsSection.subheading}
          testimonials={config.testimonials}
        />

        <BookingSection
          config={config}
          preselectedMandate={preselectedMandate}
          preselectedNote={preselectedNote}
        />
      </main>

      <FooterSection config={config} onOpenCustomizer={onOpenCustomizer} />

      <MobileThumbDock activeSection={activeSection} />
    </div>
  );
};
