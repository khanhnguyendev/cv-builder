import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMonth(iso: string): string {
  if (!iso) return '';
  const m = /^(\d{4})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  const year = m[1];
  const monthIdx = Math.max(0, Math.min(11, parseInt(m[2], 10) - 1));
  const monthName = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][monthIdx];
  return `${monthName} ${year}`;
}

export function formatMonthRange(start: string, end: string, current: boolean): string {
  const s = formatMonth(start);
  const e = current ? 'Present' : formatMonth(end);
  if (s && e) return `${s} – ${e}`;
  return s || e || '';
}

export function safeStr(v: unknown): string {
  return typeof v === 'string' ? v : v == null ? '' : String(v);
}
