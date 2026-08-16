import type { ReactNode } from 'react';
import { AlertCircle } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

export interface FormFieldProps {
  label?: string;
  htmlFor?: string;
  helper?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  children: ReactNode;
  className?: string;
}

export function FormField({
  label,
  htmlFor,
  helper,
  error,
  required = false,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn('w-full', className)}>
      {label && (
        <label
          htmlFor={htmlFor}
          className="mb-2 block text-ds-xs font-semibold uppercase tracking-ds-wide text-content-tertiary"
        >
          {label}
          {required && <span className="ml-1 text-danger-fg">*</span>}
        </label>
      )}
      {children}
      {error ? (
        <p className="mt-1.5 flex items-center gap-1.5 text-ds-xs text-danger-fg">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p className="mt-1.5 text-ds-xs text-content-tertiary">{helper}</p>
      ) : null}
    </div>
  );
}
