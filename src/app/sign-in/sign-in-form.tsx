'use client';

import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';

export function SignInForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'sent' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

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
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
      const { error: err } = await sb.auth.signInWithOtp({
        email: trimmed,
        options: { emailRedirectTo: `${siteUrl}/auth/callback` },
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

  return (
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
        autoFocus
      />
      {error && <div className="field-error">{error}</div>}
      <button type="submit" className="btn btn-primary w-full" disabled={status === 'loading'}>
        {status === 'loading' ? 'Sending…' : 'Send magic link'}
      </button>
    </form>
  );
}
