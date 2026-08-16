import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type IconMedallionTone =
  | 'neutral'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

export type IconMedallionSize = 'sm' | 'md' | 'lg';

export interface IconMedallionProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: IconMedallionTone;
  size?: IconMedallionSize;
  children: ReactNode;
}

const tones: Record<IconMedallionTone, string> = {
  neutral: 'bg-surface-sunken text-content-secondary',
  accent: 'bg-accent-soft text-accent',
  success: 'bg-success-soft text-success-fg',
  warning: 'bg-warning-soft text-warning-fg',
  danger: 'bg-danger-soft text-danger-fg',
  info: 'bg-info-soft text-info-fg',
};

const sizes: Record<IconMedallionSize, string> = {
  sm: 'h-11 w-11',
  md: 'h-[60px] w-[60px]',
  lg: 'h-[68px] w-[68px]',
};

export const IconMedallion = forwardRef<HTMLSpanElement, IconMedallionProps>(
  function IconMedallion(
    { tone = 'neutral', size = 'md', className, children, ...rest },
    ref,
  ) {
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex shrink-0 items-center justify-center rounded-ds-xl',
          tones[tone],
          sizes[size],
          className,
        )}
        {...rest}
      >
        {children}
      </span>
    );
  },
);
