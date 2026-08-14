import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { HAS_SUPABASE, SUPABASE_ANON, SUPABASE_URL } from './env';

export function supabaseServer() {
  if (!HAS_SUPABASE) return null;
  const store = cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_ANON, {
    cookies: {
      get: (name: string) => store.get(name)?.value,
      set: (name: string, value: string, options: CookieOptions) => {
        try { store.set({ name, value, ...options }); } catch { /* server component: ignore */ }
      },
      remove: (name: string, options: CookieOptions) => {
        try { store.set({ name, value: '', ...options }); } catch { /* server component: ignore */ }
      },
    },
  });
}
