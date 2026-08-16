import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import {
  Info,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  X,
} from '@/components/ui/icons';

export type BannerTone = 'info' | 'success' | 'warning' | 'danger';

export interface BannerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: BannerTone;
  icon?: ReactNode;
  title?: ReactNode;
  onDismiss?: () => void;
  action?: ReactNode;
}

const tones: Record<BannerTone, string> = {
  info: 'bg-info-soft border-info/20 text-info-fg',
  success: 'bg-success-soft border-success/20 text-success-fg',
  warning: 'bg-warning-soft border-warning/20 text-warning-fg',
  danger: 'bg-danger-soft border-danger/20 text-danger-fg',
};

const iconTones: Record<BannerTone, string> = {
  info: 'text-info',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
};

function defaultIcon(tone: BannerTone): ReactNode {
  const cls = cn('h-[18px] w-[18px]', iconTones[tone]);
  switch (tone) {
    case 'info':
      return <Info className={cls} aria-hidden />;
    case 'success':
      return <CheckCircle2 className={cls} aria-hidden />;
    case 'warning':
      return <AlertTriangle className={cls} aria-hidden />;
    case 'danger':
      return <AlertCircle className={cls} aria-hidden />;
  }
}

export const Banner = forwardRef<HTMLDivElement, BannerProps>(function Banner(
  {
    tone = 'info',
    icon,
    title,
    onDismiss,
    action,
    className,
    children,
    ...rest
  },
  ref,
) {
  return (
    <div
      ref={ref}
      role="alert"
      className={cn(
        'flex items-start gap-3 rounded-ds-md border p-3.5',
        tones[tone],
        className,
      )}
      {...rest}
    >
      <span className="mt-0.5 inline-flex shrink-0">{icon ?? defaultIcon(tone)}</span>
      <div className="min-w-0 flex-1">
        {title && (
          <div className="text-ds-sm font-semibold">{title}</div>
        )}
        {children && (
          <div className={cn('text-ds-sm opacity-90', title && 'mt-0.5')}>
            {children}
          </div>
        )}
      </div>
      {(action || onDismiss) && (
        <div className="flex items-center gap-2 shrink-0">
          {action}
          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss"
              className={cn(
                'inline-flex h-6 w-6 items-center justify-center rounded-ds-sm',
                'text-current opacity-70 hover:opacity-100 hover:bg-black/5',
                'transition-opacity duration-ds-fast ease-ds-standard',
                'focus-visible:outline-none focus-visible:shadow-ds-focus',
              )}
            >
              <X className="h-3.5 w-3.5" aria-hidden />
            </button>
          )}
        </div>
      )}
    </div>
  );
});
