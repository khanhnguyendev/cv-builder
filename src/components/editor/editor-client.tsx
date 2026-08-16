'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { cvRepo } from '@/lib/cv-repo';
import { useEditor } from '@/lib/editor-store';
import { useAutosave } from '@/lib/use-autosave';
import { runATS } from '@/lib/ats-checker';
import { exportCsv, exportJson, triggerPdfPrint } from '@/lib/export';
import type { Section, SectionType } from '@/lib/cv-types';
import { SECTION_LABELS } from '@/lib/cv-types';
import { TEMPLATES, templateMeta } from '@/components/templates';

import { EditorShell } from '@/components/layouts/editor-shell';
import { TopBar } from '@/components/ui/navigation/top-bar';
import { Breadcrumb } from '@/components/ui/navigation/breadcrumb';
import { Wordmark } from '@/components/ui/typography/wordmark';
import { Avatar } from '@/components/ui/data-display/avatar';
import { Badge } from '@/components/ui/data-display/badge';
import { Card } from '@/components/ui/data-display/card';
import { SectionCard } from '@/components/ui/data-display/section-card';
import { Chip } from '@/components/ui/data-display/chip';
import { Button } from '@/components/ui/forms/button';
import { Input } from '@/components/ui/forms/input';
import { SplitButton } from '@/components/ui/forms/split-button';
import {
  PopoverMenu,
  PopoverMenuItem,
} from '@/components/ui/navigation/popover-menu';
import { EmptyState } from '@/components/ui/feedback/empty-state';
import { Modal } from '@/components/ui/feedback/modal';
import { Spinner } from '@/components/ui/feedback/spinner';
import {
  ATSCheckCard,
  type ATSFinding,
  type ATSStatus,
} from '@/components/patterns/ats-check-card';
import {
  Sidebar,
  SidebarSection,
  SidebarNavItem,
} from '@/components/ui/navigation/sidebar';
import { TemplatePicker } from '@/components/patterns/template-picker';
import {
  ArrowLeft,
  Download,
  Eye,
  FileText,
  FileJson,
  Table as TableIcon,
  Trash2,
  Plus,
  GripVertical,
  X,
  User,
  Sparkles,
  Briefcase,
  GraduationCap,
  Wrench,
  Languages,
  Award,
  FileText as FileTextIcon,
  Bookmark,
  AlertTriangle,
  ChevronRight,
  Printer,
} from '@/components/ui/icons';

import { SaveIndicator } from './save-indicator';
import { PreviewPanel } from './preview-panel';
import { PersonalEditor, SummaryEditor } from './personal-editor';
import {
  CertsEditor,
  CustomEditor,
  EducationEditor,
  LangsEditor,
  ProjectsEditor,
  SkillsEditor,
  WorkEditor,
} from './section-editors';
import { SortableItem, SortableList } from './sortable';

const SECTION_TYPES: { type: SectionType; label: string }[] = [
  { type: 'work', label: 'Work Experience' },
  { type: 'education', label: 'Education' },
  { type: 'skills', label: 'Skills' },
  { type: 'certifications', label: 'Certifications' },
  { type: 'languages', label: 'Languages' },
  { type: 'projects', label: 'Projects' },
  { type: 'custom', label: 'Custom Section' },
];

// Map DS template ids to picker values ('classic' | 'modern' | 'creative').
const TEMPLATE_ID_TO_PICKER: Record<string, 'classic' | 'modern' | 'creative'> = {
  'classic-ats': 'classic',
  'modern-ats': 'modern',
  'creative-two-col': 'creative',
};
const PICKER_TO_TEMPLATE_ID: Record<
  'classic' | 'modern' | 'creative',
  'classic-ats' | 'modern-ats' | 'creative-two-col'
> = {
  classic: 'classic-ats',
  modern: 'modern-ats',
  creative: 'creative-two-col',
};

