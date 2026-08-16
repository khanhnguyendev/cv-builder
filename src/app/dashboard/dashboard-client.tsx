'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { cvRepo } from '@/lib/cv-repo';
import { cvDataSchema } from '@/lib/cv-schema';
import { templateMeta } from '@/components/templates/meta';
import type { CV, CVData, TemplateId } from '@/lib/cv-types';

import { AppShell } from '@/components/layouts/app-shell';
import { TopBar } from '@/components/ui/navigation/top-bar';
import { Wordmark } from '@/components/ui/typography/wordmark';
import { Avatar } from '@/components/ui/data-display/avatar';
import { Card } from '@/components/ui/data-display/card';
import { SkeletonCard } from '@/components/ui/data-display/skeleton';
import { Button } from '@/components/ui/forms/button';
import { SearchInput } from '@/components/ui/forms/search-input';
import { SegmentedControl } from '@/components/ui/forms/segmented-control';
import { EmptyState } from '@/components/ui/feedback/empty-state';
import { Banner } from '@/components/ui/feedback/banner';
import { Modal } from '@/components/ui/feedback/modal';
import { Toast, ToastViewport } from '@/components/ui/feedback/toast';
import { PopoverMenuItem } from '@/components/ui/navigation/popover-menu';
import { CVCard } from '@/components/patterns/cv-card';
import { CVListHeader, CVListRow } from '@/components/patterns/cv-list-row';
import {
  Pencil,
  Copy,
  Trash2,
  FileText as FileTextIcon,
  FileJson,
  Table as TableIcon,
  Plus,
  Upload,
  LogOut,
  FileText,
} from '@/components/ui/icons';

type ViewMode = 'grid' | 'list';

type ToastEntry = {
  id: string;
  tone: 'success' | 'danger' | 'info' | 'loading';
  title: string;
  body?: string;
};

const TEMPLATE_ID_TO_VARIANT: Record<TemplateId, 'classic' | 'modern' | 'creative'> = {
  'classic-ats': 'classic',
  'modern-ats': 'modern',
  'creative-two-col': 'creative',
};

