import { describe, expect, it } from 'vitest';
import { safeFilename, validateImport } from '../export';
import { sampleCV } from '../cv-defaults';

describe('export utils', () => {
  it('safeFilename strips filesystem-illegal characters', () => {
    expect(safeFilename('a/b:c*d?e"f<g>h|i', 'pdf')).toBe('abcdefghi.pdf');
    expect(safeFilename('', 'json')).toBe('cv.json');
  });

  it('validateImport accepts wrapped payload', () => {
    const cv = sampleCV();
    const wrapped = { version: 1, title: 'x', data: cv };
    const r = validateImport(wrapped);
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.title).toBe('x');
      expect(r.data.personal.fullName).toBe(cv.personal.fullName);
    }
  });

  it('validateImport accepts bare CV', () => {
    const cv = sampleCV();
    const r = validateImport(cv);
    expect(r.ok).toBe(true);
  });

  it('validateImport rejects nonsense', () => {
    expect(validateImport(null).ok).toBe(false);
    expect(validateImport('x').ok).toBe(false);
  });
});
