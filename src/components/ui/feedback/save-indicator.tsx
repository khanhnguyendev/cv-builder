import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { Cloud, CloudOff, AlertCircle } from '@/components/ui/icons';
import { Spinner } from '@/components/ui/feedback/spinner';

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'offline' | 'error';

export interface SaveIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
  status: SaveStatus;
  savedAt?: string;
}

export const SaveIndicator = forwardRef<HTMLSpanElement, SaveIndicatorProps>(
  function SaveIndicator({ status, savedAt, className, ...rest }, ref) {
    let leading: React.ReactNode = null;
    let label = '';

    switch (status) {
      case 'idle':
        leading = <Cloud className="h-3.5 w-3.5 text-neutral-400" aria-hidden />;
        label = 'Ready';
        break;
      case 'saving':
        leading = <Spinner size="sm" tone="current" className="text-info" />;
        label = 'Saving…';
        break;
      case 'saved':
        leading = (
          <span
            aria-hidden
            className="h-1.5 w-1.5 rounded-full bg-success animate-ds-pulse"
          />
        );
        label = `Saved${savedAt ? ' · ' + savedAt : ''}`;
        break;
      case 'offline':
        leading = <CloudOff className="h-3.5 w-3.5 text-neutral-500" aria-hidden />;
        label = 'Offline · queued';
        break;
      case 'error':
        leading = <AlertCircle className="h-3.5 w-3.5 text-danger" aria-hidden />;
        label = 'Save error';
        break;
    }

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center gap-2 h-[28px] px-3 rounded-full',
          'bg-surface-sunken text-ds-xs font-medium text-content-secondary',
          status === 'error' && 'text-danger-fg',
          className,
        )}
        {...rest}
      >
        {leading}
        <span>{label}</span>
      </span>
    );
  },
);
