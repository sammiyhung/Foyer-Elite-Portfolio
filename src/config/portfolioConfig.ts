import type { PortfolioConfig } from '../types/portfolio';

export const DEFAULT_PORTFOLIO_CONFIG: PortfolioConfig = {
  meta: {
    templateName: 'Architectural Service Monograph',
    templateCategory: 'Executive & Advisory Portfolio',
    platform: 'Pocket Foyer',
    lastUpdated: '2026-11-27',
  },
  theme: {
    canvasBg: '#F6F7FB',
    surfaceBg: '#FFFFFF',
    recessedBg: '#ECEFF6',
    inkPrimary: '#0F172A',
    inkSecondary: '#475569',
    accent: '#2563EB',
    accentHover: '#1D4ED8',
    accentSecondary: '#0D9488',
    accentWarm: '#D97706',
    darkSurface: '#0F172A',
  },
  identity: {
    brandWordmark: 'Claire Vance',
    fullName: 'Claire Vance',
    role: 'Principal Commercial Strategist & Fractional Growth Director',
    location: 'Zurich · London',
    nextWindowLabel: 'Next Mandate Window: Q1 2027',
    directEmail: 'claire@vance-advisory.ch',
    phoneDisplay: '+41 44 580 29 14',
    portraitUrl: '/src/assets/images/hero_executive_portrait_1795782855825.jpg',
    portraitAlt: 'Claire Vance standing in a sunlit limestone and oak architectural advisory studio',
    dossierTitle: 'Mandate Availability',
    dossierSubtitle: 'Accepting two embedded commercial engagements for Q1 2027',
    dossierReference: 'Ref. VA-2027-Q1',
    credentialsNote: '14 Years Commercial Leadership · Former VP Revenue, Helvetia Systems',
  },
  navigation: {
    links: [
      { id: 'mandates', label: 'Mandates', href: '#mandates' },
      { id: 'impact', label: 'Outcomes', href: '#impact' },
      { id: 'estimator', label: 'ROI Model', href: '#estimator' },
      { id: 'method', label: 'Method', href: '#method' },
    ],
    primaryCtaLabel: 'Book Briefing',
  },
  hero: {
    eyebrowLocation: 'Zurich & London · Independent Commercial Practice',
    headline: 'Commercial architecture for B2B ventures scaling past complexity.',
    leadCopy:
      'I partner with founders, industrial technology executives, and institutional boards to restructure enterprise pricing, shorten six-figure sales cycles, and build repeatable revenue operations.',
    primaryCtaLabel: 'Book Executive Briefing',
    secondaryCtaLabel: 'Inspect Case Outcomes',
    dossierHighlights: [
      { label: 'Typical Mandate', value: '8–16 Weeks' },
      { label: 'Focus Stage', value: '€8M–€90M ARR' },
      { label: 'Engagement Cap', value: '2 Clients / Qtr' },
    ],
  },
  metrics: [
    {
      id: 'acv',
      value: '+142%',
      label: 'Median Enterprise ACV Lift',
      context: 'Measured across 11 pricing restructurings (2022–2026)',
      accentTone: 'primary',
    },
    {
      id: 'pipeline',
      value: '€48.6M',
      label: 'Qualified Pipeline Built',
      context: 'Direct DACH, Nordic, and UK enterprise expansion',
      accentTone: 'secondary',
    },
    {
      id: 'cycle',
      value: '-38%',
      label: 'Sales Cycle Compression',
      context: 'Reduction from first technical pilot to signed MSA',
      accentTone: 'warm',
    },
    {
      id: 'mandates',
      value: '19',
      label: 'Board & PE Mandates',
      context: 'Completed commercial turnarounds since 2019',
      accentTone: 'primary',
    },
  ],
  marqueeItems: [
    'Commercial Architecture',
    'Enterprise Pricing & Packaging',
    'DACH & UK Market Entry',
    'Post-Merger Revenue Integration',
    'Fractional CRO Leadership',
    'Board Commercial Diligence',
  ],
  servicesSection: {
    heading: 'Structured Advisory Mandates',
    subheading:
      'Every engagement is built around concrete commercial deliverables, direct executive coaching, and measurable pipeline velocity rather than open-ended slide decks.',
    ctaLabel: 'Select Mandate for Briefing',
  },
  services: [
    {
      id: 'pricing-architecture',
      index: '01',
      title: 'Commercial Architecture & Enterprise Pricing',
      shortLabel: 'Pricing & Packaging',
      duration: '6–8 Weeks',
      cadence: 'Twice-weekly executive working sessions',
      investmentRange: '€24,000 fixed scope',
      accentColor: '#2563EB',
      summary:
        'Rebuilding flat or legacy licensing structures into value-anchored enterprise tiers that capture expansion revenue without introducing procurement friction.',
      deliverables: [
        'Willingness-to-pay diagnostic across 18–25 active enterprise accounts',
        'Three-tier modular packaging & multi-year uplift schedule',
        'Procurement negotiation playbook and discount governance guardrails',
        'Board-ready 24-month ARR sensitivity model',
      ],
      idealFor: 'Series B–C software and industrial automation leaders facing margin compression or inconsistent discounting.',
      outcomeMetric: 'Average +34% net revenue retention uplift within two quarters',
    },
    {
      id: 'gtm-turnaround',
      index: '02',
      title: 'Enterprise Go-to-Market Turnaround',
      shortLabel: 'GTM Turnaround',
      duration: '12 Weeks',
      cadence: 'Embedded 2 days per week',
      investmentRange: '€14,500 / month',
      accentColor: '#0D9488',
      summary:
        'Diagnosing stalled mid-market or enterprise pipelines and rebuilding account qualification, technical proof-of-value gates, and C-level deal choreography.',
      deliverables: [
        'Full funnel conversion & win-loss forensic audit',
        'Ideal Customer Profile (ICP) scoring matrix for outbound & partner teams',
        'Standardized 30-day Pilot-to-Production conversion protocol',
        'Live deal coaching on top 10 strategic Q1/Q2 opportunities',
      ],
      idealFor: 'Founder-led sales teams transitioning toward repeatable VP-led enterprise distribution.',
      outcomeMetric: '38% faster median time from pilot initiation to signed contract',
    },
    {
      id: 'post-merger',
      index: '03',
      title: 'Post-Merger Commercial Integration',
      shortLabel: 'M&A Integration',
      duration: '10–16 Weeks',
      cadence: 'Dedicated Steering Committee cadence',
      investmentRange: '€32,000 – €48,000',
      accentColor: '#7C3AED',
      summary:
        'Harmonizing overlapping sales territories, cross-sell compensation plans, and unified product narratives immediately following an acquisition.',
      deliverables: [
        'Unified cross-sell & account ownership map across combined entities',
        'Aligned quota architecture and commission bridge model',
        'Day-30 and Day-90 joint customer retention communications',
        'Integrated revenue reporting cadence for PE sponsors',
      ],
      idealFor: 'Private equity operating partners and CEOs integrating strategic bolt-on acquisitions.',
      outcomeMetric: '96% top-decile account retention through transition periods',
    },
    {
      id: 'fractional-cro',
      index: '04',
      title: 'Fractional Chief Revenue Officer',
      shortLabel: 'Fractional CRO',
      duration: '6 Months Minimum',
      cadence: '3 days / week embedded leadership',
      investmentRange: '€18,000 / month',
      accentColor: '#D97706',
      summary:
        'Interim executive revenue stewardship during pivotal scale-up phases, leadership transitions, or international DACH/UK market launches.',
      deliverables: [
        'Direct management of Account Executive, SE, and RevOps leadership',
        'Quarterly board commercial reporting and forecast governance',
        'Executive hiring, scorecard design, and onboarding of permanent CRO',
        'Strategic alliance & channel distribution structuring',
      ],
      idealFor: 'Venture-backed and PE-owned B2B companies bridging an executive gap without losing commercial momentum.',
      outcomeMetric: '€18.4M average incremental ARR closed across 12-month horizons',
    },
  ],
  caseStudiesSection: {
    heading: 'Documented Commercial Outcomes',
    subheading:
      'Selected advisory engagements across European industrial technology, clean infrastructure, and enterprise financial platforms.',
  },
  caseStudies: [
    {
      id: 'nordic-robotics',
      client: 'Krono Robotics AB',
      sector: 'Industrial Tech',
      year: '2026',
      duration: '8 Months',
      accentColor: '#2563EB',
      title: 'Transitioning Hardware OEM Sales into Multi-Year Software Recurring Revenue',
      outcomeHeadline: '+142% Enterprise ACV & €14.2M Recurring Backlog in 8 Months',
      summary:
        'Restructured commercial packaging and European OEM distributor agreements for a Gothenburg-based precision automation manufacturer.',
      challenge:
        'Krono sold world-class vision-guided robotics hardware on one-off capex margins, giving away fleet orchestration software indefinitely and struggling with 14-month procurement cycles.',
      intervention:
        'Separated hardware commissioning from tiered annual fleet intelligence subscriptions, introduced a 45-day paid factory proof-of-value agreement, and retrained 18 field engineers on value-based quoting.',
      metrics: [
        { label: 'Enterprise ACV Lift', value: '+142%', beforeValue: '€68k avg' },
        { label: 'Recurring Backlog', value: '€14.2M', beforeValue: '€1.9M' },
        { label: 'Sales Cycle Length', value: '8.5 mo', beforeValue: '14.0 mo' },
      ],
      imageUrl: '/src/assets/images/case_industrial_robotics_1795782856168.jpg',
      imageAlt: 'Brushed aluminum precision robotic arm inside a minimalist concrete and glass European headquarters',
      featured: true,
    },
    {
      id: 'veridian-grid',
      client: 'Skagerak Grid Analytics',
      sector: 'Clean Energy',
      year: '2026',
      duration: '14 Weeks',
      accentColor: '#0D9488',
      title: 'DACH Utility Market Entry & Regulatory Procurement Acceleration',
      outcomeHeadline: '6 Tier-1 Utility Contracts Signed Within Two Quarters',
      summary:
        'Designed the commercial entry architecture and executive tender response framework for an offshore wind forecasting platform.',
      challenge:
        'Despite strong pilot accuracy in Scandinavia, proposals stalled in German and Swiss utility procurement committees due to opaque pricing and missing SLA guarantees.',
      intervention:
        'Built a megawatt-indexed capacity pricing model aligned with utility capex/opex budgets and co-authored an executive risk-mitigation dossier for municipal board sign-off.',
      metrics: [
        { label: 'Tier-1 Utilities Won', value: '6 Signed', beforeValue: '0 DACH' },
        { label: 'Pilot Conversion', value: '75%', beforeValue: '22%' },
        { label: 'New Annual Value', value: '€4.8M', beforeValue: '€0.6M' },
      ],
      imageUrl: '/src/assets/images/case_clean_energy_1795782856952.jpg',
      imageAlt: 'Scandinavian oak executive boardroom overlooking coastal offshore wind turbines at twilight',
    },
    {
      id: 'meridian-clearing',
      client: 'Alder & Stone Clearing',
      sector: 'Enterprise FinTech',
      year: '2025',
      duration: '16 Weeks',
      accentColor: '#7C3AED',
      title: 'Post-Acquisition Cross-Sell Unification Across London & Frankfurt',
      outcomeHeadline: '€9.6M Cross-Sell Expansion With 97% Key Account Retention',
      summary:
        'Integrated two institutional treasury software sales organizations following a €110M private equity carve-out.',
      challenge:
        'Conflicting quota incentives caused legacy account executives to block cross-product introductions, threatening the sponsor’s year-one EBITDA expansion thesis.',
      intervention:
        'Replaced competing commission structures with a unified net-expansion pool, established joint technical account pods across London and Frankfurt, and instituted weekly forecast hygiene.',
      metrics: [
        { label: 'Cross-Sell Expansion', value: '€9.6M', beforeValue: '€1.4M' },
        { label: 'Account Retention', value: '97.4%', beforeValue: '86.0%' },
        { label: 'Forecast Accuracy', value: '±4.2%', beforeValue: '±24%' },
      ],
      imageUrl: '/src/assets/images/case_enterprise_fintech_1795782856694.jpg',
      imageAlt: 'Contemporary London financial district glass and Portland stone facade at early morning blue hour',
    },
  ],
  estimatorSection: {
    heading: 'Interactive Commercial Impact Simulator',
    subheading:
      'Adjust your current revenue baseline and sales cycle parameters to model projected 12-month expansion based on historical mandate benchmarks.',
    ctaLabel: 'Attach Modeled Scenario to Briefing',
  },
  processSection: {
    heading: 'How a Mandate Unfolds',
    subheading:
      'A disciplined 90-day operating rhythm designed to surface commercial truth early and transfer durable capability to your internal leadership team.',
  },
  processPhases: [
    {
      id: 'phase-1',
      phaseNumber: 'Phase 01',
      timeframe: 'Weeks 01–02',
      title: 'Commercial Forensics & Buyer Truth',
      summary:
        'Deep audit of historical win/loss CRM telemetry, margin leakage, discounting patterns, and confidential interviews with 10–15 recent buyers and lost prospects.',
      executiveArtifact: 'Commercial Diagnostic Memorandum (22-page board brief)',
      deliverableHighlight: 'Identifies immediate 90-day revenue leaks before structural changes begin.',
      accentColor: '#38BDF8',
    },
    {
      id: 'phase-2',
      phaseNumber: 'Phase 02',
      timeframe: 'Weeks 03–06',
      title: 'Architecture, Packaging & Territory Design',
      summary:
        'Redesigning pricing tiers, value metrics, ICP qualification rules, and deal-desk governance alongside Finance and Product leadership.',
      executiveArtifact: 'Enterprise Rate Card & Packaging Blueprint',
      deliverableHighlight: 'Eliminates ad-hoc discounting and aligns sales incentives with gross margin.',
      accentColor: '#2DD4BF',
    },
    {
      id: 'phase-3',
      phaseNumber: 'Phase 03',
      timeframe: 'Weeks 07–10',
      title: 'Live Deal Choreography & Field Enablement',
      summary:
        'Jointly running live strategic enterprise negotiations, refining Mutual Action Plans, and coaching frontline managers on pipeline inspection.',
      executiveArtifact: 'Live Deal Room Playbook & Pilot-to-MSA Protocol',
      deliverableHighlight: 'Proves the new commercial architecture inside real active Q1/Q2 deals.',
      accentColor: '#A78BFA',
    },
    {
      id: 'phase-4',
      phaseNumber: 'Phase 04',
      timeframe: 'Weeks 11–12',
      title: 'Governance Handover & Board Readiness',
      summary:
        'Codifying RevOps dashboards, weekly forecast cadences, and permanent executive hiring scorecards so gains compound after mandate completion.',
      executiveArtifact: 'Executive Revenue Operating Manual',
      deliverableHighlight: 'Full capability transfer to internal CRO or commercial directors.',
      accentColor: '#FBBF24',
    },
  ],
  testimonialsSection: {
    heading: 'Principal Endorsements',
    subheading:
      'Direct perspectives from founders and institutional investors who brought Claire into pivotal inflection points.',
  },
  testimonials: [
    {
      id: 'henrik',
      quote:
        'Before working with Claire, our engineering-led sales team struggled to price software separately from industrial hardware. Within four months of restructuring our enterprise tiers and pilot agreements, our average contract value more than doubled and board forecasting became predictable.',
      authorName: 'Henrik Lindqvist',
      authorRole: 'Chief Executive Officer',
      organization: 'Krono Robotics AB · Gothenburg',
      mandateContext: '8-Month Pricing & Enterprise GTM Mandate',
      avatarUrl: '/src/assets/images/avatar_client_henrik_1795782858145.jpg',
      avatarAlt: 'Portrait of Henrik Lindqvist, CEO of Krono Robotics AB',
    },
    {
      id: 'sophia',
      quote:
        'Claire brings rare operational rigor to post-merger commercial integration. After our London and Frankfurt carve-out, she unified two skeptical sales cultures in under sixteen weeks—delivering €9.6M in cross-sell expansion with virtually zero key-account attrition.',
      authorName: 'Sophia Chen',
      authorRole: 'Managing Partner',
      organization: 'Nordbridge Capital Partners · London',
      mandateContext: '16-Week Post-Merger Integration',
      avatarUrl: '/src/assets/images/avatar_client_sophia_1795782857993.jpg',
      avatarAlt: 'Portrait of Sophia Chen, Managing Partner at Nordbridge Capital Partners',
    },
  ],
  booking: {
    heading: 'Request an Executive Briefing',
    subheading:
      'Select an open window for a confidential 30-minute scoping conversation directly with Claire Vance. No junior associates or automated sales funnels.',
    briefingDuration: '30 Minutes',
    locationFormat: 'Video Conference or Zurich / London In-Person',
    availableDates: [
      { id: 'd1', dayShort: 'Tue', dateLabel: 'Jan 12', isoDate: '2027-01-12', slots: ['09:30 CET', '14:00 CET', '16:30 CET'] },
      { id: 'd2', dayShort: 'Thu', dateLabel: 'Jan 14', isoDate: '2027-01-14', slots: ['10:00 CET', '15:00 CET'] },
      { id: 'd3', dayShort: 'Tue', dateLabel: 'Jan 19', isoDate: '2027-01-19', slots: ['09:00 CET', '13:30 CET', '17:00 CET'] },
      { id: 'd4', dayShort: 'Fri', dateLabel: 'Jan 22', isoDate: '2027-01-22', slots: ['10:30 CET', '14:30 CET'] },
      { id: 'd5', dayShort: 'Wed', dateLabel: 'Jan 27', isoDate: '2027-01-27', slots: ['09:30 CET', '11:30 CET', '16:00 CET'] },
    ],
    submitLabel: 'Confirm Executive Briefing',
    confirmationTitle: 'Briefing Window Reserved',
    confirmationNote:
      'Your briefing request has been logged in the template preview. Download the calendar invite file below or copy the summary for your records.',
  },
  footer: {
    officeLine: 'Bahnhofstrasse 42, 8001 Zurich · Bishopsgate 100, London EC2N',
    copyrightNote: '© 2026 Claire Vance Advisory. Structured for Pocket Foyer.',
    socialLinks: [
      { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com' },
      { id: 'substack', label: 'Quarterly Monograph', url: 'https://substack.com' },
    ],
  },
};

export const PORTFOLIO_COLOR_PRESETS = [
  {
    id: 'cobalt-teal',
    name: 'Cobalt & Alpine Teal',
    accent: '#2563EB',
    accentHover: '#1D4ED8',
    accentSecondary: '#0D9488',
    accentWarm: '#D97706',
    canvasBg: '#F6F7FB',
    surfaceBg: '#FFFFFF',
  },
  {
    id: 'emerald-gold',
    name: 'Botanical Emerald & Ochre',
    accent: '#047857',
    accentHover: '#065F46',
    accentSecondary: '#0284C7',
    accentWarm: '#D97706',
    canvasBg: '#F4F8F6',
    surfaceBg: '#FFFFFF',
  },
  {
    id: 'indigo-coral',
    name: 'Royal Indigo & Vermilion',
    accent: '#4F46E5',
    accentHover: '#4338CA',
    accentSecondary: '#0D9488',
    accentWarm: '#E11D48',
    canvasBg: '#F7F6FA',
    surfaceBg: '#FFFFFF',
  },
  {
    id: 'burgundy-slate',
    name: 'Oxblood & Slate Blue',
    accent: '#9F1239',
    accentHover: '#881337',
    accentSecondary: '#1D4ED8',
    accentWarm: '#B45309',
    canvasBg: '#F9F6F6',
    surfaceBg: '#FFFFFF',
  },
];

export const PORTFOLIO_PERSONA_PRESETS: Array<{
  id: string;
  label: string;
  patch: Partial<PortfolioConfig>;
}> = [
  {
    id: 'commercial-strategist',
    label: 'Claire Vance · Commercial Strategist',
    patch: {},
  },
  {
    id: 'fractional-cfo',
    label: 'Marcus Reid · Fractional CFO & Capital Advisor',
    patch: {
      identity: {
        ...DEFAULT_PORTFOLIO_CONFIG.identity,
        brandWordmark: 'Marcus Reid',
        fullName: 'Marcus Reid',
        role: 'Fractional CFO & Institutional Capital Advisor',
        location: 'London · Amsterdam',
        nextWindowLabel: 'Next Mandate Window: Feb 2027',
        directEmail: 'marcus@reid-capital.co.uk',
        credentialsNote: '16 Years Corporate Finance · Former Group CFO, Meridian Logistics',
      },
      hero: {
        ...DEFAULT_PORTFOLIO_CONFIG.hero,
        eyebrowLocation: 'London & Amsterdam · Independent CFO Practice',
        headline: 'Financial architecture for capital-intensive ventures preparing for scale.',
        leadCopy:
          'I partner with founders and institutional boards to restructure unit economics, prepare Series B–D data rooms, and lead debt or equity refinancing.',
      },
    },
  },
];
