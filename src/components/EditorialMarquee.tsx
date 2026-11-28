import React from 'react';

interface EditorialMarqueeProps {
  items: string[];
}

export const EditorialMarquee: React.FC<EditorialMarqueeProps> = ({ items }) => {
  if (!items.length) return null;

  const track = [...items, ...items, ...items];
  const dotColors = [
    'var(--pf-accent)',
    'var(--pf-accent-secondary)',
    'var(--pf-accent-warm)',
  ];

  return (
    <div
      className="relative overflow-hidden border-y py-3.5"
      style={{
        borderColor: 'var(--pf-border)',
        backgroundColor: 'var(--pf-surface)',
      }}
      aria-label="Core advisory focus areas"
    >
      <div className="animate-pf-marquee flex w-max items-center">
        {track.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center">
            <span className="px-5 text-xs sm:text-sm font-medium tracking-wide text-[var(--pf-ink-muted)] whitespace-nowrap">
              {item}
            </span>
            <span
              className="text-sm font-bold"
              style={{ color: dotColors[idx % dotColors.length] }}
              aria-hidden="true"
            >
              ·
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
