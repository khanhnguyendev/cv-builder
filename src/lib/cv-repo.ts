'use client';

import type { CV, CVData } from './cv-types';
import { emptyCV, sampleCV, uid } from './cv-defaults';
import { supabaseBrowser } from './supabase/client';
import { HAS_SUPABASE } from './supabase/env';

export interface CVRepo {
  list(): Promise<CV[]>;
  get(id: string): Promise<CV | null>;
  create(title: string, data?: CVData): Promise<CV>;
  update(id: string, patch: Partial<Pick<CV, 'title' | 'data'>>): Promise<CV>;
  remove(id: string): Promise<void>;
  duplicate(id: string, newTitle: string): Promise<CV>;
}

const LS_KEY = 'cvbuilder:cvs:v1';

function readLS(): CV[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CV[];
  } catch { return []; }
}
function writeLS(cvs: CV[]) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(LS_KEY, JSON.stringify(cvs));
}

class LocalRepo implements CVRepo {
  async list(): Promise<CV[]> {
    let cvs = readLS();
    if (cvs.length === 0) {
      const now = new Date().toISOString();
      cvs = [{
        id: uid('cv'),
        user_id: 'local',
        title: 'My First CV',
        data: sampleCV(),
        created_at: now,
        updated_at: now,
      }];
      writeLS(cvs);
    }
    return [...cvs].sort((a, b) => b.updated_at.localeCompare(a.updated_at));
  }
  async get(id: string): Promise<CV | null> {
    return readLS().find((c) => c.id === id) ?? null;
  }
  async create(title: string, data?: CVData): Promise<CV> {
    const now = new Date().toISOString();
    const cv: CV = {
      id: uid('cv'), user_id: 'local', title,
      data: data ?? emptyCV(), created_at: now, updated_at: now,
    };
    const cvs = readLS();
    cvs.push(cv);
    writeLS(cvs);
    return cv;
  }
  async update(id: string, patch: Partial<Pick<CV, 'title' | 'data'>>): Promise<CV> {
    const cvs = readLS();
    const i = cvs.findIndex((c) => c.id === id);
    if (i < 0) throw new Error('CV not found');
    cvs[i] = { ...cvs[i], ...patch, updated_at: new Date().toISOString() };
    writeLS(cvs);
    return cvs[i];
  }
  async remove(id: string): Promise<void> {
    writeLS(readLS().filter((c) => c.id !== id));
  }
  async duplicate(id: string, newTitle: string): Promise<CV> {
    const src = await this.get(id);
    if (!src) throw new Error('CV not found');
    return this.create(newTitle, JSON.parse(JSON.stringify(src.data)) as CVData);
  }
}

class SupabaseRepo implements CVRepo {
  private sb() {
    const c = supabaseBrowser();
    if (!c) throw new Error('Supabase not configured');
    return c;
  }
  async list(): Promise<CV[]> {
    const { data, error } = await this.sb().from('cvs').select('*').order('updated_at', { ascending: false });
    if (error) throw error;
    return (data ?? []) as CV[];
  }
  async get(id: string): Promise<CV | null> {
    const { data, error } = await this.sb().from('cvs').select('*').eq('id', id).maybeSingle();
    if (error) throw error;
    return (data as CV) ?? null;
  }
  async create(title: string, data?: CVData): Promise<CV> {
    const { data: user } = await this.sb().auth.getUser();
    if (!user.user) throw new Error('Not signed in');
    const row = {
      user_id: user.user.id,
      title,
      data: data ?? emptyCV(),
    };
    const { data: inserted, error } = await this.sb().from('cvs').insert(row).select('*').single();
    if (error) throw error;
    return inserted as CV;
  }
  async update(id: string, patch: Partial<Pick<CV, 'title' | 'data'>>): Promise<CV> {
    const { data, error } = await this.sb()
      .from('cvs')
      .update({ ...patch, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select('*')
      .single();
    if (error) throw error;
    return data as CV;
  }
  async remove(id: string): Promise<void> {
    const { error } = await this.sb().from('cvs').delete().eq('id', id);
    if (error) throw error;
  }
  async duplicate(id: string, newTitle: string): Promise<CV> {
    const src = await this.get(id);
    if (!src) throw new Error('CV not found');
    return this.create(newTitle, JSON.parse(JSON.stringify(src.data)) as CVData);
  }
}

let cached: CVRepo | null = null;
export function cvRepo(): CVRepo {
  if (cached) return cached;
  cached = HAS_SUPABASE ? new SupabaseRepo() : new LocalRepo();
  return cached;
}

export const isDemoMode = !HAS_SUPABASE;
