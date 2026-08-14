'use client';

import { useEditor } from '@/lib/editor-store';

export function SaveIndicator() {
  const state = useEditor((s) => s.saveState);
  const err = useEditor((s) => s.lastError);

  const label: Record<typeof state, string> = {
    idle: 'Idle',
    saving: 'Saving…',
    saved: 'All changes saved',
    offline: 'Offline — will retry',
    error: 'Save error',
  };
  const cls: Record<typeof state, string> = {
    idle: 'text-ink-500',
    saving: 'text-ink-500',
    saved: 'text-green-700',
    offline: 'text-amber-700',
    error: 'text-red-700',
  };
  const dot: Record<typeof state, string> = {
    idle: 'bg-ink-300',
    saving: 'bg-ink-400 animate-pulse',
    saved: 'bg-green-500',
    offline: 'bg-amber-500',
    error: 'bg-red-500',
  };

  return (
    <div className={`flex items-center gap-2 text-xs ${cls[state]}`} title={err ?? undefined}>
      <span className={`inline-block h-2 w-2 rounded-full ${dot[state]}`} />
      {label[state]}
    </div>
  );
}
