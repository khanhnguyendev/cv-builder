'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/forms/button';
import { Input } from '@/components/ui/forms/input';
import { Card } from '@/components/ui/data-display/card';
import { Badge, type BadgeTone } from '@/components/ui/data-display/badge';
import { MoreVertical, ArrowRight } from '@/components/ui/icons';
import { cn } from '@/lib/utils';
import {
  MiniCVPreview,
  type MiniCVPreviewProps,
} from '@/components/patterns/mini-cv-preview';

export interface CVCardProps {
  id: string;
  title: string;
  templateLabel: string;
  templateTone?: BadgeTone;
  pages: string;
  edited: string;
  previewProps?: MiniCVPreviewProps;
  menu?: ReactNode;
  onRename?: (newTitle: string) => void;
  onEdit?: () => void;
  hover?: boolean;
  className?: string;
}

export function CVCard({
  id,
  title,
  templateLabel,
  templateTone = 'success',
  pages,
  edited,
  previewProps,
  menu,
  onRename,
  onEdit,
  hover = false,
  className,
}: CVCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [renameValue, setRenameValue] = useState(title);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [menuOpen]);

  const commitRename = () => {
    const next = renameValue.trim();
    if (next && next !== title) onRename?.(next);
    setRenaming(false);
  };
  const cancelRename = () => {
    setRenameValue(title);
    setRenaming(false);
  };

  return (
    <div className={cn('relative', className)} data-cv-card-id={id}>
      <Card padding="none" className="overflow-hidden">
        {/* Header row */}
        <div className="flex items-center gap-2 py-3 px-4">
          {renaming ? (
            <>
              <Input
                inputSize="sm"
                autoFocus
                value={renameValue}
                onChange={(e) => setRenameValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') commitRename();
                  if (e.key === 'Escape') cancelRename();
                }}
                wrapperClassName="flex-1 border-accent shadow-ds-focus"
                className="font-semibold"
              />
              <Button size="sm" variant="primary" onClick={commitRename}>
                Save
              </Button>
              <Button size="sm" variant="secondary" onClick={cancelRename}>
                Cancel
              </Button>
            </>
          ) : (
            <>
              <h3 className="flex-1 min-w-0 truncate text-[15px] font-semibold tracking-[-0.01em] text-content-primary">
                {title}
              </h3>
              <Button
                size="sm"
                variant="ghost"
                iconOnly
                aria-label="Open menu"
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((v) => !v)}
                className="h-[30px] w-[30px]"
              >
                <MoreVertical className="h-[17px] w-[17px]" aria-hidden />
              </Button>
            </>
          )}
        </div>

        {/* Mini preview */}
        <div className="relative mx-4 border border-stroke-subtle rounded-t-ds-sm overflow-hidden aspect-[8.5/6.4]">
          <MiniCVPreview {...previewProps} className="absolute inset-0" />
          <button
            type="button"
            onClick={onEdit}
            aria-label="Edit CV"
            className={cn(
              'absolute inset-0 flex items-center justify-center bg-[color-mix(in_srgb,var(--accent)_14%,transparent)]',
              'transition-opacity duration-ds-base ease-ds-standard',
              hover ? 'opacity-100' : 'opacity-0 hover:opacity-100 focus-visible:opacity-100',
              'focus-visible:outline-none',
            )}
          >
            <span className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-accent text-accent-fg text-[14px] font-semibold shadow-ds-md">
              Edit
              <ArrowRight className="h-4 w-4" aria-hidden />
            </span>
          </button>
        </div>

        {/* Meta row */}
        <div className="flex items-center gap-2 flex-wrap py-3 px-4">
          <Badge tone={templateTone} size="sm">
            {templateLabel}
          </Badge>
          <span className="text-ds-xs text-content-tertiary">{pages}</span>
          <span
            aria-hidden
            className="h-[3px] w-[3px] rounded-full bg-neutral-300"
          />
          <span className="text-ds-xs text-content-tertiary">{edited}</span>
        </div>
      </Card>

      {/* Kebab popover */}
      {menuOpen && menu && (
        <div
          ref={menuRef}
          role="menu"
          className="absolute top-12 right-4 z-[5] w-[200px] rounded-ds-lg border border-stroke-subtle bg-surface-overlay p-1.5 shadow-ds-lg"
        >
          {menu}
        </div>
      )}
    </div>
  );
}
