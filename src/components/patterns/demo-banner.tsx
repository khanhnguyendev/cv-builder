'use client';

import { type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Info, X } from '@/components/ui/icons';

export interface DemoBannerProps extends HTMLAttributes<HTMLDivElement> {
  message?: ReactNode;
  onDismiss?: () => void;
}

export function DemoBanner({
  message = "You're viewing a demo — sign in to save your work.",
  onDismiss,
  className,
  ...rest
}: DemoBannerProps) {
  return (
    <div
      role="status"
      className={cn(
        'relative flex items-start sm:items-center gap-2 min-h-[36px] py-2 pl-4',
        onDismiss ? 'pr-11' : 'pr-4',
        'bg-info-soft text-info-fg text-[13px] sm:text-ds-sm font-medium justify-center text-center',
        className,
      )}
      {...rest}
    >
      <Info className="h-4 w-4 shrink-0 mt-0.5 sm:mt-0" aria-hidden />
      <span className="min-w-0 break-words">{message}</span>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss banner"
          className={cn(
            'absolute right-3 top-1/2 -translate-y-1/2',
            'inline-flex items-center justify-center h-6 w-6 rounded-ds-sm',
            'text-info-fg opacity-70 hover:opacity-100',
            'transition-opacity duration-ds-fast ease-ds-standard',
            'focus-visible:outline-none focus-visible:shadow-ds-focus',
          )}
        >
          <X className="h-3.5 w-3.5" aria-hidden />
        </button>
      )}
    </div>
  );
}
