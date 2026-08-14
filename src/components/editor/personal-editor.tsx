'use client';

import { useEditor } from '@/lib/editor-store';
import { Field, TextArea, TextInput } from './field';

const MAX_PHOTO_BYTES = 500 * 1024;

export function PersonalEditor() {
  const cv = useEditor((s) => s.cv);
  const patch = useEditor((s) => s.patch);
  if (!cv) return null;
  const p = cv.data.personal;

  const set = <K extends keyof typeof p>(k: K, v: (typeof p)[K]) =>
    patch((d) => { d.personal[k] = v as never; });

  const emailInvalid = !!p.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email);

  const onPhoto = async (file: File | null) => {
    if (!file) { set('photoDataUrl', ''); return; }
    if (file.size > MAX_PHOTO_BYTES) {
      alert(`Photo is ${(file.size / 1024).toFixed(0)} KB. Max is ${(MAX_PHOTO_BYTES / 1024).toFixed(0)} KB. Please pick a smaller image.`);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => { set('photoDataUrl', String(reader.result || '')); };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-3">
      <Field label="Full name" error={!p.fullName ? 'Required' : undefined}>
        <TextInput value={p.fullName} onChange={(v) => set('fullName', v)} placeholder="Nguyễn Khánh Nguyên" invalid={!p.fullName} />
      </Field>
      <Field label="Headline / title">
        <TextInput value={p.headline} onChange={(v) => set('headline', v)} placeholder="Senior Software Engineer" />
      </Field>
      <div className="flex gap-3">
        <Field label="Email" error={emailInvalid ? 'Invalid email' : undefined}>
          <TextInput type="email" value={p.email} onChange={(v) => set('email', v)} placeholder="you@example.com" invalid={emailInvalid} />
        </Field>
        <Field label="Phone">
          <TextInput type="tel" value={p.phone} onChange={(v) => set('phone', v)} placeholder="+84…" />
        </Field>
      </div>
      <Field label="Location">
        <TextInput value={p.location} onChange={(v) => set('location', v)} placeholder="Hà Nội, Việt Nam" />
      </Field>

      <div>
        <div className="label">Links</div>
        <div className="space-y-2">
          {p.links.length === 0 && <div className="text-xs text-ink-500">No links yet.</div>}
          {p.links.map((l, i) => (
            <div key={i} className="flex gap-2">
              <TextInput
                value={l.label}
                onChange={(v) => patch((d) => { d.personal.links[i].label = v; })}
                placeholder="LinkedIn"
              />
              <TextInput
                value={l.url}
                onChange={(v) => patch((d) => { d.personal.links[i].url = v; })}
                placeholder="https://…"
              />
              <button type="button" className="btn btn-ghost text-red-600" onClick={() => patch((d) => { d.personal.links.splice(i, 1); })}>×</button>
            </div>
          ))}
        </div>
        <button type="button" className="btn mt-2" onClick={() => patch((d) => { d.personal.links.push({ label: '', url: '' }); })}>+ Add link</button>
      </div>

      <div>
        <div className="label">Photo (only used by the Creative template)</div>
        <div className="flex items-center gap-3">
          {p.photoDataUrl ? (
            <img src={p.photoDataUrl} alt="" className="h-16 w-16 rounded-full object-cover border border-ink-200" />
          ) : (
            <div className="h-16 w-16 rounded-full border border-dashed border-ink-300 text-xs text-ink-400 flex items-center justify-center">Photo</div>
          )}
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="text-sm"
            onChange={(e) => onPhoto(e.target.files?.[0] ?? null)}
          />
          {p.photoDataUrl && <button type="button" className="btn btn-ghost text-red-600" onClick={() => set('photoDataUrl', '')}>Remove</button>}
        </div>
      </div>
    </div>
  );
}

export function SummaryEditor() {
  const summary = useEditor((s) => s.cv?.data.summary ?? '');
  const patch = useEditor((s) => s.patch);
  return (
    <Field label="Summary">
      <TextArea
        value={summary}
        onChange={(v) => patch((d) => { d.summary = v; })}
        placeholder="A short professional summary…"
        rows={4}
      />
    </Field>
  );
}
