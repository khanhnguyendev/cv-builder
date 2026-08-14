import type { TemplateId } from '@/lib/cv-types';

export type TemplateMeta = {
  id: TemplateId;
  name: string;
  ats: boolean;
  usesTables: boolean;
  usesBackgroundImages: boolean;
  usesPhoto: boolean;
  columns: 1 | 2;
  font: 'serif' | 'sans';
  description: string;
};

export const TEMPLATES: TemplateMeta[] = [
  {
    id: 'classic-ats',
    name: 'Classic',
    ats: true, usesTables: false, usesBackgroundImages: false, usesPhoto: false,
    columns: 1, font: 'serif',
    description: 'Single-column serif — the safest ATS choice.',
  },
  {
    id: 'modern-ats',
    name: 'Modern',
    ats: true, usesTables: false, usesBackgroundImages: false, usesPhoto: false,
    columns: 1, font: 'sans',
    description: 'Single-column sans-serif. Modern, still fully ATS-friendly.',
  },
  {
    id: 'creative-two-col',
    name: 'Creative',
    ats: false, usesTables: false, usesBackgroundImages: true, usesPhoto: true,
    columns: 2, font: 'sans',
    description: 'Two-column with photo. Best for design/creative roles — may confuse ATS parsers.',
  },
];

export function templateMeta(id: TemplateId): TemplateMeta {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}
