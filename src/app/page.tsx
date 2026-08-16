import Link from 'next/link';
import { HAS_SUPABASE } from '@/lib/supabase/env';
import { supabaseServer } from '@/lib/supabase/server';

import { MarketingShell } from '@/components/layouts/marketing-shell';
import { TopBar } from '@/components/ui/navigation/top-bar';
import { Button } from '@/components/ui/forms/button';
import { Badge } from '@/components/ui/data-display/badge';
import {
  HeroSection,
  BentoFeatureGrid,
  BentoCard,
  TemplatesStrip,
  TemplateShowcaseCard,
  HowItWorksSection,
  CTABand,
  LandingFooter,
  DemoBanner,
} from '@/components/patterns';
import { ArrowRight, LogOut } from '@/components/ui/icons';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const sb = supabaseServer();
  const userEmail = sb ? (await sb.auth.getUser()).data.user?.email ?? null : null;
  const signedIn = !!userEmail;

  return (
    <MarketingShell
      banner={
        !HAS_SUPABASE ? (
          <DemoBanner message="Demo mode: CVs saved to your browser. Set NEXT_PUBLIC_SUPABASE_URL to enable accounts." />
        ) : undefined
      }
      topBar={
        <TopBar
          variant="marketing"
          translucent
          right={
            <div className="flex items-center gap-3 text-ds-sm">
              <Link href="#templates" className="text-content-secondary hover:text-content-primary hidden sm:inline">
                Templates
              </Link>
              <Link href="#how-it-works" className="text-content-secondary hover:text-content-primary hidden sm:inline">
                How it works
              </Link>
              {signedIn ? (
                <>
                  <span className="hidden md:inline text-content-secondary">{userEmail}</span>
                  <Link href="/dashboard">
                    <Button variant="secondary" size="md">Open app</Button>
                  </Link>
                  <form action="/auth/sign-out" method="post">
                    <Button
                      type="submit"
                      variant="ghost"
                      size="md"
                      iconOnly
                      aria-label="Sign out"
                      leadingIcon={<LogOut className="h-4 w-4" />}
                    />
                  </form>
                </>
              ) : (
                <>
                  <Link href="/sign-in">
                    <Button variant="ghost" size="md">Sign in</Button>
                  </Link>
                  <Link href="/dashboard">
                    <Button variant="secondary" size="md">Open app</Button>
                  </Link>
                </>
              )}
            </div>
          }
        />
      }
      footer={<LandingFooter />}
    >
      <HeroSection
        eyebrow="ATS-friendly · Free forever · No signup to try"
        title={<>Build a CV worth reading.</>}
        lead="A live-preview CV builder with ATS-friendly templates. Export to PDF, JSON, and CSV — with your data saved to your account, not just your browser."
        primaryCta={
          <Link href={signedIn ? '/dashboard' : '/dashboard'}>
            <Button size="xl" trailingIcon={<ArrowRight className="h-4 w-4" />}>
              {signedIn ? 'Continue building' : 'Start building'}
            </Button>
          </Link>
        }
        secondaryCta={
          !signedIn ? (
            <Link href="/sign-in">
              <Button variant="ghost" size="xl">Sign in</Button>
            </Link>
          ) : undefined
        }
        signedIn={signedIn}
        trustItems={[
          'Pixel-perfect PDF export',
          'ATS-friendly by default',
          'Own your data — export anytime',
        ]}
      />

      <BentoFeatureGrid>
        <BentoCard
          span={1}
          title="Pixel-perfect PDF"
          description="What you see in the preview is what recruiters get — the same DOM, same fonts, same page breaks."
        />
        <BentoCard
          span={1}
          title="ATS-friendly by default"
          description="Templates and a built-in checker flag choices that break automated parsing."
        >
          <div className="flex flex-wrap gap-2">
            <Badge tone="success" dot>All clear</Badge>
            <Badge tone="warning" dot>2 warnings</Badge>
          </div>
        </BentoCard>
        <BentoCard
          span={1}
          title="Own your data"
          description="Export JSON anytime. Re-import to restore 100%. No lock-in."
        />
      </BentoFeatureGrid>

      <div id="templates">
        <TemplatesStrip
          heading="Three templates. Two ATS-safe. All editorial."
          description="Pick the tone that matches the room."
        >
          <TemplateShowcaseCard
            variant="classic"
            name="Classic"
            description="Serif headings, single column. The ATS-safe workhorse."
            atsSafe
          />
          <TemplateShowcaseCard
            variant="modern"
            name="Modern"
            description="Sans-serif, generous whitespace. Contemporary and legible."
            atsSafe
          />
          <TemplateShowcaseCard
            variant="creative"
            name="Creative"
            description="Two-column with photo. Best for design roles."
            atsSafe={false}
          />
        </TemplatesStrip>
      </div>

      <div id="how-it-works">
        <HowItWorksSection
          heading="How it works"
          steps={[
            {
              number: 1,
              title: 'Fill in your details',
              description: 'Autosave keeps every edit safe. Offline-tolerant.',
            },
            {
              number: 2,
              title: 'Live preview updates as you type',
              description: 'Zero surprises when you export.',
            },
            {
              number: 3,
              title: 'Download a print-ready PDF',
              description: 'Or export JSON / CSV. Your data, your choice.',
            },
          ]}
        />
      </div>

      <CTABand
        eyebrow="Free forever"
        title="Ready when you are."
        description="No signup required to try. Import your existing CV or start from a template."
        primaryCta={
          <Link href="/dashboard">
            <Button size="xl">Start building</Button>
          </Link>
        }
        secondaryCta={
          <Link href="#templates">
            <Button variant="secondary" size="xl">
              See templates
            </Button>
          </Link>
        }
      />
    </MarketingShell>
  );
}
