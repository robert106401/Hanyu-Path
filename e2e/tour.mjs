import { createRequire } from 'node:module'; const { chromium } = createRequire(process.env.PW_ROOT ?? '/usr/lib/node_modules/')('playwright');
import { mkdirSync, readFileSync } from 'node:fs';
// Usage: serve dist on :8088, node e2e/dump.ts > /tmp/e2e/steps.json, then
//   OUT=/tmp/e2e/tour-before [THEME=classic] node e2e/tour.mjs [390x844]
// Walks every screen on a phone: empty tabs, two lessons (every exercise kind, one wrong answer each),
// results, filled tabs, word review, mistake review, the exam list, an exam's intro, questions and report.
const steps = JSON.parse(readFileSync('/tmp/e2e/steps.json', 'utf8'));
const [vw, vh] = (process.argv[2] ?? '390x844').split('x').map(Number);
const out = `${process.env.OUT ?? '/tmp/e2e/tour'}/${vw}x${vh}/`;
mkdirSync(out, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: Number(process.env.DPR ?? 1) });
const errs = [];
const offscreen = [];
p.on('pageerror', (e) => errs.push('pageerror ' + e.message));
p.on('console', (m) => { if (m.type() === 'error') errs.push('console ' + m.text()); });
// THEME=classic walks the kids' look; without it the tour sees the default look a new learner gets.
await p.addInitScript((theme) => { if (!sessionStorage.getItem('seeded')) { localStorage.clear(); if (theme) localStorage.setItem('hanyu.theme', theme); sessionStorage.setItem('seeded', '1'); } }, process.env.THEME ?? '');
await p.goto('http://localhost:8088/');
await sleep(1800);
// A fresh start opens the first-run flow: pick the HSK goal and go straight to Learn.
// A fresh start opens with the swipeable intro; skip it to reach the goal question.
await p.evaluate(() => [...document.querySelectorAll('[role=button]')].find((e) => e.innerText.trim() === 'Start learning')?.click());
await sleep(300);
await p.evaluate(() => document.querySelector('[role=checkbox][aria-label="Pass HSK exams"]')?.click());
await sleep(200);
// Goals, then the level step ("I'm new to Chinese" starts at HSK 1 at once), then the line map.
for (const label of ['Continue', "I'm new to Chinese", 'Start at HSK 1', 'Start learning']) {
  await p.evaluate((label) => [...document.querySelectorAll('[role=button],[role=radio]')].find((e) => e.innerText.trim() === label || e.innerText.trim().startsWith(label + '\n'))?.click(), label);
  await sleep(400);
}
let n = 0;
const shot = async (name) => { await p.screenshot({ path: `${out}${String(n++).padStart(2, '0')}-${name}.png` }); };
const click = async (txt, last = false) => {
  const ok = await p.evaluate(([txt, last]) => {
    const els = [...document.querySelectorAll('[role=button],[role=tab],[role=radio]')].filter((e) => (e.innerText.trim() === txt || e.getAttribute('aria-label') === txt) && e.getAttribute('aria-disabled') !== 'true');
    const el = last ? els[els.length - 1] : els[0]; if (!el) return false; el.click(); return true;
  }, [txt, last]);
  await sleep(160);
  if (!ok) throw new Error('missing: ' + JSON.stringify(txt));
};
const ctaCheck = async (where) => {
  const bad = await p.evaluate(() => [...document.querySelectorAll('[role=button]')]
    .filter((e) => ['Check', 'Continue', 'Got it', 'Hand in', 'Next part'].includes(e.getAttribute('aria-label')))
    .filter((e) => e.getBoundingClientRect().bottom > window.innerHeight + 1).map((e) => e.getAttribute('aria-label')));
  if (bad.length) offscreen.push(where + ':' + bad.join(','));
};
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
const wrongPick = async (right) => p.evaluate((right) => {
  const opts = [...document.querySelectorAll('[role=button],[role=radio]')].filter((e) => e.innerText.trim() && !e.innerText.trim().split('\n').includes(right) && e.innerText.trim() !== right && !['Check', 'Skip'].includes(e.getAttribute('aria-label')) && e.getBoundingClientRect().top > 120);
  const el = opts.find((e) => e.innerText.trim().length < 30); el?.click(); return el?.innerText.trim();
}, right);

// Empty states first.
await shot('home-new');
for (const tab of ['Review', 'Words', 'Mistake book', 'Exams', 'Me']) { await click(tab).catch(() => {}); await sleep(500); await shot(`tab-${tab.replace(' ', '')}-empty`); }
await click('Learn');