export function DashboardClient({ userEmail }: { userEmail: string | null }) {
  const router = useRouter();
  const [cvs, setCvs] = useState<CV[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [view, setView] = useState<ViewMode>('grid');
  const [query, setQuery] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<CV | null>(null);
  const [toasts, setToasts] = useState<ToastEntry[]>([]);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const pushToast = useCallback((t: Omit<ToastEntry, 'id'>) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    setToasts((prev) => [...prev, { ...t, id }]);
    return id;
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const load = useCallback(async () => {
    try {
      setCvs(await cvRepo().list());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load CVs');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const create = async () => {
    setBusy('create');
    try {
      const cv = await cvRepo().create('Untitled CV');
      router.push(`/cv/${cv.id}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to create CV');
      setBusy(null);
    }
  };

  const rename = async (cv: CV) => {
    const next = window.prompt('Rename CV', cv.title);
    if (!next || next === cv.title) return;
    setBusy(cv.id);
    try {
      await cvRepo().update(cv.id, { title: next.trim() });
      await load();
    } finally {
      setBusy(null);
    }
  };

  const duplicate = async (cv: CV) => {
    setBusy(cv.id);
    try {
      const dup = await cvRepo().duplicate(cv.id, `${cv.title} (copy)`);
      await load();
      router.push(`/cv/${dup.id}`);
    } finally {
      setBusy(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const target = deleteTarget;
    setBusy(target.id);
    setDeleteTarget(null);
    try {
      await cvRepo().remove(target.id);
      await load();
      pushToast({ tone: 'success', title: 'CV deleted', body: `“${target.title}” has been removed.` });
    } catch (e) {
      pushToast({
        tone: 'danger',
        title: 'Delete failed',
        body: e instanceof Error ? e.message : 'unknown error',
      });
    } finally {
      setBusy(null);
    }
  };

  const importJson = () => fileRef.current?.click();

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    const loadingId = pushToast({ tone: 'loading', title: `Importing '${f.name}'…`, body: 'Parsing sections and validating fields.' });
    try {
      const text = await f.text();
      const parsed = JSON.parse(text);
      const raw: unknown = parsed?.data ?? parsed;
      const check = cvDataSchema.safeParse(raw);
      if (!check.success) {
        dismissToast(loadingId);
        pushToast({
          tone: 'danger',
          title: 'Invalid CV JSON',
          body: check.error.errors
            .slice(0, 3)
            .map((er) => `${er.path.join('.')}: ${er.message}`)
            .join(' · '),
        });
        return;
      }
      const title =
        (typeof parsed?.title === 'string' && parsed.title) ||
        `Imported (${f.name.replace(/\.json$/i, '')})`;
      const cv = await cvRepo().create(title, check.data as CVData);
      dismissToast(loadingId);
      pushToast({ tone: 'success', title: 'Imported successfully.', body: 'Opening editor…' });
      router.push(`/cv/${cv.id}`);
    } catch (err) {
      dismissToast(loadingId);
      pushToast({
        tone: 'danger',
        title: 'Could not import',
        body: err instanceof Error ? err.message : 'unknown error',
      });
    }
  };

  const filtered = useMemo(() => {
    if (!cvs) return null;
    const q = query.trim().toLowerCase();
    if (!q) return cvs;
    return cvs.filter((c) => c.title.toLowerCase().includes(q));
  }, [cvs, query]);

  return (
    <AppShell
      topBar={
        <TopBar
          variant="app"
          left={<Wordmark size="lg" />}
          right={
            <div className="flex items-center gap-3">
              {userEmail && (
                <span className="hidden md:inline text-ds-sm text-content-secondary">
                  {userEmail}
                </span>
              )}
              <form action="/auth/sign-out" method="post">
                <Button
                  type="submit"
                  variant="ghost"
                  size="sm"
                  iconOnly
                  aria-label="Sign out"
                  leadingIcon={<LogOut className="h-4 w-4" />}
                />
              </form>
              <Avatar size={34} initials={initialsFor(userEmail || 'CV')} />
            </div>
          }
        />
      }
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-16 sm:pb-24">
        {/* Page header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="font-display text-ds-2xl sm:text-ds-3xl font-semibold tracking-ds-display text-content-primary">
              My CVs
            </h1>
            <p className="text-ds-sm sm:text-ds-base text-content-secondary mt-2">
              Create as many as you need — one per job application if you like.
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={onFile}
            />
            <Button
              variant="secondary"
              size="md"
              leadingIcon={<Upload className="h-4 w-4" />}
              onClick={importJson}
            >
              Import JSON
            </Button>
            <Button
              variant="primary"
              size="md"
              leadingIcon={<Plus className="h-4 w-4" />}
              onClick={create}
              loading={busy === 'create'}
            >
              New CV
            </Button>
          </div>
        </div>

        {/* Filter row */}
        {cvs && cvs.length > 0 && (
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
            <SearchInput
              placeholder="Search CVs…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              wrapperClassName="w-full sm:max-w-[360px] sm:flex-1"
            />
            <div className="hidden sm:block sm:flex-1" />
            <SegmentedControl
              value={view}
              onChange={(v) => setView(v as ViewMode)}
              options={[
                { value: 'grid', ariaLabel: 'Grid view', label: 'Grid' },
                { value: 'list', ariaLabel: 'List view', label: 'List' },
              ]}
              className="self-start sm:self-auto"
            />
          </div>
        )}

        {error && (
          <Banner tone="danger" title={error} onDismiss={() => setError(null)} className="mt-6" />
        )}

        {/* Body */}
        {cvs === null ? (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : filtered && filtered.length === 0 && cvs.length === 0 ? (
          <div className="mt-16">
            <EmptyState
              iconTone="accent"
              icon={<FileText className="h-6 w-6" />}
              title="Start your first CV"
              description="Create from scratch or import an existing CV JSON."
              action={
                <Button
                  size="lg"
                  leadingIcon={<Plus className="h-4 w-4" />}
                  onClick={create}
                >
                  New CV
                </Button>
              }
              secondaryAction={
                <Button variant="secondary" size="lg" onClick={importJson}>
                  Import JSON
                </Button>
              }
            />
          </div>
        ) : filtered && filtered.length === 0 ? (
          <div className="mt-16">
            <EmptyState
              iconTone="neutral"
              icon={<FileText className="h-6 w-6" />}
              title="No matches"
              description={`Nothing matches “${query}”. Try a different search.`}
              action={
                <Button variant="secondary" onClick={() => setQuery('')}>
                  Clear search
                </Button>
              }
            />
          </div>
        ) : view === 'grid' ? (
          <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filtered?.map((cv) => {
              const tpl = templateMeta(cv.data.templateId);
              const variant = TEMPLATE_ID_TO_VARIANT[cv.data.templateId] ?? 'classic';
              return (
                <Link key={cv.id} href={`/cv/${cv.id}`} className="block group">
                  <CVCard
                    id={cv.id}
                    title={cv.title || 'Untitled CV'}
                    templateLabel={`${tpl.name} · ${tpl.ats ? 'ATS' : 'Non-ATS'}`}
                    templateTone={tpl.ats ? 'success' : 'warning'}
                    pages="1 page"
                    edited={`Updated ${relativeTime(cv.updated_at)}`}
                    previewProps={{
                      variant,
                      name: cv.data.personal.fullName || 'Untitled',
                      role: cv.data.personal.headline || '',
                      contact: cv.data.personal.location || cv.data.personal.email || '',
                    }}
                    menu={
                      <>
                        <PopoverMenuItem
                          icon={<Pencil className="h-4 w-4" />}
                          onClick={() => rename(cv)}
                        >
                          Rename
                        </PopoverMenuItem>
                        <PopoverMenuItem
                          icon={<Copy className="h-4 w-4" />}
                          onClick={() => duplicate(cv)}
                        >
                          Duplicate
                        </PopoverMenuItem>
                        <PopoverMenuItem
                          icon={<FileTextIcon className="h-4 w-4" />}
                          onClick={() => window.open(`/cv/${cv.id}/print?autoprint=1`, '_blank')}
                        >
                          Download PDF
                        </PopoverMenuItem>
                        <PopoverMenuItem
                          icon={<FileJson className="h-4 w-4" />}
                          onClick={() => import('@/lib/export').then((m) => m.exportJson(cv))}
                        >
                          Export JSON
                        </PopoverMenuItem>
                        <PopoverMenuItem
                          icon={<TableIcon className="h-4 w-4" />}
                          onClick={() => import('@/lib/export').then((m) => m.exportCsv(cv))}
                        >
                          Export CSV
                        </PopoverMenuItem>
                        <PopoverMenuItem
                          divider
                          tone="danger"
                          icon={<Trash2 className="h-4 w-4" />}
                          onClick={() => setDeleteTarget(cv)}
                        >
                          Delete
                        </PopoverMenuItem>
                      </>
                    }
                  />
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="mt-6 sm:mt-8 -mx-4 sm:mx-0 overflow-x-auto">
            <Card padding="none" className="min-w-[640px] sm:min-w-0">
              <CVListHeader />
              {filtered?.map((cv) => {
                const tpl = templateMeta(cv.data.templateId);
                const variant = TEMPLATE_ID_TO_VARIANT[cv.data.templateId] ?? 'classic';
                return (
                  <Link key={cv.id} href={`/cv/${cv.id}`} className="block">
                    <CVListRow
                      id={cv.id}
                      title={cv.title || 'Untitled CV'}
                      templateLabel={`${tpl.name} · ${tpl.ats ? 'ATS' : 'Non-ATS'}`}
                      templateTone={tpl.ats ? 'success' : 'warning'}
                      templateVariant={variant}
                      pages="1 page"
                      edited={`Updated ${relativeTime(cv.updated_at)}`}
                    />
                  </Link>
                );
              })}
            </Card>
          </div>
        )}
      </div>

      {/* Delete confirmation */}
      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        tone="danger"
        icon={<Trash2 className="h-5 w-5" />}
        title="Delete this CV?"
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => setDeleteTarget(null)}
              disabled={busy === deleteTarget?.id}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={confirmDelete}
              loading={busy === deleteTarget?.id}
            >
              Delete CV
            </Button>
          </>
        }
      >
        <span>
          &ldquo;{deleteTarget?.title || 'Untitled CV'}&rdquo; will be permanently deleted. This
          cannot be undone.
        </span>
      </Modal>

      {/* Toasts */}
      <ToastViewport>
        {toasts.map((t) => (
          <Toast
            key={t.id}
            tone={t.tone}
            title={t.title}
            body={t.body}
            onDismiss={() => dismissToast(t.id)}
          />
        ))}
      </ToastViewport>
    </AppShell>
  );
}

function initialsFor(seed: string): string {
  if (!seed) return 'CV';
  const parts = seed.trim().split(/[\s@._-]+/).slice(0, 2);
  return parts.map((p) => p[0]).join('').toUpperCase() || 'CV';
}

function relativeTime(iso: string): string {
  const then = new Date(iso).getTime();
  const now = Date.now();
  const diffMs = Math.max(0, now - then);
  const min = Math.floor(diffMs / 60000);
  if (min < 1) return 'just now';
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const day = Math.floor(hr / 24);
  if (day < 7) return `${day}d ago`;
  return new Date(iso).toLocaleDateString();
}

