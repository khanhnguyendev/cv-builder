import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

export interface AuthShellProps {
  backHref?: string;
  backLabel?: string;
  children: ReactNode;
  className?: string;
}

export function AuthShell({
  backHref = '/',
  backLabel = 'Back to homepage',
  children,
  className,
}: AuthShellProps) {
  return (
    <div
      className={cn(
        'relative min-h-screen w-full overflow-hidden text-content-primary',
        'bg-[radial-gradient(circle_at_center,var(--surface-raised),var(--surface-page))]',
        className,
      )}
    >
      <Link
        href={backHref}
        className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10 inline-flex items-center gap-2 h-[36px] px-2.5 sm:px-3 rounded-ds-md text-content-secondary hover:text-content-primary hover:bg-surface-sunken text-ds-sm font-medium transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span className="hidden sm:inline">{backLabel}</span>
      </Link>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.05]"
      >
        <span className="font-display text-[160px] sm:text-[220px] lg:text-[300px] font-semibold tracking-ds-display leading-none select-none">
          CV
        </span>
      </div>
      <div className="relative z-[1] min-h-screen flex items-center justify-center p-4 sm:p-6">
        {children}
      </div>
    </div>
  );
}
