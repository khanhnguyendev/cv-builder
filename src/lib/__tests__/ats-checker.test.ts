import { describe, expect, it } from 'vitest';
import { runATS } from '../ats-checker';
import { sampleCV } from '../cv-defaults';

describe('ATS checker', () => {
  it('classic template has no template warnings', () => {
    const cv = sampleCV();
    cv.templateId = 'classic-ats';
    const issues = runATS(cv);
    expect(issues.find((i) => i.id === 'tpl-cols')).toBeUndefined();
    expect(issues.find((i) => i.id === 'tpl-bg')).toBeUndefined();
  });

  it('creative template flags multi-column and background', () => {
    const cv = sampleCV();
    cv.templateId = 'creative-two-col';
    const issues = runATS(cv);
    expect(issues.find((i) => i.id === 'tpl-cols')).toBeTruthy();
    expect(issues.find((i) => i.id === 'tpl-bg')).toBeTruthy();
  });

  it('flags photo when creative template is used with a photo', () => {
    const cv = sampleCV();
    cv.templateId = 'creative-two-col';
    cv.personal.photoDataUrl = 'data:image/png;base64,AAAA';
    const issues = runATS(cv);
    expect(issues.find((i) => i.id === 'photo-ats')).toBeTruthy();
  });

  it('flags missing name/email as errors', () => {
    const cv = sampleCV();
    cv.personal.fullName = '';
    cv.personal.email = '';
    const issues = runATS(cv);
    expect(issues.find((i) => i.id === 'no-name')?.severity).toBe('error');
    expect(issues.find((i) => i.id === 'no-email')?.severity).toBe('error');
  });
});
