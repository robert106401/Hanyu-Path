import type { Locale } from '../content/types';
import { SHARE_URL } from '../share.shared';
import { CARD_SIZE, CardFormat, ShareKind, zh, ZH, type CardStat, type ShareCard } from './card';
import { st } from './strings';

/** The card is laid out on a 300-unit-wide grid and scaled up to the image size, so both formats share one set of numbers. */
const GRID = 300;
const PAD = 22;
const INNER = GRID - PAD * 2;

const SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans SC", "PingFang SC", sans-serif';
const SERIF = '"Noto Serif SC", "Noto Serif CJK SC", "Source Han Serif SC", "Songti SC", STSong, serif';

/** LINE_COLORS are the four line-map colours, used for the brand mark. */
const LINE_COLORS = ['#E5483B', '#14A08A', '#3D5A99', '#8A5CD6'] as const;

/** Palette is one card kind's colours; each kind has its own mood but shares the layout. */
type Palette = { bg: string; ink: string; muted: string; accent: string; accentInk: string; chip: string; tile: string; track: string };

const PALETTES: Record<ShareCard['kind'], Palette> = {
  unit: { bg: '#FBFAF7', ink: '#22212A', muted: '#6C6875', accent: '#E5483B', accentInk: '#B5322A', chip: '#FCE7E4', tile: '#F2EFE8', track: '#E8E4DC' },
  hsk: { bg: '#1D2130', ink: '#FFFFFF', muted: 'rgba(255,255,255,0.72)', accent: '#E8C478', accentInk: '#E8C478', chip: 'transparent', tile: 'rgba(255,255,255,0.07)', track: 'rgba(255,255,255,0.2)' },
  streak: { bg: '#FFF8EE', ink: '#22212A', muted: '#6C6875', accent: '#E58A1F', accentInk: '#9A5B0A', chip: '#FDE9CF', tile: '#F6EBDC', track: '#F5D9AE' },
};

/** Pen wraps a canvas context with the few drawing moves a card needs, all in grid units. */
class Pen {
  constructor(
    readonly ctx: CanvasRenderingContext2D,
    readonly height: number,
    readonly ink: Palette,
  ) {}

  font(size: number, weight: number, family = SANS, spacing = 0) {
    this.ctx.font = `${weight} ${size}px ${family}`;
    if ('letterSpacing' in this.ctx) this.ctx.letterSpacing = `${spacing}px`;
  }

  text(value: string, x: number, y: number, o: { size: number; weight?: number; color?: string; family?: string; align?: CanvasTextAlign; spacing?: number }) {
    this.font(o.size, o.weight ?? 400, o.family, o.spacing);
    this.ctx.fillStyle = o.color ?? this.ink.ink;
    this.ctx.textAlign = o.align ?? 'left';
    this.ctx.fillText(value, x, y);
  }

  width(value: string, size: number, weight: number, family = SANS, spacing = 0): number {
    this.font(size, weight, family, spacing);
    return this.ctx.measureText(value).width;
  }

  /** wrap breaks text into lines that fit a width: at spaces for Latin text, between any characters for Chinese. */
  wrap(value: string, max: number, size: number, weight: number, family = SANS): string[] {
    const cjk = /[㐀-鿿]/.test(value);
    const parts = cjk ? [...value] : value.split(' ');
    const glue = cjk ? '' : ' ';
    const lines: string[] = [];
    let line = '';
    for (const part of parts) {
      const tryLine = line ? `${line}${glue}${part}` : part;
      if (line && this.width(tryLine, size, weight, family) > max) {
        lines.push(line);
        line = part;
        continue;
      }
      line = tryLine;
    }
    return line ? [...lines, line] : lines;
  }

  box(x: number, y: number, w: number, h: number, r: number, fill: string, stroke?: string) {
    this.ctx.beginPath();
    this.ctx.roundRect(x, y, w, h, r);
    this.ctx.fillStyle = fill;
    this.ctx.fill();
    if (!stroke) return;
    this.ctx.strokeStyle = stroke;
    this.ctx.lineWidth = 1;
    this.ctx.stroke();
  }

