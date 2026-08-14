import Link from 'next/link';
import { HAS_SUPABASE } from '@/lib/supabase/env';

export function TopNav({ userEmail }: { userEmail?: string | null }) {
  return (
    <header className="border-b border-ink-200 bg-white sticky top-0 z-30">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <div className="flex items-center gap-3">
          <Link href="/" className="font-semibold tracking-tight">CV Builder</Link>
          <Link href="/dashboard" className="text-sm text-ink-600 hover:text-ink-900">My CVs</Link>
        </div>
        <div className="flex items-center gap-3 text-sm">
          {HAS_SUPABASE ? (
            <>
              {userEmail && <span className="text-ink-600 hidden sm:inline">{userEmail}</span>}
              <form action="/auth/sign-out" method="post">
                <button className="btn btn-ghost" type="submit">Sign out</button>
              </form>
            </>
          ) : (
            <span className="text-xs rounded bg-ink-100 px-2 py-1 text-ink-600">Demo mode</span>
          )}
        </div>
      </div>
    </header>
  );
}
