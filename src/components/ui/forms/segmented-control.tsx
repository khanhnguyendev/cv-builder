'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type SegmentedControlSize = 'sm' | 'md';

export interface SegmentedControlOption {
  value: string;
  label?: ReactNode;
  icon?: ReactNode;
  ariaLabel?: string;
}

export interface SegmentedControlProps {
  options: SegmentedControlOption[];
  value: string;
  onChange: (value: string) => void;
  size?: SegmentedControlSize;
  className?: string;
}

const sizeCellIconOnly: Record<SegmentedControlSize, string> = {
  sm: 'h-[34px] w-[34px]',
  md: 'h-[40px] w-[40px]',
};

const sizeCellWithLabel: Record<SegmentedControlSize, string> = {
  sm: 'h-[34px] px-3 text-[13px]',
  md: 'h-[40px] px-4 text-[14px]',
};

export function SegmentedControl({
  options,
  value,
  onChange,
  size = 'md',
  className,
}: SegmentedControlProps) {
  return (
    <div
      role="group"
      className={cn(
        'inline-flex overflow-hidden rounded-ds-md border border-stroke-strong',
        className,
      )}
    >
      {options.map((opt, i) => {
        const selected = opt.value === value;
        const hasLabel = opt.label !== undefined && opt.label !== null;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={selected}
            aria-label={opt.ariaLabel}
            onClick={() => onChange(opt.value)}
            className={cn(
              'inline-flex items-center justify-center gap-1.5 transition-colors duration-ds-fast ease-ds-standard',
              'focus-visible:outline-none focus-visible:shadow-ds-focus',
              hasLabel ? sizeCellWithLabel[size] : sizeCellIconOnly[size],
              i > 0 && 'border-l border-stroke-subtle',
              selected
                ? 'bg-accent text-accent-fg'
                : 'bg-surface-raised text-content-secondary hover:bg-surface-sunken',
            )}
          >
            {opt.icon}
            {hasLabel && <span>{opt.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