  dot(x: number, y: number, r: number, fill: string, stroke?: string, width = 2.5) {
    this.ctx.beginPath();
    this.ctx.arc(x, y, r, 0, Math.PI * 2);
    this.ctx.fillStyle = fill;
    this.ctx.fill();
    if (!stroke) return;
    this.ctx.strokeStyle = stroke;
    this.ctx.lineWidth = width;
    this.ctx.stroke();
  }

  rule(x1: number, y: number, x2: number, color: string, width: number) {
    this.ctx.beginPath();
    this.ctx.moveTo(x1, y);
    this.ctx.lineTo(x2, y);
    this.ctx.strokeStyle = color;
    this.ctx.lineWidth = width;
    this.ctx.lineCap = 'round';
    this.ctx.stroke();
  }
}

/** header draws the brand mark at the top left and the moment's chip at the top right. */
function header(pen: Pen, chip: string, outlined: boolean) {
  const { ctx } = pen;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(PAD, 22, 16, 16, 5);
  ctx.clip();
  // Clockwise from the top left, as the four lines appear on the map.
  const corners = [[0, 0], [8, 0], [8, 8], [0, 8]] as const;
  LINE_COLORS.forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.fillRect(PAD + corners[i][0], 22 + corners[i][1], 8, 8);
  });
  ctx.restore();
  pen.text(st('en', 'brand'), PAD + 23, 35, { size: 13, weight: 700 });
  const label = chip.toUpperCase();
  const w = pen.width(label, 10.5, 700, SANS, 0.4) + 18;
  pen.box(GRID - PAD - w, 20, w, 20, 10, outlined ? 'transparent' : pen.ink.chip, outlined ? pen.ink.accent : undefined);
  pen.text(label, GRID - PAD - w / 2, 34, { size: 10.5, weight: 700, color: pen.ink.accentInk, align: 'center', spacing: 0.4 });
}

/** byline puts the learner's nickname under the header when they chose to add it. */
function byline(pen: Pen, locale: Locale, name: string) {
  if (!name) return;
  pen.text(st(locale, 'byName', { name }), PAD, 60, { size: 11, weight: 600, color: pen.ink.muted });
}

/** footer draws the slogan in Chinese and the learner's language at the bottom left, and the site at the right. */
function footer(pen: Pen, locale: Locale, hint: string) {
  const y = pen.height - 20;
  pen.text(zh(ZH.slogan), PAD, y - 16, { size: 13, weight: 700, family: SERIF });
  pen.text(st(locale, 'slogan'), PAD, y, { size: 10.5, color: pen.ink.muted, family: SERIF });
  pen.text(new URL(SHARE_URL).host, GRID - PAD, y - 16, { size: 10, weight: 700, align: 'right' });
  pen.text(hint, GRID - PAD, y - 2, { size: 9, color: pen.ink.muted, align: 'right' });
}

/** stats draws up to three small number tiles in a row. */
function stats(pen: Pen, locale: Locale, items: readonly CardStat[], y: number, gold: boolean) {
  const gap = 8;
  const w = (INNER - gap * (items.length - 1)) / items.length;
  items.forEach((s, i) => {
    const x = PAD + i * (w + gap);
    pen.box(x, y, w, 48, 12, pen.ink.tile);
    pen.text(s.value.toLocaleString(locale === 'id' ? 'id-ID' : 'en-US'), x + w / 2, y + 24, { size: 19, weight: 800, align: 'center', color: gold ? pen.ink.accent : pen.ink.ink });
    pen.text(st(locale, s.label), x + w / 2, y + 39, { size: 9.5, weight: 600, align: 'center', color: pen.ink.muted });
  });
}

