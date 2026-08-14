import type { CVData } from '@/lib/cv-types';
import { Bullets, ContactRow, EntryDate } from './shared';

export function ClassicATS({ data }: { data: CVData }) {
  const p = data.personal;
  return (
    <div className="cv-sheet font-serif">
      <div className="text-center">
        <div className="cv-h1">{p.fullName || 'Your Name'}</div>
        {p.headline && <div className="cv-muted mt-1">{p.headline}</div>}
        <div className="mt-2 flex justify-center">
          <ContactRow personal={p} />
        </div>
      </div>

      {data.summary && (
        <section>
          <div className="cv-h2">Summary</div>
          <p>{data.summary}</p>
        </section>
      )}

      {data.sections.map((s) => (
        <section key={s.id}>
          <div className="cv-h2">{s.title}</div>
          {s.type === 'work' && s.entries.map((e) => (
            <div key={e.id} className="mb-3">
              <div className="flex justify-between items-baseline gap-4">
                <div>
                  <span className="cv-h3">{e.role || 'Role'}</span>
                  {e.company && <span className="cv-muted"> — {e.company}</span>}
                </div>
                <EntryDate start={e.startDate} end={e.endDate} current={e.current} />
              </div>
              {e.location && <div className="cv-small cv-muted">{e.location}</div>}
              <Bullets items={e.bullets} />
            </div>
          ))}

          {s.type === 'education' && s.entries.map((e) => (
            <div key={e.id} className="mb-3">
              <div className="flex justify-between items-baseline gap-4">
                <div>
                  <span className="cv-h3">{e.school || 'School'}</span>
                  {(e.degree || e.field) && (
                    <span className="cv-muted"> — {[e.degree, e.field].filter(Boolean).join(', ')}</span>
                  )}
                </div>
                <EntryDate start={e.startDate} end={e.endDate} current={e.current} />
              </div>
              {e.location && <div className="cv-small cv-muted">{e.location}</div>}
              {e.details && <p className="mt-1">{e.details}</p>}
            </div>
          ))}

          {s.type === 'skills' && (
            <div className="space-y-1">
              {s.entries.map((g) => (
                <div key={g.id}>
                  <span className="font-semibold">{g.category || 'Skills'}:</span>{' '}
                  <span>{g.items.filter(Boolean).join(', ')}</span>
                </div>
              ))}
            </div>
          )}

          {s.type === 'certifications' && (
            <ul className="space-y-1">
              {s.entries.map((e) => (
                <li key={e.id} className="flex justify-between gap-4">
                  <span>
                    <span className="font-semibold">{e.name || 'Certification'}</span>
                    {e.issuer && <span className="cv-muted"> — {e.issuer}</span>}
                  </span>
                  <EntryDate start={e.date} end="" current={false} />
                </li>
              ))}
            </ul>
          )}

          {s.type === 'languages' && (
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {s.entries.map((e) => (
                <li key={e.id}>
                  <span className="font-semibold">{e.name || 'Language'}</span>
                  <span className="cv-muted"> — {e.proficiency}</span>
                </li>
              ))}
            </ul>
          )}

          {s.type === 'projects' && s.entries.map((e) => (
            <div key={e.id} className="mb-3">
              <div className="flex justify-between items-baseline gap-4">
                <div>
                  <span className="cv-h3">{e.name || 'Project'}</span>
                  {e.role && <span className="cv-muted"> — {e.role}</span>}
                </div>
                <EntryDate start={e.startDate} end={e.endDate} current={false} />
              </div>
              {e.url && <div className="cv-small cv-muted">{e.url}</div>}
              {e.description && <p className="mt-1">{e.description}</p>}
              <Bullets items={e.bullets} />
            </div>
          ))}

          {s.type === 'custom' && s.entries.map((e) => (
            <div key={e.id} className="mb-3">
              <div className="flex justify-between items-baseline gap-4">
                <div>
                  <span className="cv-h3">{e.title || 'Item'}</span>
                  {e.subtitle && <span className="cv-muted"> — {e.subtitle}</span>}
                </div>
                <EntryDate start={e.date} end="" current={false} />
              </div>
              {e.description && <p className="mt-1">{e.description}</p>}
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
