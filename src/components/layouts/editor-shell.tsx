import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface EditorShellProps {
  topBar: ReactNode;
  sidebar: ReactNode;
  form: ReactNode;
  preview: ReactNode;
  banner?: ReactNode;
  className?: string;
}

export function EditorShell({
  topBar,
  sidebar,
  form,
  preview,
  banner,
  className,
}: EditorShellProps) {
  return (
    <div
      className={cn(
        'h-screen bg-surface-page text-content-primary flex flex-col overflow-hidden',
        className,
      )}
    >
      {topBar}
      {banner}
      <div className="flex-1 min-h-0 flex">
        <aside className="shrink-0 h-full">{sidebar}</aside>
        <section className="w-[452px] shrink-0 h-full overflow-y-auto border-r border-stroke-subtle bg-surface-raised">
          {form}
        </section>
        <section className="flex-1 min-w-0 h-full flex flex-col bg-surface-sunken">
          {preview}
        </section>
      </div>
    </div>
  );
}
