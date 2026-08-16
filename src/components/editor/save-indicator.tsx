'use client';

import { useEditor } from '@/lib/editor-store';
import {
  SaveIndicator as SaveIndicatorPill,
  type SaveStatus,
} from '@/components/ui/feedback/save-indicator';

export function SaveIndicator() {
  const status = useEditor((s) => s.saveState) as SaveStatus;
  const err = useEditor((s) => s.lastError);
  return <SaveIndicatorPill status={status} title={err ?? undefined} />;
}
