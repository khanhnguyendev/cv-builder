'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/data-display/card';
import { Badge, type BadgeTone } from '@/components/ui/data-display/badge';
import { Button } from '@/components/ui/forms/button';
import { IconMedallion } from '@/components/ui/data-display/icon-medallion';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
} from '@/components/ui/icons';
import { cn } from '@/lib/utils';

export type ATSStatus = 'clear' | 'warning' | 'error';
export type ATSSeverity = 'warning' | 'error';

export interface ATSFinding {
  id: string;
  message: string;
  severity: ATSSeverity;
  onFix?: () => void;
}

export interface ATSCheckCardProps {
  score?: number;
  status: ATSStatus;
  findings?: ATSFinding[];
  defaultOpen?: boolean;
  className?: string;
}

const STATUS_TONE: Record<ATSStatus, BadgeTone> = {
  clear: 'success',
  warning: 'warning',
  error: 'danger',
};

function statusLabel(status: ATSStatus, findings: ATSFinding[]): string {
  if (status === 'clear') return 'All clear';
  const errors = findings.filter((f) => f.severity === 'error').length;
  const warnings = findings.filter((f) => f.severity === 'warning').length;
  if (status === 'error') {
    return errors === 1 ? '1 error' : `${errors || findings.length} errors`;
  }
  return warnings === 1 ? '1 warning' : `${warnings || findings.length} warnings`;
}

function StatusIcon({ status }: { status: ATSStatus }) {
  const size = 'h-[18px] w-[18px]';
  if (status === 'clear') return <CheckCircle2 className={size} aria-hidden />;
  if (status === 'error') return <AlertCircle className={size} aria-hidden />;
  return <AlertTriangle className={size} aria-hidden />;
}

function FindingIcon({ severity }: { severity: ATSSeverity }) {
  const size = 'h-4 w-4';
  return severity === 'error' ? (
    <AlertCircle className={cn(size, 'text-danger-fg')} aria-hidden />
  ) : (
    <AlertTriangle className={cn(size, 'text-warning-fg')} aria-hidden />
  );
}

export function ATSCheckCard({
  score,
  status,
  findings = [],
  defaultOpen = true,
  className,
}: ATSCheckCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const tone = STATUS_TONE[status];

  return (
    <Card padding="none" className={className}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={cn(
          'w-full flex items-center gap-3 px-4 py-3 text-left',
          'transition-colors duration-ds-fast ease-ds-standard',
          'focus-visible:outline-none focus-visible:shadow-ds-focus rounded-ds-lg',
          'hover:bg-surface-sunken/40',
        )}
      >
        <IconMedallion tone={tone} size="sm">
          <StatusIcon status={status} />
        </IconMedallion>
        <div className="flex-1 min-w-0">
          <div className="text-ds-sm font-semibold text-content-primary">
            ATS check
          </div>
          <div className="text-ds-xs text-content-secondary">
            {statusLabel(status, findings)}
          </div>
        </div>
        {typeof score === 'number' && (
          <Badge tone={tone} size="sm">
            {score}
          </Badge>
        )}
        <ChevronDown
          aria-hidden
          className={cn(
            'h-4 w-4 text-content-tertiary transition-transform duration-ds-base ease-ds-standard',
            open && 'rotate-180',
          )}
        />
      </button>

      {open && findings.length > 0 && (
        <div className="border-t border-stroke-subtle px-4 py-3 space-y-2">
          {findings.map((f) => (
            <div key={f.id} className="flex items-start gap-2 text-ds-sm">
              <span className="mt-0.5 shrink-0">
                <FindingIcon severity={f.severity} />
              </span>
              <span className="flex-1 min-w-0 leading-snug text-content-primary">
                {f.message}
              </span>
              {f.onFix && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={f.onFix}
                  trailingIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden />}
                  className="h-[26px] px-2 text-ds-xs text-accent hover:text-accent"
                >
                  Fix
                </Button>
              )}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
