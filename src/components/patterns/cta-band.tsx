import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/data-display/badge';
import { Card } from '@/components/ui/data-display/card';

export interface CTABandProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  primaryCta: ReactNode;
  secondaryCta?: ReactNode;
}

export const CTABand = forwardRef<HTMLElement, CTABandProps>(function CTABand(
  {
    eyebrow,
    title,
    description,
    primaryCta,
    secondaryCta,
    className,
    ...rest
  },
  ref,
) {
  return (
    <section
      ref={ref}
      className={cn('max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20', className)}
      {...rest}
    >
      <Card padding="lg" className="bg-surface-sunken text-center">
        {eyebrow && (
          <Badge
            tone="success"
            size="sm"
            className="uppercase tracking-ds-wide"
          >
            {eyebrow}
          </Badge>
        )}
        <h2 className="font-display text-ds-3xl md:text-ds-4xl font-semibold tracking-ds-display text-content-primary mt-4 text-balance">
          {title}
        </h2>
        {description && (
          <p className="text-ds-base text-content-secondary max-w-[560px] mx-auto mt-3 leading-relaxed">
            {description}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-3 justify-center mt-8">
          {primaryCta}
          {secondaryCta}
        </div>
      </Card>
    </section>
  );
});
