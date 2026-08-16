import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { MiniCVPreview } from '@/components/patterns/mini-cv-preview';
import { ArrowRight, Check, RotateCcw } from '@/components/ui/icons';

export interface HeroSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  eyebrow?: string;
  title: ReactNode;
  lead: ReactNode;
  primaryCta: ReactNode;
  secondaryCta?: ReactNode;
  signedIn?: boolean;
  recentCV?: { title: string; edited: string; href?: string };
  trustItems?: string[];
  mockup?: ReactNode;
}

export const HeroSection = forwardRef<HTMLElement, HeroSectionProps>(
  function HeroSection(
    {
      eyebrow,
      title,
      lead,
      primaryCta,
      secondaryCta,
      signedIn = false,
      recentCV,
      trustItems,
      mockup,
      className,
      ...rest
    },
    ref,
  ) {
    return (
      <section
        ref={ref}
        className={cn(
          'grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 sm:gap-12 lg:gap-16 items-center max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-24 pb-12 sm:pb-16 lg:pb-20',
          className,
        )}
        {...rest}
      >
        <div>
          {eyebrow && (
            <div
              className="inline-flex max-w-full items-center rounded-full bg-accent-soft text-accent uppercase tracking-ds-wide text-[11px] sm:text-[11.5px] font-semibold px-3 py-1 leading-snug"
            >
              {eyebrow}
            </div>
          )}
          <h1
            className={cn(
              'font-display font-semibold tracking-ds-display text-content-primary',
              'text-ds-4xl md:text-ds-5xl leading-[1.02] text-balance',
              eyebrow ? 'mt-5' : 'mt-0',
            )}
          >
            {title}
          </h1>
          <p className="text-ds-lg text-content-secondary mt-4 max-w-[520px] leading-relaxed">
            {lead}
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-8">
            {primaryCta}
            {secondaryCta}
          </div>
          {signedIn && recentCV && (
            <RecentCVChip
              title={recentCV.title}
              edited={recentCV.edited}
              href={recentCV.href}
              className="mt-6"
            />
          )}
          {!signedIn && trustItems && trustItems.length > 0 && (
            <TrustRow items={trustItems} className="mt-6" />
          )}
        </div>
        <div className="flex justify-center lg:justify-end min-w-0 w-full overflow-hidden">
          {mockup ?? <DefaultHeroMockup />}
        </div>
      </section>
    );
  },
);

export interface RecentCVChipProps {
  title: string;
  edited: string;
  href?: string;
  className?: string;
}

export function RecentCVChip({
  title,
  edited,
  href = '#',
  className,
}: RecentCVChipProps) {
  return (
    <a
      href={href}
      className={cn(
        'inline-flex items-center gap-3 h-[46px] pl-4 pr-2 rounded-ds-md',
        'bg-surface-raised border border-stroke-subtle shadow-ds-xs no-underline',
        'transition-colors duration-ds-fast ease-ds-standard hover:border-stroke-strong',
        'focus-visible:outline-none focus-visible:shadow-ds-focus',
        className,
      )}
    >
      <span className="inline-flex items-center gap-1.5 text-ds-xs font-semibold uppercase tracking-ds-wide text-content-tertiary">
        <RotateCcw className="h-3.5 w-3.5" aria-hidden />
        Last edited
      </span>
      <span className="text-ds-sm font-semibold text-content-primary">
        {title}
      </span>
      <span className="text-ds-sm text-content-tertiary">{edited}</span>
      <span
        aria-hidden
        className="ml-1 inline-flex items-center justify-center h-[34px] w-[34px] rounded-ds-sm bg-accent-soft text-accent"
      >
        <ArrowRight className="h-4 w-4" />
      </span>
    </a>
  );
}

export interface TrustRowProps {
  items: string[];
  className?: string;
}

export function TrustRow({ items, className }: TrustRowProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap gap-x-5 gap-y-2 text-ds-sm text-content-secondary',
        className,
      )}
    >
      {items.map((item) => (
        <span key={item} className="inline-flex items-center gap-1.5">
          <Check
            className="h-3.5 w-3.5 text-success"
            strokeWidth={2.4}
            aria-hidden
          />
          {item}
        </span>
      ))}
    </div>
  );
}

function DefaultHeroMockup() {
  return (
    <div className="relative w-full max-w-[360px] sm:max-w-[440px]">
      <div className="rotate-[3deg] rounded-ds-xl overflow-hidden bg-surface-raised border border-stroke-subtle shadow-ds-lg">
        <div className="flex items-center gap-1.5 h-[34px] px-3 bg-surface-sunken border-b border-stroke-subtle">
          <span
            aria-hidden
            className="h-2.5 w-2.5 rounded-full bg-[#E0685E]"
          />
          <span
            aria-hidden
            className="h-2.5 w-2.5 rounded-full bg-[#E6B15A]"
          />
          <span
            aria-hidden
            className="h-2.5 w-2.5 rounded-full bg-[#6FB58A]"
          />
          <span className="ml-2 text-[11px] font-mono text-content-tertiary">
            cvbuilder.app/cv/grab
          </span>
        </div>
        <div className="p-5 bg-surface-sunken flex justify-center">
          <MiniCVPreview variant="classic" scale={1} />
        </div>
      </div>
    </div>
  );
}
