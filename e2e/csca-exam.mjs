import { createRequire } from 'node:module'; const { chromium } = createRequire(process.env.PW_ROOT ?? '/usr/lib/node_modules/')('playwright');
import { mkdirSync } from 'node:fs';
// Usage: serve dist on :8088, then: node e2e/csca-exam.mjs [out-dir] [en|id]
// Opens Exams › CSCA, then each CSCA paper: intro, every question (Chinese, then a few in
// English), hands in with some answers, opens the report and one reviewed question.
// Fails on page errors or when a question or option sticks out past the screen.
// Optional: THEME=malam for the night theme, VIEW=375x667 for a small phone.
const out = process.argv[2] ?? '/tmp/e2e/csca/';
const locale = process.argv[3] ?? 'en';
mkdirSync(out, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const L = {
  en: { exams: 'Exams', start: 'Start', next: 'Next', handIn: 'Hand in', done: 'Done', subjects: ['Maths', 'Physics', 'Chemistry'] },
  id: { exams: 'Ujian', start: 'Mulai', next: 'Berikutnya', handIn: 'Kumpulkan', done: 'Selesai', subjects: ['Matematika', 'Fisika', 'Kimia'] },
}[locale];
const today = new Date().toISOString().slice(0, 10);
const b = await chromium.launch();
const [vw, vh] = (process.env.VIEW ?? '390x844').split('x').map(Number);
const p = await b.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: Number(process.env.DPR ?? 2) });
const errs = [];
p.on('pageerror', (e) => errs.push('pageerror ' + e.message));
await p.goto('http://localhost:8088/');
await p.evaluate(([v]) => localStorage.setItem('hanyu.progress.v1', JSON.stringify(v)), [{
  locale, line: 'hsk', goals: ['hsk'], xp: 120, placed: true, completed: ['hsk1-u1-l1'], skipped: [],
  streak: { days: 1, lastDay: today }, mistakes: {}, deck: {}, exams: {},
}]);
if (process.env.THEME) await p.evaluate((t) => localStorage.setItem('hanyu.theme', t), process.env.THEME);
await p.reload(); await sleep(1500);
const shot = async (name) => { await p.screenshot({ path: `${out}${name}.png` }); };
const click = (txt, { prefix = false } = {}) => p.evaluate(([txt, prefix]) => {
  const els = [...document.querySelectorAll('[role=button],[role=tab],[role=radio]')]
    .filter((e) => (prefix ? e.innerText.trim().startsWith(txt) : e.innerText.trim() === txt || e.getAttribute('aria-label') === txt) && e.getAttribute('aria-disabled') !== 'true');
  els[0]?.click(); return !!els[0];
}, [txt, prefix]);
// open taps the Start button of a subject's nth paper (0 = official sample, 1 = our first set).
const open = (name, nth = 0) => p.evaluate(([s, n]) => [...document.querySelectorAll('[role=button]')].filter((e) => (e.getAttribute('aria-label') ?? '').includes(` ${s} · `))[n]?.click(), [name, nth]);
const wide = () => p.evaluate(() => [...document.querySelectorAll('[role=radio]')].some((e) => e.getBoundingClientRect().right > window.innerWidth + 1));

await click(L.exams); await sleep(700);
await click('CSCA'); await sleep(500);
await shot('00-shelf');
await p.evaluate(() => window.scrollTo(0, 10000));
for (const [subject, nth] of L.subjects.flatMap((s) => [[s, 0], [s, 1]])) {
  const tag = `${subject}${nth ? '-set1' : ''}`;
  await open(subject, nth);
  await sleep(600);
  await shot(`${tag}-00-intro`);
  await click(L.start); await sleep(500);
  for (let i = 1; i <= 20; i++) {
    if (await wide()) errs.push(`${tag} Q${i}: an option is wider than the screen`);
    await shot(`${tag}-zh-${String(i).padStart(2, '0')}`);
    if (i % 3) await p.evaluate((n) => { const o = [...document.querySelectorAll('[role=radio]')]; o[n % o.length]?.click(); }, i);
    await sleep(150);
    if (i < 20) { await click(L.next); await sleep(250); }
  }
  await click(L.handIn); await sleep(600);
  await shot(`${tag}-report`);
  await click('3'); await sleep(400);
  await shot(`${tag}-review-3`);
  // Scroll to the explanation under the options.
  await p.evaluate(() => document.querySelectorAll('div').forEach((d) => { if (d.scrollHeight > d.clientHeight + 4) d.scrollTop = d.scrollHeight; })); await sleep(200);
  await shot(`${tag}-review-3-explained`);
  await p.evaluate(() => document.querySelector('[role=button]')?.click()); await sleep(300);
  await click(L.done); await sleep(600);
}
// The English papers: the physics sample for its figures, and our sets for their long options.
for (const [subject, nth] of [[L.subjects[1], 0], ...L.subjects.map((s) => [s, 1])]) {
  const tag = `${subject}${nth ? '-set1' : ''}`;
  await open(subject, nth);
  await sleep(500);
  await click('English'); await sleep(200);
  await shot(`${tag}-en-intro`);
  await click(L.start); await sleep(500);
  for (let i = 1; i <= 20; i++) {
    if (await wide()) errs.push(`${tag} EN Q${i}: an option is wider than the screen`);
    await shot(`${tag}-en-${String(i).padStart(2, '0')}`);
    if (i < 20) { await click(L.next); await sleep(200); }
  }
  await click(L.handIn); await sleep(600);
  await click(L.done); await sleep(600);
}
await b.close();
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log('ok');
