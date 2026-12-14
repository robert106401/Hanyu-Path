import puppeteer from 'puppeteer-core';
import { readFileSync } from 'node:fs';
const lessons = JSON.parse(readFileSync('steps.json', 'utf8'));
const [vw, vh] = (process.argv[2] ?? '390x844').split('x').map(Number);
const tag = `m-${vw}x${vh}`;
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage();
await p.setViewport({ width: vw, height: vh });
const errs = [];
p.on('pageerror', e => errs.push('pageerror ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('console ' + m.text()); });
await p.goto('file:///home/claude/hanyu-preview.html');
const sleep = ms => new Promise(r => setTimeout(r, ms));
await sleep(1000);
const click = async (txt, last = false) => {
  const ok = await p.evaluate((txt, last) => {
    const els = [...document.querySelectorAll('[role=button],[role=tab]')].filter(e => (e.innerText.trim() === txt || e.getAttribute('aria-label') === txt) && e.getAttribute('aria-disabled') !== 'true');
    const el = last ? els[els.length - 1] : els[0]; if (!el) return false; el.click(); return true;
  }, txt, last);
  await sleep(150);
  if (!ok) throw new Error('missing: ' + JSON.stringify(txt));
};
const shot = async n => { await sleep(700); await p.screenshot({ path: `${tag}-${n}.png` }); };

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
const doStep = async s => {
  if (s.kind === 'next') { try { await click('Continue'); } catch { await click('Got it'); } return; }
  if (s.kind === 'pick') { await click(s.label); await click('Check'); }
  if (s.kind === 'build') { for (const t of s.tiles) await click(t, true); await click('Check'); }
  if (s.kind === 'skipSpeak') { await click("Can't speak now"); return; }
  if (s.kind === 'write') { await sleep(300); await traceChar(s.medians); }
  if (s.kind === 'match') { for (const [h, g] of s.pairs) { await click(h); await click(g); } }
  await sleep(200); await click('Continue');
};
const L = lessons[0];
await click(L.title);
for (const [i, s] of L.steps.entries()) {
  if (i === 2) { await click('teacher'); await click('Check'); await shot('wrong'); await click('Continue'); continue; }
  if (i === 4) { await click(s.label); await click('Check'); await shot('right'); await click('Continue'); continue; }
  await doStep(s);
}
await doStep(L.steps[2]); // requeued
await shot('results');
await p.evaluate(() => { const s=[...document.querySelectorAll('div')].find(d=>getComputedStyle(d).overflowY==='auto'||getComputedStyle(d).overflowY==='scroll'); if (s) s.scrollTop=9999; });
await shot('results-scrolled');
await click('Continue');
await shot('path');
await click('Review'); await click('Mistake book');
await shot('book');
await click('Practice mistakes');
await doStep(L.steps[2]);
await shot('review-results');
await click('Continue');
await shot('book-empty');
await click('Review'); await click('Words');
await shot('words');
await click('Learn');
await shot('learn');
console.log(tag, 'done', errs.join('\n') || 'no errors');
await b.close();
