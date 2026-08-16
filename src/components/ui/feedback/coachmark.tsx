import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/forms/button';

export type CoachmarkPointerSide = 'top' | 'bottom' | 'left' | 'right';

export interface CoachmarkProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  open: boolean;
  title?: ReactNode;
  children: ReactNode;
  stepIndex?: number;
  stepTotal?: number;
  onNext?: () => void;
  nextLabel?: string;
  newBadge?: boolean;
  pointerSide?: CoachmarkPointerSide;
}

const pointerPositions: Record<CoachmarkPointerSide, string> = {
  top: 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45',
  bottom: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-[225deg]',
  left: 'left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-45',
  right: 'right-0 top-1/2 translate-x-1/2 -translate-y-1/2 rotate-[135deg]',
};

export const Coachmark = forwardRef<HTMLDivElement, CoachmarkProps>(
  function Coachmark(
    {
      open,
      title,
      children,
      stepIndex,
      stepTotal,
      onNext,
      nextLabel = 'Got it',
      newBadge = true,
      pointerSide = 'bottom',
      className,
      ...rest
    },
    ref,
  ) {
    if (!open) return null;

    const showStep =
      typeof stepIndex === 'number' && typeof stepTotal === 'number';

    return (
      <div
        ref={ref}
        role="dialog"
        className={cn(
          'relative w-[260px] bg-surface-overlay border border-stroke-subtle',
          'rounded-ds-md shadow-ds-lg p-4',
          className,
        )}
        {...rest}
      >
        <span
          aria-hidden
          className={cn(
            'absolute h-2 w-2 bg-surface-overlay border-l border-t border-stroke-subtle',
            pointerPositions[pointerSide],
          )}
        />
        {newBadge && (
          <span
            className={cn(
              'absolute top-3 right-3 inline-flex items-center h-[18px] px-2',
              'rounded-full bg-accent-soft text-accent text-[10px] font-semibold uppercase tracking-ds-wide',
            )}
          >
            New
          </span>
        )}
        {title && (
          <div
            className={cn(
              'text-ds-sm font-semibold text-content-primary',
              newBadge && 'pr-12',
            )}
          >
            {title}
          </div>
        )}
        <div className="text-ds-xs text-content-secondary mt-1">{children}</div>
        <div className="flex items-center justify-between mt-3">
          <span className="text-ds-xs text-content-tertiary">
            {showStep ? `${stepIndex! + 1} of ${stepTotal}` : ''}
          </span>
          {onNext && (
            <Button size="sm" variant="primary" onClick={onNext}>
              {nextLabel}
            </Button>
          )}
        </div>
      </div>
    );
  },
);
