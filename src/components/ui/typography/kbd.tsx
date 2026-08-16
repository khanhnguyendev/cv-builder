import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface KbdProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  className?: string;
}

export function Kbd({ children, className, ...rest }: KbdProps) {
  return (
    <kbd
      className={cn(
        'inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-ds-sm ' +
          'border border-stroke-strong bg-surface-sunken px-1.5 ' +
          'font-mono text-[11px] text-content-secondary',
        className,
      )}
      {...rest}
    >
      {children}
    </kbd>
  );
}
