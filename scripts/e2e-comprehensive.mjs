// Comprehensive completion-loop test: exercises every SPEC acceptance criterion.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE = process.env.BASE_URL || 'http://localhost:3000';
const OUT = 'artifacts';
mkdirSync(OUT, { recursive: true });

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const fail = (m) => { console.error('FAIL:', m); process.exit(1); };
const ok = (m) => console.log('ok  :', m);

const browser = await chromium.launch();
const ctx = await browser.newContext({ acceptDownloads: true });
const page = await ctx.newPage();
page.on('pageerror', (e) => console.error('PAGEERROR', e.message));
page.on('console', (m) => { if (m.type() === 'error') console.error('console.error:', m.text()); });

const sec = (type) => page.locator(`[data-testid="section-${type}"]`);

async function run() {
  await page.goto(`${BASE}/dashboard`);
  await page.evaluate(() => { window.localStorage.clear(); });
  await page.reload();
  await page.waitForSelector('text=My CVs');

  // Create CV
  await page.getByRole('button', { name: /New CV/i }).click();
  await page.waitForURL(/\/cv\/cv_/);
  const cvUrl = page.url();
  ok('created CV');

  // Personal
  await page.getByLabel('Full name').fill('Nguyễn Khánh Nguyên');
  await page.getByLabel('Headline / title').fill('Senior Software Engineer');
  await page.getByLabel('Email', { exact: true }).fill('demo@example.com');
  await page.getByLabel('Phone').fill('+84 900 000 000');
  await page.getByLabel('Location').fill('Hà Nội, Việt Nam');

  // Add a link
  await page.getByRole('button', { name: /\+ Add link/ }).click();
  await page.locator('input[placeholder="LinkedIn"]').first().fill('GitHub');
  await page.locator('input[placeholder="https://…"]').first().fill('https://github.com/example');

  // Summary
  await page.getByLabel('Summary').fill('Đây là mô tả ngắn về kinh nghiệm.');

  // Work
  const work = sec('work');
  await work.getByRole('button', { name: /\+ Add position/i }).click();
  await work.locator('input[placeholder="Senior Engineer"]').fill('Founding Engineer');
  await work.locator('input[placeholder="Acme"]').fill('Acme Corp');
  await work.locator('input[type="month"]').nth(0).fill('2022-03');
  await work.locator('label:has-text("Present") input[type="checkbox"]').check();
  await work.getByRole('button', { name: /\+ Add bullet/ }).click();
  await work.locator('textarea').first().fill('Reduced p95 latency by 42%.');

  // Education
  const edu = sec('education');
  await edu.getByRole('button', { name: /\+ Add degree/ }).click();
  await edu.getByLabel('School').fill('Hanoi University of Science and Technology');
  await edu.getByLabel('Degree').fill('B.Sc.');
  await edu.getByLabel('Field of study').fill('Computer Science');

  // Skills
  const skills = sec('skills');
  await skills.getByRole('button', { name: /\+ Add skill group/ }).click();
  await skills.getByLabel('Category').fill('Languages');
  await skills.getByLabel('Items (comma separated)').fill('TypeScript, Go, Python');

  // Certifications
  const certs = sec('certifications');
  await certs.getByRole('button', { name: /\+ Add certification/ }).click();
  await certs.getByLabel('Name').fill('AWS Solutions Architect');
  await certs.getByLabel('Issuer').fill('Amazon Web Services');

  // Languages
  const langs = sec('languages');
  await langs.getByRole('button', { name: /\+ Add language/ }).click();
  await langs.getByLabel('Language').fill('Vietnamese');
  await langs.getByLabel('Proficiency').selectOption('Native');

  // Projects
  const projects = sec('projects');
  await projects.getByRole('button', { name: /\+ Add project/ }).click();
  await projects.getByLabel('Project name').fill('CV Builder');
  await projects.getByLabel('Role').fill('Solo dev');

  // Custom section
  page.once('dialog', async (d) => { await d.accept('Volunteer Work'); });
  await page.getByRole('button', { name: '+ Custom Section' }).click();
  await wait(200);
  const custom = sec('custom');
  await custom.getByRole('button', { name: /\+ Add item/ }).click();
  await custom.getByLabel('Title', { exact: true }).fill('Local schools code club');
  ok('all 9 section types populated');

  // Wait for autosave
  await wait(1500);
  await page.waitForSelector('text=All changes saved');
  ok('autosave settled');

  // Refresh persistence
  await page.reload();
  await page.waitForSelector('.cv-sheet');
  const nameAfter = await page.getByLabel('Full name').inputValue();
  if (nameAfter !== 'Nguyễn Khánh Nguyên') fail(`refresh lost name (got "${nameAfter}")`);
  ok('data survives page refresh');

  // Check preview content
  const preview = await page.locator('.cv-sheet').textContent();
  for (const needle of [
    'Nguyễn Khánh Nguyên', 'Senior Software Engineer', 'demo@example.com',
    'Đây là mô tả ngắn', 'Founding Engineer', 'Acme Corp',
    'Hanoi University', 'TypeScript, Go, Python',
    'AWS Solutions Architect', 'Vietnamese',
    'CV Builder', 'Volunteer Work', 'Local schools code club',
  ]) {
    if (!preview.includes(needle)) fail(`preview missing "${needle}"`);
  }
  ok('preview shows all populated content');

  // Multi-CV: duplicate + delete + rename
  await page.goto(`${BASE}/dashboard`);
  await page.waitForSelector('button:has-text("New CV")');
  const before = await page.locator('.card').count();
  await page.getByRole('button', { name: 'Duplicate' }).first().click();
  await page.waitForURL(/\/cv\/cv_/);
  await page.goto(`${BASE}/dashboard`);
  await wait(200);
  const after = await page.locator('.card').count();
  if (after < before + 1) fail(`duplicate did not create a new CV (before ${before}, after ${after})`);
  ok('duplicate CV works');

  page.once('dialog', (d) => d.accept());
  const copyCard = page.locator('.card').filter({ hasText: '(copy)' }).first();
  await copyCard.getByRole('button', { name: 'Delete' }).click();
  await wait(500);
  const afterDel = await page.locator('.card').count();
  if (afterDel !== after - 1) fail(`delete did not remove a CV (was ${after}, now ${afterDel})`);
  ok('delete CV works');

  page.once('dialog', (d) => d.accept('Renamed CV'));
  await page.getByRole('button', { name: 'Rename' }).first().click();
  await wait(300);
  if (!(await page.locator('.card:has-text("Renamed CV")').count())) fail('rename did not persist');
  ok('rename CV works');

  // Preview + PDF
  await page.goto(cvUrl);
  await page.waitForSelector('.cv-sheet');
  await page.screenshot({ path: `${OUT}/full-editor.png`, fullPage: true });
  const p2 = await ctx.newPage();
  await p2.goto(`${cvUrl}/print`);
  await p2.waitForSelector('.cv-print-root .cv-sheet');
  await p2.emulateMedia({ media: 'print' });
  await p2.pdf({ path: `${OUT}/comprehensive.pdf`, format: 'Letter', printBackground: true });
  await p2.close();
  ok('PDF export produced from populated CV');

  // Switch each template and confirm preview swaps
  for (const name of ['Modern', 'Creative', 'Classic']) {
    await page.getByRole('button', { name: new RegExp(`^${name}`) }).click();
    await wait(300);
    const t = await page.locator('.cv-sheet').textContent();
    if (!t.includes('Nguyễn Khánh Nguyên')) fail(`preview lost content on template ${name}`);
    ok(`template ${name} renders populated content`);
  }

  await browser.close();
  console.log('\nALL COMPREHENSIVE CHECKS PASSED');
}

try { await run(); }
catch (err) {
  console.error('ERR:', err);
  try { await page.screenshot({ path: `${OUT}/comprehensive-failure.png`, fullPage: true }); } catch {}
  await browser.close();
  process.exit(1);
}
