'use client';

import { Minus, Plus } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

export interface StepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  format?: (value: number) => string;
  className?: string;
  decrementLabel?: string;
  incrementLabel?: string;
}

const defaultFormat = (v: number) => v.toString();

export function Stepper({
  value,
  onChange,
  min,
  max,
  step = 1,
  format = defaultFormat,
  className,
  decrementLabel = 'Decrease',
  incrementLabel = 'Increase',
}: StepperProps) {
  const atMin = min !== undefined && value - step < min;
  const atMax = max !== undefined && value + step > max;

  const decrement = () => {
    if (atMin) return;
    onChange(value - step);
  };
  const increment = () => {
    if (atMax) return;
    onChange(value + step);
  };

  const buttonBase =
    'inline-flex h-full w-[34px] items-center justify-center text-content-secondary ' +
    'transition-colors duration-ds-fast ease-ds-standard ' +
    'hover:bg-surface-sunken hover:text-content-primary ' +
    'focus-visible:outline-none focus-visible:shadow-ds-focus ' +
    'disabled:opacity-40 disabled:pointer-events-none';

  return (
    <div
      className={cn(
        'inline-flex h-[34px] items-stretch overflow-hidden rounded-ds-md border border-stroke-strong bg-surface-raised',
        className,
      )}
    >
      <button
        type="button"
        onClick={decrement}
        disabled={atMin}
        aria-label={decrementLabel}
        className={buttonBase}
      >
        <Minus className="h-3.5 w-3.5" aria-hidden />
      </button>
      <div className="inline-flex min-w-[52px] items-center justify-center border-l border-r border-stroke-subtle px-3 text-[13px] tabular-nums text-content-primary">
        {format(value)}
      </div>
      <button
        type="button"
        onClick={increment}
        disabled={atMax}
        aria-label={incrementLabel}
        className={buttonBase}
      >
        <Plus className="h-3.5 w-3.5" aria-hidden />
      </button>
    </div>
  );
}
