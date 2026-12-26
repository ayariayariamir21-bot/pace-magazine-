import type { ReactNode } from 'react';

interface CategoryBadgeProps {
  children: ReactNode;
  variant?: 'accent' | 'dark' | 'light' | 'outline';
  className?: string;
}

const BADGE_VARIANTS = {
  accent: 'bg-[#F36B32] text-white',
  dark: 'bg-[#111111] text-white',
  light: 'bg-white text-[#111111]',
  outline: 'border border-[#111111]/25 bg-transparent text-[#111111]',
};

export function CategoryBadge({
  children,
  variant = 'accent',
  className = '',
}: CategoryBadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${BADGE_VARIANTS[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
