'use client';

import {
  forwardRef,
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { cn } from '@/lib/utils';

export interface FloatingLabelInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: string;
  invalid?: boolean;
  helper?: ReactNode;
}

export const FloatingLabelInput = forwardRef<HTMLInputElement, FloatingLabelInputProps>(
  function FloatingLabelInput(
    {
      label,
      invalid = false,
      helper,
      id,
      className,
      disabled,
      value,
      defaultValue,
      onFocus,
      onBlur,
      onChange,
      ...rest
    },
    ref,
  ) {
    const autoId = useId();
    const inputId = id ?? autoId;

    const isControlled = value !== undefined;
    const [focused, setFocused] = useState(false);
    const [internalValue, setInternalValue] = useState<string>(
      defaultValue !== undefined ? String(defaultValue) : '',
    );

    const currentValue = isControlled ? String(value ?? '') : internalValue;
    const filled = currentValue.length > 0;
    const raised = focused || filled;

    return (
      <div className={cn('w-full', className)}>
        <div
          className={cn(
            'relative flex h-[52px] w-full items-end rounded-ds-md border bg-surface-raised transition-colors',
            invalid
              ? 'border-danger border-2'
              : focused
                ? 'border-accent border-2 shadow-ds-focus'
                : 'border-stroke-strong',
            disabled && 'bg-surface-sunken opacity-70 pointer-events-none',
          )}
        >
          <label
            htmlFor={inputId}
            className={cn(
              'pointer-events-none absolute left-3 transition-all duration-ds-fast ease-ds-standard',
              raised
                ? 'top-1.5 text-ds-xs font-semibold uppercase tracking-ds-wide text-content-tertiary'
                : 'top-1/2 -translate-y-1/2 text-[14px] text-content-tertiary',
              invalid && raised && 'text-danger-fg',
              !invalid && focused && raised && 'text-accent',
            )}
          >
            {label}
          </label>
          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            aria-invalid={invalid || undefined}
            value={isControlled ? value : undefined}
            defaultValue={isControlled ? undefined : defaultValue}
            onFocus={(e) => {
              setFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              onBlur?.(e);
            }}
            onChange={(e) => {
              if (!isControlled) setInternalValue(e.target.value);
              onChange?.(e);
            }}
            className={cn(
              'peer w-full bg-transparent px-3 pb-1.5 pt-6 text-[14px] text-content-primary outline-none',
              'placeholder:text-transparent',
            )}
            {...rest}
          />
        </div>
        {helper && (
          <p
            className={cn(
              'mt-1.5 text-ds-xs',
              invalid ? 'text-danger-fg' : 'text-content-tertiary',
            )}
          >
            {helper}
          </p>
        )}
      </div>
    );
  },
);
