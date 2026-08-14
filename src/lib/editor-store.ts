'use client';

import { create } from 'zustand';
import type { CV, CVData, Section, SectionType, TemplateId } from './cv-types';
import { cvDataSchema } from './cv-schema';
import { newEntry, newSection } from './cv-defaults';

export type SaveState = 'idle' | 'saving' | 'saved' | 'offline' | 'error';

type EditorState = {
  cv: CV | null;
  saveState: SaveState;
  lastError: string | null;
  dirty: boolean;
  hydrate: (cv: CV) => void;
  setSaveState: (s: SaveState, err?: string | null) => void;
  patch: (fn: (data: CVData) => void) => void;
  updateTitle: (title: string) => void;
  setTemplate: (t: TemplateId) => void;
  addSection: (type: SectionType, title?: string) => void;
  removeSection: (sectionId: string) => void;
  renameSection: (sectionId: string, title: string) => void;
  moveSection: (from: number, to: number) => void;
  addEntry: (sectionId: string) => void;
  removeEntry: (sectionId: string, entryId: string) => void;
  moveEntry: (sectionId: string, from: number, to: number) => void;
  markClean: () => void;
  validate: () => { ok: boolean; errors: string[] };
};

function produce<T>(base: T, mutator: (draft: T) => void): T {
  const clone = JSON.parse(JSON.stringify(base)) as T;
  mutator(clone);
  return clone;
}

export const useEditor = create<EditorState>((set, get) => ({
  cv: null,
  saveState: 'idle',
  lastError: null,
  dirty: false,

  hydrate: (cv) => set({ cv, dirty: false, saveState: 'saved', lastError: null }),
  setSaveState: (s, err = null) => set({ saveState: s, lastError: err }),
  markClean: () => set({ dirty: false }),

  patch: (fn) => {
    const cv = get().cv;
    if (!cv) return;
    const next = produce(cv, (d) => fn(d.data));
    set({ cv: next, dirty: true, saveState: 'saving' });
  },

  updateTitle: (title) => {
    const cv = get().cv;
    if (!cv) return;
    set({ cv: { ...cv, title }, dirty: true, saveState: 'saving' });
  },

  setTemplate: (t) => get().patch((d) => { d.templateId = t; }),

  addSection: (type, title) => get().patch((d) => { d.sections.push(newSection(type, title)); }),

  removeSection: (id) => get().patch((d) => {
    d.sections = d.sections.filter((s) => s.id !== id);
  }),

  renameSection: (id, title) => get().patch((d) => {
    const s = d.sections.find((x) => x.id === id);
    if (s) s.title = title;
  }),

  moveSection: (from, to) => get().patch((d) => {
    if (from === to || from < 0 || to < 0 || from >= d.sections.length || to >= d.sections.length) return;
    const [it] = d.sections.splice(from, 1);
    d.sections.splice(to, 0, it);
  }),

  addEntry: (sectionId) => get().patch((d) => {
    const s = d.sections.find((x) => x.id === sectionId);
    if (!s) return;
    (s.entries as any[]).push(newEntry(s.type));
  }),

  removeEntry: (sectionId, entryId) => get().patch((d) => {
    const s = d.sections.find((x) => x.id === sectionId);
    if (!s) return;
    s.entries = (s.entries as any[]).filter((e) => e.id !== entryId);
  }),

  moveEntry: (sectionId, from, to) => get().patch((d) => {
    const s = d.sections.find((x) => x.id === sectionId);
    if (!s) return;
    const arr = s.entries as any[];
    if (from === to || from < 0 || to < 0 || from >= arr.length || to >= arr.length) return;
    const [it] = arr.splice(from, 1);
    arr.splice(to, 0, it);
  }),

  validate: () => {
    const cv = get().cv;
    if (!cv) return { ok: false, errors: ['No CV loaded'] };
    const res = cvDataSchema.safeParse(cv.data);
    if (res.success) return { ok: true, errors: [] };
    return { ok: false, errors: res.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`) };
  },
}));
