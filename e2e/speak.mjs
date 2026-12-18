import puppeteer from 'puppeteer-core';
import { readFileSync } from 'node:fs';
const lessons = JSON.parse(readFileSync('steps.json', 'utf8'));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage();
const [vw, vh] = (process.argv[2] ?? '390x844').split('x').map(Number);
const tag = `${vw}x${vh}`;
await p.setViewport({ width: vw, height: vh });
const offscreen = [];
const ctaCheck = async (where) => {
  const bad = await p.evaluate(() => {
    const els = [...document.querySelectorAll('[role=button],[role=tab]')].filter(e => ['Check','Continue','Got it'].includes(e.getAttribute('aria-label')));
    return els.filter(e => e.getBoundingClientRect().bottom > window.innerHeight + 1).map(e => e.getAttribute('aria-label'));
  });
  if (bad.length) offscreen.push(where + ':' + bad.join(','));
};
const errs = [];
p.on('pageerror', e => errs.push('pageerror ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('console ' + m.text()); });

const mode = process.argv[3] ?? 'browser';
await p.evaluateOnNewDocument((mode) => {
  const say = mode === 'wrong' ? '谢谢' : null;
  if (mode === 'host') {
    let fin, part, st;
    const d = { onPartial: f => { part = f; }, onFinal: f => { fin = f; }, onState: f => { st = f; },
      start: async (o) => { window.__lang = o.language; st({ state: 'listening' }); setTimeout(() => part({ text: window.__target.slice(0, 1) }), 400); setTimeout(() => fin({ text: ' ' + window.__target }), 1200); },
      stop: async () => { st({ state: 'idle', reason: 'stopped' }); } };
    window.claude = { use: async (n) => (n === 'dictation' ? d : null) };
    window.webkitSpeechRecognition = class { start() { setTimeout(() => this.onerror({ error: 'not-allowed' }), 50); } stop() {} };
    return;
  }
  window.SpeechRecognition = window.webkitSpeechRecognition = class {
    start() {
      setTimeout(() => this.onresult({ results: [{ isFinal: false, 0: { transcript: (say ?? window.__target).slice(0, 1) } }] }), 400);
      setTimeout(() => { this.onresult({ results: [{ isFinal: true, 0: { transcript: say ?? window.__target } }] }); this.onend(); }, 1200);
    }
    stop() {}
  };
}, mode);
if (process.argv[4]) await p.setUserAgent(process.argv[4]);
await p.goto('file:///home/claude/hanyu-preview.html');

await new Promise(r => setTimeout(r, 1200));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const click = async (txt, last = false) => {
  const ok = await p.evaluate((txt, last) => {
    const els = [...document.querySelectorAll('[role=button],[role=tab]')].filter(e => (e.innerText.trim() === txt || e.getAttribute('aria-label') === txt) && e.getAttribute('aria-disabled') !== 'true');
    const el = last ? els[els.length - 1] : els[0]; if (!el) return false; el.click(); return true;
  }, txt, last);
  await sleep(120);
  if (!ok) throw new Error('missing: ' + JSON.stringify(txt));
};
await sleep(800); await p.screenshot({ path: 'path-before.png' });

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
const cont = async () => { try { await click('Continue'); } catch { await click('Got it'); } };
for (const [li, lesson] of lessons.entries()) {
  await click(lesson.title);
  for (const [si, s] of lesson.steps.entries()) {
    await sleep(380); await ctaCheck(`l${li}s${si}`);
    if ([0, 5, 7, 8].includes(li)) await p.screenshot({ path: `${tag}-l${li}-s${si}.png` });
    if (s.kind === 'next') { await cont(); continue; }
    if (s.kind === 'pick') { await click(s.label); await click('Check'); }
    if (s.kind === 'build') { for (const t of s.tiles) await click(t, true); await click('Check'); }
    if (s.kind === 'skipSpeak') {
      await p.evaluate((t) => { window.__target = t; }, s.target);
      const tries = mode === 'wrong' ? 3 : 1;
      if (process.argv[4]) { await p.screenshot({ path: 'speak-inapp.png' }); await b.close(); process.exit(0); }
      for (let i = 0; i < tries; i++) { await click('Tap to speak'); await sleep(700); await p.screenshot({ path: `speak-${mode}-listening.png` }); await sleep(900); await p.screenshot({ path: `speak-${mode}-result${i}.png` }); }
      console.log(mode, 'lang', await p.evaluate(() => window.__lang), (await p.evaluate(() => document.body.innerText)).replace(/\n/g, ' | ').slice(0, 400));
      await b.close(); process.exit(0);
    }
    if (s.kind === 'write') { await sleep(300); await traceChar(s.medians); }
    if (s.kind === 'match') { for (const [h, g] of s.pairs) { await click(h); await click(g); } }
    const txt = await p.evaluate(() => document.body.innerText);
    if (!['Great job!','Nice!','Excellent!'].some(w => txt.includes(w))) { await p.screenshot({ path: `fail-${li}.png` }); throw new Error('not correct at ' + JSON.stringify(s)); }
    await sleep(300); await ctaCheck(`l${li}s${si}-fb`);
    await click('Continue');
  }
  await sleep(900); await p.screenshot({ path: `${tag}-done-${li}.png` });
  await click('Continue');
}
await p.screenshot({ path: 'path-after.png' });
await click('Review'); await click('Words'); await sleep(500); await p.screenshot({ path: `${tag}-words.png` }); await click('Learn');
// The language switch lives in Me's App language row (Hui 12-18, L1).
await click('Me'); await click('ID'); await click('Belajar');
await p.screenshot({ path: 'path-id.png' });
console.log(tag, 'all lessons passed; offscreen CTA:', offscreen.length ? offscreen.join(' ') : 'none');
console.log(errs.join('\n') || 'no errors');
await b.close();
