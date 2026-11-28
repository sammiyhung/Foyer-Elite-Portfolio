import React from 'react';
import { motion } from 'motion/react';
import type { PortfolioTestimonial } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface TestimonialsSectionProps {
  heading: string;
  subheading: string;
  testimonials: PortfolioTestimonial[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  heading,
  subheading,
  testimonials,
}) => {
  if (!testimonials.length) return null;

  const accents = ['var(--pf-accent)', 'var(--pf-accent-secondary)'];

  return (
    <section
      id="endorsements"
      className="relative z-10 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif-display text-balance text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-[var(--pf-ink)]">
            {heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--pf-ink-muted)]">
            {subheading}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {testimonials.map((item, idx) => {
            const tone = accents[idx % accents.length];
            return (
              <motion.blockquote
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border p-6 sm:p-8"
                style={{
                  backgroundColor: 'var(--pf-surface)',
                  borderColor: 'var(--pf-border)',
                }}
              >
                <div
                  className="absolute inset-x-0 top-0 h-1"
                  style={{ backgroundColor: tone }}
                  aria-hidden="true"
                />

                <div>
                  <div
                    className="text-xs font-semibold"
                    style={{ color: tone }}
                  >
                    {item.mandateContext}
                  </div>
                  <p className="font-serif-display mt-4 text-lg sm:text-[19px] leading-relaxed text-[var(--pf-ink)]">
                    “{item.quote}”
                  </p>
                </div>

                <footer
                  className="mt-7 flex items-center gap-4 border-t pt-5"
                  style={{ borderColor: 'var(--pf-border)' }}
                >
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[var(--pf-border)]">
                    <ResilientImage
                      src={item.avatarUrl}
                      alt={item.avatarAlt}
                      fallbackTitle={item.authorName}
                      className="h-full w-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--pf-ink)] truncate">
                      {item.authorName}
                    </div>
                    <div className="text-xs text-[var(--pf-ink-muted)] truncate">
                      {item.authorRole} · {item.organization}
                    </div>
                  </div>
                </footer>
              </motion.blockquote>
            );
          })}
        </div>
      </div>
    </section>
  );
};
