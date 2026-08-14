import type {
  CVData,
  Section,
  SectionType,
  WorkEntry,
  EducationEntry,
  SkillGroup,
  CertificationEntry,
  LanguageEntry,
  ProjectEntry,
  CustomEntry,
} from './cv-types';

export function uid(prefix = ''): string {
  const rand = (globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2)).slice(0, 8);
  return `${prefix}${prefix ? '_' : ''}${rand}`;
}

export function emptyCV(): CVData {
  return {
    templateId: 'classic-ats',
    personal: {
      fullName: '',
      headline: '',
      email: '',
      phone: '',
      location: '',
      links: [],
      photoDataUrl: '',
    },
    summary: '',
    sections: [
      newSection('work'),
      newSection('education'),
      newSection('skills'),
      newSection('certifications'),
      newSection('languages'),
      newSection('projects'),
    ],
  };
}

const defaultTitles: Record<SectionType, string> = {
  work: 'Work Experience',
  education: 'Education',
  skills: 'Skills',
  certifications: 'Certifications',
  languages: 'Languages',
  projects: 'Projects',
  custom: 'Custom Section',
};

export function newSection(type: SectionType, title?: string): Section {
  const base = { id: uid('sec'), title: title || defaultTitles[type], entries: [] as any[] };
  return { ...base, type } as Section;
}

export function newEntry(type: SectionType):
  | WorkEntry | EducationEntry | SkillGroup | CertificationEntry
  | LanguageEntry | ProjectEntry | CustomEntry {
  switch (type) {
    case 'work':
      return {
        id: uid('w'), company: '', role: '', location: '',
        startDate: '', endDate: '', current: false, bullets: [''],
      };
    case 'education':
      return {
        id: uid('e'), school: '', degree: '', field: '', location: '',
        startDate: '', endDate: '', current: false, details: '',
      };
    case 'skills':
      return { id: uid('s'), category: '', items: [] };
    case 'certifications':
      return { id: uid('c'), name: '', issuer: '', date: '', url: '' };
    case 'languages':
      return { id: uid('l'), name: '', proficiency: 'Professional' };
    case 'projects':
      return {
        id: uid('p'), name: '', role: '', url: '',
        startDate: '', endDate: '', description: '', bullets: [''],
      };
    case 'custom':
      return { id: uid('cu'), title: '', subtitle: '', date: '', description: '' };
  }
}

export function sampleCV(): CVData {
  const cv = emptyCV();
  cv.personal = {
    fullName: 'Nguyễn Khánh Nguyên',
    headline: 'Senior Software Engineer',
    email: 'you@example.com',
    phone: '+84 90 000 0000',
    location: 'Hà Nội, Việt Nam',
    links: [
      { label: 'GitHub', url: 'https://github.com/example' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/example' },
    ],
    photoDataUrl: '',
  };
  cv.summary =
    'Senior engineer with 8+ years building scalable web platforms. Focused on developer experience, reliability, and shipping product to real users.';
  const workSec = cv.sections.find((s) => s.type === 'work')!;
  (workSec.entries as WorkEntry[]).push({
    id: uid('w'),
    company: 'Acme Corp',
    role: 'Senior Software Engineer',
    location: 'Remote',
    startDate: '2022-03',
    endDate: '',
    current: true,
    bullets: [
      'Led migration of the checkout service to a new event-driven architecture, reducing p95 latency by 42%.',
      'Mentored 4 mid-level engineers; two promoted within 18 months.',
    ],
  });
  const eduSec = cv.sections.find((s) => s.type === 'education')!;
  (eduSec.entries as EducationEntry[]).push({
    id: uid('e'),
    school: 'Hanoi University of Science and Technology',
    degree: 'B.Sc.',
    field: 'Computer Science',
    location: 'Hà Nội',
    startDate: '2015-09',
    endDate: '2019-06',
    current: false,
    details: 'Graduated with honors. Thesis on distributed consensus.',
  });
  const skillsSec = cv.sections.find((s) => s.type === 'skills')!;
  (skillsSec.entries as SkillGroup[]).push(
    { id: uid('s'), category: 'Languages', items: ['TypeScript', 'Go', 'Python'] },
    { id: uid('s'), category: 'Cloud', items: ['AWS', 'GCP', 'Kubernetes'] },
  );
  const langSec = cv.sections.find((s) => s.type === 'languages')!;
  (langSec.entries as LanguageEntry[]).push(
    { id: uid('l'), name: 'Vietnamese', proficiency: 'Native' },
    { id: uid('l'), name: 'English', proficiency: 'Professional' },
  );
  return cv;
}
