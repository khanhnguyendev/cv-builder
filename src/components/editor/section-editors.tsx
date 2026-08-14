'use client';

import { useEditor } from '@/lib/editor-store';
import type {
  CertificationEntry, CustomEntry, EducationEntry, LanguageEntry, ProjectEntry, Section,
  SkillGroup, WorkEntry,
} from '@/lib/cv-types';
import { Field, MonthInput, TextArea, TextInput } from './field';
import { SortableItem, SortableList } from './sortable';

type EntryOf<T extends Section['type']> = Extract<Section, { type: T }>['entries'][number];

function useMutate<T extends Section['type']>(sectionId: string) {
  const patch = useEditor((s) => s.patch);
  return (entryId: string, mutator: (draft: EntryOf<T>) => void) => {
    patch((data) => {
      const sec = data.sections.find((s) => s.id === sectionId) as Extract<Section, { type: T }> | undefined;
      if (!sec) return;
      const idx = sec.entries.findIndex((e) => e.id === entryId);
      if (idx < 0) return;
      const draft = sec.entries[idx] as EntryOf<T>;
      mutator(draft);
      sec.entries[idx] = draft as any;
    });
  };
}

function EntryFrame({
  handleProps, onRemove, children,
}: { handleProps: React.HTMLAttributes<HTMLElement>; onRemove: () => void; children: React.ReactNode }) {
  return (
    <div className="rounded-md border border-ink-200 bg-white p-3">
      <div className="flex items-center justify-between mb-2">
        <button
          type="button"
          className="text-ink-400 hover:text-ink-700 cursor-grab active:cursor-grabbing px-1"
          aria-label="Drag to reorder"
          {...handleProps}
        >⋮⋮</button>
        <button type="button" className="btn btn-ghost text-red-600 py-0.5" onClick={onRemove}>Remove</button>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

/* ---------------- Work ---------------- */
export function WorkEditor({ section }: { section: Extract<Section, { type: 'work' }> }) {
  const mutate = useMutate<'work'>(section.id);
  const removeEntry = useEditor((s) => s.removeEntry);
  const moveEntry = useEditor((s) => s.moveEntry);

  return (
    <SortableList ids={section.entries.map((e) => e.id)} onReorder={(from, to) => moveEntry(section.id, from, to)}>
      <div className="space-y-3">
        {section.entries.map((e) => (
          <SortableItem key={e.id} id={e.id}>
            {({ handleProps }) => (
              <EntryFrame handleProps={handleProps} onRemove={() => removeEntry(section.id, e.id)}>
                <div className="flex gap-3">
                  <Field label="Role"><TextInput value={e.role} onChange={(v) => mutate(e.id, (d) => { (d as WorkEntry).role = v; })} placeholder="Senior Engineer" /></Field>
                  <Field label="Company"><TextInput value={e.company} onChange={(v) => mutate(e.id, (d) => { (d as WorkEntry).company = v; })} placeholder="Acme" /></Field>
                </div>
                <Field label="Location"><TextInput value={e.location} onChange={(v) => mutate(e.id, (d) => { (d as WorkEntry).location = v; })} placeholder="Remote / City, Country" /></Field>
                <DateRange
                  start={e.startDate} end={e.endDate} current={e.current}
                  onStart={(v) => mutate(e.id, (d) => { (d as WorkEntry).startDate = v; })}
                  onEnd={(v) => mutate(e.id, (d) => { (d as WorkEntry).endDate = v; })}
                  onCurrent={(v) => mutate(e.id, (d) => { (d as WorkEntry).current = v; if (v) (d as WorkEntry).endDate = ''; })}
                />
                <BulletsEditor
                  items={e.bullets}
                  onChange={(items) => mutate(e.id, (d) => { (d as WorkEntry).bullets = items; })}
                  placeholder="Achievement or responsibility (impact + metric works best)"
                />
              </EntryFrame>
            )}
          </SortableItem>
        ))}
      </div>
    </SortableList>
  );
}

/* ---------------- Education ---------------- */
export function EducationEditor({ section }: { section: Extract<Section, { type: 'education' }> }) {
  const mutate = useMutate<'education'>(section.id);
  const removeEntry = useEditor((s) => s.removeEntry);
  const moveEntry = useEditor((s) => s.moveEntry);
  return (
    <SortableList ids={section.entries.map((e) => e.id)} onReorder={(from, to) => moveEntry(section.id, from, to)}>
      <div className="space-y-3">
        {section.entries.map((e) => (
          <SortableItem key={e.id} id={e.id}>
            {({ handleProps }) => (
              <EntryFrame handleProps={handleProps} onRemove={() => removeEntry(section.id, e.id)}>
                <Field label="School"><TextInput value={e.school} onChange={(v) => mutate(e.id, (d) => { (d as EducationEntry).school = v; })} /></Field>
                <div className="flex gap-3">
                  <Field label="Degree"><TextInput value={e.degree} onChange={(v) => mutate(e.id, (d) => { (d as EducationEntry).degree = v; })} placeholder="B.Sc." /></Field>
                  <Field label="Field of study"><TextInput value={e.field} onChange={(v) => mutate(e.id, (d) => { (d as EducationEntry).field = v; })} placeholder="Computer Science" /></Field>
                </div>
                <Field label="Location"><TextInput value={e.location} onChange={(v) => mutate(e.id, (d) => { (d as EducationEntry).location = v; })} /></Field>
                <DateRange
                  start={e.startDate} end={e.endDate} current={e.current}
                  onStart={(v) => mutate(e.id, (d) => { (d as EducationEntry).startDate = v; })}
                  onEnd={(v) => mutate(e.id, (d) => { (d as EducationEntry).endDate = v; })}
                  onCurrent={(v) => mutate(e.id, (d) => { (d as EducationEntry).current = v; if (v) (d as EducationEntry).endDate = ''; })}
                />
                <Field label="Details (optional)">
                  <TextArea value={e.details} onChange={(v) => mutate(e.id, (d) => { (d as EducationEntry).details = v; })} placeholder="Honours, thesis, GPA…" />
                </Field>
              </EntryFrame>
            )}
          </SortableItem>
        ))}
      </div>
    </SortableList>
  );
}

/* ---------------- Skills ---------------- */
export function SkillsEditor({ section }: { section: Extract<Section, { type: 'skills' }> }) {
  const mutate = useMutate<'skills'>(section.id);
  const removeEntry = useEditor((s) => s.removeEntry);
  const moveEntry = useEditor((s) => s.moveEntry);
  return (
    <SortableList ids={section.entries.map((e) => e.id)} onReorder={(from, to) => moveEntry(section.id, from, to)}>
      <div className="space-y-3">
        {section.entries.map((g) => (
          <SortableItem key={g.id} id={g.id}>
            {({ handleProps }) => (
              <EntryFrame handleProps={handleProps} onRemove={() => removeEntry(section.id, g.id)}>
                <Field label="Category"><TextInput value={g.category} onChange={(v) => mutate(g.id, (d) => { (d as SkillGroup).category = v; })} placeholder="Languages, Cloud, Tools…" /></Field>
                <Field label="Items (comma separated)">
                  <TextInput
                    value={g.items.join(', ')}
                    onChange={(v) => mutate(g.id, (d) => { (d as SkillGroup).items = v.split(',').map((s) => s.trim()).filter(Boolean); })}
                    placeholder="TypeScript, Go, Python"
                  />
                </Field>
              </EntryFrame>
            )}
          </SortableItem>
        ))}
      </div>
    </SortableList>
  );
}

/* ---------------- Certifications ---------------- */
export function CertsEditor({ section }: { section: Extract<Section, { type: 'certifications' }> }) {
  const mutate = useMutate<'certifications'>(section.id);
  const removeEntry = useEditor((s) => s.removeEntry);
  const moveEntry = useEditor((s) => s.moveEntry);
  return (
    <SortableList ids={section.entries.map((e) => e.id)} onReorder={(from, to) => moveEntry(section.id, from, to)}>
      <div className="space-y-3">
        {section.entries.map((e) => (
          <SortableItem key={e.id} id={e.id}>
            {({ handleProps }) => (
              <EntryFrame handleProps={handleProps} onRemove={() => removeEntry(section.id, e.id)}>
                <div className="flex gap-3">
                  <Field label="Name"><TextInput value={e.name} onChange={(v) => mutate(e.id, (d) => { (d as CertificationEntry).name = v; })} /></Field>
                  <Field label="Issuer"><TextInput value={e.issuer} onChange={(v) => mutate(e.id, (d) => { (d as CertificationEntry).issuer = v; })} /></Field>
                </div>
                <div className="flex gap-3">
                  <Field label="Date issued"><MonthInput value={e.date} onChange={(v) => mutate(e.id, (d) => { (d as CertificationEntry).date = v; })} /></Field>
                  <Field label="Credential URL"><TextInput value={e.url} onChange={(v) => mutate(e.id, (d) => { (d as CertificationEntry).url = v; })} placeholder="https://…" /></Field>
                </div>
              </EntryFrame>
            )}
          </SortableItem>
        ))}
      </div>
    </SortableList>
  );
}

/* ---------------- Languages ---------------- */
export function LangsEditor({ section }: { section: Extract<Section, { type: 'languages' }> }) {
  const mutate = useMutate<'languages'>(section.id);
  const removeEntry = useEditor((s) => s.removeEntry);
  const moveEntry = useEditor((s) => s.moveEntry);
  return (
    <SortableList ids={section.entries.map((e) => e.id)} onReorder={(from, to) => moveEntry(section.id, from, to)}>
      <div className="space-y-3">
        {section.entries.map((e) => (
          <SortableItem key={e.id} id={e.id}>
            {({ handleProps }) => (
              <EntryFrame handleProps={handleProps} onRemove={() => removeEntry(section.id, e.id)}>
                <div className="flex gap-3">
                  <Field label="Language"><TextInput value={e.name} onChange={(v) => mutate(e.id, (d) => { (d as LanguageEntry).name = v; })} placeholder="English" /></Field>
                  <Field label="Proficiency">
                    <select
                      className="select"
                      value={e.proficiency}
                      onChange={(ev) => mutate(e.id, (d) => { (d as LanguageEntry).proficiency = ev.target.value as LanguageEntry['proficiency']; })}
                    >
                      {['Native','Fluent','Professional','Intermediate','Basic'].map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </Field>
                </div>
              </EntryFrame>
            )}
          </SortableItem>
        ))}
      </div>
    </SortableList>
  );
}

/* ---------------- Projects ---------------- */
export function ProjectsEditor({ section }: { section: Extract<Section, { type: 'projects' }> }) {
  const mutate = useMutate<'projects'>(section.id);
  const removeEntry = useEditor((s) => s.removeEntry);
  const moveEntry = useEditor((s) => s.moveEntry);
  return (
    <SortableList ids={section.entries.map((e) => e.id)} onReorder={(from, to) => moveEntry(section.id, from, to)}>
      <div className="space-y-3">
        {section.entries.map((e) => (
          <SortableItem key={e.id} id={e.id}>
            {({ handleProps }) => (
              <EntryFrame handleProps={handleProps} onRemove={() => removeEntry(section.id, e.id)}>
                <div className="flex gap-3">
                  <Field label="Project name"><TextInput value={e.name} onChange={(v) => mutate(e.id, (d) => { (d as ProjectEntry).name = v; })} /></Field>
                  <Field label="Role"><TextInput value={e.role} onChange={(v) => mutate(e.id, (d) => { (d as ProjectEntry).role = v; })} /></Field>
                </div>
                <Field label="URL"><TextInput value={e.url} onChange={(v) => mutate(e.id, (d) => { (d as ProjectEntry).url = v; })} placeholder="https://…" /></Field>
                <DateRange
                  start={e.startDate} end={e.endDate} current={false}
                  onStart={(v) => mutate(e.id, (d) => { (d as ProjectEntry).startDate = v; })}
                  onEnd={(v) => mutate(e.id, (d) => { (d as ProjectEntry).endDate = v; })}
                  onCurrent={() => {}}
                  hideCurrent
                />
                <Field label="Description">
                  <TextArea value={e.description} onChange={(v) => mutate(e.id, (d) => { (d as ProjectEntry).description = v; })} />
                </Field>
                <BulletsEditor
                  items={e.bullets}
                  onChange={(items) => mutate(e.id, (d) => { (d as ProjectEntry).bullets = items; })}
                  placeholder="Highlight, impact, or tech used"
                />
              </EntryFrame>
            )}
          </SortableItem>
        ))}
      </div>
    </SortableList>
  );
}

/* ---------------- Custom ---------------- */
export function CustomEditor({ section }: { section: Extract<Section, { type: 'custom' }> }) {
  const mutate = useMutate<'custom'>(section.id);
  const removeEntry = useEditor((s) => s.removeEntry);
  const moveEntry = useEditor((s) => s.moveEntry);
  return (
    <SortableList ids={section.entries.map((e) => e.id)} onReorder={(from, to) => moveEntry(section.id, from, to)}>
      <div className="space-y-3">
        {section.entries.map((e) => (
          <SortableItem key={e.id} id={e.id}>
            {({ handleProps }) => (
              <EntryFrame handleProps={handleProps} onRemove={() => removeEntry(section.id, e.id)}>
                <div className="flex gap-3">
                  <Field label="Title"><TextInput value={e.title} onChange={(v) => mutate(e.id, (d) => { (d as CustomEntry).title = v; })} /></Field>
                  <Field label="Subtitle"><TextInput value={e.subtitle} onChange={(v) => mutate(e.id, (d) => { (d as CustomEntry).subtitle = v; })} /></Field>
                </div>
                <div className="flex gap-3">
                  <Field label="Date (optional)"><MonthInput value={e.date} onChange={(v) => mutate(e.id, (d) => { (d as CustomEntry).date = v; })} /></Field>
                </div>
                <Field label="Description">
                  <TextArea value={e.description} onChange={(v) => mutate(e.id, (d) => { (d as CustomEntry).description = v; })} />
                </Field>
              </EntryFrame>
            )}
          </SortableItem>
        ))}
      </div>
    </SortableList>
  );
}

/* ---------------- Shared ---------------- */

function DateRange({
  start, end, current, onStart, onEnd, onCurrent, hideCurrent,
}: {
  start: string; end: string; current: boolean;
  onStart: (v: string) => void; onEnd: (v: string) => void; onCurrent: (v: boolean) => void;
  hideCurrent?: boolean;
}) {
  const invalid = !!(start && end && !current && start > end);
  return (
    <div>
      <div className="flex gap-3 items-end">
        <Field label="Start"><MonthInput value={start} onChange={onStart} /></Field>
        <Field label="End" error={invalid ? 'End date must be after start' : undefined}>
          <MonthInput value={end} onChange={onEnd} disabled={current} />
        </Field>
        {!hideCurrent && (
          <label className="flex items-center gap-2 pb-1.5 text-sm">
            <input type="checkbox" checked={current} onChange={(e) => onCurrent(e.target.checked)} />
            Present
          </label>
        )}
      </div>
    </div>
  );
}

function BulletsEditor({
  items, onChange, placeholder,
}: { items: string[]; onChange: (items: string[]) => void; placeholder?: string }) {
  const set = (i: number, v: string) => {
    const next = items.slice();
    next[i] = v;
    onChange(next);
  };
  const add = () => onChange([...items, '']);
  const remove = (i: number) => onChange(items.filter((_, idx) => idx !== i));

  return (
    <div>
      <div className="label">Bullet points</div>
      <div className="space-y-2">
        {items.length === 0 && <div className="text-xs text-ink-500">No bullets yet.</div>}
        {items.map((b, i) => (
          <div key={i} className="flex gap-2">
            <TextArea value={b} onChange={(v) => set(i, v)} placeholder={placeholder} rows={2} />
            <button type="button" className="btn btn-ghost text-red-600 self-start" onClick={() => remove(i)}>×</button>
          </div>
        ))}
      </div>
      <button type="button" className="btn mt-2" onClick={add}>+ Add bullet</button>
    </div>
  );
}
