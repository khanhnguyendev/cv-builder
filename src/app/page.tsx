import Link from 'next/link';
import { HAS_SUPABASE } from '@/lib/supabase/env';
import { supabaseServer } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const sb = supabaseServer();
  const userEmail = sb ? (await sb.auth.getUser()).data.user?.email ?? null : null;
  const signedIn = !!userEmail;

  return (
    <main className="min-h-screen">
      <header className="border-b border-ink-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="text-lg font-semibold tracking-tight">CV Builder</div>
          <nav className="flex items-center gap-2 text-sm">
            {signedIn && (
              <span className="text-ink-600 hidden sm:inline">{userEmail}</span>
            )}
            <Link href="/dashboard" className="btn">Open app</Link>
            {signedIn && (
              <form action="/auth/sign-out" method="post">
                <button className="btn btn-ghost" type="submit">Sign out</button>
              </form>
            )}
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
            Build a CV that actually gets read.
          </h1>
          <p className="mt-5 text-lg text-ink-600">
            A live-preview CV builder with ATS-friendly templates. Export to PDF, JSON, and CSV — with
            your data saved to your account, not just your browser.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/dashboard" className="btn btn-primary">Start building</Link>
            {!signedIn && <Link href="/sign-in" className="btn">Sign in</Link>}
          </div>
          {!HAS_SUPABASE && (
            <p className="mt-6 text-sm text-ink-500">
              Demo mode: CVs saved to your browser. Set <code className="rounded bg-ink-100 px-1">NEXT_PUBLIC_SUPABASE_URL</code> to enable accounts.
            </p>
          )}
        </div>

        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            ['Pixel-perfect PDF', 'What you see in the preview is what you export. No surprises.'],
            ['ATS-friendly', 'Templates and a built-in checker flag choices that break parsing.'],
            ['Own your data', 'Export JSON at any time. Re-import to restore 100%.'],
          ].map(([h, d]) => (
            <li key={h} className="card p-5">
              <div className="font-medium">{h}</div>
              <div className="mt-1 text-sm text-ink-600">{d}</div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
