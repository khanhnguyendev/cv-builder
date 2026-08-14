import type { CVData } from '@/lib/cv-types';
import { ClassicATS } from './classic-ats';
import { ModernATS } from './modern-ats';
import { CreativeTwoCol } from './creative-two-col';

export { TEMPLATES, templateMeta, type TemplateMeta } from './meta';

export function RenderTemplate({ data }: { data: CVData }) {
  switch (data.templateId) {
    case 'modern-ats': return <ModernATS data={data} />;
    case 'creative-two-col': return <CreativeTwoCol data={data} />;
    case 'classic-ats':
    default: return <ClassicATS data={data} />;
  }
}
