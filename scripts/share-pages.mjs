// Writes the static pages behind shared links (public/s/<kind>/index.html) and their
// link-preview pictures (public/og/<kind>.png). Chat apps read the preview tags from
// these pages; people are sent straight on to the app with the invite in the address.
// Run: node scripts/share-pages.mjs [font-css ...]   (font CSS files for Noto Sans/Serif SC, optional)
import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { createRequire } from 'node:module';

const { chromium } = createRequire(process.env.PW_ROOT ?? '/usr/lib/node_modules/')('playwright');

const SITE = 'https://hanyu-path.pages.dev';
const DESCRIPTION = 'Daily life, work and HSK. Free, no sign-up. · Hidup, kerja, dan HSK. Gratis, tanpa daftar.';

/** KINDS lists each shared moment: its preview title and the words on its picture. */
const KINDS = [
  { kind: 'unit', title: 'I can say this in Chinese now · Aku bisa bilang ini dalam Mandarin', tag: 'Unit complete · Unit selesai' },
  { kind: 'hsk', title: 'I finished an HSK level · Aku menuntaskan satu level HSK', tag: 'HSK level complete · Level HSK tuntas' },
  { kind: 'streak', title: 'Studying Chinese every day · Belajar Mandarin setiap hari', tag: 'Daily streak · Belajar tiap hari' },
  { kind: 'invite', title: 'Learn Chinese with me · Belajar Mandarin bareng aku', tag: 'Free · no sign-up · Gratis · tanpa daftar' },
];

const tags = (title, image, url) => `<meta property="og:type" content="website" />
    <meta property="og:site_name" content="Mandarin Lines" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${DESCRIPTION}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:url" content="${url}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="description" content="${DESCRIPTION}" />`;

const shell = ({ kind, title }) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
    ${tags(title, `${SITE}/og/${kind}.png`, `${SITE}/s/${kind}/`)}
    <meta name="robots" content="noindex" />
    <script>
      location.replace('/?s=${kind}' + (location.search ? '&' + location.search.slice(1) : ''));
    </script>
  </head>
  <body style="background:#FBFAF7"></body>
</html>
`;

const picture = ({ tag }, fontCss) => `<!doctype html><html><head><meta charset="utf-8">
${fontCss.map((f) => `<link rel="stylesheet" href="file://${resolve(f)}">`).join('\n')}
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#FBFAF7;font-family:'Noto Sans SC Variable','Noto Sans SC',system-ui,sans-serif;color:#22212A;position:relative;overflow:hidden}
.serif{font-family:'Noto Serif SC Variable','Noto Serif SC',serif}
.mark{display:flex;align-items:center;gap:16px;font-weight:700;font-size:30px;position:absolute;left:72px;top:64px}
.mark i{width:36px;height:36px;border-radius:10px;background:conic-gradient(from -90deg,#E5483B 0 25%,#14A08A 0 50%,#3D5A99 0 75%,#8A5CD6 0)}
h1{position:absolute;left:72px;top:170px;font-size:88px;font-weight:700;line-height:1.2;letter-spacing:2px}
.sub{position:absolute;left:76px;top:390px;font-size:30px;color:#6C6875}
.tag{position:absolute;left:72px;bottom:64px;font-size:24px;font-weight:700;color:#6C6875;letter-spacing:.5px}
svg{position:absolute;right:0;top:0}
</style></head><body>
<svg width="640" height="630" viewBox="0 0 640 630" fill="none" stroke-width="12" stroke-linecap="round">
<path d="M-20 600 C 160 590, 250 470, 330 380 S 470 140, 660 110" stroke="#E5483B"/>
<path d="M330 380 C 420 368, 520 372, 660 340" stroke="#14A08A"/>
<path d="M250 470 C 360 486, 500 496, 660 488" stroke="#3D5A99"/>
<path d="M150 560 C 320 590, 480 600, 660 606" stroke="#8A5CD6" stroke-dasharray="2 26"/>
<g fill="#fff" stroke="#E5483B" stroke-width="9"><circle cx="330" cy="380" r="16"/><circle cx="250" cy="470" r="16"/><circle cx="150" cy="560" r="16"/></g>
</svg>
<div class="mark"><i></i>Mandarin Lines</div>
<h1 class="serif">你的路，<br>你来走。</h1>
<div class="sub serif">Your path, your way. · Jalurmu, pilihanmu.</div>
<div class="tag">${tag}</div>
</body></html>`;

const fontCss = process.argv.slice(2);
mkdirSync('public/og', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const k of KINDS) {
  mkdirSync(`public/s/${k.kind}`, { recursive: true });
  writeFileSync(`public/s/${k.kind}/index.html`, shell(k));
  const file = resolve(tmpdir(), `og-${k.kind}.html`);
  writeFileSync(file, picture(k, fontCss));
  await page.goto(`file://${file}`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/og/${k.kind}.png` });
}
await browser.close();
console.log('wrote public/s/*/index.html and public/og/*.png');
