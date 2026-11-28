import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-[var(--pf-recessed)] text-[var(--pf-ink-muted)] ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="architectural-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative z-10 flex flex-col items-center gap-2 px-6 text-center">
          <ImageOff className="h-5 w-5 opacity-45" strokeWidth={1.5} aria-hidden="true" />
          {fallbackTitle && (
            <span className="font-serif-display text-sm font-medium text-[var(--pf-ink)]">
              {fallbackTitle}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[var(--pf-recessed)] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
