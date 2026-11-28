import React from 'react';
import { Briefcase, Calendar, Compass, Layers } from 'lucide-react';

interface MobileThumbDockProps {
  activeSection: string;
}

export const MobileThumbDock: React.FC<MobileThumbDockProps> = ({ activeSection }) => {
  const items = [
    { id: 'top', label: 'Overview', href: '#top', icon: Compass },
    { id: 'mandates', label: 'Mandates', href: '#mandates', icon: Layers },
    { id: 'impact', label: 'Impact', href: '#impact', icon: Briefcase },
    { id: 'briefing', label: 'Briefing', href: '#briefing', icon: Calendar },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="pb-safe fixed right-0 bottom-0 left-0 z-40 border-t backdrop-blur-md md:hidden"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--pf-surface) 92%, transparent)',
        borderColor: 'var(--pf-border)',
      }}
    >
      <div className="grid h-14 grid-cols-4 items-center">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--pf-accent)]"
              style={{
                color: isActive ? 'var(--pf-accent)' : 'var(--pf-ink-muted)',
              }}
            >
              <Icon className="h-[19px] w-[19px]" strokeWidth={isActive ? 2.1 : 1.75} aria-hidden="true" />
              <span className="text-[10px] font-semibold tracking-tight whitespace-nowrap">
                {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
};
