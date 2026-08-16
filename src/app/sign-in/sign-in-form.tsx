'use client';

import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';

export function SignInForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'sent' | 'error'>('idle');
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const siteUrl = () =>
    process.env.NEXT_PUBLIC_SITE_URL || (typeof window !== 'undefined' ? window.location.origin : '');

  const onGoogle = async () => {
    setError(null);
    setGoogleLoading(true);
    try {
      const sb = supabaseBrowser();
      if (!sb) throw new Error('Auth not configured');
      const { error: err } = await sb.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: `${siteUrl()}/auth/callback` },
      });
      if (err) throw err;
    } catch (err) {
      setGoogleLoading(false);
      setError(err instanceof Error ? err.message : 'Failed to start Google sign-in.');
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setStatus('loading');
    try {
      const sb = supabaseBrowser();
      if (!sb) throw new Error('Auth not configured');
      const { error: err } = await sb.auth.signInWithOtp({
        email: trimmed,
        options: { emailRedirectTo: `${siteUrl()}/auth/callback` },
      });
      if (err) throw err;
      setStatus('sent');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Failed to send magic link.');
    }
  };

  if (status === 'sent') {
    return (
      <div className="rounded-md bg-green-50 text-green-800 p-4 text-sm">
        Check your inbox at <b>{email}</b> for a sign-in link.
      </div>
    );
  }

  const busy = googleLoading || status === 'loading';

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onGoogle}
        disabled={busy}
        className="btn w-full flex items-center justify-center gap-2 border border-ink-200 bg-white text-ink-900 hover:bg-ink-50"
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">
          <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.17-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62Z"/>
          <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.81.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.92v2.33A9 9 0 0 0 9 18Z"/>
          <path fill="#FBBC05" d="M3.97 10.72A5.4 5.4 0 0 1 3.68 9c0-.6.1-1.18.29-1.72V4.95H.92A9 9 0 0 0 0 9c0 1.45.35 2.83.92 4.05l3.05-2.33Z"/>
          <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.9 11.43 0 9 0A9 9 0 0 0 .92 4.95L3.97 7.28C4.68 5.16 6.66 3.58 9 3.58Z"/>
        </svg>
        {googleLoading ? 'Redirecting…' : 'Continue with Google'}
      </button>

      <div className="flex items-center gap-3 text-xs text-ink-500">
        <div className="h-px flex-1 bg-ink-200" />
        <span>or</span>
        <div className="h-px flex-1 bg-ink-200" />
      </div>

      <form onSubmit={onSubmit} className="space-y-3" noValidate>
        <label className="label" htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          className={`input ${error ? 'input-error' : ''}`}
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        {error && <div className="field-error">{error}</div>}
        <button type="submit" className="btn btn-primary w-full" disabled={busy}>
          {status === 'loading' ? 'Sending…' : 'Send magic link'}
        </button>
      </form>
    </div>
  );
}
