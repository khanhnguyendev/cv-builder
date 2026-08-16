'use client';

import { useEffect, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { X, Info, CheckCircle2, AlertTriangle, AlertCircle } from '@/components/ui/icons';
import {
  IconMedallion,
  type IconMedallionTone,
} from '@/components/ui/data-display/icon-medallion';
import { Spinner } from '@/components/ui/feedback/spinner';

export type ToastTone = 'info' | 'success' | 'warning' | 'danger' | 'loading';

export interface ToastProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: ToastTone;
  title: ReactNode;
  body?: ReactNode;
  actions?: ReactNode;
  onDismiss?: () => void;
  duration?: number;
}

const toneToMedallion: Record<Exclude<ToastTone, 'loading'>, IconMedallionTone> = {
  info: 'info',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
};

const toneIconClass: Record<Exclude<ToastTone, 'loading'>, string> = {
  info: 'text-info',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
};

function toneIcon(tone: Exclude<ToastTone, 'loading'>): ReactNode {
  const cls = cn('h-[18px] w-[18px]', toneIconClass[tone]);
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

export function Toast({
  tone = 'info',
  title,
  body,
  actions,
  onDismiss,
  duration,
  className,
  ...rest
}: ToastProps) {
  const isLoading = tone === 'loading';
  const effectiveDuration = duration ?? (isLoading ? 0 : 4500);

  useEffect(() => {
    if (!effectiveDuration || effectiveDuration <= 0) return;
    if (!onDismiss) return;
    const timer = window.setTimeout(onDismiss, effectiveDuration);
    return () => window.clearTimeout(timer);
  }, [effectiveDuration, onDismiss]);

  return (
    <div
      role="status"
      className={cn(
        'relative w-[366px] bg-surface-overlay border border-stroke-subtle',
        'rounded-ds-lg shadow-ds-lg p-3.5 flex gap-3 items-start',
        'overflow-hidden animate-ds-toast-in',
        className,
      )}
      {...rest}
    >
      {isLoading ? (
        <span className="inline-flex h-11 w-11 items-center justify-center">
          <Spinner size="md" tone="accent" />
        </span>
      ) : (
        <IconMedallion tone={toneToMedallion[tone]} size="sm">
          {toneIcon(tone)}
        </IconMedallion>
      )}
      <div className="min-w-0 flex-1">
        <div className="text-ds-sm font-semibold text-content-primary">{title}</div>
        {body && (
          <div className="text-ds-xs text-content-secondary mt-1">{body}</div>
        )}
        {actions && <div className="mt-2 flex gap-3">{actions}</div>}
      </div>
      {!isLoading && onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss"
          className={cn(
            'inline-flex h-6 w-6 items-center justify-center rounded-ds-sm shrink-0',
            'text-content-tertiary hover:bg-surface-sunken hover:text-content-primary',
            'transition-colors duration-ds-fast ease-ds-standard',
            'focus-visible:outline-none focus-visible:shadow-ds-focus',
          )}
        >
          <X className="h-3.5 w-3.5" aria-hidden />
        </button>
      )}
      {!isLoading && effectiveDuration > 0 && (
        <span
          aria-hidden
          className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-accent"
          style={{
            animation: `ds-toast-progress ${effectiveDuration}ms linear forwards`,
          }}
        />
      )}
      <style>{`
        @keyframes ds-toast-progress {
          from { transform: scaleX(1); }
          to { transform: scaleX(0); }
        }
      `}</style>
    </div>
  );
}

export interface ToastViewportProps extends HTMLAttributes<HTMLDivElement> {}

export function ToastViewport({ className, children, ...rest }: ToastViewportProps) {
  return (
    <div
      className={cn(
        'fixed bottom-4 right-4 z-50 flex flex-col gap-2 items-end pointer-events-none',
        '[&>*]:pointer-events-auto',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
