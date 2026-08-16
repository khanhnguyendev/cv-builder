import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Wordmark, type WordmarkSize } from '@/components/ui/typography/wordmark';

export type TopBarVariant = 'app' | 'marketing' | 'editor' | 'auth';

export interface TopBarProps extends HTMLAttributes<HTMLElement> {
  variant?: TopBarVariant;
  left?: ReactNode;
  center?: ReactNode;
  right?: ReactNode;
  translucent?: boolean;
  wordmarkSize?: WordmarkSize;
}

const variantLayout: Record<TopBarVariant, string> = {
  app: 'h-[60px] px-4 sm:px-6 lg:px-8 border-b border-stroke-subtle',
  marketing: 'h-[60px] px-4 sm:px-6 lg:px-8 border-b border-stroke-subtle',
  editor: 'h-[56px] px-3 sm:px-4 lg:px-5 border-b border-stroke-subtle',
  auth: 'h-[60px] px-4 sm:px-6 lg:px-8',
};

export function TopBar({
  variant = 'app',
  left,
  center,
  right,
  translucent = false,
  wordmarkSize,
  className,
  ...rest
}: TopBarProps) {
  const effectiveWordmarkSize: WordmarkSize =
    wordmarkSize ?? (variant === 'editor' ? 'md' : 'lg');
  const resolvedLeft = left ?? <Wordmark size={effectiveWordmarkSize} />;
  const showCenter = Boolean(center) && variant !== 'marketing';

  return (
    <header
      className={cn(
        'flex items-center justify-between w-full',
        variantLayout[variant],
        translucent
          ? 'sticky top-0 z-30 bg-[var(--nav-alpha)] backdrop-blur-md'
          : variant === 'auth'
            ? 'bg-transparent'
            : 'bg-surface-raised',
        className,
      )}
      {...rest}
    >
      <div className="flex items-center gap-3 sm:gap-6 min-w-0">{resolvedLeft}</div>
      {showCenter && (
        <div className="flex items-center gap-4 flex-1 justify-center min-w-0">
          {center}
        </div>
      )}
      <div className="flex items-center gap-1.5 sm:gap-2">{right}</div>
    </header>
  );
}
