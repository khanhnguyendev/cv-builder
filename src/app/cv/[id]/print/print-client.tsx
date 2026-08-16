'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { cvRepo } from '@/lib/cv-repo';
import type { CV } from '@/lib/cv-types';
import { RenderTemplate } from '@/components/templates';

import { Button } from '@/components/ui/forms/button';
import { Kbd } from '@/components/ui/typography/kbd';
import { Spinner } from '@/components/ui/feedback/spinner';
import { EmptyState } from '@/components/ui/feedback/empty-state';
import { ArrowLeft, Download, AlertTriangle } from '@/components/ui/icons';

export function PrintClient({ cvId }: { cvId: string }) {
  const [cv, setCv] = useState<CV | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [autoprint, setAutoprint] = useState(false);

  useEffect(() => {
    const url = new URL(window.location.href);
    setAutoprint(url.searchParams.get('autoprint') === '1');
    document.title = 'CV — printable';
    (async () => {
      try {
        const c = await cvRepo().get(cvId);
        if (!c) throw new Error('CV not found');
        setCv(c);
        document.title = c.title || 'CV';
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load CV');
      }
    })();
  }, [cvId]);

  useEffect(() => {
    if (!cv || !autoprint) return;
    const t = setTimeout(() => window.print(), 400);
    return () => clearTimeout(t);
  }, [cv, autoprint]);

  if (error) {
    return (
      <div className="min-h-screen bg-surface-page flex items-center justify-center p-8">
        <EmptyState
          iconTone="danger"
          icon={<AlertTriangle className="h-6 w-6" />}
          title="Can't open this CV"
          description={error}
          action={
            <Link href="/dashboard">
              <Button leadingIcon={<ArrowLeft className="h-4 w-4" />}>Back to dashboard</Button>
            </Link>
          }
        />
      </div>
    );
  }

  if (!cv) {
    return (
      <div className="min-h-screen bg-surface-page flex items-center justify-center gap-3 text-content-secondary">
        <Spinner size="md" />
        <span className="text-ds-sm">Loading CV…</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-sunken text-content-primary flex flex-col">
      {/* Toolbar lives OUTSIDE .cv-print-root so the print media query hides it. */}
      <div className="h-[52px] flex items-center justify-between px-3 sm:px-6 border-b border-stroke-subtle bg-surface-raised gap-2">
        <Link href={`/cv/${cv.id}`}>
          <Button
            variant="ghost"
            size="sm"
            leadingIcon={<ArrowLeft className="h-4 w-4" />}
          >
            <span className="hidden sm:inline">Back to editor</span>
            <span className="sm:hidden">Back</span>
          </Button>
        </Link>
        <div className="hidden md:flex items-center gap-2 text-ds-xs text-content-tertiary">
          <span>Press</span>
          <Kbd>⌘</Kbd>
          <span>/</span>
          <Kbd>Ctrl</Kbd>
          <span>+</span>
          <Kbd>P</Kbd>
          <span>to print</span>
        </div>
        <Button
          size="sm"
          leadingIcon={<Download className="h-4 w-4" />}
          onClick={() => window.print()}
        >
          <span className="hidden sm:inline">Download PDF</span>
          <span className="sm:hidden">PDF</span>
        </Button>
      </div>

      {/* Only descendants of cv-print-root are visible during print. */}
      <div className="cv-print-root flex-1 flex justify-center overflow-x-auto py-6 sm:py-10 px-3 sm:px-6">
        <RenderTemplate data={cv.data} />
      </div>
    </div>
  );
}