export function EditorClient({ cvId }: { cvId: string }) {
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
        if (!c) {
          setLoadError('CV not found.');
          return;
        }
        hydrate(c);
      } catch (e) {
        setLoadError(e instanceof Error ? e.message : 'Failed to load CV');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [cvId, hydrate]);

  if (loadError) {
    return (
      <div className="min-h-screen bg-surface-page flex items-center justify-center p-8">
        <EmptyState
          iconTone="danger"
          icon={<AlertTriangle className="h-6 w-6" />}
          title="CV not found"
          description={loadError}
          action={
            <Link href="/dashboard">
              <Button leadingIcon={<ArrowLeft className="h-4 w-4" />}>
                Back to dashboard
              </Button>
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
    <EditorShell
      topBar={<EditorTopBar />}
      sidebar={<EditorSidebarPane />}
      form={<EditorFormPane />}
      preview={<PreviewPanel />}
    />
  );
}

/* ---------------- Top bar ---------------- */

function EditorTopBar() {
  const cv = useEditor((s) => s.cv)!;
  const updateTitle = useEditor((s) => s.updateTitle);
  const [exportOpen, setExportOpen] = useState(false);
  const [editingTitle, setEditingTitle] = useState(false);
  const tpl = templateMeta(cv.data.templateId);

  return (
    <TopBar
      variant="editor"
      left={
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
          <Link href="/dashboard" aria-label="Back to dashboard" className="shrink-0">
            <Button
              variant="ghost"
              size="sm"
              iconOnly
              leadingIcon={<ArrowLeft className="h-4 w-4" />}
            />
          </Link>
          <span className="hidden sm:inline-flex shrink-0">
            <Wordmark size="md" />
          </span>
          {editingTitle ? (
            <Input
              inputSize="sm"
              autoFocus
              defaultValue={cv.title}
              onBlur={(e) => {
                updateTitle(e.target.value || 'Untitled CV');
                setEditingTitle(false);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') (e.target as HTMLInputElement).blur();
                if (e.key === 'Escape') setEditingTitle(false);
              }}
              wrapperClassName="min-w-0 w-full sm:w-[280px]"
            />
          ) : (
            <>
              {/* Desktop breadcrumb */}
              <span className="hidden md:inline-flex min-w-0">
                <Breadcrumb
                  items={[
                    { label: 'Documents', href: '/dashboard' },
                    { label: cv.title || 'Untitled CV', current: true },
                  ]}
                />
              </span>
              {/* Mobile title only */}
              <span className="md:hidden font-display text-ds-base font-semibold text-content-primary truncate min-w-0">
                {cv.title || 'Untitled CV'}
              </span>
            </>
          )}
          {!editingTitle && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setEditingTitle(true)}
              className="hidden sm:inline-flex text-content-tertiary shrink-0"
            >
              Rename
            </Button>
          )}
        </div>
      }
      right={
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <span className="hidden md:inline-flex">
            <SaveIndicator />
          </span>
          <span className="hidden xl:inline-flex">
            <Badge tone={tpl.ats ? 'accent' : 'warning'}>
              {tpl.name}
              {tpl.ats ? ' · ATS' : ' · Non-ATS'}
            </Badge>
          </span>
          <Link href={`/cv/${cv.id}/print`} target="_blank" rel="noopener" className="hidden md:inline-flex">
            <Button
              variant="secondary"
              size="sm"
              leadingIcon={<Eye className="h-4 w-4" />}
            >
              Preview
            </Button>
          </Link>
          <div className="relative">
            <SplitButton
              label="Export"
              size="sm"
              leadingIcon={<Download className="h-4 w-4" />}
              onClick={() => triggerPdfPrint(cv.id)}
              menuOpen={exportOpen}
              onMenuToggle={() => setExportOpen((v) => !v)}
            >
              <div className="w-[210px] bg-surface-overlay border border-stroke-subtle rounded-ds-lg shadow-ds-lg p-1.5">
                <PopoverMenuItem
                  icon={<FileText className="h-4 w-4" />}
                  onClick={() => {
                    triggerPdfPrint(cv.id);
                    setExportOpen(false);
                  }}
                >
                  Download PDF
                </PopoverMenuItem>
                <PopoverMenuItem
                  icon={<FileJson className="h-4 w-4" />}
                  onClick={() => {
                    exportJson(cv);
                    setExportOpen(false);
                  }}
                >
                  Export JSON
                </PopoverMenuItem>
                <PopoverMenuItem
                  icon={<TableIcon className="h-4 w-4" />}
                  onClick={() => {
                    exportCsv(cv);
                    setExportOpen(false);
                  }}
                >
                  Export CSV
                </PopoverMenuItem>
                <PopoverMenuItem
                  divider
                  icon={<Printer className="h-4 w-4" />}
                  onClick={() => {
                    window.open(`/cv/${cv.id}/print`, '_blank');
                    setExportOpen(false);
                  }}
                >
                  Open print view
                </PopoverMenuItem>
              </div>
            </SplitButton>
          </div>
          <span className="hidden sm:inline-flex">
            <Avatar size={32} initials={initialsFor(cv.data.personal.fullName)} />
          </span>
        </div>
      }
    />
  );
}

