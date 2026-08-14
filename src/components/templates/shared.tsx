import { formatMonthRange } from '@/lib/utils';
import type { CVData } from '@/lib/cv-types';

export function Bullets({ items }: { items: string[] }) {
  const clean = items.filter((s) => s && s.trim());
  if (clean.length === 0) return null;
  return (
    <ul className="list-disc pl-4 mt-1 space-y-0.5">
      {clean.map((b, i) => <li key={i}>{b}</li>)}
    </ul>
  );
}

export function EntryDate({ start, end, current }: { start: string; end: string; current: boolean }) {
  const s = formatMonthRange(start, end, current);
  return s ? <span className="cv-small cv-muted">{s}</span> : null;
}

export function ContactRow({ personal }: { personal: CVData['personal'] }) {
  const parts: React.ReactNode[] = [];
  if (personal.email) parts.push(<span key="e">{personal.email}</span>);
  if (personal.phone) parts.push(<span key="p">{personal.phone}</span>);
  if (personal.location) parts.push(<span key="l">{personal.location}</span>);
  for (const link of personal.links) {
    if (link.url) parts.push(<a key={link.url} href={link.url}>{link.label || link.url}</a>);
  }
  return (
    <div className="cv-small cv-muted flex flex-wrap gap-x-3 gap-y-1">
      {parts.map((p, i) => (
        <span key={i} className="whitespace-nowrap">{p}</span>
      ))}
    </div>
  );
}
