'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/forms/button';
import { FloatingLabelInput } from '@/components/ui/forms/floating-label-input';
import { Divider } from '@/components/ui/typography/divider';
import { IconMedallion } from '@/components/ui/data-display/icon-medallion';
import { Mail } from '@/components/ui/icons';
import { AuthCard } from '@/components/patterns';
import { AuthShell } from '@/components/layouts';

type SignInState = 'form' | 'sent';

export interface SignInPageProps {
  className?: string;
}

export function SignInPage({ className }: SignInPageProps) {
  const [state, setState] = useState<SignInState>('form');
  const [email, setEmail] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (email.trim().length === 0) return;
    setState('sent');
  }

  return (
    <AuthShell className={className}>
      <AuthCard
        title="Welcome back"
        subtitle="Sign in to your workspace"
        footer={
          <p className="text-ds-xs text-content-tertiary text-center">
            By continuing you agree to the{' '}
            <a href="#" className="underline">
              Terms
            </a>{' '}
            and{' '}
            <a href="#" className="underline">
              Privacy Policy
            </a>
            .
          </p>
        }
      >
        {state === 'form' ? (
          <div className="flex flex-col gap-4">
            <Button
              type="button"
              variant="secondary"
              size="lg"
              fullWidth
              leadingIcon={
                <div className="h-4 w-4 rounded-full bg-gradient-to-tr from-[#EA4335] via-[#FBBC04] to-[#4285F4]" />
              }
            >
              Continue with Google
            </Button>
            <Divider label="or continue with email" />
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <FloatingLabelInput
                label="Email address"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <Button type="submit" variant="primary" size="lg" fullWidth>
                Send magic link
              </Button>
            </form>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col items-center">
              <IconMedallion tone="success" size="lg">
                <Mail className="h-6 w-6" />
              </IconMedallion>
              <h2 className="font-display text-ds-xl font-semibold text-center mt-4 tracking-ds-display">
                Check your inbox
              </h2>
              <p className="text-ds-sm text-content-secondary text-center mt-2">
                We sent a magic link to <strong>{email}</strong>. It expires in
                15 minutes.
              </p>
            </div>
            <Button
              type="button"
              variant="secondary"
              size="lg"
              fullWidth
              onClick={() => setState('form')}
            >
              Use a different email
            </Button>
            <button
              type="button"
              className="text-ds-sm text-accent hover:underline block mx-auto focus-visible:outline-none focus-visible:shadow-ds-focus rounded-ds-sm"
            >
              Resend link
            </button>
          </div>
        )}
      </AuthCard>
    </AuthShell>
  );
}