function initialsFor(name: string): string {
  if (!name) return 'CV';
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]).join('').toUpperCase() || 'CV';
}

/* ---------------- Sidebar ---------------- */

function EditorSidebarPane() {
  const cv = useEditor((s) => s.cv)!;
  const setTemplate = useEditor((s) => s.setTemplate);
  const issues = useMemo(() => runATS(cv.data), [cv.data]);
  const status: ATSStatus = issues.some((i) => i.severity === 'error')
    ? 'error'
    : issues.some((i) => i.severity === 'warn')
      ? 'warning'
      : 'clear';
  const findings: ATSFinding[] = issues.map((i) => ({
    id: i.id,
    message: i.message,
    severity: i.severity === 'warn' ? 'warning' : 'error',
  }));

  const pickerValue = TEMPLATE_ID_TO_PICKER[cv.data.templateId] ?? 'classic';

  return (
    <Sidebar width={280}>
      <div className="flex-1 min-h-0 overflow-y-auto py-4">
        <SidebarSection title="Template">
          <div className="px-3">
            <TemplatePicker
              value={pickerValue}
              onChange={(v) => setTemplate(PICKER_TO_TEMPLATE_ID[v])}
              templates={TEMPLATES.map((t) => ({
                value: TEMPLATE_ID_TO_PICKER[t.id] ?? 'classic',
                label: t.name,
                atsSafe: t.ats,
              }))}
            />
          </div>
        </SidebarSection>

        <SidebarSection title="ATS check">
          <div className="px-3">
            <ATSCheckCard status={status} findings={findings} />
          </div>
        </SidebarSection>

        <SidebarSection title="Sections">
          <div className="px-2">
            <SidebarNavItem
              icon={<User className="h-4 w-4" />}
              label="Personal info"
              onClick={() => scrollToSection('personal')}
            />
            <SidebarNavItem
              icon={<Sparkles className="h-4 w-4" />}
              label="Summary"
              onClick={() => scrollToSection('summary')}
            />
            {cv.data.sections.map((s) => (
              <SidebarNavItem
                key={s.id}
                icon={sectionIcon(s.type)}
                label={s.title}
                onClick={() => scrollToSection(s.id)}
                meta={
                  <span className="text-content-tertiary text-ds-xs">
                    {s.entries.length}
                  </span>
                }
              />
            ))}
          </div>
        </SidebarSection>
      </div>
    </Sidebar>
  );
}

