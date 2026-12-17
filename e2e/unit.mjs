import { createRequire } from 'node:module'; const { chromium } = createRequire(process.env.PW_ROOT ?? '/usr/lib/node_modules/')('playwright');
import { mkdirSync, readFileSync } from 'node:fs';
// Usage: npx tsx e2e/unit-steps.ts <unit id> [lesson ids] > /tmp/e2e/unit-steps.json; serve dist on :8088;
//   node e2e/unit.mjs [390x844]   (OUT=dir for screenshots, default /tmp/e2e/unit)
// Marks every earlier lesson done, then plays the unit's lessons answering each exercise correctly,
// screenshots every exercise before and after grading, and reports page errors and buttons below the fold.
const { before, lessons } = JSON.parse(readFileSync(process.env.STEPS ?? '/tmp/e2e/unit-steps.json', 'utf8'));
const [vw, vh] = (process.argv[2] ?? '390x844').split('x').map(Number);
const only = lessons.map((_, i) => i);
const out = `${process.env.OUT ?? '/tmp/e2e/unit'}/${vw}x${vh}/`; mkdirSync(out, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: Number(process.env.DPR ?? 1) });
const errs = [], offscreen = [];
p.on('pageerror', (e) => errs.push('pageerror ' + e.message));
p.on('console', (m) => { if (m.type() === 'error') errs.push('console ' + m.text()); });
await p.addInitScript((before) => {
  if (sessionStorage.getItem('seeded')) return;
  localStorage.clear();
  localStorage.setItem('hanyu.progress.v1', JSON.stringify({ locale: 'en', xp: 9000, completed: before, streak: { days: 0, lastDay: null }, mistakes: {}, deck: {}, feats: { badges: [], bestStreak: 0, perfect: 0, lessonMs: {} }, exams: {}, goals: ['hsk'], placed: true }));
  sessionStorage.setItem('seeded', '1');
}, before);
await p.goto('http://localhost:8088/'); await sleep(2000);
const shot = async (name) => p.screenshot({ path: `${out}${name}.png` });
const click = async (txt, last = false) => {
  const ok = await p.evaluate(([txt, last]) => {
    const els = [...document.querySelectorAll('[role=button],[role=tab],[role=radio]')].filter((e) => { const s = e.innerText.trim(); return (s === txt || s.endsWith('\n' + txt) || e.getAttribute('aria-label') === txt) && e.getAttribute('aria-disabled') !== 'true'; });
    const el = last ? els[els.length - 1] : els[0]; if (!el) return false; el.click(); return true;
  }, [txt, last]);
  await sleep(180); if (!ok) throw new Error('missing: ' + JSON.stringify(txt));
};
const ctaCheck = async (where) => {
  const bad = await p.evaluate(() => [...document.querySelectorAll('[role=button]')].filter((e) => ['Check', 'Continue', 'Got it', 'Submit'].includes(e.getAttribute('aria-label'))).filter((e) => e.getBoundingClientRect().bottom > window.innerHeight + 1).map((e) => e.getAttribute('aria-label')));
  if (bad.length) offscreen.push(where + ':' + bad.join(','));
};
// trace draws strokes on the writing canvas; reversed draws the first one backwards to show a rejected trace.
// The first real pointer event on a page is not seen by the canvas in headless Chromium, so a blank click goes first.
const trace = async (medians, reversed = false) => {
  await p.mouse.click(20, 300); await sleep(300);
  for (const m of reversed ? [[...medians[0]].reverse()] : medians) {
    const box = await p.evaluate(() => { const r = document.getElementById('hanzi-canvas').getBoundingClientRect(); return [r.x, r.y, r.width]; });
    const pt = ([x, y]) => [box[0] + (x / 1024) * box[2], box[1] + ((900 - y) / 1024) * box[2]];
    const [sx, sy] = pt(m[0]);
    await p.mouse.move(sx, sy); await p.mouse.down();
    for (const q of m.slice(1)) { const [x, y] = pt(q); await p.mouse.move(x, y, { steps: 3 }); }
    await p.mouse.up(); await sleep(80);
  }
};
await shot('home');
for (const li of only) {
  const L = lessons[li];
  try {
    await click(L.title); await sleep(500); await click('Start').catch(() => {}); await sleep(600);
    for (let si = 0; si < L.steps.length; si++) {
      const s = L.steps[si]; const tag = `l${li + 1}-${String(si).padStart(2, '0')}-${s.ex}`;
      await sleep(450); await ctaCheck(tag); await shot(tag);
      if (s.kind === 'next') { try { await click('Continue'); } catch { await click('Got it'); } continue; }
      if (s.kind === 'unsupported') throw new Error(`${tag}: e2e/unit.mjs cannot answer ${s.ex} yet`);
      if (s.kind === 'write') {
        if (process.env.BAD_STROKE) { await trace(s.medians, true); await sleep(250); await shot(tag + '-miss'); console.log('miss hint:', await p.evaluate(() => document.body.innerText.match(/Stroke 1[^\n]*/)?.[0])); await sleep(900); }
        await trace(s.medians);
      }
      if (s.kind === 'skipSpeak') { await click("Can't speak now"); await sleep(400); await click('Continue').catch(() => {}); continue; }
      if (s.kind === 'pick') { await click(s.labels[0]); await click('Check'); }
      if (s.kind === 'taps') { for (const l of s.labels) await click(l); await shot(tag + '-filled'); await click('Check'); }
      if (s.kind === 'build') { for (const l of s.labels) await click(l, true); await click('Check'); }
      if (s.kind === 'pairs' || s.kind === 'match') { for (const l of s.labels) await click(l); }
      if (s.kind === 'type') { await p.locator('textarea, input').first().fill(s.text); await sleep(300); await shot(tag + '-typed'); await click(s.button); }
      await sleep(600); await ctaCheck(tag + '-fb'); await shot(tag + '-fb');
      await click('Continue');
    }
    await sleep(1200); await shot(`l${li + 1}-zz-end`);
    // Results lead home with "My path" when a next lesson is offered, else with "Continue"; then any celebrations.
    await click('My path').catch(() => {});
    for (let k = 0; k < 4; k++) { await click('Continue').catch(() => {}); await sleep(500); }
  } catch (e) { errs.push(`lesson ${li + 1}: ${e.message}`); await shot(`l${li + 1}-error`); await p.goto('http://localhost:8088/'); await sleep(1500); }
}
await shot('home-after');
console.log(JSON.stringify({ errs, offscreen }, null, 1));
await b.close();
