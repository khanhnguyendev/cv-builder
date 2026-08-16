import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Wordmark, type WordmarkSize } from '@/components/ui/typography/wordmark';
import { cn } from '@/lib/utils';

export interface AuthCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  wordmarkSize?: WordmarkSize;
  title?: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}

export const AuthCard = forwardRef<HTMLDivElement, AuthCardProps>(
  function AuthCard(
    {
      wordmarkSize = 'lg',
      title,
      subtitle,
      footer,
      className,
      children,
      ...rest
    },
    ref,
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          'w-full max-w-[420px] bg-surface-raised border border-stroke-subtle',
          'rounded-ds-xl shadow-ds-md p-6 sm:p-8 flex flex-col gap-5 sm:gap-6',
          className,
        )}
        {...rest}
      >
        <div className="flex flex-col items-center text-center">
          <Wordmark size={wordmarkSize} />
          {title && (
            <h1 className="mt-2 font-display text-ds-2xl font-semibold tracking-ds-display text-content-primary">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="mt-1 text-ds-sm text-content-secondary">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-col">{children}</div>

        {footer && (
          <div className="pt-4 border-t border-stroke-subtle text-center text-ds-xs text-content-tertiary leading-relaxed">
            {footer}
          </div>
        )}
      </div>
    );
  },
);
