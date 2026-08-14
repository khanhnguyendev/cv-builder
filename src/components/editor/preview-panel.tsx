'use client';

import { useState } from 'react';
import { useEditor } from '@/lib/editor-store';
import { RenderTemplate } from '@/components/templates';

export function PreviewPanel() {
  const cv = useEditor((s) => s.cv);
  const [zoom, setZoom] = useState(0.7);
  if (!cv) return null;

  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="border-b border-ink-200 bg-white flex items-center justify-between px-4 py-2 text-sm">
        <div className="font-medium">Preview</div>
        <div className="flex items-center gap-2">
          <button className="btn btn-ghost px-2 py-0.5" onClick={() => setZoom((z) => Math.max(0.4, z - 0.1))}>−</button>
          <span className="w-12 text-center tabular-nums">{Math.round(zoom * 100)}%</span>
          <button className="btn btn-ghost px-2 py-0.5" onClick={() => setZoom((z) => Math.min(1.5, z + 0.1))}>+</button>
        </div>
      </div>
      <div className="preview-viewport flex-1">
        <div
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'top center',
            width: '8.5in',
            height: `${11 * zoom}in`,
          }}
        >
          <RenderTemplate data={cv.data} />
        </div>
      </div>
    </div>
  );
}