function scrollToSection(anchorId: string) {
  const el = document.getElementById(`sec-${anchorId}`);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function sectionIcon(t: SectionType) {
  switch (t) {
    case 'work':
      return <Briefcase className="h-4 w-4" />;
    case 'education':
      return <GraduationCap className="h-4 w-4" />;
    case 'skills':
      return <Wrench className="h-4 w-4" />;
    case 'certifications':
      return <Award className="h-4 w-4" />;
    case 'languages':
      return <Languages className="h-4 w-4" />;
    case 'projects':
      return <Bookmark className="h-4 w-4" />;
    case 'custom':
      return <FileTextIcon className="h-4 w-4" />;
  }
}

/* ---------------- Form pane ---------------- */

function EditorFormPane() {
  return (
    <div className="p-4 sm:p-6 space-y-4">
      <PersonalSection />
      <SummarySection />
      <SectionsList />
      <AddSectionMenu />
      <DangerZone />
    </div>
  );
}

function PersonalSection() {
  return (
    <div id="sec-personal">
      <SectionCard title="Personal info" icon={<User className="h-4 w-4" />}>
        <PersonalEditor />
      </SectionCard>
    </div>
  );
}

function SummarySection() {
  const summary = useEditor((s) => s.cv?.data.summary ?? '');
  return (
    <div id="sec-summary">
      <SectionCard
        title="Summary"
        icon={<Sparkles className="h-4 w-4" />}
        wordCount={summary.trim() ? summary.trim().split(/\s+/).length : undefined}
      >
        <SummaryEditor />
      </SectionCard>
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
      <div className="space-y-4">
        {cv.data.sections.map((s) => (
          <SortableItem key={s.id} id={s.id}>
            {({ handleProps }) => (
              <div id={`sec-${s.id}`}>
                <Card padding="none" data-testid={`section-${s.type}`}>
                  <div className="flex items-center gap-3 px-4 py-3 border-b border-stroke-subtle">
                    <button
                      type="button"
                      aria-label="Drag section"
                      className="text-content-tertiary hover:text-content-primary cursor-grab active:cursor-grabbing p-1 rounded-ds-sm"
                      {...handleProps}
                    >
                      <GripVertical className="h-4 w-4" />
                    </button>
                    <span className="text-accent">{sectionIcon(s.type)}</span>
                    <Input
                      value={s.title}
                      onChange={(ev) => renameSection(s.id, ev.target.value)}
                      wrapperClassName="flex-1 h-[36px]"
                      className="font-semibold text-ds-base"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeSection(s.id)}
                      className="text-danger-fg hover:text-danger hover:bg-danger-soft"
                      leadingIcon={<X className="h-3.5 w-3.5" />}
                    >
                      Remove
                    </Button>
                  </div>
                  <div className="p-4 space-y-4">
                    <SectionBody section={s} />
                    <Button
                      type="button"
                      variant="dashed"
                      size="sm"
                      leadingIcon={<Plus className="h-4 w-4" />}
                      onClick={() => addEntry(s.id)}
                    >
                      Add {entryLabel(s.type)}
                    </Button>
                  </div>
                </Card>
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
    case 'work':
      return 'position';
    case 'education':
      return 'degree';
    case 'skills':
      return 'skill group';
    case 'certifications':
      return 'certification';
    case 'languages':
      return 'language';
    case 'projects':
      return 'project';
    case 'custom':
      return 'item';
  }
}

function SectionBody({ section }: { section: Section }) {
  switch (section.type) {
    case 'work':
      return <WorkEditor section={section} />;
    case 'education':
      return <EducationEditor section={section} />;
    case 'skills':
      return <SkillsEditor section={section} />;
    case 'certifications':
      return <CertsEditor section={section} />;
    case 'languages':
      return <LangsEditor section={section} />;
    case 'projects':
      return <ProjectsEditor section={section} />;
    case 'custom':
      return <CustomEditor section={section} />;
  }
}

/* ---------------- Add section chip row ---------------- */

function AddSectionMenu() {
  const cv = useEditor((s) => s.cv)!;
  const addSection = useEditor((s) => s.addSection);
  const existingTypes = new Set(cv.data.sections.map((s) => s.type));

  return (
    <SectionCard title="Add section" icon={<Plus className="h-4 w-4" />}>
      <div className="flex flex-wrap gap-2">
        {SECTION_TYPES.map((t) => {
          const installed = t.type !== 'custom' && existingTypes.has(t.type);
          return (
            <Chip
              key={t.type}
              variant={installed ? 'section-installed' : 'section-available'}
              onClick={() => {
                if (installed) return;
                const title =
                  t.type === 'custom'
                    ? window.prompt('Section title', 'Custom Section') ||
                      'Custom Section'
                    : SECTION_LABELS[t.type];
                addSection(t.type, title);
              }}
              className={installed ? 'opacity-70 cursor-default' : ''}
            >
              {t.label}
            </Chip>
          );
        })}
      </div>
    </SectionCard>
  );
}

/* ---------------- Danger zone ---------------- */

function DangerZone() {
  const cv = useEditor((s) => s.cv)!;
  const router = useRouter();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const doDelete = async () => {
    setDeleting(true);
    try {
      await cvRepo().remove(cv.id);
      router.push('/dashboard');
    } catch (e) {
      alert(e instanceof Error ? e.message : 'Failed to delete');
      setDeleting(false);
    }
  };

  return (
    <>
      <Card padding="md" className="border-danger/30">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-ds-sm font-semibold text-danger-fg">
              Delete this CV
            </div>
            <div className="text-ds-xs text-content-secondary mt-0.5">
              Permanently removes the document. This cannot be undone.
            </div>
          </div>
          <Button
            variant="danger"
            size="sm"
            leadingIcon={<Trash2 className="h-4 w-4" />}
            onClick={() => setConfirmOpen(true)}
          >
            Delete
          </Button>
        </div>
      </Card>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        tone="danger"
        icon={<AlertTriangle className="h-5 w-5" />}
        title="Delete this CV?"
        footer={
          <>
            <Button
              variant="secondary"
              size="md"
              onClick={() => setConfirmOpen(false)}
              disabled={deleting}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              size="md"
              onClick={doDelete}
              loading={deleting}
            >
              Delete CV
            </Button>
          </>
        }
      >
        <span>
          &ldquo;{cv.title || 'Untitled CV'}&rdquo; will be permanently deleted. This
          cannot be undone.
        </span>
      </Modal>
    </>
  );
}
