'use client';

import { useState } from 'react';
import { useEditor } from '@/lib/editor-store';
import { RenderTemplate, templateMeta } from '@/components/templates';
import { PreviewToolbar } from '@/components/patterns/preview-toolbar';
import { PaperPreview } from '@/components/patterns/paper-preview';

export function PreviewPanel() {
  const cv = useEditor((s) => s.cv);
  const [zoom, setZoom] = useState(70);
  const [mode, setMode] = useState<'screen' | 'print'>('screen');

  if (!cv) return null;

  const tpl = templateMeta(cv.data.templateId);

  return (
    <div className="flex flex-col h-full min-h-0">
      <PreviewToolbar
        templateLabel={tpl.name}
        templateTone={tpl.ats ? 'success' : 'warning'}
        pageIndex={1}
        pageTotal={1}
        zoom={zoom}
        onZoomChange={setZoom}
        mode={mode}
        onModeChange={setMode}
        onFitWidth={() => setZoom(80)}
      />
      <PaperPreview bare scale={zoom / 100} className="flex-1">
        <RenderTemplate data={cv.data} />
      </PaperPreview>
    </div>
  );
}
