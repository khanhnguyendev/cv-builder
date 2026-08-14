'use client';

import { useEffect, useState } from 'react';
import { cvRepo } from '@/lib/cv-repo';
import type { CV } from '@/lib/cv-types';
import { RenderTemplate } from '@/components/templates';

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
    // wait a paint tick so fonts settle before print
    const t = setTimeout(() => { window.print(); }, 400);
    return () => clearTimeout(t);
  }, [cv, autoprint]);

  if (error) return <div className="p-8 text-red-700">{error}</div>;
  if (!cv) return <div className="p-8 text-ink-500">Loading…</div>;

  return (
    <div className="cv-print-root min-h-screen flex justify-center bg-ink-100 py-8">
      <div>
        <RenderTemplate data={cv.data} />
      </div>
    </div>
  );
}
