import { createRequire } from 'node:module'; const { chromium } = createRequire(process.env.PW_ROOT ?? '/usr/lib/node_modules/')('playwright');
import { mkdirSync } from 'node:fs';
// Usage: npx expo export -p web, serve dist on :8088, then: node e2e/study-advice.mjs [out-dir]
// Optional: THEME=malam for the night theme, VIEW=375x667 for a small phone, SAMPLE=0 to see the empty library.
// A guest who has passed HSK 2 opens Explore › Study in China, takes the scholarship check (the Chinese
// question comes filled in), reads the report, then opens UPER's personal report page and the scholarships shelf.
const out = process.argv[2] ?? '/tmp/e2e/study-advice/';
mkdirSync(out, { recursive: true });
const SAMPLE = process.env.SAMPLE !== '0';
const URL = `http://localhost:8088/${SAMPLE ? '?preview=study' : ''}`;
const KEY = 'hanyu.progress.v1';
const THEME = process.env.THEME ?? 'standard';
const [W, H] = (process.env.VIEW ?? '390x844').split('x').map(Number);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const today = (() => { const d = new Date(); const p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; })();

const b = await chromium.launch();
const errs = [];
const click = async (p, txt, role = '[role=button],[role=radio],[role=tab],[role=link]') => {
  const ok = await p.evaluate(([txt, role]) => {
    const el = [...document.querySelectorAll(role)].find((e) => e.innerText?.trim() === txt || e.getAttribute('aria-label') === txt || e.innerText?.trim().startsWith(txt) || (e.getAttribute('aria-label') ?? '').includes(txt));
    if (!el) return false; el.click(); return true;
  }, [txt, role]);
  await sleep(450);
  if (!ok) throw new Error('missing: ' + txt);
};
const COPY = {
  en: { explore: 'Explore', start: 'Start the check', next: 'Next', finish: 'See my report', bachelor: "A bachelor's degree", stem: 'Science & engineering', above: 'Above average', year: 'Within a year', how: 'How it works', back: 'Back', close: 'Close', schol: 'Scholarships', report: 'See your report', section: 'Study in China' },
  id: { explore: 'Jelajah', start: 'Mulai cek', next: 'Lanjut', finish: 'Lihat laporanku', bachelor: 'S1 (sarjana)', stem: 'Sains & teknik', above: 'Di atas rata-rata', year: 'Dalam setahun', how: 'Cara kerjanya', back: 'Kembali', close: 'Tutup', schol: 'Beasiswa', report: 'Lihat laporanmu', section: 'Kuliah di Tiongkok' },
};
for (const locale of ['en', 'id']) {
  const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errs.push('pageerror ' + e.message));
  await p.goto(URL);
  await p.evaluate((t) => localStorage.setItem('hanyu.theme', t), THEME);
  // Placed at HSK 3: HSK 1–2 tested out, so the check fills in "HSK 1–2".
  await p.evaluate(([k, v]) => localStorage.setItem(k, JSON.stringify(v)), [KEY, {
    locale, line: 'study', goals: ['hsk', 'study'], xp: 900, placed: true, tested: true, intro: true, guest: true,
    completed: [], skipped: [...Array.from({ length: 15 }, (_, i) => `hsk1-u${i + 1}`), ...Array.from({ length: 13 }, (_, i) => `hsk2-u${i + 1}`)], streak: { days: 5, lastDay: today }, mistakes: {}, deck: {}, exams: {},
  }]);
  await p.reload();
  await sleep(1500);
  const c = COPY[locale];
  await p.setViewportSize({ width: W, height: 2200 });
  await sleep(400);
  await p.screenshot({ path: `${out}0-study-home-full-${locale}.png` });
  await p.setViewportSize({ width: W, height: H });
  await click(p, c.explore);
  await sleep(500);
  await p.screenshot({ path: `${out}1-hub-intro-${locale}.png` });
  await click(p, locale === 'en' ? 'Got it' : 'Mengerti').catch(() => undefined);
  await p.screenshot({ path: `${out}1-explore-${locale}.png` });
  // Study in China is the last section; Explore opens on Courses.
  await click(p, c.section);
  await p.screenshot({ path: `${out}1-hub-${locale}.png` });
  await click(p, c.start);
  await p.screenshot({ path: `${out}2-q1-${locale}.png` });
  for (const pick of [c.bachelor, c.stem, null, c.above, c.year]) {
    if (pick) await click(p, pick);
    if (pick === c.stem || pick === null) await p.screenshot({ path: `${out}2-q${pick ? 2 : 3}-${locale}.png` });
    const last = pick === c.year;
    await click(p, last ? c.finish : c.next);
  }
  await sleep(400);
  await p.screenshot({ path: `${out}3-report-${locale}.png` });
  await p.setViewportSize({ width: W, height: 1500 });
  await sleep(300);
  await p.screenshot({ path: `${out}3-report-full-${locale}.png` });
  await p.setViewportSize({ width: W, height: H });
  await click(p, c.how);
  await sleep(400);
  await p.screenshot({ path: `${out}4-advice-${locale}.png` });
  await p.setViewportSize({ width: W, height: 1400 });
  await sleep(300);
  await p.screenshot({ path: `${out}4-advice-full-${locale}.png` });
  await p.setViewportSize({ width: W, height: H });
  await click(p, c.back);
  await sleep(300);
  await p.screenshot({ path: `${out}5-hub-after-${locale}.png` });
  // The finished check is kept in progress, so after a reload the hub still offers its report.
  await p.reload();
  await sleep(1500);
  await click(p, c.explore);
  await click(p, locale === 'en' ? 'Got it' : 'Mengerti').catch(() => undefined);
  await click(p, c.section);
  if (!(await p.evaluate((t) => document.body.innerText.includes(t), c.report))) errs.push(`${locale}: report not kept after reload`);
  const kept = await p.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? '{}').scholarshipCheck?.answers?.degree, KEY);
  if (kept !== 'bachelor') errs.push(`${locale}: stored check missing`);
  await click(p, c.schol);
  await sleep(300);
  await p.screenshot({ path: `${out}6-scholarships-${locale}.png` });
  await click(p, c.back);
  for (const [i, shelf] of [[7, locale === 'en' ? 'Universities & majors' : 'Universitas & jurusan'], [8, locale === 'en' ? 'Admission news' : 'Kabar penerimaan']]) {
    await click(p, shelf);
    await p.screenshot({ path: `${out}${i}-shelf-${locale}.png` });
    await click(p, c.back);
  }
  await ctx.close();
}
await b.close();
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log('study-advice: ok →', out);
