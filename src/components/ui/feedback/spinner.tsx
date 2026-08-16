import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export type SpinnerSize = 'sm' | 'md' | 'lg';
export type SpinnerTone = 'accent' | 'on-accent' | 'neutral' | 'current';

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  size?: SpinnerSize;
  tone?: SpinnerTone;
}

const sizes: Record<SpinnerSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
};

const tones: Record<SpinnerTone, string> = {
  accent: 'text-accent',
  'on-accent': 'text-white',
  neutral: 'text-content-tertiary',
  current: '',
};

export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(function Spinner(
  { size = 'md', tone = 'accent', className, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      role="status"
      aria-label="Loading"
      className={cn(
        'inline-block rounded-full border-2 border-current border-t-transparent animate-ds-spin',
        sizes[size],
        tones[tone],
        className,
      )}
      {...rest}
    />
  );
});
