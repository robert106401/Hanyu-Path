import { createRequire } from 'node:module'; const { chromium } = createRequire(process.env.PW_ROOT ?? '/usr/lib/node_modules/')('playwright');
import { mkdirSync } from 'node:fs';
// Usage: npx expo export -p web, serve dist on :8088 (with /api/events, or events are simply lost), then:
//   node e2e/privacy.mjs [out-dir]
// A guest opens Me: the Privacy row says usage data is on; the Privacy page explains it in English and
// Indonesian, and its switch turns usage data off (the row then says off).
const out = process.argv[2] ?? '/tmp/e2e/privacy/';
mkdirSync(out, { recursive: true });
const KEY = 'hanyu.progress.v1';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const today = (() => { const d = new Date(); const p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; })();
const COPY = {
  en: { row: 'Privacy', on: 'Helping improve Mandarin Lines', off: 'Not helping improve the app', never: 'What we never collect' },
  id: { row: 'Privasi', on: 'Ikut membantu Mandarin Lines', off: 'Tidak ikut membantu', never: 'Yang tidak pernah kami kumpulkan' },
};
const errs = [];
const b = await chromium.launch();
for (const locale of ['en', 'id']) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errs.push('pageerror ' + e.message));
  const click = async (txt) => {
    const ok = await p.evaluate((txt) => {
      const el = [...document.querySelectorAll('[role=button]')].find((e) => e.innerText?.trim() === txt || e.getAttribute('aria-label') === txt || e.innerText?.trim().startsWith(txt + '\n'));
      if (!el) return false; el.click(); return true;
    }, txt);
    await sleep(500);
    if (!ok) errs.push(`${locale}: missing ${txt}`);
  };
  await p.goto('http://localhost:8088');
  await p.evaluate(([k, v]) => localStorage.setItem(k, JSON.stringify(v)), [KEY, {
    locale, line: 'hsk', goals: ['hsk'], xp: 120, placed: true, intro: true, guest: true,
    completed: ['hsk1-u1-l1'], skipped: [], streak: { days: 2, lastDay: today }, mistakes: {}, deck: {}, exams: {},
  }]);
  await p.reload();
  await sleep(1500);
  await p.evaluate(() => [...document.querySelectorAll('[role=button]')].find((e) => /^(Me|Saya|Open Me|Buka)/.test(e.getAttribute('aria-label') ?? ''))?.click());
  await sleep(600);
  const c = COPY[locale];
  if (!(await p.evaluate(() => document.body.innerText)).includes(c.on)) errs.push(`${locale}: row does not say on`);
  await p.screenshot({ path: `${out}1-me-${locale}.png` });
  await click(c.row);
  if (!(await p.evaluate(() => document.body.innerText)).includes(c.never)) errs.push(`${locale}: page text missing`);
  await p.screenshot({ path: `${out}2-privacy-${locale}.png` });
  await p.evaluate(() => document.querySelector('[role=switch]')?.click());
  await sleep(500);
  await p.screenshot({ path: `${out}3-privacy-off-${locale}.png` });
  await p.evaluate(() => [...document.querySelectorAll('[role=button]')].find((e) => /back|kembali/i.test(e.getAttribute('aria-label') ?? ''))?.click());
  await sleep(500);
  if (!(await p.evaluate(() => document.body.innerText)).includes(c.off)) errs.push(`${locale}: row does not say off after the switch`);
  await ctx.close();
}
await b.close();
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log('privacy: ok →', out);