/** fitZh draws a Chinese sentence as large as fits the card width, wrapping to two lines only when it must; returns the baseline it ended on. */
function fitZh(pen: Pen, value: string, top: number, start: number, color?: string): number {
  let size = start;
  while (size > 28 && pen.width(value, size, 700, SERIF, 1) > INNER) size -= 2;
  const lines = pen.width(value, size, 700, SERIF, 1) > INNER ? pen.wrap(value, INNER, size, 700, SERIF) : [value];
  lines.forEach((line, i) => pen.text(line, PAD, top + size + i * size * 1.25, { size, weight: 700, family: SERIF, spacing: 1, color }));
  return top + size + (lines.length - 1) * size * 1.25;
}

/** gloss draws a translation under a sentence, at most two lines; returns the last baseline. */
function gloss(pen: Pen, value: string, top: number, color?: string): number {
  const lines = pen.wrap(value, INNER, 13.5, 400).slice(0, 2);
  lines.forEach((line, i) => pen.text(line, PAD, top + i * 20, { size: 13.5, color: color ?? pen.ink.ink }));
  return top + (lines.length - 1) * 20;
}

/** strip draws a unit's place on its level as stations on a line: done, here, still to come. */
function strip(pen: Pen, locale: Locale, number: number, of: number, level: number, y: number) {
  const step = (INNER - 12) / Math.max(of - 1, 1);
  const x = (i: number) => PAD + 6 + i * step;
  const r = Math.min(5, step / 2.6);
  pen.rule(x(0), y, x(of - 1), pen.ink.track, 5);
  pen.rule(x(0), y, x(number - 1), pen.ink.accent, 5);
  for (let i = 0; i < of; i++) {
    if (i < number - 1) pen.dot(x(i), y, r, pen.ink.accent);
    if (i > number - 1) pen.dot(x(i), y, r * 0.8, '#FFFFFF', '#D9D4CA', 2);
  }
  pen.dot(x(number - 1), y, 13, 'rgba(229,72,59,0.15)');
  pen.dot(x(number - 1), y, 8, '#FFFFFF', pen.ink.accent, 4);
  const here = st(locale, 'unitOf', { n: number, of });
  const end = st(locale, 'levelEnd', { level });
  const hereX = Math.max(x(number - 1), PAD + pen.width(here, 10, 700) / 2);
  const roomForEnd = hereX + pen.width(here, 10, 700) / 2 < GRID - PAD - pen.width(end, 10, 400) - 8;
  pen.text(here, Math.min(hereX, GRID - PAD - pen.width(here, 10, 700) / 2), y + 30, { size: 10, weight: 700, align: 'center' });
  if (roomForEnd) pen.text(end, GRID - PAD, y + 30, { size: 10, color: pen.ink.muted, align: 'right' });
}

/** Body draws a card's middle from a top edge and returns where it ended, so the card can centre it. */
type Body = (pen: Pen, top: number) => number;

function unitBody(card: Extract<ShareCard, { kind: 'unit' }>, story: boolean, locale: Locale): Body {
  return (pen, top) => {
    let y = top + 10;
    const label = `${zh(ZH.canSay)} · ${st(locale, 'canSay').toUpperCase()}`;
    let labelSize = 10.5;
    while (labelSize > 8 && pen.width(label, labelSize, 700, SANS, 1) > INNER) labelSize -= 0.5;
    pen.text(label, PAD, y, { size: labelSize, weight: 700, color: pen.ink.accentInk, spacing: 1 });
    y += story ? 30 : 24;
    pen.text(card.line.pinyin, PAD, y, { size: 13, color: pen.ink.muted });
    y = fitZh(pen, card.line.zh, y + 4, story ? 42 : 36);
    y = gloss(pen, card.line.gloss[locale], y + (story ? 28 : 24));
    y += story ? 52 : 34;
    strip(pen, locale, card.number, card.of, card.unit.level, y);
    if (!story) return y + 32;
    stats(pen, locale, card.stats, y + 60, false);
    return y + 108;
  };
}