const seen = new Set();
const play = async (li) => {
  const lesson = steps[li];
  await click(lesson.title); await sleep(500); await shot(`l${li}-popover`).catch(() => {});
  await click('Start').catch(() => {});
  const queue = [...lesson.steps];
  for (let si = 0; si < queue.length; si++) {
    const s = queue[si];
    await sleep(420); await ctaCheck(`l${li}s${si}`);
    const first = !seen.has(s.ex); seen.add(s.ex);
    if (first) await shot(`ex-${s.ex}`);
    if (s.kind === 'next') { try { await click('Continue'); } catch { await click('Got it'); } continue; }
    if (s.kind === 'skipSpeak') { await click("Can't speak now"); continue; }
    if (s.kind === 'pick') {
      if (first && ['choose_meaning', 'respond'].includes(s.ex)) { await wrongPick(s.label); await sleep(200); await shot(`ex-${s.ex}-selected-wrong`); await click('Check'); await sleep(450); await shot(`ex-${s.ex}-feedback-wrong`); await click('Continue'); queue.push(s); continue; }
      await click(s.label); if (first) await shot(`ex-${s.ex}-selected`); await click('Check');
    }
    if (s.kind === 'build') { for (const t of s.tiles) await click(t, true); if (first) await shot(`ex-${s.ex}-filled`); await click('Check'); }
    if (s.kind === 'write') { await sleep(300); await traceChar(s.medians); }
    if (s.kind === 'match') { const [h, g] = s.pairs[0]; await click(h); if (first) await shot('ex-match-picked'); await click(g); for (const [h2, g2] of s.pairs.slice(1)) { await click(h2); await click(g2); } }
    await sleep(450); await ctaCheck(`l${li}s${si}-fb`);
    if (first) await shot(`ex-${s.ex}-feedback`);
    await click('Continue');
  }
  await sleep(900); await shot(`l${li}-results-early`); await sleep(2000); await shot(`l${li}-results`);
  await click('Continue'); await sleep(900);
  for (let i = 0; i < 5 && !(await p.evaluate(() => !!document.querySelector('[role=tab]'))); i++) { await shot(`l${li}-celebrate${i}`); await click('Continue'); await sleep(900); }
};
await play(0);
await shot('home-after-1');
await play(1);
await play(2);
await shot('home-after-3');
await p.evaluate(() => document.querySelector('[role=tab]') && window.scrollTo(0, 0));

await click('Review'); await click('Words'); await sleep(600); await shot('tab-words');
await click('Review'); await click('Mistake book'); await sleep(600); await shot('tab-mistakes');
const practise = await p.evaluate(() => { const el = [...document.querySelectorAll('[role=button]')].find((e) => /practi|review/i.test(e.innerText)); el?.click(); return el?.innerText; });
await sleep(800); if (practise) { await shot('mistake-review'); await p.evaluate(() => document.querySelector('[aria-label="Close"],[aria-label="Quit"],[aria-label="Leave"]')?.click()); await sleep(600); await shot('mistake-review-quit'); }
await p.goto('http://localhost:8088/'); await sleep(1500);
await click('Exams'); await sleep(600); await shot('tab-exams');
await p.evaluate(() => [...document.querySelectorAll('[role=button]')].find((e) => /^Start/.test(e.getAttribute('aria-label') ?? ''))?.click());
await sleep(800); await shot('exam-intro');
await click('Start the exam'); await sleep(1500); await shot('exam-listening');
await p.evaluate(() => [...document.querySelectorAll('[role=button]')].find((e) => /Next question|Skip/.test(e.innerText))?.click());
for (let i = 0; i < 40; i++) {
  const t = await p.evaluate(() => document.body.innerText);
  if (/Next part|Finish section|Hand in/.test(t)) break;
  await p.evaluate(() => { const opts = [...document.querySelectorAll('[role=radio],[role=button]')].filter((e) => /^[A-F]\b/.test(e.innerText.trim())); opts[0]?.click(); const nx = [...document.querySelectorAll('[role=button]')].find((e) => /Next question/.test(e.innerText)); nx?.click(); });
  await sleep(300);
}
await sleep(400); await shot('exam-section-answer');
for (let i = 0; i < 30; i++) {
  const t = await p.evaluate(() => document.body.innerText);
  if (/Score report/.test(t)) break;
  if (i === 6) await shot('exam-reading');
  await p.evaluate(() => { const opts = [...document.querySelectorAll('[role=radio],[role=button]')].filter((e) => /^[A-F]\b/.test(e.innerText.trim())); opts[0]?.click(); });
  for (const l of ['Next part', 'Finish section', 'Hand in']) await click(l).catch(() => {});
  await sleep(400);
}
await sleep(500); await shot('exam-report');
await p.mouse.wheel(0, 1200); await sleep(400); await shot('exam-report-scrolled');
await click('Done').catch(() => {}); await sleep(600);
await click('Me').catch(() => {}); await sleep(600); await shot('tab-me');
console.log(`${vw}x${vh}`, 'offscreen CTA:', offscreen.join(' ') || 'none');
console.log(errs.join('\n') || 'no errors');
await b.close();
