import { chromium } from 'playwright';
const BASE = process.env.BASE_URL || 'http://localhost:3000';
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 900, height: 1200 } });
const p = await ctx.newPage();

// Seed a rich sample CV via localStorage directly
await p.goto(`${BASE}/dashboard`);
const cvId = await p.evaluate(() => {
  const sample = {
    templateId: 'classic-ats',
    personal: {
      fullName: 'Nguyễn Khánh Nguyên',
      headline: 'Senior Software Engineer',
      email: 'demo@example.com',
      phone: '+84 90 000 0000',
      location: 'Hà Nội, Việt Nam',
      links: [
        { label: 'GitHub', url: 'https://github.com/example' },
        { label: 'LinkedIn', url: 'https://www.linkedin.com/in/example' },
      ],
      photoDataUrl: '',
    },
    summary: 'Kỹ sư phần mềm với 8+ năm kinh nghiệm xây dựng nền tảng web quy mô lớn. Tập trung vào trải nghiệm developer, độ tin cậy, và ship sản phẩm cho người dùng thật.',
    sections: [
      { id: 'sec1', type: 'work', title: 'Work Experience', entries: [
        { id: 'w1', company: 'Acme Corp', role: 'Senior Software Engineer', location: 'Remote',
          startDate: '2022-03', endDate: '', current: true,
          bullets: [
            'Led migration of the checkout service to an event-driven architecture, reducing p95 latency by 42%.',
            'Mentored 4 mid-level engineers; two promoted within 18 months.',
          ] },
        { id: 'w2', company: 'Beta Inc', role: 'Software Engineer', location: 'Hà Nội',
          startDate: '2019-07', endDate: '2022-02', current: false,
          bullets: ['Owned billing pipeline serving 3M+ users. Cut ingestion cost by 30%.'] },
      ] },
      { id: 'sec2', type: 'education', title: 'Education', entries: [
        { id: 'e1', school: 'Đại học Bách khoa Hà Nội', degree: 'B.Sc.', field: 'Computer Science',
          location: 'Hà Nội', startDate: '2015-09', endDate: '2019-06', current: false,
          details: 'Tốt nghiệp loại giỏi. Luận văn về distributed consensus.' },
      ] },
      { id: 'sec3', type: 'skills', title: 'Skills', entries: [
        { id: 's1', category: 'Languages', items: ['TypeScript', 'Go', 'Python'] },
        { id: 's2', category: 'Cloud', items: ['AWS', 'GCP', 'Kubernetes'] },
      ] },
      { id: 'sec4', type: 'certifications', title: 'Certifications', entries: [
        { id: 'c1', name: 'AWS Solutions Architect – Associate', issuer: 'Amazon Web Services', date: '2023-05', url: '' },
      ] },
      { id: 'sec5', type: 'languages', title: 'Languages', entries: [
        { id: 'l1', name: 'Tiếng Việt', proficiency: 'Native' },
        { id: 'l2', name: 'English', proficiency: 'Professional' },
      ] },
      { id: 'sec6', type: 'projects', title: 'Projects', entries: [
        { id: 'p1', name: 'CV Builder', role: 'Solo developer', url: 'https://example.com',
          startDate: '2024-01', endDate: '2024-06',
          description: 'Free, zero-cost CV builder with pixel-faithful preview and ATS checker.',
          bullets: ['Next.js + Supabase + Vercel'] },
      ] },
    ],
  };
  const now = new Date(0).toISOString();
  const id = 'cv_demo123';
  window.localStorage.setItem('cvbuilder:cvs:v1', JSON.stringify([
    { id, user_id: 'local', title: 'Demo CV', data: sample, created_at: now, updated_at: now },
  ]));
  return id;
});

for (const t of ['classic-ats', 'modern-ats', 'creative-two-col']) {
  await p.evaluate((t) => {
    const cvs = JSON.parse(window.localStorage.getItem('cvbuilder:cvs:v1') || '[]');
    cvs[0].data.templateId = t;
    window.localStorage.setItem('cvbuilder:cvs:v1', JSON.stringify(cvs));
  }, t);
  await p.goto(`${BASE}/cv/${cvId}/print`);
  await p.waitForSelector('.cv-sheet');
  await new Promise(r => setTimeout(r, 800));
  await p.locator('.cv-sheet').screenshot({ path: `artifacts/preview-${t}.png` });
  console.log(`wrote artifacts/preview-${t}.png`);
}

// Also a proper PDF of the classic template
await p.evaluate(() => {
  const cvs = JSON.parse(window.localStorage.getItem('cvbuilder:cvs:v1') || '[]');
  cvs[0].data.templateId = 'classic-ats';
  window.localStorage.setItem('cvbuilder:cvs:v1', JSON.stringify(cvs));
});
await p.goto(`${BASE}/cv/${cvId}/print`);
await p.waitForSelector('.cv-sheet');
await new Promise(r => setTimeout(r, 800));
await p.emulateMedia({ media: 'print' });
await p.pdf({ path: 'artifacts/demo-cv.pdf', format: 'Letter', printBackground: true });
console.log('wrote artifacts/demo-cv.pdf');

await b.close();
