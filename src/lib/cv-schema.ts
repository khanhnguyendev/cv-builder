import { z } from 'zod';
import type { CVData, Section } from './cv-types';

const isoMonth = z
  .string()
  .regex(/^(\d{4}-\d{2})?$/, 'Use YYYY-MM')
  .default('');

const optionalStr = z.string().default('');

export const linkSchema = z.object({
  label: z.string().default(''),
  url: z
    .string()
    .default('')
    .refine((v) => v === '' || /^https?:\/\/.+/i.test(v), 'Must start with http(s)://'),
});

export const personalSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  headline: optionalStr,
  email: z
    .string()
    .default('')
    .refine((v) => v === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Invalid email'),
  phone: optionalStr,
  location: optionalStr,
  links: z.array(linkSchema).default([]),
  photoDataUrl: optionalStr,
});

const dateRangeRefine = (data: { startDate: string; endDate: string; current: boolean }) => {
  if (data.current) return true;
  if (!data.startDate || !data.endDate) return true;
  return data.startDate <= data.endDate;
};

const dateRangeMsg = { message: 'End date must be after start date', path: ['endDate'] };

export const workEntrySchema = z
  .object({
    id: z.string(),
    company: optionalStr,
    role: optionalStr,
    location: optionalStr,
    startDate: isoMonth,
    endDate: isoMonth,
    current: z.boolean().default(false),
    bullets: z.array(z.string()).default([]),
  })
  .refine(dateRangeRefine, dateRangeMsg);

export const educationEntrySchema = z
  .object({
    id: z.string(),
    school: optionalStr,
    degree: optionalStr,
    field: optionalStr,
    location: optionalStr,
    startDate: isoMonth,
    endDate: isoMonth,
    current: z.boolean().default(false),
    details: optionalStr,
  })
  .refine(dateRangeRefine, dateRangeMsg);

export const skillGroupSchema = z.object({
  id: z.string(),
  category: optionalStr,
  items: z.array(z.string()).default([]),
});

export const certificationEntrySchema = z.object({
  id: z.string(),
  name: optionalStr,
  issuer: optionalStr,
  date: isoMonth,
  url: z
    .string()
    .default('')
    .refine((v) => v === '' || /^https?:\/\/.+/i.test(v), 'Must start with http(s)://'),
});

export const languageEntrySchema = z.object({
  id: z.string(),
  name: optionalStr,
  proficiency: z.enum(['Native', 'Fluent', 'Professional', 'Intermediate', 'Basic']).default('Professional'),
});

export const projectEntrySchema = z
  .object({
    id: z.string(),
    name: optionalStr,
    role: optionalStr,
    url: z
      .string()
      .default('')
      .refine((v) => v === '' || /^https?:\/\/.+/i.test(v), 'Must start with http(s)://'),
    startDate: isoMonth,
    endDate: isoMonth,
    description: optionalStr,
    bullets: z.array(z.string()).default([]),
  })
  .refine(
    (d) => (!d.startDate || !d.endDate ? true : d.startDate <= d.endDate),
    { message: 'End date must be after start date', path: ['endDate'] },
  );

export const customEntrySchema = z.object({
  id: z.string(),
  title: optionalStr,
  subtitle: optionalStr,
  date: isoMonth,
  description: optionalStr,
});

const sectionBase = <T extends string, E extends z.ZodTypeAny>(type: T, entry: E) =>
  z.object({
    id: z.string(),
    type: z.literal(type),
    title: z.string().min(1, 'Section title is required'),
    entries: z.array(entry).default([]),
  });

export const sectionSchema = z.discriminatedUnion('type', [
  sectionBase('work', workEntrySchema),
  sectionBase('education', educationEntrySchema),
  sectionBase('skills', skillGroupSchema),
  sectionBase('certifications', certificationEntrySchema),
  sectionBase('languages', languageEntrySchema),
  sectionBase('projects', projectEntrySchema),
  sectionBase('custom', customEntrySchema),
]);

export const cvDataSchema = z.object({
  personal: personalSchema,
  summary: z.string().default(''),
  sections: z.array(sectionSchema).default([]),
  templateId: z.enum(['classic-ats', 'modern-ats', 'creative-two-col']).default('classic-ats'),
});

export function validateCV(data: unknown): { ok: true; data: CVData } | { ok: false; errors: string[] } {
  const result = cvDataSchema.safeParse(data);
  if (result.success) return { ok: true, data: result.data as CVData };
  return { ok: false, errors: result.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`) };
}

export type CVSection = Section;
