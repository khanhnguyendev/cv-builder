import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: CardPadding;
  interactive?: boolean;
}

const paddings: Record<CardPadding, string> = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { padding = 'md', interactive = false, className, children, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        'rounded-ds-lg border border-stroke-subtle bg-surface-raised shadow-ds-xs',
        paddings[padding],
        interactive &&
          'cursor-pointer transition-shadow transition-transform duration-ds-base ease-ds-standard ' +
            'hover:shadow-ds-md hover:-translate-y-[1px]',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
});
