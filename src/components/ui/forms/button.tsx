import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'dashed';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  loading?: boolean;
  iconOnly?: boolean;
  fullWidth?: boolean;
}

const base =
  'inline-flex items-center justify-center gap-2 font-medium rounded-ds-md ' +
  'transition-colors duration-ds-fast ease-ds-standard ' +
  'focus-visible:outline-none focus-visible:shadow-ds-focus ' +
  'disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap select-none ' +
  'active:scale-[0.98]';

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-accent-fg border border-transparent hover:bg-accent-hover',
  secondary:
    'bg-surface-raised text-content-primary border border-stroke-strong hover:bg-surface-sunken',
  ghost:
    'bg-transparent text-content-secondary border border-transparent hover:bg-surface-sunken hover:text-content-primary',
  danger: 'bg-danger text-white border border-transparent hover:brightness-95',
  dashed:
    'bg-transparent text-content-secondary border border-dashed border-stroke-strong hover:border-accent hover:text-accent',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-[34px] px-3 text-[13px]',
  md: 'h-[40px] px-4 text-[14px]',
  lg: 'h-[44px] px-5 text-[14.5px]',
  xl: 'h-[52px] px-6 text-[15px]',
};

const iconOnlySizes: Record<ButtonSize, string> = {
  sm: 'h-[34px] w-[34px] px-0',
  md: 'h-[40px] w-[40px] px-0',
  lg: 'h-[44px] w-[44px] px-0',
  xl: 'h-[52px] w-[52px] px-0',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    leadingIcon,
    trailingIcon,
    loading = false,
    iconOnly = false,
    fullWidth = false,
    disabled,
    className,
    children,
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        base,
        variants[variant],
        iconOnly ? iconOnlySizes[size] : sizes[size],
        fullWidth && 'w-full',
        className,
      )}
      {...rest}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-ds-spin" aria-hidden />
      ) : (
        leadingIcon
      )}
      {!iconOnly && children}
      {!loading && trailingIcon}
    </button>
  );
});
