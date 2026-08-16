import { Button } from '@/components/ui/forms/button';
import { TopBar } from '@/components/ui/navigation/top-bar';
import { ArrowRight } from '@/components/ui/icons';
import {
  HeroSection,
  LandingFooter,
  BentoFeatureGrid,
  BentoCard,
  TemplatesStrip,
  TemplateShowcaseCard,
  HowItWorksSection,
  CTABand,
} from '@/components/patterns';
import { MarketingShell } from '@/components/layouts';

export interface LandingPageProps {
  className?: string;
}

export function LandingPage({ className }: LandingPageProps) {
  return (
    <MarketingShell
      className={className}
      topBar={
        <TopBar
          variant="marketing"
          translucent
          right={
            <>
              <nav className="hidden md:flex items-center gap-6 mr-4">
                <a
                  href="#how-it-works"
                  className="text-ds-sm text-content-secondary transition-colors duration-ds-fast hover:text-content-primary focus-visible:outline-none focus-visible:shadow-ds-focus rounded-ds-sm"
                >
                  How it works
                </a>
                <a
                  href="#templates"
                  className="text-ds-sm text-content-secondary transition-colors duration-ds-fast hover:text-content-primary focus-visible:outline-none focus-visible:shadow-ds-focus rounded-ds-sm"
                >
                  Templates
                </a>
                <a
                  href="#pricing"
                  className="text-ds-sm text-content-secondary transition-colors duration-ds-fast hover:text-content-primary focus-visible:outline-none focus-visible:shadow-ds-focus rounded-ds-sm"
                >
                  Pricing
                </a>
              </nav>
              <Button variant="secondary" size="md">
                Open app
              </Button>
            </>
          }
        />
      }
      footer={<LandingFooter />}
    >
      <HeroSection
        eyebrow="ATS-friendly · Free forever · No signup to try"
        title={<>Build a CV worth reading</>}
        lead="The résumé builder that gets you interviews. Warm, editorial, deliberately minimal — with a live preview that matches your exported PDF pixel-for-pixel."
        primaryCta={
          <Button size="xl" trailingIcon={<ArrowRight className="h-4 w-4" />}>
            Start building
          </Button>
        }
        secondaryCta={
          <Button variant="ghost" size="xl">
            Sign in
          </Button>
        }
        signedIn={false}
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
          description="What you see is exactly what recruiters get."
        />
        <BentoCard
          span={1}
          title="ATS-friendly by default"
          description="Real text, semantic structure, and machine-readable layout — every template."
        />
        <BentoCard
          span={1}
          title="Autosave, always"
          description="Every edit is captured the moment you stop typing. Nothing to remember."
        />
      </BentoFeatureGrid>

      <TemplatesStrip
        id="templates"
        heading="Templates that just work"
        description="Three starting points. Each one prints beautifully and parses cleanly."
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
          description="Two-column with photo. Perfect for design roles."
          atsSafe={false}
        />
      </TemplatesStrip>

      <HowItWorksSection
        id="how-it-works"
        heading="How it works"
        steps={[
          {
            number: 1,
            title: 'Fill in your details',
            description: 'Autosave keeps every edit safe.',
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

      <CTABand
        eyebrow="Free forever"
        title="Ready when you are."
        description="No signup required to try. Import your existing CV or start from a template."
        primaryCta={<Button size="xl">Start building</Button>}
        secondaryCta={
          <Button variant="secondary" size="xl">
            See templates
          </Button>
        }
      />
    </MarketingShell>
  );
}
