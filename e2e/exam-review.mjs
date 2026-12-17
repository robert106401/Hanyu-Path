import { createRequire } from 'node:module'; const { chromium } = createRequire(process.env.PW_ROOT ?? '/usr/lib/node_modules/')('playwright');
import { mkdirSync } from 'node:fs';
// Usage: serve dist on :8088, then: node e2e/exam-review.mjs [out-dir] [en|id]
// Sits an HSK 1 paper on a phone: listening plays (status, countdown, a question left blank and the
// page turning), the reading example page with its "Start questions" button, then the report's
// review with the All / Wrong filter. Fails if an example shows up in the review.
const out = process.argv[2] ?? '/tmp/e2e/exam-review/';
const locale = process.argv[3] ?? 'en';
mkdirSync(out, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const L = {
  en: { exams: 'Exams', begin: 'Start the exam', next: 'Next', finish: 'Finish section', handIn: 'Hand in', wrong: 'Wrong', example: 'Example', start: 'Start questions' },
  id: { exams: 'Ujian', begin: 'Mulai ujian', next: 'Berikutnya', finish: 'Selesai bagian', handIn: 'Kumpulkan', wrong: 'Salah', example: 'Contoh', start: 'Mulai soal' },
}[locale];
const today = new Date().toISOString().slice(0, 10);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: Number(process.env.DPR ?? 2) });
const errs = [];
p.on('pageerror', (e) => errs.push('pageerror ' + e.message));
await p.goto('http://localhost:8088/');
await p.evaluate(([v]) => localStorage.setItem('hanyu.progress.v1', JSON.stringify(v)), [{
  locale, line: 'hsk', goals: ['hsk'], xp: 120, placed: true, completed: ['hsk1-u1-l1'], skipped: [],
  streak: { days: 1, lastDay: today }, mistakes: {}, deck: {}, exams: {},
}]);
await p.reload(); await sleep(1500);
let n = 0;
const shot = async (name) => { await p.screenshot({ path: `${out}${String(n++).padStart(2, '0')}-${name}.png` }); };
const text = () => p.evaluate(() => document.body.innerText);
const click = (txt, { prefix = false } = {}) => p.evaluate(([txt, prefix]) => {
  const els = [...document.querySelectorAll('[role=button],[role=tab],[role=radio]')]
    .filter((e) => (prefix ? e.innerText.trim().startsWith(txt) : e.innerText.trim() === txt || e.getAttribute('aria-label') === txt) && e.getAttribute('aria-disabled') !== 'true');
  els[0]?.click(); return !!els[0];
}, [txt, prefix]);
const pick = () => p.evaluate(() => { const o = [...document.querySelectorAll('[role=button]')].filter((e) => /^[A-F]\b/.test(e.innerText.trim()) && e.getAttribute('aria-disabled') !== 'true'); o[0]?.click(); });
const waitFor = async (re, ms = 30000) => { for (let t = 0; t < ms; t += 200) { if (re.test(await text())) return true; await sleep(200); } return false; };

await click(L.exams); await sleep(700);
await p.evaluate(() => [...document.querySelectorAll('[role=button]')].find((e) => /^(Start|Mulai)/.test(e.getAttribute('aria-label') ?? ''))?.click());
await sleep(700);
await click(L.begin);
// Question 1 plays: the header says which play is on, then the current segment drains as the
// answer time runs out; leave it blank till it turns red and the recording moves on.
await waitFor(/\b1\b[\s\S]*(Play 1 of 2|Putaran 1 dari 2)/); await shot('listen-playing');
await waitFor(/(Next in|Berikutnya) \d/); await sleep(1200); await shot('listen-countdown');
await waitFor(/(Next in|Berikutnya) [1-3] ?(s|dtk)/, 20000); await sleep(300); await shot('listen-urgent');
await waitFor(/(Play 1 of 2|Putaran 1 dari 2)/, 20000); await sleep(300); await shot('listen-missed');
// Answer question 2 so the Next question button shows.
await waitFor(/(Next in|Berikutnya) \d/); await pick(); await sleep(400); await shot('listen-answered');
// Skip to question 12, the second of a shared A–F board, and catch it turning in.
for (let i = 0; i < 100 && !/\n12\n/.test(await text()); i++) {
  await pick(); await click(locale === 'en' ? 'Next question' : 'Soal berikutnya'); await sleep(250);
}
await sleep(60); await shot('listen-board-turning'); await sleep(700); await shot('listen-board-turned');
// Skip through the rest of the recording, answering each. Question 1 was left blank, so once the
// recording ends it is the only page left to answer before reading.
for (let i = 0; i < 200 && !/(Recording ended|Rekaman selesai)/.test(await text()); i++) {
  await pick(); await click(locale === 'en' ? 'Next question' : 'Soal berikutnya'); await sleep(250);
}
await sleep(400); await shot('listen-blanks-only');
await click(L.finish); await sleep(600);
// Reading opens on its first example page.
await shot('reading-example');
for (let i = 0; i < 60; i++) {
  const t = await text();
  if (/(Score report|Laporan nilai)/.test(t)) break;
  if (t.includes(L.example) && i > 0 && i < 40) await shot(`reading-example-${i}`);
  if (!t.includes(L.example) && i % 2 === 0) await pick();
  if (!(await click(L.start, { prefix: true })) && !(await click(L.next))) { await click(L.finish); await click(L.handIn); }
  await sleep(350);
}
await sleep(1200); await shot('report');
await p.mouse.wheel(0, 900); await sleep(500); await shot('report-review');
const shown = await text();
if (shown.includes(`例如 · ${L.example}`)) errs.push('an example is shown in the review');
await click(L.wrong); await sleep(500); await shot('report-wrong-only');
await p.mouse.wheel(0, 900); await sleep(400); await shot('report-wrong-only-scrolled');
console.log(errs.join('\n') || 'no errors');
await b.close();