/** lines draws the faint four-colour line map behind the certificate card. */
function lines(pen: Pen) {
  const { ctx } = pen;
  const h = pen.height;
  ctx.save();
  ctx.globalAlpha = 0.22;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  const curve = (color: string, dash: number[], d: (c: CanvasRenderingContext2D) => void) => {
    ctx.beginPath();
    ctx.setLineDash(dash);
    ctx.strokeStyle = color;
    d(ctx);
    ctx.stroke();
  };
  curve(LINE_COLORS[0], [], (c) => {
    c.moveTo(-10, h * 0.79);
    c.bezierCurveTo(80, h * 0.75, 120, h * 0.62, 150, h * 0.49);
    c.bezierCurveTo(180, h * 0.36, 230, h * 0.2, 320, h * 0.17);
  });
  curve(LINE_COLORS[1], [], (c) => {
    c.moveTo(150, h * 0.49);
    c.bezierCurveTo(190, h * 0.47, 250, h * 0.49, 320, h * 0.43);
  });
  curve('#5B7BC4', [], (c) => {
    c.moveTo(120, h * 0.62);
    c.bezierCurveTo(170, h * 0.64, 240, h * 0.68, 320, h * 0.66);
  });
  curve(LINE_COLORS[3], [2, 8], (c) => {
    c.moveTo(80, h * 0.75);
    c.bezierCurveTo(140, h * 0.81, 230, h * 0.84, 320, h * 0.88);
  });
  ctx.restore();
}

function levelBody(card: Extract<ShareCard, { kind: 'hsk' }>, story: boolean, locale: Locale): Body {
  return (pen, top) => {
    const big = story ? 66 : 54;
    let y = top + big * 0.8;
    pen.text(`HSK ${card.level}`, PAD, y, { size: big, weight: 800, color: pen.ink.accent, spacing: -1 });
    const first = card.level === 1 ? `HSK 1 ${zh(ZH.levelOne).slice(0, 3)}` : `HSK ${card.level}${zh(ZH.levelDone).slice(0, 1)}`;
    const second = card.level === 1 ? zh(ZH.levelOne).slice(3) : zh(ZH.levelDone).slice(1);
    const size = story ? 30 : 26;
    y += story ? 52 : 42;
    pen.text(first, PAD, y, { size, weight: 700, family: SERIF });
    y += size * 1.3;
    pen.text(second, PAD, y, { size, weight: 700, family: SERIF });
    if (!story) return y + 6;
    y = gloss(pen, st(locale, 'levelGloss', { level: card.level }), y + 28, pen.ink.muted);
    stats(pen, locale, card.stats, y + 22, true);
    seal(pen, locale, card, y + 98);
    return y + 136;
  };
}

/** seal stamps the red 学 seal with the next step beside it on the certificate card. */
function seal(pen: Pen, locale: Locale, card: Extract<ShareCard, { kind: 'hsk' }>, y: number) {
  const { ctx } = pen;
  ctx.save();
  ctx.translate(PAD + 19, y + 19);
  ctx.rotate((-6 * Math.PI) / 180);
  ctx.strokeStyle = LINE_COLORS[0];
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-19, -19, 38, 38, 6);
  ctx.stroke();
  pen.text('学', 0, 8, { size: 22, weight: 800, family: SERIF, color: LINE_COLORS[0], align: 'center' });
  ctx.restore();
  const next = card.next ? st(locale, 'levelNext', { next: card.next }) : st(locale, 'levelLast');
  pen.wrap(next, INNER - 52, 11, 400).slice(0, 2).forEach((line, i) => pen.text(line, PAD + 52, y + 16 + i * 15, { size: 11, color: pen.ink.muted }));
}

