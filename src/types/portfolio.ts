export interface PortfolioTheme {
  canvasBg: string;
  surfaceBg: string;
  recessedBg: string;
  inkPrimary: string;
  inkSecondary: string;
  accent: string;
  accentHover: string;
  accentSecondary: string;
  accentWarm: string;
  darkSurface: string;
}

export interface PortfolioNavLink {
  id: string;
  label: string;
  href: string;
}

export interface PortfolioMetric {
  id: string;
  value: string;
  label: string;
  context: string;
  accentTone?: 'primary' | 'secondary' | 'warm';
}

export interface PortfolioService {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  duration: string;
  cadence: string;
  investmentRange: string;
  accentColor: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
  outcomeMetric: string;
}

export interface CaseStudyMetric {
  label: string;
  value: string;
  beforeValue?: string;
}

export interface PortfolioCaseStudy {
  id: string;
  client: string;
  sector: string;
  year: string;
  duration: string;
  accentColor: string;
  title: string;
  outcomeHeadline: string;
  summary: string;
  challenge: string;
  intervention: string;
  metrics: CaseStudyMetric[];
  imageUrl: string;
  imageAlt: string;
  featured?: boolean;
}

export interface ProcessPhase {
  id: string;
  phaseNumber: string;
  timeframe: string;
  title: string;
  summary: string;
  executiveArtifact: string;
  deliverableHighlight: string;
  accentColor: string;
}

export interface PortfolioTestimonial {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  organization: string;
  mandateContext: string;
  avatarUrl: string;
  avatarAlt: string;
}

export interface BookingDateOption {
  id: string;
  dayShort: string;
  dateLabel: string;
  isoDate: string;
  slots: string[];
}

export interface SocialLinkItem {
  id: string;
  label: string;
  url: string;
}

export interface PortfolioConfig {
  meta: {
    templateName: string;
    templateCategory: string;
    platform: string;
    lastUpdated: string;
  };
  theme: PortfolioTheme;
  identity: {
    brandWordmark: string;
    fullName: string;
    role: string;
    location: string;
    nextWindowLabel: string;
    directEmail: string;
    phoneDisplay: string;
    portraitUrl: string;
    portraitAlt: string;
    dossierTitle: string;
    dossierSubtitle: string;
    dossierReference: string;
    credentialsNote: string;
  };
  navigation: {
    links: PortfolioNavLink[];
    primaryCtaLabel: string;
  };
  hero: {
    eyebrowLocation: string;
    headline: string;
    leadCopy: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    dossierHighlights: Array<{
      label: string;
      value: string;
    }>;
  };
  metrics: PortfolioMetric[];
  marqueeItems: string[];
  servicesSection: {
    heading: string;
    subheading: string;
    ctaLabel: string;
  };
  services: PortfolioService[];
  caseStudiesSection: {
    heading: string;
    subheading: string;
  };
  caseStudies: PortfolioCaseStudy[];
  estimatorSection: {
    heading: string;
    subheading: string;
    ctaLabel: string;
  };
  processSection: {
    heading: string;
    subheading: string;
  };
  processPhases: ProcessPhase[];
  testimonialsSection: {
    heading: string;
    subheading: string;
  };
  testimonials: PortfolioTestimonial[];
  booking: {
    heading: string;
    subheading: string;
    briefingDuration: string;
    locationFormat: string;
    availableDates: BookingDateOption[];
    submitLabel: string;
    confirmationTitle: string;
    confirmationNote: string;
  };
  footer: {
    officeLine: string;
    copyrightNote: string;
    socialLinks: SocialLinkItem[];
  };
}
