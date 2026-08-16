import { forwardRef, type SelectHTMLAttributes } from 'react';
import { ChevronDown } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

export type SelectSize = 'sm' | 'md' | 'lg';

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  selectSize?: SelectSize;
  invalid?: boolean;
  wrapperClassName?: string;
}

const sizes: Record<SelectSize, { wrap: string; text: string }> = {
  sm: { wrap: 'h-[34px] pl-2.5 pr-8', text: 'text-[13px]' },
  md: { wrap: 'h-[40px] pl-3 pr-9', text: 'text-[14px]' },
  lg: { wrap: 'h-[52px] pl-3.5 pr-10', text: 'text-[15px]' },
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { selectSize = 'md', invalid = false, disabled, className, wrapperClassName, children, ...rest },
  ref,
) {
  const s = sizes[selectSize];
  return (
    <div
      className={cn(
        'relative inline-flex w-full items-center rounded-ds-md border transition-colors',
        'bg-surface-raised border-stroke-strong text-content-primary',
        'focus-within:border-accent focus-within:shadow-ds-focus',
        invalid &&
          'border-danger focus-within:border-danger focus-within:shadow-[0_0_0_3px_color-mix(in_srgb,var(--danger)_22%,transparent)]',
        disabled && 'bg-surface-sunken opacity-70 pointer-events-none',
        s.wrap,
        wrapperClassName,
      )}
    >
      <select
        ref={ref}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        className={cn(
          'w-full bg-transparent outline-none appearance-none pr-1',
          s.text,
          className,
        )}
        {...rest}
      >
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 h-4 w-4 text-content-tertiary"
        aria-hidden
      />
    </div>
  );
});
