import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface AppShellProps {
  topBar: ReactNode;
  children: ReactNode;
  className?: string;
}

export function AppShell({ topBar, children, className }: AppShellProps) {
  return (
    <div className={cn('min-h-screen bg-surface-page text-content-primary flex flex-col', className)}>
      {topBar}
      <main className="flex-1 min-h-0">{children}</main>
    </div>
  );
}
