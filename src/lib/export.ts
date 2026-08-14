import type { CV, CVData } from './cv-types';

export function downloadBlob(filename: string, mime: string, content: string | Blob) {
  const blob = content instanceof Blob ? content : new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function safeFilename(name: string, ext: string): string {
  const cleaned = (name || 'cv').replace(/[\\/:*?"<>|]/g, '').trim() || 'cv';
  return `${cleaned}.${ext}`;
}

export function exportJson(cv: CV) {
  const payload = { version: 1, title: cv.title, data: cv.data, exportedAt: new Date().toISOString() };
  downloadBlob(safeFilename(cv.title, 'json'), 'application/json', JSON.stringify(payload, null, 2));
}

// RFC 4180 CSV quoting — safe for commas, quotes, newlines, and Vietnamese diacritics.
function csvCell(v: unknown): string {
  const s = v == null ? '' : String(v);
  if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}
function csvRow(cells: unknown[]): string {
  return cells.map(csvCell).join(',');
}

export function exportCsv(cv: CV) {
  const rows: string[] = [];
  // Work sheet
  rows.push(csvRow(['Section', 'Company/School', 'Role/Degree', 'Location', 'Start', 'End', 'Current', 'Detail']));
  for (const s of cv.data.sections) {
    if (s.type === 'work') {
      for (const e of s.entries) {
        rows.push(csvRow([
          'Work', e.company, e.role, e.location, e.startDate, e.endDate, e.current ? 'yes' : 'no',
          e.bullets.filter(Boolean).join(' | '),
        ]));
      }
    }
    if (s.type === 'education') {
      for (const e of s.entries) {
        rows.push(csvRow([
          'Education', e.school, `${e.degree}${e.field ? ` in ${e.field}` : ''}`.trim(),
          e.location, e.startDate, e.endDate, e.current ? 'yes' : 'no', e.details,
        ]));
      }
    }
  }
  // BOM for Excel to detect UTF-8 (needed for Vietnamese diacritics)
  const withBom = '﻿' + rows.join('\r\n') + '\r\n';
  downloadBlob(safeFilename(cv.title, 'csv'), 'text/csv;charset=utf-8', withBom);
}

export function triggerPdfPrint(cvId: string) {
  const url = `/cv/${cvId}/print?autoprint=1`;
  const win = window.open(url, '_blank', 'noopener');
  if (!win) {
    alert('Popup blocked. Please allow popups for this site to export the PDF.');
  }
}

export function validateImport(unknown: unknown): { ok: true; title: string; data: CVData } | { ok: false; message: string } {
  if (!unknown || typeof unknown !== 'object') return { ok: false, message: 'Not a valid JSON object.' };
  const anyObj = unknown as any;
  const raw = anyObj.data ?? anyObj;
  const title = typeof anyObj.title === 'string' ? anyObj.title : 'Imported CV';
  if (!raw || typeof raw !== 'object') return { ok: false, message: 'No CV data found.' };
  return { ok: true, title, data: raw as CVData };
}
