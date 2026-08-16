'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/forms/button';
import { SegmentedControl } from '@/components/ui/forms/segmented-control';
import { Menu, X, LayoutGrid, Eye } from '@/components/ui/icons';

export type EditorShellPane = 'form' | 'preview';

export interface EditorShellProps {
  topBar: ReactNode;
  sidebar: ReactNode;
  form: ReactNode;
  preview: ReactNode;
  banner?: ReactNode;
  className?: string;
  /**
   * Below `lg`, only one pane is visible at a time. Uncontrolled by default;
   * pass `pane` + `onPaneChange` to control it externally.
   */
  pane?: EditorShellPane;
  onPaneChange?: (p: EditorShellPane) => void;
  /**
   * Below `lg`, sidebar opens as an overlay drawer. Uncontrolled by default.
   */
  sidebarOpen?: boolean;
  onSidebarOpenChange?: (open: boolean) => void;
}

export function EditorShell({
  topBar,
  sidebar,
  form,
  preview,
  banner,
  className,
  pane: paneProp,
  onPaneChange,
  sidebarOpen: sidebarOpenProp,
  onSidebarOpenChange,
}: EditorShellProps) {
  const [paneState, setPaneState] = useState<EditorShellPane>('form');
  const [drawerState, setDrawerState] = useState(false);

  const pane = paneProp ?? paneState;
  const setPane = (p: EditorShellPane) => {
    if (onPaneChange) onPaneChange(p);
    else setPaneState(p);
  };

  const drawer = sidebarOpenProp ?? drawerState;
  const setDrawer = (open: boolean) => {
    if (onSidebarOpenChange) onSidebarOpenChange(open);
    else setDrawerState(open);
  };

  // ESC closes the mobile drawer.
  useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawer(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drawer]);

  return (
    <div
      className={cn(
        'h-[100dvh] bg-surface-page text-content-primary flex flex-col overflow-hidden',
        className,
      )}
    >
      {topBar}

      {/* Mobile-only controls: sidebar toggle + pane switcher (hidden at lg+) */}
      <div className="lg:hidden flex items-center gap-2 h-11 px-3 border-b border-stroke-subtle bg-surface-raised">
        <Button
          variant="ghost"
          size="sm"
          iconOnly
          aria-label="Open sections menu"
          leadingIcon={<Menu className="h-4 w-4" />}
          onClick={() => setDrawer(true)}
        />
        <div className="flex-1" />
        <SegmentedControl
          size="sm"
          value={pane}
          onChange={(v) => setPane(v as EditorShellPane)}
          options={[
            { value: 'form', label: 'Edit', icon: <LayoutGrid className="h-3.5 w-3.5" /> },
            { value: 'preview', label: 'Preview', icon: <Eye className="h-3.5 w-3.5" /> },
          ]}
        />
      </div>

      {banner}

      <div className="flex-1 min-h-0 flex">
        {/* Desktop sidebar (static) */}
        <aside className="shrink-0 h-full hidden lg:block">{sidebar}</aside>

        {/* Mobile sidebar drawer */}
        {drawer && (
          <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true">
            <div
              className="absolute inset-0 bg-neutral-900/40 backdrop-blur-[1px]"
              onClick={() => setDrawer(false)}
            />
            <div className="absolute inset-y-0 left-0 flex h-full max-w-[85vw] shadow-ds-lg">
              {sidebar}
              <button
                type="button"
                aria-label="Close menu"
                className="absolute top-3 right-3 h-8 w-8 inline-flex items-center justify-center rounded-ds-md bg-surface-raised text-content-tertiary hover:text-content-primary hover:bg-surface-sunken"
                onClick={() => setDrawer(false)}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Form pane */}
        <section
          className={cn(
            'h-full min-w-0 overflow-y-auto bg-surface-raised',
            // Desktop: fixed width form panel.
            'lg:w-[452px] lg:shrink-0 lg:border-r lg:border-stroke-subtle',
            // Mobile: fill viewport, hide when pane !== 'form'.
            'flex-1',
            pane === 'form' ? '' : 'hidden lg:block',
          )}
        >
          {form}
        </section>

        {/* Preview pane */}
        <section
          className={cn(
            'flex-1 min-w-0 h-full flex-col bg-surface-sunken',
            // Desktop: always flex.
            'lg:flex',
            // Mobile: flex only when preview pane is active.
            pane === 'preview' ? 'flex' : 'hidden',
          )}
        >
          {preview}
        </section>
      </div>
    </div>
  );
}
