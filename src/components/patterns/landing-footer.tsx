import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Wordmark } from '@/components/ui/typography/wordmark';

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterGroup {
  heading: string;
  links: FooterLink[];
}

export interface LandingFooterProps extends HTMLAttributes<HTMLElement> {
  groups?: FooterGroup[];
  blurb?: ReactNode;
  copyright?: string;
}

const defaultGroups: FooterGroup[] = [
  {
    heading: 'Product',
    links: [
      { label: 'How it works', href: '#' },
      { label: 'Templates', href: '#' },
      { label: 'Pricing', href: '#' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Docs', href: '#' },
      { label: 'ATS guide', href: '#' },
      { label: 'GitHub', href: '#' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
      { label: 'License (MIT)', href: '#' },
    ],
  },
];

export const LandingFooter = forwardRef<HTMLElement, LandingFooterProps>(
  function LandingFooter(
    {
      groups = defaultGroups,
      blurb = 'Build a CV worth reading. Free forever.',
      copyright = '© 2026 CV Builder — Made in Hà Nội',
      className,
      ...rest
    },
    ref,
  ) {
    return (
      <footer
        ref={ref}
        className={cn('border-t border-stroke-subtle mt-16 sm:mt-20 lg:mt-24', className)}
        {...rest}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-16">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-8">
            <div className="col-span-2 md:col-span-1">
              <Wordmark size="md" />
              <p className="text-ds-sm text-content-secondary mt-3 max-w-[280px] leading-relaxed">
                {blurb}
              </p>
            </div>
            {groups.map((group) => (
              <div key={group.heading}>
                <div className="text-ds-xs uppercase tracking-ds-wide font-semibold text-content-tertiary mb-3">
                  {group.heading}
                </div>
                <ul className="flex flex-col">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className={cn(
                          'text-ds-sm text-content-secondary block py-1',
                          'transition-colors duration-ds-fast ease-ds-standard',
                          'hover:text-content-primary',
                          'focus-visible:outline-none focus-visible:shadow-ds-focus rounded-ds-sm',
                        )}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 sm:mt-12 pt-6 border-t border-stroke-subtle flex flex-wrap items-center justify-between gap-3 text-ds-xs text-content-tertiary">
            <span>{copyright}</span>
          </div>
        </div>
      </footer>
    );
  },
);
