import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#fbe9d8] via-[#f5e3d3] to-[#f0d5c0] text-[#5b4e45] p-6 ${className}`}
      >
        <div className="w-11 h-11 rounded-2xl bg-white/80 border border-[#c44a22]/20 flex items-center justify-center mb-3 shadow-sm">
          <Layers className="w-5 h-5 text-[#c44a22]" aria-hidden="true" />
        </div>
        {fallbackLabel && (
          <span className="text-sm font-medium text-[#1d1714] text-center">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
