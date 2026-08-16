'use client';

import { Fragment, useEffect, useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type PopoverMenuAnchor =
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right';

export interface PopoverMenuProps {
  open: boolean;
  onClose: () => void;
  anchor?: PopoverMenuAnchor;
  children: ReactNode;
  className?: string;
  width?: number;
}

const anchorClasses: Record<PopoverMenuAnchor, string> = {
  'top-left': 'bottom-full mb-2 left-0',
  'top-right': 'bottom-full mb-2 right-0',
  'bottom-left': 'top-full mt-2 left-0',
  'bottom-right': 'top-full mt-2 right-0',
};

export function PopoverMenu({
  open,
  onClose,
  anchor = 'bottom-right',
  children,
  className,
  width = 200,
}: PopoverMenuProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handlePointer(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        onClose();
      }
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('mousedown', handlePointer);
    document.addEventListener('keydown', handleKey);

    return () => {
      document.removeEventListener('mousedown', handlePointer);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={ref}
      role="menu"
      className={cn(
        'absolute z-40 bg-surface-overlay border border-stroke-subtle rounded-ds-lg shadow-ds-lg p-1.5 flex flex-col',
        anchorClasses[anchor],
        className,
      )}
      style={{ width }}
    >
      {children}
    </div>
  );
}

export type PopoverMenuItemTone = 'default' | 'danger';

export interface PopoverMenuItemProps {
  icon?: ReactNode;
  children: ReactNode;
  tone?: PopoverMenuItemTone;
  onClick?: () => void;
  className?: string;
  divider?: boolean;
}

export function PopoverMenuItem({
  icon,
  children,
  tone = 'default',
  onClick,
  className,
  divider = false,
}: PopoverMenuItemProps) {
  const baseCls =
    'flex items-center gap-2.5 h-9 px-2.5 rounded-ds-sm text-ds-sm font-medium cursor-pointer w-full text-left transition-colors duration-ds-fast ease-ds-standard focus-visible:outline-none focus-visible:shadow-ds-focus';

  const toneCls =
    tone === 'danger'
      ? 'text-danger-fg hover:bg-danger-soft'
      : 'text-content-primary hover:bg-surface-sunken';

  const iconCls = cn(
    'inline-flex items-center justify-center shrink-0',
    tone === 'danger' ? 'text-danger' : 'text-content-tertiary',
  );

  return (
    <Fragment>
      {divider && (
        <div className="h-px bg-stroke-subtle mx-1.5 my-1.5" aria-hidden />
      )}
      <button
        type="button"
        role="menuitem"
        onClick={onClick}
        className={cn(baseCls, toneCls, className)}
      >
        {icon && (
          <span className={iconCls} aria-hidden>
            {icon}
          </span>
        )}
        <span className="flex-1 truncate text-left">{children}</span>
      </button>
    </Fragment>
  );
}
