import Link from 'next/link';
import { HAS_SUPABASE } from '@/lib/supabase/env';
import { SignInForm } from './sign-in-form';

export const dynamic = 'force-dynamic';

export default function SignInPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-sm card p-6">
        <h1 className="text-xl font-semibold">Sign in</h1>
        <p className="mt-1 text-sm text-ink-600">
          Continue with Google, or get a one-time link by email.
        </p>
        <div className="mt-6">
          {HAS_SUPABASE ? (
            <SignInForm />
          ) : (
            <div className="rounded-md bg-ink-100 p-4 text-sm text-ink-700">
              <div className="font-medium mb-1">Demo mode</div>
              Accounts are disabled until Supabase env vars are set. Your CVs still work — they&apos;re saved to this browser.
              <div className="mt-4">
                <Link href="/dashboard" className="btn btn-primary w-full">Continue to app</Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
