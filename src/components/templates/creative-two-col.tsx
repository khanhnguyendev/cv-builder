import type { CVData } from '@/lib/cv-types';
import { Bullets, EntryDate } from './shared';

export function CreativeTwoCol({ data }: { data: CVData }) {
  const p = data.personal;
  const sideTypes = new Set(['skills', 'languages', 'certifications']);
  const sideSections = data.sections.filter((s) => sideTypes.has(s.type));
  const mainSections = data.sections.filter((s) => !sideTypes.has(s.type));

  return (
    <div className="cv-sheet font-sans">
      <div className="cv-two-col">
        <aside className="cv-side">
          {p.photoDataUrl && (
            <img
              src={p.photoDataUrl}
              alt=""
              className="w-32 h-32 rounded-full object-cover mx-auto"
              style={{ objectFit: 'cover' }}
            />
          )}
          <div className="mt-4 text-center">
            <div className="font-bold text-lg leading-tight">{p.fullName || 'Your Name'}</div>
            {p.headline && <div className="cv-muted text-sm mt-1">{p.headline}</div>}
          </div>

          <div className="mt-6 space-y-2 text-sm">
            {p.email && <div><div className="font-semibold cv-small">Email</div><div>{p.email}</div></div>}
            {p.phone && <div><div className="font-semibold cv-small">Phone</div><div>{p.phone}</div></div>}
            {p.location && <div><div className="font-semibold cv-small">Location</div><div>{p.location}</div></div>}
            {p.links.map((l) => l.url && (
              <div key={l.url}>
                <div className="font-semibold cv-small">{l.label || 'Link'}</div>
                <div className="break-all">{l.url}</div>
              </div>
            ))}
          </div>

          {sideSections.map((s) => (
            <div key={s.id} className="mt-6">
              <div className="font-semibold text-sm uppercase tracking-wider mb-2">{s.title}</div>
              {s.type === 'skills' && (
                <div className="space-y-2 text-sm">
                  {s.entries.map((g) => (
                    <div key={g.id}>
                      <div className="font-semibold">{g.category}</div>
                      <div className="cv-muted">{g.items.filter(Boolean).join(', ')}</div>
                    </div>
                  ))}
                </div>
              )}
              {s.type === 'languages' && (
                <ul className="space-y-1 text-sm">
                  {s.entries.map((e) => (
                    <li key={e.id}><span className="font-semibold">{e.name}</span> <span className="cv-muted">— {e.proficiency}</span></li>
                  ))}
                </ul>
              )}
              {s.type === 'certifications' && (
                <ul className="space-y-1 text-sm">
                  {s.entries.map((e) => (
                    <li key={e.id}>
                      <div className="font-semibold">{e.name}</div>
                      {e.issuer && <div className="cv-muted cv-small">{e.issuer}</div>}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </aside>

        <main>
          {data.summary && (
            <section>
              <div className="cv-h2">About</div>
              <p>{data.summary}</p>
            </section>
          )}

          {mainSections.map((s) => (
            <section key={s.id}>
              <div className="cv-h2">{s.title}</div>
              {s.type === 'work' && s.entries.map((e) => (
                <div key={e.id} className="mb-3">
                  <div className="flex justify-between items-baseline gap-4">
                    <div className="cv-h3">{e.role || 'Role'}</div>
                    <EntryDate start={e.startDate} end={e.endDate} current={e.current} />
                  </div>
                  <div className="cv-muted italic">{[e.company, e.location].filter(Boolean).join(' · ')}</div>
                  <Bullets items={e.bullets} />
                </div>
              ))}
              {s.type === 'education' && s.entries.map((e) => (
                <div key={e.id} className="mb-3">
                  <div className="flex justify-between items-baseline gap-4">
                    <div className="cv-h3">{[e.degree, e.field].filter(Boolean).join(', ') || 'Degree'}</div>
                    <EntryDate start={e.startDate} end={e.endDate} current={e.current} />
                  </div>
                  <div className="cv-muted italic">{[e.school, e.location].filter(Boolean).join(' · ')}</div>
                  {e.details && <p className="mt-1">{e.details}</p>}
                </div>
              ))}
              {s.type === 'projects' && s.entries.map((e) => (
                <div key={e.id} className="mb-3">
                  <div className="flex justify-between items-baseline gap-4">
                    <div className="cv-h3">{e.name || 'Project'}</div>
                    <EntryDate start={e.startDate} end={e.endDate} current={false} />
                  </div>
                  {e.role && <div className="cv-muted italic">{e.role}</div>}
                  {e.description && <p className="mt-1">{e.description}</p>}
                  <Bullets items={e.bullets} />
                </div>
              ))}
              {s.type === 'custom' && s.entries.map((e) => (
                <div key={e.id} className="mb-3">
                  <div className="flex justify-between items-baseline gap-4">
                    <div className="cv-h3">{e.title || 'Item'}</div>
                    <EntryDate start={e.date} end="" current={false} />
                  </div>
                  {e.subtitle && <div className="cv-muted italic">{e.subtitle}</div>}
                  {e.description && <p className="mt-1">{e.description}</p>}
                </div>
              ))}
            </section>
          ))}
        </main>
      </div>
    </div>
  );
}
