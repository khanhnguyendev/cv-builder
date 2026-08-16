import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/data-display/card';
import { GripVertical } from '@/components/ui/icons';

export interface SectionCardProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  icon?: ReactNode;
  wordCount?: number;
  menu?: ReactNode;
  dragHandle?: boolean;
  children: ReactNode;
}

export const SectionCard = forwardRef<HTMLDivElement, SectionCardProps>(
  function SectionCard(
    {
      title,
      icon,
      wordCount,
      menu,
      dragHandle = false,
      className,
      children,
      ...rest
    },
    ref,
  ) {
    return (
      <Card ref={ref} padding="none" className={className} {...rest}>
        <div className="flex items-center gap-3 px-4 sm:px-6 py-3 sm:py-4 border-b border-stroke-subtle">
          {dragHandle && (
            <button
              type="button"
              aria-label="Drag to reorder"
              className={cn(
                'inline-flex h-6 w-6 items-center justify-center rounded-ds-sm',
                'text-content-tertiary hover:bg-surface-sunken hover:text-content-secondary',
                'cursor-grab active:cursor-grabbing',
                'transition-colors duration-ds-fast ease-ds-standard',
                'focus-visible:outline-none focus-visible:shadow-ds-focus',
              )}
            >
              <GripVertical className="h-4 w-4" aria-hidden />
            </button>
          )}
          {icon && (
            <span className="inline-flex items-center justify-center text-accent">
              {icon}
            </span>
          )}
          <h2 className="text-ds-lg font-semibold text-content-primary">
            {title}
          </h2>
          {typeof wordCount === 'number' && (
            <span className="text-ds-xs text-content-tertiary">
              {wordCount} {wordCount === 1 ? 'word' : 'words'}
            </span>
          )}
          {menu && <div className="ml-auto flex items-center">{menu}</div>}
        </div>
        <div className="p-4 sm:p-6">{children}</div>
      </Card>
    );
  },
);
