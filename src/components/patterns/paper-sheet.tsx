import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface PaperSheetProps extends HTMLAttributes<HTMLDivElement> {
  pageTag?: string;
  printMode?: boolean;
  children: ReactNode;
}

export const PaperSheet = forwardRef<HTMLDivElement, PaperSheetProps>(
  function PaperSheet(
    { pageTag, printMode = false, className, children, ...rest },
    ref,
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          'relative bg-white text-neutral-900',
          !printMode && 'shadow-ds-md rounded-ds-sm',
          className,
        )}
        style={{ width: 816, minHeight: 1056 }}
        {...rest}
      >
        {children}
        {pageTag && !printMode && (
          <span
            aria-hidden
            className={cn(
              'absolute bottom-4 right-4 rounded-full px-2.5 py-1',
              'bg-surface-sunken text-content-secondary',
              'text-ds-xs tabular-nums font-medium',
            )}
          >
            {pageTag}
          </span>
        )}
      </div>
    );
  },
);
