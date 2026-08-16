'use client';

import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { Check } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  label?: ReactNode;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, className, disabled, ...rest },
  ref,
) {
  return (
    <label
      className={cn(
        'inline-flex items-center gap-2 select-none',
        disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer',
        className,
      )}
    >
      <span className="relative inline-flex h-[17px] w-[17px] shrink-0 items-center justify-center">
        <input
          ref={ref}
          type="checkbox"
          disabled={disabled}
          className="peer absolute inset-0 h-[17px] w-[17px] cursor-inherit opacity-0"
          {...rest}
        />
        <span
          aria-hidden
          className={cn(
            'pointer-events-none absolute inset-0 inline-flex items-center justify-center ' +
              'rounded-[4px] border border-stroke-strong bg-surface-raised ' +
              'transition-colors duration-ds-fast ease-ds-standard ' +
              'peer-checked:border-accent peer-checked:bg-accent ' +
              'peer-focus-visible:shadow-ds-focus ' +
              'peer-disabled:opacity-70',
          )}
        />
        <Check
          aria-hidden
          strokeWidth={3}
          className="pointer-events-none relative h-3 w-3 text-accent-fg opacity-0 peer-checked:opacity-100"
        />
      </span>
      {label && (
        <span className="text-ds-sm text-content-primary">{label}</span>
      )}
    </label>
  );
});
