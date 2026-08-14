import type { CVData, TemplateId } from './cv-types';
import { templateMeta } from '@/components/templates/meta';

export type ATSIssue = {
  id: string;
  severity: 'warn' | 'error';
  message: string;
  fixHint?: string;
};

export function runATS(data: CVData): ATSIssue[] {
  const issues: ATSIssue[] = [];
  const t = templateMeta(data.templateId);

  if (t.usesTables) {
    issues.push({
      id: 'tpl-tables',
      severity: 'error',
      message: `Template “${t.name}” uses tables for layout.`,
      fixHint: 'Switch to Classic or Modern — both are single-column and table-free.',
    });
  }
  if (t.usesBackgroundImages) {
    issues.push({
      id: 'tpl-bg',
      severity: 'warn',
      message: `Template “${t.name}” uses a background/tint that some ATS parsers strip.`,
      fixHint: 'For applications going through automated screening, pick Classic or Modern.',
    });
  }
  if (t.columns > 1) {
    issues.push({
      id: 'tpl-cols',
      severity: 'warn',
      message: `Template “${t.name}” uses a multi-column layout.`,
      fixHint: 'Multi-column layouts can be read out of order by ATS parsers.',
    });
  }
  if (t.usesPhoto && data.personal.photoDataUrl) {
    issues.push({
      id: 'photo-ats',
      severity: 'warn',
      message: 'Photo included. Many ATS parsers ignore or reject photos.',
      fixHint: 'For US/UK/EU-style applications, remove the photo unless the role explicitly asks.',
    });
  }
  if (t.font && !['serif', 'sans'].includes(t.font)) {
    issues.push({
      id: 'font',
      severity: 'warn',
      message: 'Non-standard font family. Some ATS parsers substitute fonts and shift layout.',
    });
  }

  // Content checks
  if (!data.personal.fullName) {
    issues.push({ id: 'no-name', severity: 'error', message: 'Full name is empty.' });
  }
  if (!data.personal.email) {
    issues.push({ id: 'no-email', severity: 'error', message: 'Contact email is empty.' });
  }
  const work = data.sections.find((s) => s.type === 'work');
  if (!work || work.entries.length === 0) {
    issues.push({
      id: 'no-work', severity: 'warn',
      message: 'No work experience entries.',
      fixHint: 'Most ATS-scored roles expect at least one work entry.',
    });
  }
  for (const s of data.sections) {
    if (s.type === 'work') {
      for (const e of s.entries) {
        if (!e.startDate || (!e.current && !e.endDate)) {
          issues.push({
            id: `dates-${e.id}`, severity: 'warn',
            message: `“${e.role || e.company || 'Work entry'}” is missing start/end dates.`,
            fixHint: 'ATS parsers rely on dates to compute tenure and recency.',
          });
        }
      }
    }
  }
  return issues;
}

export function issuesByTemplate(id: TemplateId, data: CVData): ATSIssue[] {
  return runATS({ ...data, templateId: id });
}
