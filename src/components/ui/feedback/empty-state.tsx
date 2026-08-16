import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import {
  IconMedallion,
  type IconMedallionTone,
} from '@/components/ui/data-display/icon-medallion';

export interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  icon?: ReactNode;
  iconTone?: IconMedallionTone;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  secondaryAction?: ReactNode;
}

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(
  function EmptyState(
    {
      icon,
      iconTone = 'neutral',
      title,
      description,
      action,
      secondaryAction,
      className,
      ...rest
    },
    ref,
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          'flex flex-col items-center text-center',
          className,
        )}
        {...rest}
      >
        {icon && (
          <IconMedallion tone={iconTone} size="lg">
            {icon}
          </IconMedallion>
        )}
        <h3
          className={cn(
            'font-display text-ds-2xl font-semibold text-content-primary tracking-ds-display',
            icon && 'mt-6',
          )}
        >
          {title}
        </h3>
        {description && (
          <p className="text-ds-base text-content-secondary mt-2 max-w-[380px]">
            {description}
          </p>
        )}
        {(action || secondaryAction) && (
          <div className="mt-6 flex items-center gap-3">
            {action}
            {secondaryAction}
          </div>
        )}
      </div>
    );
  },
);
