'use client';

import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';

import { Button } from '@/components/ui/forms/button';
import { FloatingLabelInput } from '@/components/ui/forms/floating-label-input';
import { Divider } from '@/components/ui/typography/divider';
import { Banner } from '@/components/ui/feedback/banner';
import { IconMedallion } from '@/components/ui/data-display/icon-medallion';
import { Mail, ArrowLeft } from '@/components/ui/icons';

const GoogleMark = () => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">
    <path
      fill="#4285F4"
      d="M17.64 9.2c0-.64-.06-1.25-.17-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62Z"
    />
    <path
      fill="#34A853"
      d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.81.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.92v2.33A9 9 0 0 0 9 18Z"
    />
    <path
      fill="#FBBC05"
      d="M3.97 10.72A5.4 5.4 0 0 1 3.68 9c0-.6.1-1.18.29-1.72V4.95H.92A9 9 0 0 0 0 9c0 1.45.35 2.83.92 4.05l3.05-2.33Z"
    />
    <path
      fill="#EA4335"
      d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.9 11.43 0 9 0A9 9 0 0 0 .92 4.95L3.97 7.28C4.68 5.16 6.66 3.58 9 3.58Z"
    />
  </svg>
);

export function SignInForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'sent' | 'error'>('idle');
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const siteUrl = () =>
    process.env.NEXT_PUBLIC_SITE_URL ||
    (typeof window !== 'undefined' ? window.location.origin : '');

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
      <div className="flex flex-col items-center text-center gap-4">
        <IconMedallion tone="success" size="lg">
          <Mail className="h-6 w-6" />
        </IconMedallion>
        <div>
          <h2 className="font-display text-ds-xl font-semibold tracking-ds-display text-content-primary">
            Check your inbox
          </h2>
          <p className="text-ds-sm text-content-secondary mt-2">
            We sent a magic link to <strong>{email}</strong>. It expires in 15 minutes.
          </p>
        </div>
        <Button
          variant="secondary"
          size="lg"
          fullWidth
          leadingIcon={<ArrowLeft className="h-4 w-4" />}
          onClick={() => setStatus('idle')}
        >
          Use a different email
        </Button>
      </div>
    );
  }

  const busy = googleLoading || status === 'loading';

  return (
    <div className="space-y-5">
      <Button
        type="button"
        variant="secondary"
        size="lg"
        fullWidth
        leadingIcon={<GoogleMark />}
        loading={googleLoading}
        disabled={busy}
        onClick={onGoogle}
      >
        {googleLoading ? 'Redirecting…' : 'Continue with Google'}
      </Button>

      <Divider label="or continue with email" />

      <form onSubmit={onSubmit} className="space-y-3" noValidate>
        <FloatingLabelInput
          label="Email address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          invalid={!!error && status !== 'loading'}
          required
        />
        {error && (
          <Banner tone="danger" title={error} />
        )}
        <Button type="submit" size="lg" fullWidth loading={status === 'loading'} disabled={busy}>
          Send magic link
        </Button>
      </form>
    </div>
  );
}
