import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  inputSize?: InputSize;
  invalid?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  wrapperClassName?: string;
}

const wrapperBase =
  'group flex items-center gap-2 rounded-ds-md border transition-colors ' +
  'bg-surface-raised border-stroke-strong text-content-primary ' +
  'focus-within:border-accent focus-within:shadow-ds-focus';

const invalidWrapper =
  'border-danger focus-within:border-danger focus-within:shadow-[0_0_0_3px_color-mix(in_srgb,var(--danger)_22%,transparent)]';

const disabledWrapper = 'bg-surface-sunken opacity-70 pointer-events-none';

const sizes: Record<InputSize, { wrap: string; input: string; icon: string }> = {
  sm: { wrap: 'h-[34px] px-2.5', input: 'text-[13px]', icon: 'h-4 w-4' },
  md: { wrap: 'h-[40px] px-3', input: 'text-[14px]', icon: 'h-4 w-4' },
  lg: { wrap: 'h-[52px] px-3.5', input: 'text-[15px]', icon: 'h-[18px] w-[18px]' },
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    inputSize = 'md',
    invalid = false,
    leadingIcon,
    trailingIcon,
    disabled,
    className,
    wrapperClassName,
    ...rest
  },
  ref,
) {
  const s = sizes[inputSize];
  return (
    <div
      className={cn(
        wrapperBase,
        s.wrap,
        invalid && invalidWrapper,
        disabled && disabledWrapper,
        wrapperClassName,
      )}
    >
      {leadingIcon && (
        <span className={cn('text-content-tertiary shrink-0', s.icon)} aria-hidden>
          {leadingIcon}
        </span>
      )}
      <input
        ref={ref}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        className={cn(
          'flex-1 min-w-0 bg-transparent outline-none placeholder:text-content-tertiary',
          s.input,
          className,
        )}
        {...rest}
      />
      {trailingIcon && (
        <span className={cn('text-content-tertiary shrink-0', s.icon)} aria-hidden>
          {trailingIcon}
        </span>
      )}
    </div>
  );
});
