import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/data-display/card';

export interface HowItWorksStep {
  number: number;
  title: string;
  description: string;
  artwork?: ReactNode;
}

export interface HowItWorksSectionProps extends HTMLAttributes<HTMLElement> {
  heading?: ReactNode;
  steps: HowItWorksStep[];
}

export const HowItWorksSection = forwardRef<
  HTMLElement,
  HowItWorksSectionProps
>(function HowItWorksSection(
  { heading, steps, className, ...rest },
  ref,
) {
  return (
    <section
      ref={ref}
      className={cn('max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20', className)}
      {...rest}
    >
      {heading && (
        <div className="text-center">
          <h2 className="font-display text-ds-3xl font-semibold tracking-ds-display text-content-primary">
            {heading}
          </h2>
        </div>
      )}
      <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((step) => (
          <StepCard
            key={step.number}
            number={step.number}
            title={step.title}
            description={step.description}
            artwork={step.artwork}
          />
        ))}
      </div>
    </section>
  );
});

export interface StepCardProps extends HTMLAttributes<HTMLDivElement> {
  number: number;
  title: string;
  description: string;
  artwork?: ReactNode;
}

export function StepCard({
  number,
  title,
  description,
  artwork,
  className,
  ...rest
}: StepCardProps) {
  const label = number.toString().padStart(2, '0');
  return (
    <Card padding="lg" className={cn('flex flex-col', className)} {...rest}>
      <div
        aria-hidden
        className="font-display font-semibold text-ds-5xl text-content-tertiary opacity-30 leading-none"
      >
        {label}
      </div>
      {artwork && <div className="mt-6">{artwork}</div>}
      <h3 className="font-display text-ds-xl font-semibold tracking-ds-display text-content-primary mt-6">
        {title}
      </h3>
      <p className="text-ds-sm text-content-secondary mt-2 leading-relaxed">
        {description}
      </p>
    </Card>
  );
}
