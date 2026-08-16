import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type DividerOrientation = 'horizontal' | 'vertical';

export interface DividerProps {
  orientation?: DividerOrientation;
  className?: string;
  label?: ReactNode;
}

export function Divider({
  orientation = 'horizontal',
  className,
  label,
}: DividerProps) {
  if (orientation === 'vertical') {
    return (
      <span
        role="separator"
        aria-orientation="vertical"
        className={cn('inline-block h-6 w-px bg-stroke-subtle', className)}
      />
    );
  }

  if (label) {
    return (
      <div
        role="separator"
        aria-orientation="horizontal"
        className={cn('flex w-full items-center', className)}
      >
        <span className="h-px flex-1 bg-stroke-subtle" />
        <span className="px-3 text-ds-xs uppercase tracking-ds-wide text-content-tertiary">
          {label}
        </span>
        <span className="h-px flex-1 bg-stroke-subtle" />
      </div>
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className={cn('h-px w-full bg-stroke-subtle', className)}
    />
  );
}
