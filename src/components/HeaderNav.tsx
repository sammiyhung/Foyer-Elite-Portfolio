import React from 'react';
import type { PortfolioNavLink } from '../types/portfolio';

interface HeaderNavProps {
  brandWordmark: string;
  links: PortfolioNavLink[];
  primaryCtaLabel: string;
  onPrimaryCtaClick: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  brandWordmark,
  links,
  primaryCtaLabel,
  onPrimaryCtaClick,
}) => {
  return (
    <header
      className="sticky top-0 z-40 h-[54px] md:h-16 border-b backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--pf-canvas) 88%, transparent)',
        borderColor: 'var(--pf-border)',
      }}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-serif-display text-lg font-semibold tracking-tight text-[var(--pf-ink)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--pf-accent)]"
        >
          {brandWordmark}
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--pf-ink-muted)]"
          aria-label="Primary navigation"
        >
          {links.slice(0, 5).map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[var(--pf-ink)] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[var(--pf-accent)] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--pf-accent)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onPrimaryCtaClick}
            className="min-h-[40px] md:min-h-[40px] cursor-pointer rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pf-accent)]"
            style={{
              backgroundColor: 'var(--pf-accent)',
            }}
          >
            {primaryCtaLabel}
          </button>
        </div>
      </div>
    </header>
  );
};
