'use client';

import { useEffect, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import {
  IconMedallion,
  type IconMedallionTone,
} from '@/components/ui/data-display/icon-medallion';

export type ModalTone = 'info' | 'danger' | 'success' | 'warning' | 'neutral';
export type ModalSize = 'sm' | 'md' | 'lg';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  tone?: ModalTone;
  icon?: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  size?: ModalSize;
  className?: string;
}

const sizes: Record<ModalSize, string> = {
  sm: 'w-[400px]',
  md: 'w-[480px]',
  lg: 'w-[560px]',
};

const toneToMedallion: Record<ModalTone, IconMedallionTone> = {
  info: 'info',
  danger: 'danger',
  success: 'success',
  warning: 'warning',
  neutral: 'neutral',
};

export function Modal({
  open,
  onClose,
  tone = 'neutral',
  icon,
  title,
  children,
  footer,
  size = 'sm',
  className,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center"
    >
      <div
        aria-hidden
        onClick={onClose}
        className="absolute inset-0 bg-neutral-900/34 backdrop-blur-[2px]"
      />
      <div
        className={cn(
          'relative bg-surface-overlay border border-stroke-subtle rounded-ds-xl shadow-ds-lg p-6',
          'max-w-[calc(100vw-2rem)]',
          sizes[size],
          className,
        )}
      >
        {icon && (
          <IconMedallion tone={toneToMedallion[tone]} size="sm">
            {icon}
          </IconMedallion>
        )}
        <h2
          className={cn(
            'font-display text-ds-xl font-semibold tracking-ds-display text-content-primary',
            icon && 'mt-4',
          )}
        >
          {title}
        </h2>
        {children && (
          <div className="text-ds-sm text-content-secondary mt-2">{children}</div>
        )}
        {footer && (
          <div className="flex justify-end gap-2 mt-6">{footer}</div>
        )}
      </div>
    </div>
  );
}
