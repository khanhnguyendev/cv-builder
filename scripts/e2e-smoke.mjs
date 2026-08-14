// End-to-end acceptance smoke test.
// Exercises: dashboard → create CV → edit sections → change template → export JSON →
//            re-import JSON → PDF print → offline autosave → validation errors → diacritics.
import { chromium } from 'playwright';
import { writeFileSync, mkdirSync } from 'node:fs';

const BASE = process.env.BASE_URL || 'http://localhost:3000';
const OUT = 'artifacts';
mkdirSync(OUT, { recursive: true });

const fail = (msg) => { console.error('FAIL:', msg); process.exit(1); };
const ok = (msg) => console.log('ok  :', msg);

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await chromium.launch();
const ctx = await browser.newContext({ acceptDownloads: true });
const page = await ctx.newPage();
page.on('pageerror', (e) => console.error('PAGEERROR', e.message));
page.on('console', (m) => { if (m.type() === 'error') console.error('console.error:', m.text()); });

async function run() {
  // 1. Landing
  await page.goto(BASE);
  await page.waitForSelector('text=Build a CV that actually gets read');
  ok('landing renders');

  // 2. Dashboard (demo mode allows direct access)
  await page.goto(`${BASE}/dashboard`);
  await page.waitForSelector('text=My CVs');
  ok('dashboard renders');

  // Create a new CV
  await page.getByRole('button', { name: /New CV/i }).click();
  await page.waitForURL(/\/cv\/cv_/);
  ok('created new CV');

  // Fill personal info incl. Vietnamese diacritics
  const testName = 'Nguyễn Khánh Nguyên';
  await page.getByLabel('Full name').fill(testName);
  await page.getByLabel('Headline / title').fill('Senior Software Engineer');
  await page.getByLabel('Email', { exact: true }).fill('demo@example.com');
  await page.getByLabel('Location').fill('Hà Nội, Việt Nam');

  // Ensure diacritics appear in the preview (same DOM)
  await wait(200);
  const previewText = await page.locator('.cv-sheet').textContent();
  if (!previewText.includes(testName)) fail('Vietnamese diacritics missing from preview');
  ok('diacritics rendered in preview');

  // 3. Validation: bad email
  await page.getByLabel('Email', { exact: true }).fill('not-an-email');
  await wait(100);
  if (!(await page.getByText('Invalid email').count())) fail('invalid email not flagged');
  ok('invalid email flagged');
  await page.getByLabel('Email', { exact: true }).fill('demo@example.com');

  // 4. Add a work section entry
  await page.getByRole('button', { name: /Add position|Add work|Add position/i }).first().click().catch(async () => {
    // First entry-add button in the Work Experience block
    const btn = page.getByRole('button', { name: /\+ Add position/i });
    await btn.first().click();
  });
  await wait(100);
  const roles = page.locator('input[placeholder="Senior Engineer"]');
  if (await roles.count() === 0) fail('no work entry appeared after Add position');
  await roles.first().fill('Founding Engineer');
  ok('work entry added and populated');

  // 5. Validate date range logic (end < start)
  const monthInputs = page.locator('input[type="month"]');
  await monthInputs.nth(0).fill('2023-06');
  await monthInputs.nth(1).fill('2022-01');
  await wait(100);
  if (!(await page.getByText('End date must be after start').count())) fail('date-range validation missing');
  ok('end<start flagged');
  await monthInputs.nth(0).fill('2020-01');
  await monthInputs.nth(1).fill('2023-06');

  // 6. Template switch → ATS panel updates
  await page.getByRole('button', { name: 'Creative' }).click();
  await wait(100);
  if (!(await page.getByText(/warning|error/i).count())) fail('ATS warnings did not appear');
  ok('ATS warnings surfaced on Creative template');
  await page.getByRole('button', { name: 'Classic' }).click();

  // 7. Autosave indicator eventually reads "All changes saved"
  await wait(1200);
  const saveText = await page.locator('text=All changes saved').count();
  if (saveText === 0) fail('save indicator did not settle to saved');
  ok('autosave settled to saved');

  // 8. Export JSON, re-import, and confirm data survives
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /Export JSON/ }).click(),
  ]);
  const path = await download.path();
  const body = (await import('node:fs')).readFileSync(path, 'utf8');
  const parsed = JSON.parse(body);
  if (!body.includes(testName)) fail('JSON export missing diacritics');
  if (parsed.data.personal.fullName !== testName) fail('JSON export shape wrong');
  ok('JSON export contains diacritics and correct data');

  // Now import that JSON back and confirm a new CV loads with the name
  await page.goto(`${BASE}/dashboard`);
  const importInput = page.locator('input[type="file"]');
  await importInput.setInputFiles(path);
  await page.waitForURL(/\/cv\/cv_/, { timeout: 10_000 });
  await wait(500);
  const importedName = await page.getByLabel('Full name').inputValue();
  if (importedName !== testName) fail(`re-import lost the name (got "${importedName}")`);
  ok('JSON round-trip preserves data');

  // 9. Export CSV
  const [csvDl] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /Export CSV/ }).click(),
  ]);
  const csvPath = await csvDl.path();
  const csv = (await import('node:fs')).readFileSync(csvPath, 'utf8');
  if (!csv.includes('Section,Company/School')) fail('CSV header wrong');
  ok('CSV export produced');

  // 10. Print view (PDF generation surface)
  const printPage = await ctx.newPage();
  await printPage.goto(`${BASE}${await page.url().replace(BASE, '')}/print`);
  await printPage.waitForSelector('.cv-print-root .cv-sheet');
  const printText = await printPage.locator('.cv-sheet').textContent();
  if (!printText.includes(testName)) fail('print view missing diacritics');
  ok('print view renders CV');

  // Emit a PDF using Chromium's PDF API — this is exactly what the browser's
  // "Save as PDF" produces from window.print(), so it validates the actual export.
  const pdfPath = `${OUT}/exported.pdf`;
  await printPage.emulateMedia({ media: 'print' });
  await printPage.pdf({ path: pdfPath, format: 'Letter', printBackground: true });
  ok(`wrote ${pdfPath}`);
  await printPage.close();

  // 11. Screenshot the editor page for visual confirmation
  await page.screenshot({ path: `${OUT}/editor.png`, fullPage: true });
  ok(`wrote ${OUT}/editor.png`);

  // 12. Offline autosave: go offline, edit, come back online, ensure indicator says offline then saved
  await ctx.setOffline(true);
  await page.getByLabel('Headline / title').fill('Offline Edit');
  await wait(1200);
  const offlineShown = await page.locator('text=Offline — will retry').count();
  if (offlineShown === 0) fail('offline indicator missing while offline');
  ok('offline indicator shows during offline edit');
  await ctx.setOffline(false);
  await wait(1500);
  const savedAgain = await page.locator('text=All changes saved').count();
  if (savedAgain === 0) fail('did not recover to saved state after reconnect');
  ok('recovered to saved after reconnect');

  await browser.close();
  console.log('\nALL ACCEPTANCE CHECKS PASSED');
}

try { await run(); }
catch (err) {
  console.error('ERR:', err);
  try { await page.screenshot({ path: `${OUT}/failure.png`, fullPage: true }); } catch {}
  await browser.close();
  process.exit(1);
}
