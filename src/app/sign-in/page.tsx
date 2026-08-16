import Link from 'next/link';
import { HAS_SUPABASE } from '@/lib/supabase/env';

import { AuthShell } from '@/components/layouts/auth-shell';
import { AuthCard } from '@/components/patterns/auth-card';
import { Button } from '@/components/ui/forms/button';
import { Banner } from '@/components/ui/feedback/banner';
import { SignInForm } from './sign-in-form';

export const dynamic = 'force-dynamic';

export default function SignInPage() {
  return (
    <AuthShell>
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
        {HAS_SUPABASE ? (
          <SignInForm />
        ) : (
          <div className="space-y-4">
            <Banner
              tone="info"
              title="Demo mode"
            >
              Accounts are disabled until Supabase env vars are set. Your CVs still work — they&apos;re
              saved to this browser.
            </Banner>
            <Link href="/dashboard">
              <Button size="lg" fullWidth>
                Continue to app
              </Button>
            </Link>
          </div>
        )}
      </AuthCard>
    </AuthShell>
  );
}
