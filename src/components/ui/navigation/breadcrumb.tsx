import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { ChevronRight } from '@/components/ui/icons';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  current?: boolean;
}

export interface BreadcrumbProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  items: Array<BreadcrumbItem>;
  separator?: ReactNode;
}

export function Breadcrumb({ items, separator, className, ...rest }: BreadcrumbProps) {
  const sep = separator ?? <ChevronRight className="h-3.5 w-3.5" />;

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn('flex items-center gap-1.5 text-ds-sm', className)}
      {...rest}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <div key={`${item.label}-${index}`} className="flex items-center gap-1.5">
            {item.current ? (
              <span className="text-content-primary font-medium" aria-current="page">
                {item.label}
              </span>
            ) : item.href ? (
              <a
                href={item.href}
                className="text-content-secondary hover:text-content-primary transition-colors duration-ds-fast focus-visible:outline-none focus-visible:shadow-ds-focus rounded-ds-sm"
              >
                {item.label}
              </a>
            ) : (
              <span className="text-content-secondary">{item.label}</span>
            )}
            {!isLast && (
              <span className="text-content-tertiary inline-flex items-center" aria-hidden>
                {sep}
              </span>
            )}
          </div>
        );
      })}
    </nav>
  );
}
