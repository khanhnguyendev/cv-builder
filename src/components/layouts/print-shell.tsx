import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface PrintShellProps {
  toolbar?: ReactNode;
  children: ReactNode;
  printMode?: boolean;
  className?: string;
}

export function PrintShell({ toolbar, children, printMode = false, className }: PrintShellProps) {
  return (
    <div
      className={cn(
        'min-h-screen text-content-primary flex flex-col',
        printMode ? 'bg-white' : 'bg-surface-sunken',
        className,
      )}
    >
      {!printMode && toolbar}
      <div
        className={cn(
          'flex-1 flex flex-col items-center gap-6',
          printMode ? 'p-0' : 'px-8 py-10',
        )}
      >
        {children}
      </div>
    </div>
  );
}
