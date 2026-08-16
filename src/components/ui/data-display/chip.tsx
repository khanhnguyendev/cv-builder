import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Plus, Check, X } from '@/components/ui/icons';

export type ChipVariant =
  | 'default'
  | 'add-dashed'
  | 'section-installed'
  | 'section-available';

export interface ChipProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'onClick'> {
  variant?: ChipVariant;
  leadingIcon?: ReactNode;
  onRemove?: () => void;
  onClick?: () => void;
  children: ReactNode;
}

const variants: Record<ChipVariant, string> = {
  default: 'bg-surface-sunken text-content-secondary border border-transparent',
  'add-dashed':
    'bg-transparent text-content-secondary border border-dashed border-stroke-strong hover:border-accent hover:text-accent',
  'section-installed':
    'bg-surface-sunken text-content-secondary border border-transparent',
  'section-available':
    'bg-surface-raised text-content-primary border border-stroke-strong hover:border-accent',
};

export const Chip = forwardRef<HTMLSpanElement, ChipProps>(function Chip(
  {
    variant = 'default',
    leadingIcon,
    onRemove,
    onClick,
    className,
    children,
    ...rest
  },
  ref,
) {
  const defaultLeading: ReactNode =
    variant === 'add-dashed' || variant === 'section-available' ? (
      <Plus className="h-3.5 w-3.5" aria-hidden />
    ) : variant === 'section-installed' ? (
      <Check className="h-3.5 w-3.5 text-accent" aria-hidden />
    ) : null;

  const leading = leadingIcon ?? defaultLeading;
  const interactive = Boolean(onClick);
  const showRemove = variant === 'default' && Boolean(onRemove);

  return (
    <span
      ref={ref}
      onClick={onClick}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      className={cn(
        'inline-flex items-center gap-1.5 h-[26px] px-3 rounded-full text-ds-xs font-medium whitespace-nowrap select-none',
        'transition-colors duration-ds-fast ease-ds-standard',
        interactive && 'cursor-pointer focus-visible:outline-none focus-visible:shadow-ds-focus',
        variants[variant],
        className,
      )}
      {...rest}
    >
      {leading}
      {children}
      {showRemove && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onRemove?.();
          }}
          aria-label="Remove"
          className={cn(
            '-mr-1 ml-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full',
            'text-content-tertiary hover:bg-neutral-200 hover:text-content-primary',
            'transition-colors duration-ds-fast ease-ds-standard',
            'focus-visible:outline-none focus-visible:shadow-ds-focus',
          )}
        >
          <X className="h-3 w-3" aria-hidden />
        </button>
      )}
    </span>
  );
});
