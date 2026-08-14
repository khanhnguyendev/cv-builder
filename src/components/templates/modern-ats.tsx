import type { CVData } from '@/lib/cv-types';
import { Bullets, ContactRow, EntryDate } from './shared';

export function ModernATS({ data }: { data: CVData }) {
  const p = data.personal;
  return (
    <div className="cv-sheet font-sans">
      <div>
        <div className="cv-h1">{p.fullName || 'Your Name'}</div>
        {p.headline && <div className="text-ink-600 mt-0.5">{p.headline}</div>}
        <div className="mt-2"><ContactRow personal={p} /></div>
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
                <div className="cv-h3">{e.company || 'Company'}</div>
                <EntryDate start={e.startDate} end={e.endDate} current={e.current} />
              </div>
              <div className="cv-muted italic">{[e.role, e.location].filter(Boolean).join(' · ')}</div>
              <Bullets items={e.bullets} />
            </div>
          ))}

          {s.type === 'education' && s.entries.map((e) => (
            <div key={e.id} className="mb-3">
              <div className="flex justify-between items-baseline gap-4">
                <div className="cv-h3">{e.school || 'School'}</div>
                <EntryDate start={e.startDate} end={e.endDate} current={e.current} />
              </div>
              <div className="cv-muted">
                {[[e.degree, e.field].filter(Boolean).join(', '), e.location].filter(Boolean).join(' · ')}
              </div>
              {e.details && <p className="mt-1">{e.details}</p>}
            </div>
          ))}

          {s.type === 'skills' && (
            <div className="grid grid-cols-2 gap-x-6 gap-y-1">
              {s.entries.map((g) => (
                <div key={g.id}>
                  <div className="font-semibold">{g.category || 'Skills'}</div>
                  <div className="cv-muted">{g.items.filter(Boolean).join(', ')}</div>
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
                    {e.issuer && <span className="cv-muted"> · {e.issuer}</span>}
                  </span>
                  <EntryDate start={e.date} end="" current={false} />
                </li>
              ))}
            </ul>
          )}

          {s.type === 'languages' && (
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {s.entries.map((e) => (
                <li key={e.id}><span className="font-semibold">{e.name}</span> <span className="cv-muted">· {e.proficiency}</span></li>
              ))}
            </ul>
          )}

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
    </div>
  );
}
