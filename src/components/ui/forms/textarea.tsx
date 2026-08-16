import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
  minRows?: number;
}

const base =
  'block w-full rounded-ds-md border bg-surface-raised text-content-primary ' +
  'border-stroke-strong p-3 text-[14px] resize-y outline-none transition-colors ' +
  'placeholder:text-content-tertiary ' +
  'focus:border-accent focus:shadow-ds-focus';

const invalidClass =
  'border-danger focus:border-danger focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--danger)_22%,transparent)]';

const disabledClass = 'bg-surface-sunken opacity-70 pointer-events-none';

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { invalid = false, minRows = 3, rows, disabled, className, ...rest },
  ref,
) {
  return (
    <textarea
      ref={ref}
      rows={rows ?? minRows}
      disabled={disabled}
      aria-invalid={invalid || undefined}
      className={cn(base, invalid && invalidClass, disabled && disabledClass, className)}
      {...rest}
    />
  );
});
