'use client';

import { createBrowserClient } from '@supabase/ssr';
import { HAS_SUPABASE, SUPABASE_ANON, SUPABASE_URL } from './env';

let cached: ReturnType<typeof createBrowserClient> | null = null;

export function supabaseBrowser() {
  if (!HAS_SUPABASE) return null;
  if (!cached) {
    cached = createBrowserClient(SUPABASE_URL, SUPABASE_ANON);
  }
  return cached;
}
