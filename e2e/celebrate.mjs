import { createRequire } from 'node:module'; const { chromium } = createRequire(process.env.PW_ROOT ?? '/usr/lib/node_modules/')('playwright');
import { readFileSync } from 'node:fs';
// Usage: serve dist on :8088, LESSONS=<json of {ids,hsk1,hsk1Last}> node e2e/celebrate.mjs 390x844 unit|hsk
// Seeds progress one lesson short of a unit (or of HSK 1), plays it, and screenshots every celebration.
const steps = JSON.parse(readFileSync('/tmp/e2e/steps.json', 'utf8'));
const [vw, vh] = (process.argv[2] ?? '390x844').split('x').map(Number);
const scenario = process.argv[3] ?? 'unit';
const tag = `${scenario}-${vw}x${vh}`;
const out = '/tmp/e2e/shots/';
const yesterday = (() => { const d = new Date(); d.setDate(d.getDate() - 1); const p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; })();
const allLessons = JSON.parse(process.env.LESSONS);
// unit: finish unit 1 by playing its review. hsk: everything of HSK 1 done but the last review.
const target = scenario === 'unit' ? 'hsk1-u1-review' : allLessons.hsk1Last;
const completed = scenario === 'unit' ? ['hsk1-u1-l1', 'hsk1-u1-l2', 'hsk1-u1-l3', 'hsk1-u1-l4'] : allLessons.hsk1.filter((l) => l !== target);
const progress = { locale: 'en', xp: scenario === 'unit' ? 40 : 1490, completed, streak: { days: 6, lastDay: yesterday }, mistakes: {}, deck: {},
  feats: { badges: scenario === 'unit' ? [] : ['first-lesson', 'first-unit', 'units-5'], bestStreak: 6, perfect: 0, lessonMs: Object.fromEntries(completed.map((l) => [l, 150000])) } };
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: 2 });
const errs = [];
p.on('pageerror', (e) => errs.push('pageerror ' + e.message));
p.on('console', (m) => { if (m.type() === 'error') errs.push('console ' + m.text()); });
await p.addInitScript((v) => { if (!sessionStorage.getItem('seeded')) { localStorage.setItem('hanyu.progress.v1', v); sessionStorage.setItem('seeded', '1'); } }, JSON.stringify(progress));
await p.goto('http://localhost:8088/');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await sleep(1500);
const click = async (txt, last = false) => {
  const ok = await p.evaluate(([txt, last]) => {
    const els = [...document.querySelectorAll('[role=button],[role=tab]')].filter((e) => (e.innerText.trim() === txt || e.getAttribute('aria-label') === txt) && e.getAttribute('aria-disabled') !== 'true');
    const el = last ? els[els.length - 1] : els[0]; if (!el) return false; el.click(); return true;
  }, [txt, last]);
  await sleep(140);
  if (!ok) throw new Error('missing: ' + JSON.stringify(txt));
};
const ctaVisible = async (label) => p.evaluate((label) => { const el = [...document.querySelectorAll('[role=button]')].find((e) => e.getAttribute('aria-label') === label); if (!el) return 'missing'; return el.getBoundingClientRect().bottom <= window.innerHeight + 1 ? 'ok' : 'OFFSCREEN'; }, label);
const traceChar = async (medians) => {
  for (const m of medians) {
    const box = await p.evaluate(() => { const r = document.getElementById('hanzi-canvas').getBoundingClientRect(); return [r.x, r.y, r.width]; });
    const pt = ([x, y]) => [box[0] + (x / 1024) * box[2], box[1] + ((900 - y) / 1024) * box[2]];
    const [sx, sy] = pt(m[0]);
    await p.mouse.move(sx, sy); await p.mouse.down();
    for (const q of m.slice(1)) { const [x, y] = pt(q); await p.mouse.move(x, y, { steps: 3 }); }
    await p.mouse.up(); await sleep(80);
  }
};
const lesson = steps[allLessons.ids.indexOf(target)];
await click(lesson.title);
for (const s of lesson.steps) {
  await sleep(380);
  if (s.kind === 'next') { try { await click('Continue'); } catch { await click('Got it'); } continue; }
  if (s.kind === 'pick') { await click(s.label); await click('Check'); }
  if (s.kind === 'build') { for (const t of s.tiles) await click(t, true); await click('Check'); }
  if (s.kind === 'skipSpeak') { await click("Can't speak now"); continue; }
  if (s.kind === 'write') { await sleep(300); await traceChar(s.medians); }
  if (s.kind === 'match') { for (const [h, g] of s.pairs) { await click(h); await click(g); } }
  await sleep(300);
  await click('Continue');
}
await sleep(700); await p.screenshot({ path: `${out}${tag}-0-results-early.png` });
await sleep(2200); await p.screenshot({ path: `${out}${tag}-1-results.png` });
console.log('results CTA', await ctaVisible('Continue'));
await click('Continue');
for (let i = 2; i < 9; i++) {
  await sleep(500); await p.screenshot({ path: `${out}${tag}-${i}a.png` });
  await sleep(1800); await p.screenshot({ path: `${out}${tag}-${i}.png` });
  const txt = await p.evaluate(() => document.body.innerText.slice(0, 80).replace(/\n/g, ' | '));
  console.log(i, await ctaVisible('Continue'), txt);
  if (await p.evaluate(() => !!document.querySelector('[role=tab]'))) break;
  await click('Continue');
}
await click('Me'); await sleep(1200); await p.screenshot({ path: `${out}${tag}-me.png`, fullPage: false });
await p.evaluate(() => window.scrollTo(0, 0));
console.log(errs.join('\n') || 'no errors');
await b.close();
