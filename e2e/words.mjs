import { createRequire } from 'node:module'; const { chromium } = createRequire(process.env.PW_ROOT ?? '/usr/lib/node_modules/')('playwright');
import { readFileSync } from 'node:fs';
// Usage: serve dist on :8088; npx tsx e2e/words-progress.ts > /tmp/progress.json; OUT=dir node e2e/words.mjs 390x844 /tmp/progress.json
const [vw, vh] = (process.argv[2] ?? '390x844').split('x').map(Number);
const progress = readFileSync(process.argv[3], 'utf8');
const out = process.env.OUT ?? '/tmp/e2e/words/';
const themes = (process.env.THEMES ?? 'standard,classic').split(',');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch();
for (const theme of themes) {
  const p = await b.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: Number(process.env.DPR ?? 1) });
  const errs = [];
  p.on('pageerror', (e) => errs.push('pageerror ' + e.message));
  await p.addInitScript(([v, t]) => { localStorage.setItem('hanyu.progress.v1', v); localStorage.setItem('hanyu.theme', t); }, [progress, theme]);
  await p.goto('http://localhost:8088/');
  await sleep(1800);
  const click = async (txt) => {
    const ok = await p.evaluate((txt) => { const el = [...document.querySelectorAll('[role=button],[role=tab],[role=radio],[role=searchbox],input')].find((e) => e.innerText?.trim() === txt || e.getAttribute('aria-label') === txt); if (!el) return false; el.click(); return true; }, txt);
    await sleep(500); if (!ok) throw new Error(theme + ' missing: ' + txt);
  };
  const tag = `${theme}-${vw}x${vh}`;
  await click('Review'); await click('Words'); await p.screenshot({ path: `${out}${tag}-1.png` });
  for (const step of (process.env.STEPS ?? '').split(';').filter(Boolean)) {
    const [kind, arg, name] = step.split('|');
    if (kind === 'click') await click(arg);
    if (kind === 'type') { await p.locator('input').first().fill(arg); await sleep(500); }
    if (kind === 'scroll') { await p.mouse.move(vw / 2, vh / 2); await p.mouse.wheel(0, Number(arg)); await sleep(500); }
    if (name) await p.screenshot({ path: `${out}${tag}-${name}.png` });
  }
  console.log(tag, errs.length ? errs : 'ok');
  await p.close();
}
await b.close();
