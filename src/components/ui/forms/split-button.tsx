'use client';

import type { ReactNode } from 'react';
import { ChevronDown } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

export type SplitButtonSize = 'sm' | 'md';

export interface SplitButtonProps {
  label: string;
  leadingIcon?: ReactNode;
  onClick: () => void;
  menuOpen: boolean;
  onMenuToggle: () => void;
  size?: SplitButtonSize;
  className?: string;
  children?: ReactNode;
  disabled?: boolean;
  menuAriaLabel?: string;
}

const sizeMain: Record<SplitButtonSize, string> = {
  sm: 'h-[34px] px-3 text-[13px]',
  md: 'h-[40px] px-4 text-[14px]',
};

const sizeCaret: Record<SplitButtonSize, string> = {
  sm: 'h-[34px] w-[34px]',
  md: 'h-[40px] w-[40px]',
};

export function SplitButton({
  label,
  leadingIcon,
  onClick,
  menuOpen,
  onMenuToggle,
  size = 'md',
  className,
  children,
  disabled = false,
  menuAriaLabel = 'More options',
}: SplitButtonProps) {
  const commonBtn =
    'inline-flex items-center justify-center font-medium transition-colors duration-ds-fast ease-ds-standard ' +
    'focus-visible:outline-none focus-visible:shadow-ds-focus ' +
    'disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]';

  return (
    <div className={cn('relative inline-flex', className)}>
      <div className="inline-flex overflow-hidden rounded-ds-md">
        <button
          type="button"
          onClick={onClick}
          disabled={disabled}
          className={cn(
            commonBtn,
            sizeMain[size],
            'gap-2 bg-accent text-accent-fg hover:bg-accent-hover',
          )}
        >
          {leadingIcon}
          <span>{label}</span>
        </button>
        <button
          type="button"
          onClick={onMenuToggle}
          disabled={disabled}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          aria-label={menuAriaLabel}
          className={cn(
            commonBtn,
            sizeCaret[size],
            'border-l border-black/10 bg-accent-hover text-accent-fg hover:brightness-95',
          )}
        >
          <ChevronDown
            className={cn(
              'h-4 w-4 transition-transform duration-ds-fast ease-ds-standard',
              menuOpen && 'rotate-180',
            )}
            aria-hidden
          />
        </button>
      </div>
      {menuOpen && children && (
        <div className="absolute right-0 top-full z-20 mt-1">{children}</div>
      )}
    </div>
  );
}
