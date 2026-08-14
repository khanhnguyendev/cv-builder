'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { cvRepo } from '@/lib/cv-repo';
import { useEditor } from '@/lib/editor-store';
import { useAutosave } from '@/lib/use-autosave';
import { TEMPLATES } from '@/components/templates';
import { runATS } from '@/lib/ats-checker';
import { exportCsv, exportJson, triggerPdfPrint } from '@/lib/export';
import type { Section, SectionType } from '@/lib/cv-types';
import { SortableItem, SortableList } from './sortable';
import { SaveIndicator } from './save-indicator';
import { PreviewPanel } from './preview-panel';
import { PersonalEditor, SummaryEditor } from './personal-editor';
import {
  CertsEditor, CustomEditor, EducationEditor, LangsEditor, ProjectsEditor,
  SkillsEditor, WorkEditor,
} from './section-editors';

const SECTION_TYPES: { type: SectionType; label: string }[] = [
  { type: 'work', label: 'Work Experience' },
  { type: 'education', label: 'Education' },
  { type: 'skills', label: 'Skills' },
  { type: 'certifications', label: 'Certifications' },
  { type: 'languages', label: 'Languages' },
  { type: 'projects', label: 'Projects' },
  { type: 'custom', label: 'Custom Section' },
];

export function EditorClient({ cvId }: { cvId: string }) {
  const router = useRouter();
  const cv = useEditor((s) => s.cv);
  const hydrate = useEditor((s) => s.hydrate);
  const [loadError, setLoadError] = useState<string | null>(null);

  useAutosave(cvId);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const c = await cvRepo().get(cvId);
        if (cancelled) return;
        if (!c) { setLoadError('CV not found.'); return; }
        hydrate(c);
      } catch (e) {
        setLoadError(e instanceof Error ? e.message : 'Failed to load CV');
      }
    })();
    return () => { cancelled = true; };
  }, [cvId, hydrate]);

  if (loadError) {
    return (
      <div className="p-8">
        <div className="card p-4 text-red-700">{loadError}</div>
        <Link className="btn mt-4" href="/dashboard">Back to dashboard</Link>
      </div>
    );
  }
  if (!cv) return <div className="p-8 text-ink-500 text-sm">Loading CV…</div>;

  return (
    <div className="flex-1 min-h-0 grid lg:grid-cols-[minmax(360px,44%)_1fr]">
      <section className="border-r border-ink-200 bg-ink-50 overflow-y-auto">
        <EditorHeader />
        <div className="p-4 space-y-6">
          <TemplatePicker />
          <ATSPanel />
          <PersonalSection />
          <SummarySection />
          <SectionsList />
          <AddSectionMenu />
          <ExportPanel />
          <DangerZone />
        </div>
      </section>
      <section className="min-h-0 flex flex-col">
        <PreviewPanel />
      </section>
    </div>
  );
}

function EditorHeader() {
  const cv = useEditor((s) => s.cv)!;
  const updateTitle = useEditor((s) => s.updateTitle);
  return (
    <div className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-ink-200 px-4 py-3 flex items-center justify-between gap-3">
      <input
        className="input flex-1 font-medium"
        value={cv.title}
        onChange={(e) => updateTitle(e.target.value)}
        placeholder="Untitled CV"
      />
      <SaveIndicator />
    </div>
  );
}

