'use client';

import { cn } from '@/lib/utils';

export function Field({
  label, error, hint, children, className,
}: {
  label: string; error?: string | null; hint?: string; children: React.ReactNode; className?: string;
}) {
  return (
    <div className={cn('flex-1 min-w-0', className)}>
      <label className="block">
        <span className="label">{label}</span>
        {children}
      </label>
      {error ? <div className="field-error">{error}</div> : hint ? <div className="text-xs text-ink-500 mt-1">{hint}</div> : null}
    </div>
  );
}

export function TextInput({
  value, onChange, placeholder, invalid, type = 'text', autoFocus,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  invalid?: boolean;
  type?: string;
  autoFocus?: boolean;
}) {
  return (
    <input
      type={type}
      className={cn('input', invalid && 'input-error')}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      autoFocus={autoFocus}
    />
  );
}

export function TextArea({
  value, onChange, placeholder, rows = 3,
}: { value: string; onChange: (v: string) => void; placeholder?: string; rows?: number }) {
  return (
    <textarea
      className="textarea"
      rows={rows}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  );
}

export function MonthInput({
  value, onChange, disabled,
}: { value: string; onChange: (v: string) => void; disabled?: boolean }) {
  return (
    <input
      type="month"
      className="input"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
    />
  );
}
