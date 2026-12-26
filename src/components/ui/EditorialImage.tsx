import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  label?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  label = 'PACE',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src.trim()) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1f1f1d] via-[#111111] to-[#2c1a12] p-6 text-center text-white ${className}`}
      >
        <span className="font-[var(--font-condensed)] text-4xl font-extrabold uppercase tracking-[0.2em] text-[#F36B32]">
          {label}
        </span>
        <span className="mt-2 line-clamp-2 max-w-[220px] text-[10px] uppercase tracking-[0.18em] text-white/60">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={loading === 'eager' ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
