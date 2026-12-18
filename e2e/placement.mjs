import { createRequire } from 'node:module'; const { chromium } = createRequire(process.env.PW_ROOT ?? '/usr/lib/node_modules/')('playwright');
import { mkdirSync } from 'node:fs';
// Usage: serve dist on :8088, then OUT=/tmp/e2e/placement [DPR=2] [WRONG=1] node e2e/placement.mjs [390x844]
// A new learner picks HSK 3 and takes the placement test, answering right (WRONG=1: "I don't know" to all),
// then the home path, a skipped level, and the jump test offered on a locked level.
const [vw, vh] = (process.argv[2] ?? '390x844').split('x').map(Number);
const out = `${process.env.OUT ?? '/tmp/e2e/placement'}/${vw}x${vh}/`;
mkdirSync(out, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: Number(process.env.DPR ?? 1) });
const errs = [];
p.on('pageerror', (e) => errs.push('pageerror ' + e.message));
await p.addInitScript(() => { if (!sessionStorage.getItem('seeded')) { localStorage.clear(); sessionStorage.setItem('seeded', '1'); } });
await p.goto('http://localhost:8088/');
await sleep(1800);
let n = 0;
const shot = async (name) => { await p.screenshot({ path: `${out}${String(n++).padStart(2, '0')}-${name}.png` }); };
const click = async (txt, { contains = false } = {}) => {
  const ok = await p.evaluate(([txt, contains]) => {
    const els = [...document.querySelectorAll('[role=button],[role=tab],[role=radio],[role=checkbox]')].filter((e) => {
      const s = e.innerText.trim();
      return (contains ? s.includes(txt) : s === txt || e.getAttribute('aria-label') === txt) && e.getAttribute('aria-disabled') !== 'true';
    });
    const el = els[0]; if (!el) return false; el.click(); return true;
  }, [txt, contains]);
  await sleep(250);
  if (!ok) throw new Error('missing: ' + JSON.stringify(txt));
};
const offscreen = async (where) => {
  const bad = await p.evaluate(() => [...document.querySelectorAll('[role=button]')]
    .filter((e) => e.getBoundingClientRect().bottom > window.innerHeight + 1 && e.getBoundingClientRect().height > 30 && !e.closest('[data-scroll]'))
    .map((e) => e.innerText.trim()).filter((t) => ['Check', 'Continue', 'Not sure? Take a 10-min test', 'Start learning', 'Start jump test'].includes(t) || /^Start HSK/.test(t)));
  if (bad.length) errs.push(`offscreen ${where}: ${bad.join(',')}`);
};

// answerRight reads the exercise's own props from React and taps the right choice, or the tiles in order.
const answerRight = () => p.evaluate(() => {
  const fiberOf = (el) => el[Object.keys(el).find((k) => k.startsWith('__reactFiber'))];
  const buttons = [...document.querySelectorAll('[role=button]')];
  const propsUp = (el, has) => { for (let f = fiberOf(el); f; f = f.return) if (f.memoizedProps && has in f.memoizedProps) return f.memoizedProps; return null; };
  for (const el of buttons) {
    const choice = propsUp(el, 'answerKey');
    if (choice && choice.choices) {
      const right = choice.choices.find((c) => c.key === choice.answerKey);
      const target = buttons.find((b) => { const pr = propsUp(b, 'answerKey'); return b.innerText.trim().split('\n').includes(right.main) && pr === choice; });
      target?.click();
      return 'choice';
    }
  }
  const build = buttons.map((b) => propsUp(b, 'distractors')).find(Boolean);
  if (build) {
    const tiles = buttons.map((b) => ({ b, word: propsUp(b, 'word')?.word })).filter((t) => t.word);
    const words = build.sentence.tokens.filter((t) => !'，。？！、；：'.includes(t));
    const used = new Set();
    for (const w of words) { const t = tiles.find((x) => x.word === w && !used.has(x.b)); if (t) { used.add(t.b); t.b.click(); } }
    return 'build';
  }
  return 'none';
});

// First run: the goal step comes first (pick HSK and Work), then this flow's level step.
// A fresh start opens with the swipeable intro; skip it to reach the goal question.
await p.evaluate(() => [...document.querySelectorAll('[role=button]')].find((e) => e.innerText.trim() === 'Start learning')?.click());
await sleep(300);
await click('Continue as guest', { contains: true });
await sleep(400);
await click('Pass HSK exams', { contains: true });
await click('Work at a Chinese company', { contains: true });
await click('Continue');
await sleep(400);
await shot('welcome');
await offscreen('welcome');
await click('I can get by day to day', { contains: true });
await shot('welcome-picked');
await offscreen('welcome-picked');
// DIRECT=1 starts at the chosen level without the test, and stops at home.
if (process.env.DIRECT) {
  await click('Start at HSK 3');
  await sleep(600);
  await shot('direct-lines');
  for (const label of ['Start learning', 'Continue']) await click(label).catch(() => {});
  await sleep(800);
  await shot('direct-home');
  console.log(errs.length ? errs : 'no errors');
  await b.close();
  process.exit(0);
}
await click('Not sure? Take a 10-min test');
await sleep(500);
await shot('test-first');
for (let i = 0; i < 60; i++) {
  const done = await p.evaluate(() => document.body.innerText.includes('Your result'));
  if (done) break;
  // WRONG=1 answers nothing; WRONG_FIRST=5 says "I don't know" to the first five, so placement steps down a level.
  // WRONG_AFTER=10 passes two stages then fails the third, so placement settles inside a level.
  if (process.env.WRONG || i < Number(process.env.WRONG_FIRST ?? 0) || i >= Number(process.env.WRONG_AFTER ?? 1e9)) await click("I don't know");
  else { const kind = await answerRight(); await sleep(200); if (kind !== 'none') await click('Check').catch(() => {}); else await click("I don't know"); }
  await sleep(300);
  if (i === 1) await shot('test-feedback');
  await offscreen('test');
  await click('Continue');
  await sleep(350);
}
await shot('result');
await offscreen('result');
if (!process.env.WRONG) {
  await click('Start HSK', { contains: true });
  await sleep(800);
  await shot('lines-tour');
  await click('Start learning');
  await sleep(1200);
  await shot('home');
  await click('HSK'); await click('HSK 2', { contains: true }); await sleep(600); await shot('home-hsk2-skipped');
  await click('HSK 4'); await sleep(600); await shot('home-hsk4-locked');
  await click('Jump test'); await sleep(700); await shot('jump-sheet');
  await offscreen('jump-sheet');
}
console.log(errs.length ? errs.join('\n') : 'no errors');
await b.close();
