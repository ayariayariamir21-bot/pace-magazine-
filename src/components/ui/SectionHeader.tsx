import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  dark?: boolean;
  as?: 'h1' | 'h2';
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  action,
  dark = false,
  as = 'h2',
}: SectionHeaderProps) {
  const HeadingTag = as;
  return (
    <div
      className={`flex flex-col justify-between gap-6 border-b pb-6 md:flex-row md:items-end ${
        dark ? 'border-white/15' : 'border-[#deded9]'
      }`}
    >
      <div className="max-w-2xl">
        <div className="mb-3 flex items-center gap-3">
          <span className="inline-block h-[2px] w-7 bg-[#F36B32]" aria-hidden="true" />
          <span
            className={`text-[11px] font-bold uppercase tracking-[0.22em] ${
              dark ? 'text-[#F36B32]' : 'text-[#F36B32]'
            }`}
          >
            {eyebrow}
          </span>
        </div>
        <HeadingTag
          className={`font-[var(--font-display)] text-3xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-4xl lg:text-5xl ${
            dark ? 'text-white' : 'text-[#111111]'
          }`}
        >
          {title}
        </HeadingTag>
        {subtitle && (
          <p
            className={`mt-3 text-sm leading-relaxed sm:text-base ${
              dark ? 'text-white/70' : 'text-[#777777]'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
