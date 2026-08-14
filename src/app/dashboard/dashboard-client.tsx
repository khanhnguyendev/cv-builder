'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { cvRepo } from '@/lib/cv-repo';
import { cvDataSchema } from '@/lib/cv-schema';
import type { CV, CVData } from '@/lib/cv-types';

export function DashboardClient() {
  const router = useRouter();
  const [cvs, setCvs] = useState<CV[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const load = useCallback(async () => {
    try { setCvs(await cvRepo().list()); }
    catch (e) { setError(e instanceof Error ? e.message : 'Failed to load CVs'); }
  }, []);

  useEffect(() => { load(); }, [load]);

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

  const rename = async (id: string, current: string) => {
    const next = window.prompt('Rename CV', current);
    if (!next || next === current) return;
    setBusy(id);
    try { await cvRepo().update(id, { title: next.trim() }); await load(); }
    finally { setBusy(null); }
  };

  const duplicate = async (id: string, current: string) => {
    setBusy(id);
    try {
      const cv = await cvRepo().duplicate(id, `${current} (copy)`);
      await load();
      router.push(`/cv/${cv.id}`);
    } finally { setBusy(null); }
  };

  const remove = async (id: string, current: string) => {
    if (!window.confirm(`Delete “${current}”? This cannot be undone.`)) return;
    setBusy(id);
    try { await cvRepo().remove(id); await load(); }
    finally { setBusy(null); }
  };

  const importJson = () => fileRef.current?.click();

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    try {
      const text = await f.text();
      const parsed = JSON.parse(text);
      const raw: unknown = parsed?.data ?? parsed;
      const check = cvDataSchema.safeParse(raw);
      if (!check.success) {
        alert(`Invalid CV JSON:\n${check.error.errors.slice(0, 3).map(er => `• ${er.path.join('.')}: ${er.message}`).join('\n')}`);
        return;
      }
      const title = (typeof parsed?.title === 'string' && parsed.title) || `Imported (${f.name.replace(/\.json$/i, '')})`;
      const cv = await cvRepo().create(title, check.data as CVData);
      router.push(`/cv/${cv.id}`);
    } catch (err) {
      alert(`Could not import: ${err instanceof Error ? err.message : 'unknown error'}`);
    }
  };

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">My CVs</h1>
          <p className="text-sm text-ink-600 mt-1">Create as many as you need — one per job application if you like.</p>
        </div>
        <div className="flex gap-2">
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={onFile} />
          <button className="btn" onClick={importJson}>Import JSON</button>
          <button className="btn btn-primary" onClick={create} disabled={busy === 'create'}>
            {busy === 'create' ? 'Creating…' : 'New CV'}
          </button>
        </div>
      </div>

      {error && <div className="mt-4 rounded-md bg-red-50 text-red-700 p-3 text-sm">{error}</div>}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cvs === null && <div className="text-sm text-ink-500">Loading…</div>}
        {cvs?.length === 0 && (
          <div className="card p-6 text-center text-ink-600 sm:col-span-2 lg:col-span-3">
            No CVs yet. Click <b>New CV</b> to start.
          </div>
        )}
        {cvs?.map((cv) => (
          <div key={cv.id} className="card p-4 flex flex-col">
            <Link href={`/cv/${cv.id}`} className="flex-1 group">
              <div className="font-medium group-hover:text-accent">{cv.title || 'Untitled CV'}</div>
              <div className="mt-1 text-xs text-ink-500">
                Updated {new Date(cv.updated_at).toLocaleString()}
              </div>
              <div className="mt-3 rounded border border-ink-100 bg-ink-50 h-24 flex items-center justify-center text-xs text-ink-500">
                {cv.data.personal.fullName || 'Untitled'}
              </div>
            </Link>
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              <Link href={`/cv/${cv.id}`} className="btn">Edit</Link>
              <button className="btn" onClick={() => rename(cv.id, cv.title)} disabled={busy === cv.id}>Rename</button>
              <button className="btn" onClick={() => duplicate(cv.id, cv.title)} disabled={busy === cv.id}>Duplicate</button>
              <button className="btn btn-danger ml-auto" onClick={() => remove(cv.id, cv.title)} disabled={busy === cv.id}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
