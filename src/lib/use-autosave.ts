'use client';

import { useEffect, useRef } from 'react';
import { cvRepo } from './cv-repo';
import { useEditor } from './editor-store';
import type { CV } from './cv-types';

const DEBOUNCE_MS = 800;
const QUEUE_KEY = 'cvbuilder:save-queue:v1';

type QueueItem = { cvId: string; title: string; data: CV['data']; ts: number };

function loadQueue(): QueueItem[] {
  if (typeof window === 'undefined') return [];
  try { return JSON.parse(window.localStorage.getItem(QUEUE_KEY) || '[]') as QueueItem[]; }
  catch { return []; }
}
function saveQueue(q: QueueItem[]) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(QUEUE_KEY, JSON.stringify(q));
}
function enqueue(item: QueueItem) {
  const q = loadQueue().filter((x) => x.cvId !== item.cvId);
  q.push(item);
  saveQueue(q);
}
function dequeueFor(cvId: string) {
  saveQueue(loadQueue().filter((x) => x.cvId !== cvId));
}

async function drainQueue(onError: (msg: string) => void) {
  const q = loadQueue();
  if (q.length === 0) return;
  const remaining: QueueItem[] = [];
  for (const item of q) {
    try {
      await cvRepo().update(item.cvId, { title: item.title, data: item.data });
    } catch (e) {
      remaining.push(item);
      onError(e instanceof Error ? e.message : 'sync failed');
    }
  }
  saveQueue(remaining);
}

export function useAutosave(cvId: string) {
  const cv = useEditor((s) => s.cv);
  const dirty = useEditor((s) => s.dirty);
  const setSaveState = useEditor((s) => s.setSaveState);
  const markClean = useEditor((s) => s.markClean);

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inflight = useRef(false);
  const latest = useRef<CV | null>(null);

  latest.current = cv;

  // schedule save when dirty
  useEffect(() => {
    if (!dirty || !cv || cv.id !== cvId) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      const c = latest.current;
      if (!c) return;
      if (inflight.current) return;
      inflight.current = true;

      const online = typeof navigator === 'undefined' ? true : navigator.onLine;
      if (!online) {
        enqueue({ cvId: c.id, title: c.title, data: c.data, ts: Date.now() });
        setSaveState('offline');
        inflight.current = false;
        return;
      }

      try {
        setSaveState('saving');
        await cvRepo().update(c.id, { title: c.title, data: c.data });
        dequeueFor(c.id);
        markClean();
        setSaveState('saved');
      } catch (err) {
        enqueue({ cvId: c.id, title: c.title, data: c.data, ts: Date.now() });
        setSaveState('offline', err instanceof Error ? err.message : 'save failed');
      } finally {
        inflight.current = false;
      }
    }, DEBOUNCE_MS);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [cv, dirty, cvId, setSaveState, markClean]);

  // retry queue on reconnect + on mount
  useEffect(() => {
    let cancelled = false;
    const tryDrain = async () => {
      if (typeof navigator !== 'undefined' && !navigator.onLine) return;
      await drainQueue(() => { if (!cancelled) setSaveState('offline'); });
      if (!cancelled) {
        const stillQueued = loadQueue().some((x) => x.cvId === cvId);
        if (!stillQueued) {
          // Drained data reflects the latest state we tried to save.
          // If the user hasn't typed something newer since, we're clean.
          markClean();
          if (!inflight.current) setSaveState('saved');
        }
      }
    };
    tryDrain();
    const onOnline = () => { tryDrain(); };
    window.addEventListener('online', onOnline);
    return () => { cancelled = true; window.removeEventListener('online', onOnline); };
  }, [cvId, setSaveState, markClean]);

  // warn on unload if dirty
  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      const s = useEditor.getState();
      if (s.dirty || s.saveState === 'saving' || s.saveState === 'offline') {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, []);
}
