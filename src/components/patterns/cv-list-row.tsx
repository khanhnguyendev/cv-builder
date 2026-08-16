import { forwardRef, type HTMLAttributes } from 'react';
import { Button } from '@/components/ui/forms/button';
import { Badge, type BadgeTone } from '@/components/ui/data-display/badge';
import { MoreVertical } from '@/components/ui/icons';
import { cn } from '@/lib/utils';
import type { MiniCVVariant } from '@/components/patterns/mini-cv-preview';

export interface CVListRowProps extends HTMLAttributes<HTMLDivElement> {
  id: string;
  title: string;
  templateLabel: string;
  templateTone?: BadgeTone;
  templateVariant?: MiniCVVariant;
  pages: string;
  edited: string;
  onMenuClick?: () => void;
}

const GRID_COLS =
  'grid grid-cols-[64px_1fr_150px_150px_60px] items-center gap-4 px-[18px]';

function Thumbnail({
  variant,
  initials,
}: {
  variant: MiniCVVariant;
  initials: string;
}) {
  // Deliberately tiny inline placeholder — MiniCVPreview would not render legibly
  // at this size, so we emulate the "sheet" shape from CV Dashboard.dc.html.
  return (
    <div
      className="w-[44px] h-[57px] rounded-[4px] border border-stroke-subtle bg-white overflow-hidden px-[5px] pt-[5px]"
      style={{ filter: 'grayscale(1)' }}
      aria-hidden
    >
      <div
        style={{
          fontFamily:
            variant === 'modern'
              ? 'var(--font-sans, "Inter", sans-serif)'
              : 'var(--font-display, "Fraunces", serif)',
          fontSize: 6,
          fontWeight: variant === 'modern' ? 700 : 600,
          color: '#2B2921',
          lineHeight: 1,
        }}
      >
        {initials}
      </div>
      <div style={{ height: 1, background: '#E4E1D8', margin: '3px 0' }} />
      <div
        style={{
          height: 2,
          width: '80%',
          background: '#E4E1D8',
          borderRadius: 1,
          marginBottom: 2,
        }}
      />
      <div
        style={{
          height: 2,
          width: '60%',
          background: '#E4E1D8',
          borderRadius: 1,
          marginBottom: 4,
        }}
      />
      <div
        style={{
          height: 2,
          width: '70%',
          background: '#D8D5CC',
          borderRadius: 1,
        }}
      />
    </div>
  );
}

function initialsOf(title: string): string {
  const trimmed = title.trim();
  if (!trimmed) return 'CV';
  const parts = trimmed.split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase() ?? '').join('') || 'CV';
}

export const CVListRow = forwardRef<HTMLDivElement, CVListRowProps>(
  function CVListRow(
    {
      id,
      title,
      templateLabel,
      templateTone = 'success',
      templateVariant = 'classic',
      pages,
      edited,
      onMenuClick,
      className,
      ...rest
    },
    ref,
  ) {
    return (
      <div
        ref={ref}
        data-cv-row-id={id}
        className={cn(
          GRID_COLS,
          'py-3 border-b border-stroke-subtle last:border-b-0',
          className,
        )}
        {...rest}
      >
        <Thumbnail variant={templateVariant} initials={initialsOf(title)} />
        <div className="min-w-0">
          <div className="truncate text-[14.5px] font-semibold text-content-primary">
            {title}
          </div>
          <div className="mt-0.5 text-ds-xs text-content-tertiary">{pages}</div>
        </div>
        <Badge tone={templateTone} size="sm" className="justify-self-start">
          {templateLabel}
        </Badge>
        <span className="text-ds-sm text-content-secondary">{edited}</span>
        <Button
          size="sm"
          variant="ghost"
          iconOnly
          aria-label="Open menu"
          onClick={onMenuClick}
          className="justify-self-end h-[34px] w-[34px]"
        >
          <MoreVertical className="h-[17px] w-[17px]" aria-hidden />
        </Button>
      </div>
    );
  },
);

export interface CVListHeaderProps extends HTMLAttributes<HTMLDivElement> {}

export function CVListHeader({ className, ...rest }: CVListHeaderProps) {
  return (
    <div
      className={cn(
        GRID_COLS,
        'py-2.5 bg-surface-sunken border-b border-stroke-subtle rounded-t-ds-lg',
        'text-ds-xs font-semibold uppercase tracking-ds-wide text-content-tertiary',
        className,
      )}
      {...rest}
    >
      <span aria-hidden />
      <span>Title</span>
      <span>Template</span>
      <span>Updated</span>
      <span aria-hidden />
    </div>
  );
}