function TemplatePicker() {
  const cv = useEditor((s) => s.cv)!;
  const setTemplate = useEditor((s) => s.setTemplate);
  return (
    <div className="card p-3">
      <div className="font-medium text-sm mb-2">Template</div>
      <div className="grid grid-cols-3 gap-2">
        {TEMPLATES.map((t) => (
          <button
            key={t.id}
            className={`text-left p-2 rounded-md border ${cv.data.templateId === t.id ? 'border-accent ring-1 ring-accent' : 'border-ink-200'} bg-white hover:border-ink-300`}
            onClick={() => setTemplate(t.id)}
          >
            <div className="font-medium text-sm">{t.name}</div>
            <div className="text-xs text-ink-500 mt-0.5">{t.ats ? 'ATS friendly' : 'Creative'}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

function ATSPanel() {
  const cv = useEditor((s) => s.cv)!;
  const issues = useMemo(() => runATS(cv.data), [cv.data]);
  const errs = issues.filter((i) => i.severity === 'error').length;
  const warns = issues.filter((i) => i.severity === 'warn').length;
  return (
    <details className="card p-3" open={errs > 0}>
      <summary className="cursor-pointer text-sm font-medium flex items-center gap-2">
        ATS check
        <span className={`text-xs px-2 py-0.5 rounded-full ${errs ? 'bg-red-100 text-red-700' : warns ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}>
          {errs ? `${errs} error${errs > 1 ? 's' : ''}` : warns ? `${warns} warning${warns > 1 ? 's' : ''}` : 'All clear'}
        </span>
      </summary>
      {issues.length === 0 ? (
        <div className="text-sm text-ink-600 mt-2">No issues detected. This CV should parse well through ATS systems.</div>
      ) : (
        <ul className="mt-2 space-y-2 text-sm">
          {issues.map((i) => (
            <li key={i.id} className={`rounded-md p-2 ${i.severity === 'error' ? 'bg-red-50 text-red-800' : 'bg-amber-50 text-amber-800'}`}>
              <div>{i.message}</div>
              {i.fixHint && <div className="text-xs opacity-80 mt-0.5">{i.fixHint}</div>}
            </li>
          ))}
        </ul>
      )}
    </details>
  );
}

function PersonalSection() {
  return (
    <div className="card p-3">
      <div className="font-medium text-sm mb-2">Personal info</div>
      <PersonalEditor />
    </div>
  );
}
function SummarySection() {
  return (
    <div className="card p-3">
      <div className="font-medium text-sm mb-2">Summary</div>
      <SummaryEditor />
    </div>
  );
}

function SectionsList() {
  const cv = useEditor((s) => s.cv)!;
  const moveSection = useEditor((s) => s.moveSection);
  const renameSection = useEditor((s) => s.renameSection);
  const removeSection = useEditor((s) => s.removeSection);
  const addEntry = useEditor((s) => s.addEntry);
  return (
    <SortableList
      ids={cv.data.sections.map((s) => s.id)}
      onReorder={(from, to) => moveSection(from, to)}
    >
      <div className="space-y-3">
        {cv.data.sections.map((s) => (
          <SortableItem key={s.id} id={s.id}>
            {({ handleProps }) => (
              <div className="card p-3" data-testid={`section-${s.type}`}>
                <div className="flex items-center gap-2 mb-3">
                  <button type="button" aria-label="Drag section" className="text-ink-400 hover:text-ink-700 cursor-grab active:cursor-grabbing" {...handleProps}>⋮⋮</button>
                  <input
                    className="input flex-1 font-medium"
                    value={s.title}
                    onChange={(e) => renameSection(s.id, e.target.value)}
                  />
                  <button className="btn btn-ghost text-red-600" onClick={() => removeSection(s.id)}>Remove</button>
                </div>

                <SectionBody section={s} />

                <button type="button" className="btn mt-3" onClick={() => addEntry(s.id)}>
                  + Add {entryLabel(s.type)}
                </button>
              </div>
            )}
          </SortableItem>
        ))}
      </div>
    </SortableList>
  );
}

function entryLabel(t: SectionType): string {
  switch (t) {
    case 'work': return 'position';
    case 'education': return 'degree';
    case 'skills': return 'skill group';
    case 'certifications': return 'certification';
    case 'languages': return 'language';
    case 'projects': return 'project';
    case 'custom': return 'item';
  }
}

function SectionBody({ section }: { section: Section }) {
  switch (section.type) {
    case 'work': return <WorkEditor section={section} />;
    case 'education': return <EducationEditor section={section} />;
    case 'skills': return <SkillsEditor section={section} />;
    case 'certifications': return <CertsEditor section={section} />;
    case 'languages': return <LangsEditor section={section} />;
    case 'projects': return <ProjectsEditor section={section} />;
    case 'custom': return <CustomEditor section={section} />;
  }
}

function AddSectionMenu() {
  const cv = useEditor((s) => s.cv)!;
  const addSection = useEditor((s) => s.addSection);
  const existingTypes = new Set(cv.data.sections.map((s) => s.type));
  return (
    <div className="card p-3">
      <div className="font-medium text-sm mb-2">Add section</div>
      <div className="flex flex-wrap gap-2">
        {SECTION_TYPES.map((t) => (
          <button
            key={t.type}
            className="btn"
            onClick={() => {
              const title = t.type === 'custom' ? (window.prompt('Section title', 'Custom Section') || 'Custom Section') : t.label;
              addSection(t.type, title);
            }}
            disabled={t.type !== 'custom' && existingTypes.has(t.type)}
            title={t.type !== 'custom' && existingTypes.has(t.type) ? 'Already added' : ''}
          >
            + {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function ExportPanel() {
  const cv = useEditor((s) => s.cv)!;
  return (
    <div className="card p-3">
      <div className="font-medium text-sm mb-2">Export</div>
      <div className="flex flex-wrap gap-2">
        <button className="btn btn-primary" onClick={() => triggerPdfPrint(cv.id)}>Download PDF</button>
        <button className="btn" onClick={() => exportJson(cv)}>Export JSON</button>
        <button className="btn" onClick={() => exportCsv(cv)}>Export CSV</button>
        <Link className="btn" href={`/cv/${cv.id}/print`} target="_blank" rel="noopener">Open print view</Link>
      </div>
      <p className="text-xs text-ink-500 mt-2">
        PDF uses your browser&apos;s Save-as-PDF, so it&apos;s pixel-identical to the preview. JSON round-trips 100% of your data.
      </p>
    </div>
  );
}

function DangerZone() {
  const cv = useEditor((s) => s.cv)!;
  const router = useRouter();
  const deleteCV = async () => {
    if (!window.confirm(`Delete "${cv.title}"? This cannot be undone.`)) return;
    await cvRepo().remove(cv.id);
    router.push('/dashboard');
  };
  return (
    <div className="card p-3 border-red-200">
      <div className="font-medium text-sm mb-2 text-red-700">Danger zone</div>
      <button className="btn btn-danger" onClick={deleteCV}>Delete CV</button>
    </div>
  );
}
