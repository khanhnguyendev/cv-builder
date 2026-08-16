'use client';

import { Badge } from '@/components/ui/data-display/badge';
import { Check } from '@/components/ui/icons';
import { cn } from '@/lib/utils';
import {
  MiniCVPreview,
  type MiniCVVariant,
} from '@/components/patterns/mini-cv-preview';

export interface TemplateOption {
  value: MiniCVVariant;
  label: string;
  atsSafe: boolean;
}

export interface TemplatePickerProps {
  value: MiniCVVariant;
  onChange: (v: MiniCVVariant) => void;
  templates?: TemplateOption[];
  className?: string;
}

const DEFAULT_TEMPLATES: TemplateOption[] = [
  { value: 'classic', label: 'Classic', atsSafe: true },
  { value: 'modern', label: 'Modern', atsSafe: true },
  { value: 'creative', label: 'Creative', atsSafe: false },
];

export function TemplatePicker({
  value,
  onChange,
  templates = DEFAULT_TEMPLATES,
  className,
}: TemplatePickerProps) {
  return (
    <div className={cn('grid grid-cols-3 gap-3', className)}>
      {templates.map((t) => (
        <TemplatePickerTile
          key={t.value}
          value={t.value}
          label={t.label}
          atsSafe={t.atsSafe}
          selected={t.value === value}
          onSelect={() => onChange(t.value)}
        />
      ))}
    </div>
  );
}

export interface TemplatePickerTileProps {
  value: MiniCVVariant;
  label: string;
  atsSafe?: boolean;
  selected?: boolean;
  onSelect?: () => void;
  className?: string;
}

export function TemplatePickerTile({
  value,
  label,
  atsSafe = true,
  selected = false,
  onSelect,
  className,
}: TemplatePickerTileProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        'group flex flex-col rounded-ds-md border overflow-hidden text-left',
        'transition-all duration-ds-fast ease-ds-standard',
        'focus-visible:outline-none focus-visible:shadow-ds-focus',
        selected
          ? 'border-accent shadow-ds-focus'
          : 'border-stroke-subtle hover:border-stroke-strong',
        className,
      )}
    >
      <div className="relative aspect-[3/4] w-full">
        <MiniCVPreview
          variant={value}
          scale={0.42}
          grayscale={false}
          className="absolute inset-0 !bg-white"
        />
        {selected && (
          <span
            aria-hidden
            className="absolute top-1.5 right-1.5 inline-flex h-[18px] w-[18px] items-center justify-center rounded-full bg-accent text-accent-fg shadow-ds-sm"
          >
            <Check className="h-[11px] w-[11px]" strokeWidth={3.5} />
          </span>
        )}
      </div>
      <div className="flex items-center justify-between gap-2 px-3 py-2 text-ds-xs">
        <span className="font-semibold text-content-primary">{label}</span>
        <Badge tone={atsSafe ? 'success' : 'warning'} size="sm">
          {atsSafe ? 'ATS' : 'Non-ATS'}
        </Badge>
      </div>
    </button>
  );
}
