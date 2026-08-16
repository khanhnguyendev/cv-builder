import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/data-display/card';

export interface BentoFeatureGridProps extends HTMLAttributes<HTMLDivElement> {}

export const BentoFeatureGrid = forwardRef<
  HTMLDivElement,
  BentoFeatureGridProps
>(function BentoFeatureGrid({ className, children, ...rest }, ref) {
  return (
    <div
      ref={ref}
      className={cn(
        'grid grid-cols-1 md:grid-cols-3 gap-4 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
});

export type BentoCardSpan = 1 | 2 | 3;
export type BentoCardRowSpan = 1 | 2;

export interface BentoCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  span?: BentoCardSpan;
  rowSpan?: BentoCardRowSpan;
  title: ReactNode;
  description?: ReactNode;
}

const spanClasses: Record<BentoCardSpan, string> = {
  1: '',
  2: 'md:col-span-2',
  3: 'md:col-span-3',
};

const rowSpanClasses: Record<BentoCardRowSpan, string> = {
  1: '',
  2: 'md:row-span-2',
};

export const BentoCard = forwardRef<HTMLDivElement, BentoCardProps>(
  function BentoCard(
    {
      span = 1,
      rowSpan = 1,
      title,
      description,
      children,
      className,
      ...rest
    },
    ref,
  ) {
    return (
      <Card
        ref={ref}
        padding="lg"
        className={cn(
          'flex flex-col',
          spanClasses[span],
          rowSpanClasses[rowSpan],
          className,
        )}
        {...rest}
      >
        <h3 className="font-display text-ds-2xl font-semibold tracking-ds-display text-content-primary">
          {title}
        </h3>
        {description && (
          <p className="text-ds-sm text-content-secondary mt-2 leading-relaxed max-w-[340px]">
            {description}
          </p>
        )}
        {children && <div className="mt-6 flex-1">{children}</div>}
      </Card>
    );
  },
);
