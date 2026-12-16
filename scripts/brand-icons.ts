/**
 * brand-icons draws every icon file from the brand mark in src/brand/mark.ts, so the files never
 * drift from the mark the app draws. Run it after changing the mark:
 *
 *   npx tsx scripts/brand-icons.ts
 *
 * It writes the SVGs itself and turns them into PNGs with Playwright's Chromium (not a project
 * dependency; it is resolved from the global install).
 */
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { BRAND_COLORS, ICON_RADIUS, iconTransform, markParts } from '../src/brand/mark';

/** IconShape is how the icon's background is cut: a rounded square, a full square, or none. */
type IconShape = 'rounded' | 'square' | 'none';

/** IconSpec describes one file: its pixel size, shape, how much the mark shrinks, and its ink. */
type IconSpec = { file: string; size: number; shape: IconShape; inset?: number; mono?: boolean };

const svg = (s: IconSpec): string => {
  const at = iconTransform(s.size);
  const inset = s.inset ?? 1;
  // A maskable web icon may be cropped to a circle, so its mark shrinks around the centre.
  const shrink = `translate(${50 - 50 * inset} ${50 - 50 * inset}) scale(${inset})`;
  // With no background to fill the station box, a mask keeps the branch lines out of it instead.
  const hollow = s.shape === 'none';
  const box = markParts(true).find((p) => p.kind === 'station');
  const hole =
    hollow && box?.kind === 'station'
      ? `<mask id="h" maskUnits="userSpaceOnUse" x="-50" y="-50" width="200" height="200"><rect x="-50" y="-50" width="200" height="200" fill="#fff"/><rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" rx="${box.r}" fill="#000"/></mask>`
      : '';
  const lines = markParts(true)
    .map((p) =>
      p.kind === 'line'
        ? `<path ${hollow && p.color > 0 ? 'mask="url(#h)" ' : ''}d="${p.d}" fill="none" stroke="${s.mono ? '#fff' : BRAND_COLORS.lines[p.color]}" stroke-width="${p.width}" stroke-linecap="round" stroke-linejoin="round"/>`
        : `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="${p.r}" fill="${hollow ? 'none' : BRAND_COLORS.night}" stroke="${BRAND_COLORS.station}" stroke-width="${p.width}"/>`,
    )
    .join('');
  const bg =
    s.shape === 'none' ? '' : `<rect width="100" height="100" ${s.shape === 'rounded' ? `rx="${ICON_RADIUS}"` : ''} fill="${BRAND_COLORS.night}"/>`;
  const clip = s.shape === 'none' ? '' : `<clipPath id="c"><rect width="100" height="100" ${s.shape === 'rounded' ? `rx="${ICON_RADIUS}"` : ''}/></clipPath>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${s.size}" height="${s.size}"><defs>${clip}${hole}<clipPath id="m"><rect width="100" height="100"/></clipPath></defs>${bg}<g clip-path="url(#${clip ? 'c' : 'm'})"><g transform="${shrink}"><g transform="translate(${at.x} ${at.y}) scale(${at.scale})">${lines}</g></g></g></svg>`;
};

// The station stays centred. Only scale the existing mark, including its bleed.
const margin = 0.95;

const SPECS: readonly IconSpec[] = [
  // iOS and the stores round the corners themselves, so the main icon is a full square.
  { file: 'assets/icon.png', size: 1024, shape: 'square', inset: margin },
  { file: 'assets/favicon.png', size: 48, shape: 'rounded' },
  // Android masks the adaptive icon to its own shape; the station sits inside the safe middle two thirds.
  { file: 'assets/android-icon-foreground.png', size: 512, shape: 'square', inset: margin },
  { file: 'assets/android-icon-monochrome.png', size: 432, shape: 'none', mono: true, inset: margin },
  { file: 'public/apple-touch-icon.png', size: 180, shape: 'square', inset: margin },
  { file: 'public/icon-192.png', size: 192, shape: 'rounded', inset: margin },
  { file: 'public/icon-512.png', size: 512, shape: 'rounded', inset: margin },
  { file: 'public/icon-maskable-512.png', size: 512, shape: 'square', inset: 0.8 },
];

mkdirSync('assets/brand', { recursive: true });
writeFileSync('public/favicon.svg', svg({ file: '', size: 32, shape: 'rounded' }));
writeFileSync('assets/brand/icon.svg', svg({ file: '', size: 1024, shape: 'rounded' }));
/** render turns each spec into a PNG in a headless browser. */
async function render() {
  const require = createRequire(`${process.execPath.replace(/bin\/node$/, 'lib/node_modules/')}`);
  const { chromium } = require('playwright') as typeof import('playwright');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  const page = await browser.newPage();
  const shoot = async (file: string, markup: string, size: number, opaque: boolean) => {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(`<html><body style="margin:0;background:transparent">${markup}</body></html>`);
    await page.locator('svg').screenshot({ path: file, omitBackground: !opaque });
  };
  for (const s of SPECS) await shoot(s.file, svg(s), s.size, s.shape === 'square');
  await shoot(
    'assets/android-icon-background.png',
    `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect width="512" height="512" fill="${BRAND_COLORS.night}"/></svg>`,
    512,
    true,
  );
  // Use the same system typography and layout as the HTML loading screen at 2×.
  const splash = await browser.newPage({ viewport: { width: 240, height: 152 }, deviceScaleFactor: 2 });
  await splash.setContent(`
    <body style="margin:0;display:flex;flex-direction:column;align-items:center;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
      ${svg({ file: '', size: 96, shape: 'rounded', inset: margin })}
      <span style="margin-top:14px;font-size:16px;line-height:22px;font-weight:700;letter-spacing:-0.2px;color:#22212A">Mandarin Lines</span>
      <span style="margin-top:4px;font-size:11px;line-height:16px;white-space:nowrap;color:#6C6875">Your path, your way. · Jalurmu, pilihanmu.</span>
    </body>`);
  await splash.screenshot({ path: 'assets/splash-icon.png', omitBackground: true });
  await browser.close();
  console.log(`wrote ${SPECS.length + 2} PNGs and 2 SVGs`);
}

void render();
