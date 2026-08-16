import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface MarketingShellProps {
  topBar: ReactNode;
  banner?: ReactNode;
  footer: ReactNode;
  children: ReactNode;
  className?: string;
}

export function MarketingShell({
  topBar,
  banner,
  footer,
  children,
  className,
}: MarketingShellProps) {
  return (
    <div
      className={cn(
        'min-h-screen bg-surface-page text-content-primary flex flex-col',
        className,
      )}
    >
      {banner}
      {topBar}
      <main className="flex-1">{children}</main>
      {footer}
    </div>
  );
}
