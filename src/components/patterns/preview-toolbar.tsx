'use client';

import { Badge, type BadgeTone } from '@/components/ui/data-display/badge';
import { Button } from '@/components/ui/forms/button';
import { Stepper } from '@/components/ui/forms/stepper';
import { SegmentedControl } from '@/components/ui/forms/segmented-control';
import { cn } from '@/lib/utils';

export type PreviewMode = 'screen' | 'print';

export interface PreviewToolbarProps {
  templateLabel: string;
  templateTone?: BadgeTone;
  pageIndex: number;
  pageTotal: number;
  zoom: number;
  onZoomChange: (v: number) => void;
  mode: PreviewMode;
  onModeChange: (m: PreviewMode) => void;
  onFitWidth?: () => void;
  className?: string;
}

export function PreviewToolbar({
  templateLabel,
  templateTone = 'accent',
  pageIndex,
  pageTotal,
  zoom,
  onZoomChange,
  mode,
  onModeChange,
  onFitWidth,
  className,
}: PreviewToolbarProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-3 h-[52px] px-4',
        'border-b border-stroke-subtle bg-surface-raised',
        className,
      )}
    >
      <div className="flex items-center gap-3 min-w-0">
        <span className="text-ds-xs uppercase tracking-ds-wide text-content-tertiary">
          Preview
        </span>
        <Badge tone={templateTone} size="sm">
          {templateLabel}
        </Badge>
        <span className="text-ds-xs text-content-secondary tabular-nums whitespace-nowrap">
          Page {pageIndex} of {pageTotal}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <Stepper
          value={zoom}
          onChange={onZoomChange}
          min={50}
          max={200}
          step={10}
          format={(v) => `${v}%`}
          decrementLabel="Zoom out"
          incrementLabel="Zoom in"
        />
        {onFitWidth && (
          <Button size="sm" variant="secondary" onClick={onFitWidth}>
            Fit width
          </Button>
        )}
        <SegmentedControl
          size="sm"
          value={mode}
          onChange={(v) => onModeChange(v as PreviewMode)}
          options={[
            { value: 'screen', label: 'Screen' },
            { value: 'print', label: 'Print' },
          ]}
        />
      </div>
    </div>
  );
}
