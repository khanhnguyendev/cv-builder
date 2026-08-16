'use client';

import { useEditor } from '@/lib/editor-store';
import type {
  CertificationEntry,
  CustomEntry,
  EducationEntry,
  LanguageEntry,
  ProjectEntry,
  Section,
  SkillGroup,
  WorkEntry,
} from '@/lib/cv-types';
import { Card } from '@/components/ui/data-display/card';
import { Button } from '@/components/ui/forms/button';
import { Input } from '@/components/ui/forms/input';
import { Textarea } from '@/components/ui/forms/textarea';
import { Checkbox } from '@/components/ui/forms/checkbox';
import { Select } from '@/components/ui/forms/select';
import { FormField } from '@/components/ui/forms/form-field';
import { GripVertical, X, Plus } from '@/components/ui/icons';
import { SortableItem, SortableList } from './sortable';

type EntryOf<T extends Section['type']> = Extract<Section, { type: T }>['entries'][number];

function useMutate<T extends Section['type']>(sectionId: string) {
  const patch = useEditor((s) => s.patch);
  return (entryId: string, mutator: (draft: EntryOf<T>) => void) => {
    patch((data) => {
      const sec = data.sections.find((s) => s.id === sectionId) as
        | Extract<Section, { type: T }>
        | undefined;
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
  handleProps,
  onRemove,
  children,
}: {
  handleProps: React.HTMLAttributes<HTMLElement>;
  onRemove: () => void;
  children: React.ReactNode;
}) {
  return (
    <Card padding="none" className="bg-surface-sunken">
      <div className="flex items-center justify-between px-3 py-2 border-b border-stroke-subtle">
        <button
          type="button"
          className="text-content-tertiary hover:text-content-primary cursor-grab active:cursor-grabbing rounded-ds-sm p-1"
          aria-label="Drag to reorder"
          {...handleProps}
        >
          <GripVertical className="h-4 w-4" />
        </button>
        <Button
          variant="ghost"
          size="sm"
          onClick={onRemove}
          className="text-danger-fg hover:text-danger hover:bg-danger-soft"
          leadingIcon={<X className="h-3.5 w-3.5" />}
        >
          Remove
        </Button>
      </div>
      <div className="p-4 space-y-4 bg-surface-raised">{children}</div>
    </Card>
  );
}

/* ---------------- Work ---------------- */
export function WorkEditor({ section }: { section: Extract<Section, { type: 'work' }> }) {
  const mutate = useMutate<'work'>(section.id);
  const removeEntry = useEditor((s) => s.removeEntry);
  const moveEntry = useEditor((s) => s.moveEntry);

  return (
    <SortableList
      ids={section.entries.map((e) => e.id)}
      onReorder={(from, to) => moveEntry(section.id, from, to)}
    >
      <div className="space-y-3">
        {section.entries.map((e) => (
          <SortableItem key={e.id} id={e.id}>
            {({ handleProps }) => (
              <EntryFrame
                handleProps={handleProps}
                onRemove={() => removeEntry(section.id, e.id)}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Role">
                    <Input
                      value={e.role}
                      onChange={(ev) =>
                        mutate(e.id, (d) => {
                          (d as WorkEntry).role = ev.target.value;
                        })
                      }
                      placeholder="Senior Engineer"
                    />
                  </FormField>
                  <FormField label="Company">
                    <Input
                      value={e.company}
                      onChange={(ev) =>
                        mutate(e.id, (d) => {
                          (d as WorkEntry).company = ev.target.value;
                        })
                      }
                      placeholder="Acme"
                    />
                  </FormField>
                </div>
                <FormField label="Location">
                  <Input
                    value={e.location}
                    onChange={(ev) =>
                      mutate(e.id, (d) => {
                        (d as WorkEntry).location = ev.target.value;
                      })
                    }
                    placeholder="Remote / City, Country"
                  />
                </FormField>
                <DateRange
                  start={e.startDate}
                  end={e.endDate}
                  current={e.current}
                  onStart={(v) =>
                    mutate(e.id, (d) => {
                      (d as WorkEntry).startDate = v;
                    })
                  }
                  onEnd={(v) =>
                    mutate(e.id, (d) => {
                      (d as WorkEntry).endDate = v;
                    })
                  }
                  onCurrent={(v) =>
                    mutate(e.id, (d) => {
                      (d as WorkEntry).current = v;
                      if (v) (d as WorkEntry).endDate = '';
                    })
                  }
                />
                <BulletsEditor
                  items={e.bullets}
                  onChange={(items) =>
                    mutate(e.id, (d) => {
                      (d as WorkEntry).bullets = items;
                    })
                  }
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
export function EducationEditor({
  section,
}: {
  section: Extract<Section, { type: 'education' }>;
}) {
  const mutate = useMutate<'education'>(section.id);
  const removeEntry = useEditor((s) => s.removeEntry);
  const moveEntry = useEditor((s) => s.moveEntry);
  return (
    <SortableList
      ids={section.entries.map((e) => e.id)}
      onReorder={(from, to) => moveEntry(section.id, from, to)}
    >
      <div className="space-y-3">
        {section.entries.map((e) => (
          <SortableItem key={e.id} id={e.id}>
            {({ handleProps }) => (
              <EntryFrame
                handleProps={handleProps}
                onRemove={() => removeEntry(section.id, e.id)}
              >
                <FormField label="School">
                  <Input
                    value={e.school}
                    onChange={(ev) =>
                      mutate(e.id, (d) => {
                        (d as EducationEntry).school = ev.target.value;
                      })
                    }
                  />
                </FormField>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Degree">
                    <Input
                      value={e.degree}
                      onChange={(ev) =>
                        mutate(e.id, (d) => {
                          (d as EducationEntry).degree = ev.target.value;
                        })
                      }
                      placeholder="B.Sc."
                    />
                  </FormField>
                  <FormField label="Field of study">
                    <Input
                      value={e.field}
                      onChange={(ev) =>
                        mutate(e.id, (d) => {
                          (d as EducationEntry).field = ev.target.value;
                        })
                      }
                      placeholder="Computer Science"
                    />
                  </FormField>
                </div>
                <FormField label="Location">
                  <Input
                    value={e.location}
                    onChange={(ev) =>
                      mutate(e.id, (d) => {
                        (d as EducationEntry).location = ev.target.value;
                      })
                    }
                  />
                </FormField>
                <DateRange
                  start={e.startDate}
                  end={e.endDate}
                  current={e.current}
                  onStart={(v) =>
                    mutate(e.id, (d) => {
                      (d as EducationEntry).startDate = v;
                    })
                  }
                  onEnd={(v) =>
                    mutate(e.id, (d) => {
                      (d as EducationEntry).endDate = v;
                    })
                  }
                  onCurrent={(v) =>
                    mutate(e.id, (d) => {
                      (d as EducationEntry).current = v;
                      if (v) (d as EducationEntry).endDate = '';
                    })
                  }
                />
                <FormField label="Details (optional)">
                  <Textarea
                    value={e.details}
                    onChange={(ev) =>
                      mutate(e.id, (d) => {
                        (d as EducationEntry).details = ev.target.value;
                      })
                    }
                    placeholder="Honours, thesis, GPA…"
                  />
                </FormField>
              </EntryFrame>
            )}
          </SortableItem>
        ))}
      </div>
    </SortableList>
  );
}

/* ---------------- Skills ---------------- */
export function SkillsEditor({
  section,
}: {
  section: Extract<Section, { type: 'skills' }>;
}) {
  const mutate = useMutate<'skills'>(section.id);
  const removeEntry = useEditor((s) => s.removeEntry);
  const moveEntry = useEditor((s) => s.moveEntry);
  return (
    <SortableList
      ids={section.entries.map((e) => e.id)}
      onReorder={(from, to) => moveEntry(section.id, from, to)}
    >
      <div className="space-y-3">
        {section.entries.map((g) => (
          <SortableItem key={g.id} id={g.id}>
            {({ handleProps }) => (
              <EntryFrame
                handleProps={handleProps}
                onRemove={() => removeEntry(section.id, g.id)}
              >
                <FormField label="Category">
                  <Input
                    value={g.category}
                    onChange={(ev) =>
                      mutate(g.id, (d) => {
                        (d as SkillGroup).category = ev.target.value;
                      })
                    }
                    placeholder="Languages, Cloud, Tools…"
                  />
                </FormField>
                <FormField label="Items (comma separated)">
                  <Input
                    value={g.items.join(', ')}
                    onChange={(ev) =>
                      mutate(g.id, (d) => {
                        (d as SkillGroup).items = ev.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean);
                      })
                    }
                    placeholder="TypeScript, Go, Python"
                  />
                </FormField>
              </EntryFrame>
            )}
          </SortableItem>
        ))}
      </div>
    </SortableList>
  );
}

/* ---------------- Certifications ---------------- */
export function CertsEditor({
  section,
}: {
  section: Extract<Section, { type: 'certifications' }>;
}) {
  const mutate = useMutate<'certifications'>(section.id);
  const removeEntry = useEditor((s) => s.removeEntry);
  const moveEntry = useEditor((s) => s.moveEntry);
  return (
    <SortableList
      ids={section.entries.map((e) => e.id)}
      onReorder={(from, to) => moveEntry(section.id, from, to)}
    >
      <div className="space-y-3">
        {section.entries.map((e) => (
          <SortableItem key={e.id} id={e.id}>
            {({ handleProps }) => (
              <EntryFrame
                handleProps={handleProps}
                onRemove={() => removeEntry(section.id, e.id)}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Name">
                    <Input
                      value={e.name}
                      onChange={(ev) =>
                        mutate(e.id, (d) => {
                          (d as CertificationEntry).name = ev.target.value;
                        })
                      }
                    />
                  </FormField>
                  <FormField label="Issuer">
                    <Input
                      value={e.issuer}
                      onChange={(ev) =>
                        mutate(e.id, (d) => {
                          (d as CertificationEntry).issuer = ev.target.value;
                        })
                      }
                    />
                  </FormField>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Date issued">
                    <Input
                      type="month"
                      value={e.date}
                      onChange={(ev) =>
                        mutate(e.id, (d) => {
                          (d as CertificationEntry).date = ev.target.value;
                        })
                      }
                    />
                  </FormField>
                  <FormField label="Credential URL">
                    <Input
                      value={e.url}
                      onChange={(ev) =>
                        mutate(e.id, (d) => {
                          (d as CertificationEntry).url = ev.target.value;
                        })
                      }
                      placeholder="https://…"
                    />
                  </FormField>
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
export function LangsEditor({
  section,
}: {
  section: Extract<Section, { type: 'languages' }>;
}) {
  const mutate = useMutate<'languages'>(section.id);
  const removeEntry = useEditor((s) => s.removeEntry);
  const moveEntry = useEditor((s) => s.moveEntry);
  return (
    <SortableList
      ids={section.entries.map((e) => e.id)}
      onReorder={(from, to) => moveEntry(section.id, from, to)}
    >
      <div className="space-y-3">
        {section.entries.map((e) => (
          <SortableItem key={e.id} id={e.id}>
            {({ handleProps }) => (
              <EntryFrame
                handleProps={handleProps}
                onRemove={() => removeEntry(section.id, e.id)}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Language">
                    <Input
                      value={e.name}
                      onChange={(ev) =>
                        mutate(e.id, (d) => {
                          (d as LanguageEntry).name = ev.target.value;
                        })
                      }
                      placeholder="English"
                    />
                  </FormField>
                  <FormField label="Proficiency">
                    <Select
                      value={e.proficiency}
                      onChange={(ev) =>
                        mutate(e.id, (d) => {
                          (d as LanguageEntry).proficiency = ev.target
                            .value as LanguageEntry['proficiency'];
                        })
                      }
                    >
                      {['Native', 'Fluent', 'Professional', 'Intermediate', 'Basic'].map(
                        (o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ),
                      )}
                    </Select>
                  </FormField>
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
export function ProjectsEditor({
  section,
}: {
  section: Extract<Section, { type: 'projects' }>;
}) {
  const mutate = useMutate<'projects'>(section.id);
  const removeEntry = useEditor((s) => s.removeEntry);
  const moveEntry = useEditor((s) => s.moveEntry);
  return (
    <SortableList
      ids={section.entries.map((e) => e.id)}
      onReorder={(from, to) => moveEntry(section.id, from, to)}
    >
      <div className="space-y-3">
        {section.entries.map((e) => (
          <SortableItem key={e.id} id={e.id}>
            {({ handleProps }) => (
              <EntryFrame
                handleProps={handleProps}
                onRemove={() => removeEntry(section.id, e.id)}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Project name">
                    <Input
                      value={e.name}
                      onChange={(ev) =>
                        mutate(e.id, (d) => {
                          (d as ProjectEntry).name = ev.target.value;
                        })
                      }
                    />
                  </FormField>
                  <FormField label="Role">
                    <Input
                      value={e.role}
                      onChange={(ev) =>
                        mutate(e.id, (d) => {
                          (d as ProjectEntry).role = ev.target.value;
                        })
                      }
                    />
                  </FormField>
                </div>
                <FormField label="URL">
                  <Input
                    value={e.url}
                    onChange={(ev) =>
                      mutate(e.id, (d) => {
                        (d as ProjectEntry).url = ev.target.value;
                      })
                    }
                    placeholder="https://…"
                  />
                </FormField>
                <DateRange
                  start={e.startDate}
                  end={e.endDate}
                  current={false}
                  onStart={(v) =>
                    mutate(e.id, (d) => {
                      (d as ProjectEntry).startDate = v;
                    })
                  }
                  onEnd={(v) =>
                    mutate(e.id, (d) => {
                      (d as ProjectEntry).endDate = v;
                    })
                  }
                  onCurrent={() => {}}
                  hideCurrent
                />
                <FormField label="Description">
                  <Textarea
                    value={e.description}
                    onChange={(ev) =>
                      mutate(e.id, (d) => {
                        (d as ProjectEntry).description = ev.target.value;
                      })
                    }
                  />
                </FormField>
                <BulletsEditor
                  items={e.bullets}
                  onChange={(items) =>
                    mutate(e.id, (d) => {
                      (d as ProjectEntry).bullets = items;
                    })
                  }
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
export function CustomEditor({
  section,
}: {
  section: Extract<Section, { type: 'custom' }>;
}) {
  const mutate = useMutate<'custom'>(section.id);
  const removeEntry = useEditor((s) => s.removeEntry);
  const moveEntry = useEditor((s) => s.moveEntry);
  return (
    <SortableList
      ids={section.entries.map((e) => e.id)}
      onReorder={(from, to) => moveEntry(section.id, from, to)}
    >
      <div className="space-y-3">
        {section.entries.map((e) => (
          <SortableItem key={e.id} id={e.id}>
            {({ handleProps }) => (
              <EntryFrame
                handleProps={handleProps}
                onRemove={() => removeEntry(section.id, e.id)}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Title">
                    <Input
                      value={e.title}
                      onChange={(ev) =>
                        mutate(e.id, (d) => {
                          (d as CustomEntry).title = ev.target.value;
                        })
                      }
                    />
                  </FormField>
                  <FormField label="Subtitle">
                    <Input
                      value={e.subtitle}
                      onChange={(ev) =>
                        mutate(e.id, (d) => {
                          (d as CustomEntry).subtitle = ev.target.value;
                        })
                      }
                    />
                  </FormField>
                </div>
                <FormField label="Date (optional)">
                  <Input
                    type="month"
                    value={e.date}
                    onChange={(ev) =>
                      mutate(e.id, (d) => {
                        (d as CustomEntry).date = ev.target.value;
                      })
                    }
                  />
                </FormField>
                <FormField label="Description">
                  <Textarea
                    value={e.description}
                    onChange={(ev) =>
                      mutate(e.id, (d) => {
                        (d as CustomEntry).description = ev.target.value;
                      })
                    }
                  />
                </FormField>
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
  start,
  end,
  current,
  onStart,
  onEnd,
  onCurrent,
  hideCurrent,
}: {
  start: string;
  end: string;
  current: boolean;
  onStart: (v: string) => void;
  onEnd: (v: string) => void;
  onCurrent: (v: boolean) => void;
  hideCurrent?: boolean;
}) {
  const invalid = !!(start && end && !current && start > end);
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Start">
          <Input
            type="month"
            value={start}
            onChange={(e) => onStart(e.target.value)}
          />
        </FormField>
        <FormField
          label="End"
          error={invalid ? 'End date must be after start' : undefined}
        >
          <Input
            type="month"
            value={end}
            onChange={(e) => onEnd(e.target.value)}
            disabled={current}
            invalid={invalid}
          />
        </FormField>
      </div>
      {!hideCurrent && (
        <Checkbox
          checked={current}
          onChange={(e) => onCurrent((e.target as HTMLInputElement).checked)}
          label="I currently work here"
        />
      )}
    </div>
  );
}

function BulletsEditor({
  items,
  onChange,
  placeholder,
}: {
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
}) {
  const set = (i: number, v: string) => {
    const next = items.slice();
    next[i] = v;
    onChange(next);
  };
  const add = () => onChange([...items, '']);
  const remove = (i: number) => onChange(items.filter((_, idx) => idx !== i));

  return (
    <div>
      <div className="text-ds-xs font-semibold uppercase tracking-ds-wide text-content-tertiary mb-2">
        Bullet points
      </div>
      <div className="space-y-2">
        {items.length === 0 && (
          <div className="text-ds-xs text-content-tertiary">No bullets yet.</div>
        )}
        {items.map((b, i) => (
          <div key={i} className="flex items-start gap-2">
            <span
              aria-hidden
              className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-content-tertiary"
            />
            <Textarea
              value={b}
              onChange={(e) => set(i, e.target.value)}
              placeholder={placeholder}
              minRows={2}
              className="flex-1"
            />
            <Button
              variant="ghost"
              size="sm"
              iconOnly
              aria-label="Remove bullet"
              leadingIcon={<X className="h-4 w-4" />}
              onClick={() => remove(i)}
              className="mt-1 text-content-tertiary hover:text-danger"
            />
          </div>
        ))}
      </div>
      <Button
        variant="dashed"
        size="sm"
        leadingIcon={<Plus className="h-4 w-4" />}
        onClick={add}
        className="mt-3"
      >
        Add bullet
      </Button>
    </div>
  );
}
