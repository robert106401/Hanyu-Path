// Inlines the Expo web export into one self-contained HTML file for hosted previews.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const dist = args[0] ?? 'dist';
const out = args[1] ?? join(dist, 'single.html');
let html = readFileSync(join(dist, 'index.html'), 'utf8');

const src = html.match(/<script src="([^"]+)" defer><\/script>/)?.[1];
if (!src) throw new Error('bundle script tag not found');
const js = readFileSync(join(dist, src), 'utf8').replace(/<\/script/gi, '<\\/script');

// --offline inlines the Latin font and drops every external request, so the file
// opens anywhere (including mainland China) straight from disk or a chat app.
const offline = process.argv.includes('--offline');
const fontFace = (subset, range, weight) => {
  const file = `node_modules/@fontsource/nunito/files/nunito-${subset}-${weight}-normal.woff2`;
  const data = readFileSync(file).toString('base64');
  return `@font-face{font-family:Nunito;font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${data}) format('woff2');unicode-range:${range}}`;
};
const LATIN = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212';
const LATIN_EXT = 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0';
const inlineFonts = () =>
  `<style>${[700, 800, 900].flatMap((w) => [fontFace('latin', LATIN, w), fontFace('latin-ext', LATIN_EXT, w)]).join('')}</style>`;
const onlineFonts = [
  '<link rel="preconnect" href="https://fonts.googleapis.com">',
  '<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&family=Noto+Sans+SC:wght@400;600;700;800;900&display=swap" rel="stylesheet">',
].join('\n');

const head = [
  '<meta name="claude:search" content="A playful Chinese lesson app prototype for HSK 1, unit 1: greetings and introducing yourself. Learners follow a winding lesson path, meet new words with audio and pinyin, and answer listening, tone, sentence-building, matching and reply exercises, with hearts, XP and a streak. Interface in English or Indonesian. Similar to Duolingo-style language courses.">',
  offline ? inlineFonts() : onlineFonts,
  '<style>body{background:#FFF9F2;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}</style>',
].join('\n');

html = html
  .replace('<link rel="icon" href="/favicon.ico"/>', '')
  .replace('</title>', `</title>\n${head}`)
  .replace(/<script src="[^"]+" defer><\/script>/, () => `<script>${js}</script>`);

writeFileSync(out, html);
console.log(`wrote ${out} (${Math.round(html.length / 1024)} KB)`);
