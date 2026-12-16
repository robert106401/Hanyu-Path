import { createRequire } from 'node:module'; const { chromium } = createRequire(process.env.PW_ROOT ?? '/usr/lib/node_modules/')('playwright');
// Usage: serve dist on :8088, then node e2e/tab-burst.mjs [cpu slowdown, default 6]
// Checks that quick taps on the home screen never queue: a learner with HSK 1–4 done taps the level tabs
// ten times, 150 ms apart, on a phone-speed CPU, then taps Exams and Learn on the bottom bar.
// Each tap must be handled within 0.4 s (the HSK 4–6 paths are 4,000–5,000 views and render behind the tabs).
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const LIMIT_MS = 400;
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
const p = await ctx.newPage();
const cdp = await ctx.newCDPSession(p);
await cdp.send('Emulation.setCPUThrottlingRate', { rate: Number(process.argv[2] ?? 6) });
await p.addInitScript((levels) => {
  // Lesson ids are hsk<level>-u<unit>-<lesson>; the app keeps only ids it knows, so listing generously is safe.
  const ids = levels.flatMap((lv) => Array.from({ length: 45 }, (_, u) => ['l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'text', 'review'].map((l) => `hsk${lv}-u${u + 1}-${l}`)).flat());
  localStorage.setItem('hanyu.progress.v1', JSON.stringify({ placed: true, goals: ['hsk'], locale: 'en', completed: ids }));
  localStorage.setItem('mandarinlines.introsSeen', JSON.stringify(['learn', 'review', 'exams', 'explore']));
}, [1, 2, 3, 4]);
await p.goto('http://localhost:8088/');
await p.waitForSelector('[role=tab][aria-label="HSK 6"]', { timeout: 30000 });
await sleep(3000);
const centre = (label) => p.evaluate((label) => {
  const r = [...document.querySelectorAll('[role=tab]')].find((e) => e.getAttribute('aria-label') === label).getBoundingClientRect();
  return [r.x + r.width / 2, r.y + r.height / 2];
}, label);
const slow = [];
const tap = async (label) => {
  const at = await centre(label);
  const t0 = Date.now();
  await p.touchscreen.tap(...at);
  const ms = Date.now() - t0;
  if (ms > LIMIT_MS) slow.push(`${label} ${ms} ms`);
  return ms;
};
for (const label of ['HSK 6', 'HSK 4', 'HSK 5', 'HSK 3', 'HSK 6', 'HSK 4', 'HSK 5', 'HSK 6', 'HSK 2', 'HSK 6']) {
  await tap(label);
  await sleep(150);
}
await tap('Exams');
await p.waitForFunction(() => !document.querySelector('[role=tab][aria-label="HSK"]'), null, { timeout: 5000, polling: 50 });
await tap('Learn');
await p.waitForFunction(() => !!document.querySelector('[role=tab][aria-label="HSK"]'), null, { timeout: 5000, polling: 50 });
await b.close();
if (slow.length) {
  console.log('Taps that waited:', slow.join(', '));
  process.exit(1);
}
console.log('tab-burst: every tap answered within', LIMIT_MS, 'ms');
