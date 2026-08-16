'use client';

import { useEditor } from '@/lib/editor-store';
import { FormField } from '@/components/ui/forms/form-field';
import { Input } from '@/components/ui/forms/input';
import { Textarea } from '@/components/ui/forms/textarea';
import { Button } from '@/components/ui/forms/button';
import { Plus, X } from '@/components/ui/icons';

const MAX_PHOTO_BYTES = 500 * 1024;

export function PersonalEditor() {
  const cv = useEditor((s) => s.cv);
  const patch = useEditor((s) => s.patch);
  if (!cv) return null;
  const p = cv.data.personal;

  const set = <K extends keyof typeof p>(k: K, v: (typeof p)[K]) =>
    patch((d) => {
      d.personal[k] = v as never;
    });

  const emailInvalid = !!p.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email);

  const onPhoto = async (file: File | null) => {
    if (!file) {
      set('photoDataUrl', '');
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      alert(
        `Photo is ${(file.size / 1024).toFixed(0)} KB. Max is ${(
          MAX_PHOTO_BYTES / 1024
        ).toFixed(0)} KB. Please pick a smaller image.`,
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      set('photoDataUrl', String(reader.result || ''));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-5">
      <FormField label="Full name" error={!p.fullName ? 'Required' : undefined}>
        <Input
          value={p.fullName}
          onChange={(e) => set('fullName', e.target.value)}
          placeholder="Nguyễn Khánh Nguyên"
          invalid={!p.fullName}
        />
      </FormField>

      <FormField label="Headline / title">
        <Input
          value={p.headline}
          onChange={(e) => set('headline', e.target.value)}
          placeholder="Senior Software Engineer"
        />
      </FormField>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Email" error={emailInvalid ? 'Invalid email' : undefined}>
          <Input
            type="email"
            value={p.email}
            onChange={(e) => set('email', e.target.value)}
            placeholder="you@example.com"
            invalid={emailInvalid}
          />
        </FormField>
        <FormField label="Phone">
          <Input
            type="tel"
            value={p.phone}
            onChange={(e) => set('phone', e.target.value)}
            placeholder="+84…"
          />
        </FormField>
      </div>

      <FormField label="Location">
        <Input
          value={p.location}
          onChange={(e) => set('location', e.target.value)}
          placeholder="Hà Nội, Việt Nam"
        />
      </FormField>

      <div>
        <div className="text-ds-xs font-semibold uppercase tracking-ds-wide text-content-tertiary mb-2">
          Links
        </div>
        <div className="space-y-2">
          {p.links.length === 0 && (
            <div className="text-ds-xs text-content-tertiary">No links yet.</div>
          )}
          {p.links.map((l, i) => (
            <div key={i} className="flex gap-2">
              <Input
                value={l.label}
                onChange={(e) =>
                  patch((d) => {
                    d.personal.links[i].label = e.target.value;
                  })
                }
                placeholder="LinkedIn"
              />
              <Input
                value={l.url}
                onChange={(e) =>
                  patch((d) => {
                    d.personal.links[i].url = e.target.value;
                  })
                }
                placeholder="https://…"
              />
              <Button
                variant="ghost"
                size="md"
                iconOnly
                aria-label="Remove link"
                leadingIcon={<X className="h-4 w-4" />}
                onClick={() =>
                  patch((d) => {
                    d.personal.links.splice(i, 1);
                  })
                }
              />
            </div>
          ))}
        </div>
        <Button
          variant="dashed"
          size="sm"
          leadingIcon={<Plus className="h-4 w-4" />}
          className="mt-3"
          onClick={() =>
            patch((d) => {
              d.personal.links.push({ label: '', url: '' });
            })
          }
        >
          Add link
        </Button>
      </div>

      <div>
        <div className="text-ds-xs font-semibold uppercase tracking-ds-wide text-content-tertiary mb-2">
          Photo <span className="normal-case tracking-normal font-normal text-content-tertiary">(Creative template only)</span>
        </div>
        <div className="flex items-center gap-3">
          {p.photoDataUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={p.photoDataUrl}
              alt=""
              className="h-16 w-16 rounded-full object-cover border border-stroke-subtle"
            />
          ) : (
            <div className="h-16 w-16 rounded-full border border-dashed border-stroke-strong text-ds-xs text-content-tertiary flex items-center justify-center">
              Photo
            </div>
          )}
          <label className="inline-flex">
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => onPhoto(e.target.files?.[0] ?? null)}
            />
            <span className="inline-flex items-center h-[34px] px-3 rounded-ds-md text-ds-sm font-medium bg-surface-raised border border-stroke-strong text-content-primary hover:bg-surface-sunken cursor-pointer transition-colors">
              {p.photoDataUrl ? 'Replace…' : 'Upload…'}
            </span>
          </label>
          {p.photoDataUrl && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => set('photoDataUrl', '')}
              className="text-danger-fg hover:text-danger"
            >
              Remove
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export function SummaryEditor() {
  const summary = useEditor((s) => s.cv?.data.summary ?? '');
  const patch = useEditor((s) => s.patch);
  return (
    <Textarea
      value={summary}
      onChange={(e) =>
        patch((d) => {
          d.summary = e.target.value;
        })
      }
      placeholder="A short professional summary…"
      minRows={4}
    />
  );
}
