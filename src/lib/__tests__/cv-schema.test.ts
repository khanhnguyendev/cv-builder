import { describe, expect, it } from 'vitest';
import { cvDataSchema, validateCV } from '../cv-schema';
import { emptyCV, sampleCV } from '../cv-defaults';

describe('cvDataSchema', () => {
  it('accepts an empty CV skeleton (name still required for personal.fullName)', () => {
    const cv = emptyCV();
    cv.personal.fullName = 'A';
    const r = cvDataSchema.safeParse(cv);
    expect(r.success).toBe(true);
  });

  it('rejects missing full name', () => {
    const cv = emptyCV();
    const r = cvDataSchema.safeParse(cv);
    expect(r.success).toBe(false);
  });

  it('rejects malformed email but allows empty', () => {
    const cv = emptyCV();
    cv.personal.fullName = 'A';
    cv.personal.email = 'not-an-email';
    expect(cvDataSchema.safeParse(cv).success).toBe(false);
    cv.personal.email = '';
    expect(cvDataSchema.safeParse(cv).success).toBe(true);
    cv.personal.email = 'a@b.co';
    expect(cvDataSchema.safeParse(cv).success).toBe(true);
  });

  it('rejects work end date before start date', () => {
    const cv = sampleCV();
    const work = cv.sections.find((s) => s.type === 'work')!;
    (work.entries as any[]).push({
      id: 'x', company: 'X', role: 'Y', location: '',
      startDate: '2023-06', endDate: '2022-01', current: false, bullets: [],
    });
    const r = cvDataSchema.safeParse(cv);
    expect(r.success).toBe(false);
  });

  it('validateCV returns readable errors', () => {
    const bad = validateCV({});
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.errors.length).toBeGreaterThan(0);
  });

  it('re-imports its own JSON round trip', () => {
    const cv = sampleCV();
    const json = JSON.parse(JSON.stringify(cv));
    const r = cvDataSchema.safeParse(json);
    expect(r.success).toBe(true);
    if (r.success) expect(r.data).toEqual(cv);
  });
});