function streakBody(card: Extract<ShareCard, { kind: 'streak' }>, story: boolean, locale: Locale): Body {
  return (pen, top) => {
    const big = story ? 96 : 76;
    let y = top + big * 0.75;
    const days = card.days.toLocaleString(locale === 'id' ? 'id-ID' : 'en-US');
    pen.text(days, PAD - 2, y, { size: big, weight: 800, spacing: -3 });
    const right = PAD + pen.width(days, big, 800, SANS, -3) + 10;
    pen.wrap(st(locale, 'streakDays'), GRID - PAD - right, 16, 700).forEach((line, i, all) =>
      pen.text(line, right, y - 4 - (all.length - 1 - i) * 19, { size: 16, weight: 700, color: pen.ink.accent }),
    );
    const size = story ? 30 : 24;
    y += story ? 58 : 44;
    if (story) {
      pen.text(zh(ZH.streak), PAD, y, { size, weight: 700, family: SERIF });
      y += size * 1.3;
    }
    pen.text(`${story ? '' : `${zh(ZH.streak)} `}${card.days} ${zh(ZH.streakEnd)}`, PAD, y, { size, weight: 700, family: SERIF });
    y = gloss(pen, st(locale, 'streakGloss', { days: card.days }), y + 26);
    return story ? calendar(pen, locale, card, y + 24) : y;
  };
}

/** calendar draws the streak as a grid of lit days, up to three rows of ten. */
function calendar(pen: Pen, locale: Locale, card: Extract<ShareCard, { kind: 'streak' }>, y: number): number {
  const cells = Math.min(card.days, 30);
  const gap = 6;
  const size = (INNER - gap * 9) / 10;
  for (let i = 0; i < cells; i++) {
    pen.ctx.globalAlpha = 0.55 + (0.45 * i) / Math.max(cells - 1, 1);
    pen.box(PAD + (i % 10) * (size + gap), y + Math.floor(i / 10) * (size + gap), size, size, 4, pen.ink.accent);
  }
  pen.ctx.globalAlpha = 1;
  const rows = Math.ceil(cells / 10);
  const facts = card.stats.map((s) => `${s.value.toLocaleString(locale === 'id' ? 'id-ID' : 'en-US')} ${st(locale, s.label)}`).join(' · ');
  pen.text(facts, PAD, y + rows * (size + gap) + 12, { size: 10.5, color: pen.ink.muted });
  return y + rows * (size + gap) + 12;
}

/** chipOf is the label in a card's top right corner. */
function chipOf(card: ShareCard, locale: Locale): string {
  if (card.kind === ShareKind.Unit) return st(locale, 'unitChip', { level: card.unit.level, n: card.number });
  if (card.kind === ShareKind.Level) return st(locale, 'levelChip');
  return st(locale, 'streakChip');
}

/** bodyOf picks the drawing for a card's middle. */
function bodyOf(card: ShareCard, story: boolean, locale: Locale): Body {
  if (card.kind === ShareKind.Unit) return unitBody(card, story, locale);
  if (card.kind === ShareKind.Level) return levelBody(card, story, locale);
  return streakBody(card, story, locale);
}

/**
 * drawCard paints a share card in the browser and returns it as a PNG. It
 * runs on the learner's phone, so nothing is uploaded and no server is needed.
 */
export async function drawCard(card: ShareCard, format: CardFormat, locale: Locale, name: string): Promise<Blob | null> {
  const size = CARD_SIZE[format];
  const canvas = document.createElement('canvas');
  canvas.width = size.w;
  canvas.height = size.h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  await document.fonts?.ready;
  const scale = size.w / GRID;
  ctx.scale(scale, scale);
  const palette = PALETTES[card.kind];
  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, GRID, size.h / scale);
  const height = size.h / scale;
  const pen = new Pen(ctx, height, palette);
  const story = format === CardFormat.Story;
  const nick = name.trim();
  if (card.kind === ShareKind.Level) lines(pen);
  header(pen, chipOf(card, locale), card.kind === ShareKind.Level);
  byline(pen, locale, nick);
  footer(pen, locale, st(locale, card.kind === ShareKind.Level ? 'testLevel' : 'free'));
  const body = bodyOf(card, story, locale);
  // Measure the body on a scratch canvas first, then draw it centred (a little high) between header and footer.
  const scratch = document.createElement('canvas').getContext('2d');
  const top = nick ? 76 : 60;
  const bottom = height - 60;
  const end = scratch ? body(new Pen(scratch, height, palette), top) : bottom;
  body(pen, top + Math.max(0, (bottom - end) * 0.42));
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}
