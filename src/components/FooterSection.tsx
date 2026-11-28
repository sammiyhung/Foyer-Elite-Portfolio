import React, { useState } from 'react';
import { Check, Copy, SlidersHorizontal } from 'lucide-react';
import type { PortfolioConfig } from '../types/portfolio';

interface FooterSectionProps {
  config: PortfolioConfig;
  onOpenCustomizer: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  config,
  onOpenCustomizer,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(config.identity.directEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <footer
      className="relative z-10 border-t pb-24 pt-12 md:pb-12"
      style={{
        backgroundColor: 'var(--pf-canvas)',
        borderColor: 'var(--pf-border)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <div className="font-serif-display text-lg font-semibold text-[var(--pf-ink)]">
              {config.identity.brandWordmark}
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-[var(--pf-ink-muted)]">
              {config.footer.officeLine}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium text-[var(--pf-ink)] transition-colors hover:bg-[var(--pf-surface)]"
                style={{ borderColor: 'var(--pf-border)' }}
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-700" strokeWidth={2} />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[var(--pf-ink-muted)]" strokeWidth={1.8} />
                    <span>{config.identity.directEmail}</span>
                  </>
                )}
              </button>

              <span className="font-mono-tabular text-xs text-[var(--pf-ink-muted)]">
                {config.identity.phoneDisplay}
              </span>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm font-medium text-[var(--pf-ink-muted)]">
              {config.navigation.links.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="hover:text-[var(--pf-ink)] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              {config.footer.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--pf-ink)] transition-colors"
                >
                  {social.label}
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenCustomizer}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium text-[var(--pf-ink)] transition-colors hover:bg-[var(--pf-surface)]"
              style={{ borderColor: 'var(--pf-border)' }}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              <span>Pocket Foyer Live Customizer & JSON</span>
            </button>
          </div>
        </div>

        <div
          className="mt-10 flex flex-col justify-between gap-2 border-t pt-6 text-xs text-[var(--pf-ink-muted)] sm:flex-row sm:items-center"
          style={{ borderColor: 'var(--pf-border)' }}
        >
          <span>{config.footer.copyrightNote}</span>
          <span>
            {config.meta.templateName} · {config.meta.platform}
          </span>
        </div>
      </div>
    </footer>
  );
};
