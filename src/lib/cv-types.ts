export type TemplateId = 'classic-ats' | 'modern-ats' | 'creative-two-col';

export type SectionType =
  | 'work'
  | 'education'
  | 'skills'
  | 'certifications'
  | 'languages'
  | 'projects'
  | 'custom';

export type Link = { label: string; url: string };

export type PersonalInfo = {
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  links: Link[];
  photoDataUrl: string;
};

export type WorkEntry = {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string; // 'YYYY-MM'
  endDate: string; // 'YYYY-MM' or '' for present
  current: boolean;
  bullets: string[];
};

export type EducationEntry = {
  id: string;
  school: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  details: string;
};

export type SkillGroup = {
  id: string;
  category: string;
  items: string[];
};

export type CertificationEntry = {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url: string;
};

export type LanguageEntry = {
  id: string;
  name: string;
  proficiency: 'Native' | 'Fluent' | 'Professional' | 'Intermediate' | 'Basic';
};

export type ProjectEntry = {
  id: string;
  name: string;
  role: string;
  url: string;
  startDate: string;
  endDate: string;
  description: string;
  bullets: string[];
};

export type CustomEntry = {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
};

export type SectionEntries = {
  work: WorkEntry;
  education: EducationEntry;
  skills: SkillGroup;
  certifications: CertificationEntry;
  languages: LanguageEntry;
  projects: ProjectEntry;
  custom: CustomEntry;
};

export type SectionBase<T extends SectionType, E> = {
  id: string;
  type: T;
  title: string;
  entries: E[];
};

export type Section =
  | SectionBase<'work', WorkEntry>
  | SectionBase<'education', EducationEntry>
  | SectionBase<'skills', SkillGroup>
  | SectionBase<'certifications', CertificationEntry>
  | SectionBase<'languages', LanguageEntry>
  | SectionBase<'projects', ProjectEntry>
  | SectionBase<'custom', CustomEntry>;

export type CVData = {
  personal: PersonalInfo;
  summary: string;
  sections: Section[];
  templateId: TemplateId;
};

export type CV = {
  id: string;
  user_id: string;
  title: string;
  data: CVData;
  created_at: string;
  updated_at: string;
};

export const SECTION_LABELS: Record<SectionType, string> = {
  work: 'Work Experience',
  education: 'Education',
  skills: 'Skills',
  certifications: 'Certifications',
  languages: 'Languages',
  projects: 'Projects',
  custom: 'Custom Section',
};
