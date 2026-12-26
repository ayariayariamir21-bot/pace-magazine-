import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'accent' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#111111] text-white hover:bg-[#F36B32] border border-[#111111] hover:border-[#F36B32]',
  accent:
    'bg-[#F36B32] text-white hover:bg-[#d9551e] border border-[#F36B32] hover:border-[#d9551e]',
  outline:
    'bg-transparent text-[#111111] border border-[#111111] hover:bg-[#111111] hover:text-white',
  ghost:
    'bg-transparent text-[#111111] border border-transparent hover:text-[#F36B32]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-xs tracking-[0.14em]',
  md: 'px-5 py-2.5 text-xs tracking-[0.14em]',
  lg: 'px-7 py-3.5 text-xs tracking-[0.16em]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 font-semibold uppercase transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
