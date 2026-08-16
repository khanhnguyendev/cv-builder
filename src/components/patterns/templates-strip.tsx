import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/data-display/badge';
import { Card } from '@/components/ui/data-display/card';
import { MiniCVPreview } from '@/components/patterns/mini-cv-preview';
import { ArrowRight } from '@/components/ui/icons';

export interface TemplatesStripProps extends HTMLAttributes<HTMLElement> {
  heading?: ReactNode;
  description?: ReactNode;
}

export const TemplatesStrip = forwardRef<HTMLElement, TemplatesStripProps>(
  function TemplatesStrip(
    { heading, description, className, children, ...rest },
    ref,
  ) {
    return (
      <section
        ref={ref}
        className={cn('max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20', className)}
        {...rest}
      >
        {(heading || description) && (
          <div className="text-center">
            {heading && (
              <h2 className="font-display text-ds-3xl font-semibold tracking-ds-display text-content-primary">
                {heading}
              </h2>
            )}
            {description && (
              <p className="text-ds-base text-content-secondary mt-3 max-w-[560px] mx-auto">
                {description}
              </p>
            )}
          </div>
        )}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {children}
        </div>
      </section>
    );
  },
);

export type TemplateVariant = 'classic' | 'modern' | 'creative';

export interface TemplateShowcaseCardProps
  extends HTMLAttributes<HTMLDivElement> {
  variant: TemplateVariant;
  name: string;
  description: string;
  atsSafe?: boolean;
  href?: string;
}

export function TemplateShowcaseCard({
  variant,
  name,
  description,
  atsSafe = false,
  href,
  className,
  ...rest
}: TemplateShowcaseCardProps) {
  const badgeLabel = atsSafe ? 'ATS friendly' : 'Creative';
  return (
    <Card
      padding="none"
      className={cn('overflow-hidden flex flex-col', className)}
      {...rest}
    >
      <div className="p-6 bg-surface-sunken border-b border-stroke-subtle relative flex justify-center min-h-[240px]">
        <MiniCVPreview variant={variant} scale={1} />
        <Badge
          tone={atsSafe ? 'success' : 'warning'}
          size="sm"
          className="absolute top-3 right-3"
        >
          {badgeLabel}
        </Badge>
      </div>
      <div className="p-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="font-display text-ds-lg font-semibold tracking-ds-display text-content-primary">
            {name}
          </div>
          <div className="text-ds-sm text-content-secondary mt-1">
            {description}
          </div>
        </div>
        {href ? (
          <a
            href={href}
            className={cn(
              'inline-flex items-center gap-1 text-ds-sm font-semibold text-accent whitespace-nowrap self-center',
              'hover:text-accent-hover transition-colors duration-ds-fast',
              'focus-visible:outline-none focus-visible:shadow-ds-focus rounded-ds-sm',
            )}
          >
            Try this
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </a>
        ) : (
          <span className="inline-flex items-center gap-1 text-ds-sm font-semibold text-content-tertiary whitespace-nowrap self-center">
            Try this
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </span>
        )}
      </div>
    </Card>
  );
}
