import { shareImageUri } from '../art/shareImages';
import { BRAND_COLORS, ICON_RADIUS, iconTransform, markParts } from '../brand/mark';
import { LINES } from '../content/lines';
import type { Locale } from '../content/types';
import { SHARE_URL } from '../share.shared';
import { levelUnits } from '../state/achievements';
import { UNIT_GOALS } from './goals';
import { CARD_SIZE, CardFormat, CardStyle, ShareKind, zh, ZH, type CardStat, type ShareCard } from './card';
import { st } from './strings';

/** The card is laid out on a 300-unit-wide grid and scaled up to the image size, so both formats share one set of numbers. */
const GRID = 300;
const PAD = 22;
const INNER = GRID - PAD * 2;

const SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans SC", "PingFang SC", sans-serif';
const SERIF = '"Noto Serif SC", "Noto Serif CJK SC", "Source Han Serif SC", "Songti SC", STSong, serif';

const HSK_RED = '#E5483B';
const CHECK = '#25A866';

/**
 * Palette is one card's colours. Proof cards are paper with a coloured band at the
 * top; route cards are dark so the bright line colours carry the picture.
 */
type Palette = { bg: string; band: string; ink: string; muted: string; accent: string; onBand: string; tile: string; line: string };

const PROOF: Record<ShareCard['kind'], Palette> = {
  unit: { bg: '#FBFAF7', band: HSK_RED, ink: '#22212A', muted: '#6C6875', accent: HSK_RED, onBand: '#FFFFFF', tile: '#FFFFFF', line: '#E8E4DC' },
  hsk: { bg: '#FBFAF7', band: '#1D2130', ink: '#22212A', muted: '#6C6875', accent: '#C9962B', onBand: '#FFFFFF', tile: '#FFFFFF', line: '#E8E4DC' },
  streak: { bg: '#FBFAF7', band: '#E58A1F', ink: '#22212A', muted: '#6C6875', accent: '#E58A1F', onBand: '#FFFFFF', tile: '#FFFFFF', line: '#E8E4DC' },
  // Invitations are always drawn as a route; this entry only keeps the table complete.
  invite: { bg: '#FBFAF7', band: '#1D2130', ink: '#22212A', muted: '#6C6875', accent: '#25A866', onBand: '#FFFFFF', tile: '#FFFFFF', line: '#E8E4DC' },
};

const ROUTE: Record<ShareCard['kind'], Palette> = {
  unit: { bg: '#14161F', band: '#14161F', ink: '#F3F1EC', muted: 'rgba(243,241,236,0.62)', accent: '#FF6B5E', onBand: '#F3F1EC', tile: 'rgba(255,255,255,0.07)', line: 'rgba(255,255,255,0.12)' },
  hsk: { bg: '#0F1118', band: '#0F1118', ink: '#F3F1EC', muted: 'rgba(243,241,236,0.62)', accent: '#E8C478', onBand: '#F3F1EC', tile: 'rgba(255,255,255,0.07)', line: 'rgba(255,255,255,0.12)' },
  streak: { bg: '#14161F', band: '#14161F', ink: '#F3F1EC', muted: 'rgba(243,241,236,0.62)', accent: '#F2A541', onBand: '#F3F1EC', tile: 'rgba(255,255,255,0.07)', line: 'rgba(255,255,255,0.12)' },
  invite: { bg: '#14161F', band: '#14161F', ink: '#F3F1EC', muted: 'rgba(243,241,236,0.62)', accent: '#5FD19A', onBand: '#F3F1EC', tile: 'rgba(255,255,255,0.07)', line: 'rgba(255,255,255,0.12)' },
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

  box(x: number, y: number, w: number, h: number, r: number, fill: string, stroke?: string, shadow = false) {
    const { ctx } = this;
    ctx.save();
    if (shadow) {
      ctx.shadowColor = 'rgba(30,25,15,0.14)';
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 5;
    }
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
    if (!stroke) return;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  dot(x: number, y: number, r: number, fill: string, stroke?: string, width = 2.5, dash: number[] = []) {
    const { ctx } = this;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    if (!stroke) return;
    ctx.setLineDash(dash);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.setLineDash([]);
  }

  /** path strokes a line through the points a callback draws, solid or dotted like a line still to travel. */
  path(color: string, width: number, draw: (c: CanvasRenderingContext2D) => void, dotted = false) {
    const { ctx } = this;
    ctx.beginPath();
    draw(ctx);
    ctx.setLineDash(dotted ? [0.1, width * 1.9] : []);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.setLineDash([]);
  }

  /** check draws a green tick in a circle. */
  check(x: number, y: number) {
    this.dot(x, y, 7, CHECK);
    this.path('#FFFFFF', 1.8, (c) => {
      c.moveTo(x - 3, y);
      c.lineTo(x - 0.8, y + 2.4);
      c.lineTo(x + 3.2, y - 2.4);
    });
  }
}

const number = (locale: Locale, n: number) => n.toLocaleString(locale === 'id' ? 'id-ID' : 'en-US');

/** studyTime turns lesson minutes into "40 min" or "6 hours". */
function studyTime(locale: Locale, minutes: number): string {
  if (minutes < 90) return st(locale, 'minutesShort', { n: minutes });
  return st(locale, 'hoursShort', { n: Math.round(minutes / 60) });
}

/** mark draws the brand icon, the 中-shaped interchange on a dark rounded square. */
function mark(pen: Pen, x: number, y: number, size: number) {
  const { ctx } = pen;
  const unit = size / 100;
  const at = iconTransform(64);
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.roundRect(0, 0, size, size, ICON_RADIUS * unit);
  ctx.clip();
  ctx.fillStyle = BRAND_COLORS.night;
  ctx.fillRect(0, 0, size, size);
  ctx.scale(unit, unit);
  ctx.translate(at.x, at.y);
  ctx.scale(at.scale, at.scale);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const p of markParts(true)) {
    ctx.lineWidth = p.width;
    if (p.kind === 'line') {
      ctx.strokeStyle = BRAND_COLORS.lines[p.color];
      ctx.stroke(new Path2D(p.d));
      continue;
    }
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, p.r);
    ctx.fillStyle = BRAND_COLORS.night;
    ctx.fill();
    ctx.strokeStyle = BRAND_COLORS.station;
    ctx.stroke();
  }
  ctx.restore();
  // A faint rim keeps the dark square visible on the dark route cards.
  ctx.beginPath();
  ctx.roundRect(x + 0.25, y + 0.25, size - 0.5, size - 0.5, ICON_RADIUS * unit);
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 0.5;
  ctx.stroke();
}

/** kicker draws the brand mark and a small caps line at the top, with the learner's nickname at the right if they added one. */
function kicker(pen: Pen, label: string, color: string, name: string, locale: Locale) {
  mark(pen, PAD, 23, 16);
  const byline = name ? st(locale, 'byName', { name }) : '';
  const room = INNER - 22 - (byline ? pen.width(byline, 10, 600) + 10 : 0);
  let size = 10.5;
  while (size > 8 && pen.width(label.toUpperCase(), size, 800, SANS, 1.2) > room) size -= 0.5;
  pen.text(label.toUpperCase(), PAD + 22, 35, { size, weight: 800, color, spacing: 1.2 });
  if (byline) pen.text(byline, GRID - PAD, 35, { size: 10, weight: 600, color, align: 'right' });
}

/** footer signs every card the same way: the learner's slogan at the left, the call to action and site at the right. */
function footer(pen: Pen, locale: Locale, cta: string, rule: boolean) {
  const y = pen.height - 18;
  if (rule) pen.path(pen.ink.line, 1, (c) => {
    c.moveTo(PAD, y - 38);
    c.lineTo(GRID - PAD, y - 38);
  });
  pen.text(zh(ZH.cardSlogan), PAD, y - 15, { size: 13.5, weight: 700, family: SERIF });
  pen.text(st(locale, 'cardSlogan'), PAD, y, { size: 10, color: pen.ink.muted });
  pen.text(cta, GRID - PAD, y - 15, { size: 10.5, weight: 800, align: 'right' });
  pen.text(new URL(SHARE_URL).host, GRID - PAD, y, { size: 9.5, color: pen.ink.muted, align: 'right' });
}

/** headline draws big bold text, shrinking until it fits in at most maxLines; returns the last baseline. */
function headline(pen: Pen, value: string, top: number, o: { size: number; color: string; maxLines: number; min?: number }): number {
  let size = o.size;
  // "HSK 4" never breaks across lines.
  value = value.replace(/HSK (\d)/g, 'HSK\u00A0$1');
  let lines = pen.wrap(value, INNER, size, 800);
  while (lines.length > o.maxLines && size > (o.min ?? 18)) {
    size -= 1;
    lines = pen.wrap(value, INNER, size, 800);
  }
  const lead = size * 1.12;
  lines.forEach((line, i) => pen.text(line, PAD, top + size * 0.85 + i * lead, { size, weight: 800, color: o.color, spacing: -0.3 }));
  return top + size * 0.85 + (lines.length - 1) * lead;
}

/** fitZh draws a Chinese line as large as fits the width given; returns the baseline. */
function fitZh(pen: Pen, value: string, x: number, top: number, start: number, max: number, color?: string): number {
  let size = start;
  while (size > 14 && pen.width(value, size, 700, SANS, 1) > max) size -= 1;
  pen.text(value, x, top + size, { size, weight: 700, spacing: 1, color });
  return top + size;
}

/** tag draws a small dark pill that names what the box under it proves. */
function tag(pen: Pen, label: string, x: number, y: number, fill: string) {
  const text = label.toUpperCase();
  const w = pen.width(text, 8.5, 800, SANS, 0.8) + 14;
  pen.box(x, y - 8, w, 16, 8, fill);
  pen.text(text, x + 7, y + 3, { size: 8.5, weight: 800, color: '#FFFFFF', spacing: 0.8 });
}

/** checks lays out ticked lines in one or two columns; returns the bottom edge. */
function checks(pen: Pen, items: readonly string[], x: number, y: number, w: number, columns: 1 | 2): number {
  const colW = (w - (columns - 1) * 10) / columns;
  let bottom = y;
  items.forEach((item, i) => {
    const cx = x + (i % columns) * (colW + 10);
    const cy = y + Math.floor(i / columns) * 22;
    pen.check(cx + 7, cy + 7);
    let size = 12;
    while (size > 9 && pen.width(item, size, 700) > colW - 20) size -= 0.5;
    pen.text(item, cx + 20, cy + 11, { size, weight: 700 });
    bottom = cy + 16;
  });
  return bottom;
}

/** tiles draws up to three number tiles in a row. */
function tiles(pen: Pen, locale: Locale, items: readonly CardStat[], y: number) {
  const gap = 7;
  const w = (INNER - gap * (items.length - 1)) / items.length;
  items.forEach((s, i) => {
    const x = PAD + i * (w + gap);
    pen.box(x, y, w, 44, 11, 'transparent', pen.ink.line);
    pen.text(number(locale, s.value), x + w / 2, y + 22, { size: 17, weight: 800, align: 'center' });
    pen.text(st(locale, s.label).toUpperCase(), x + w / 2, y + 35, { size: 8.5, weight: 700, align: 'center', color: pen.ink.muted, spacing: 0.4 });
  });
}

/** strip draws a unit's place in its level as a short line: done, here, still to come. */
function strip(pen: Pen, locale: Locale, at: number, of: number, level: number, y: number) {
  const x = (i: number) => PAD + 6 + (i * (INNER - 12)) / Math.max(of - 1, 1);
  pen.path(pen.ink.line, 4, (c) => {
    c.moveTo(x(0), y);
    c.lineTo(x(of - 1), y);
  });
  pen.path(pen.ink.accent, 4, (c) => {
    c.moveTo(x(0), y);
    c.lineTo(x(at - 1), y);
  });
  for (let i = 0; i < of; i++) {
    if (i < at - 1) pen.dot(x(i), y, 3.5, pen.ink.accent);
    if (i > at - 1) pen.dot(x(i), y, 3, '#FFFFFF', '#D9D4CA', 1.5);
  }
  pen.dot(x(at - 1), y, 7, '#FFFFFF', pen.ink.accent, 3);
  pen.text(st(locale, 'unitOf', { n: at, of }), PAD, y + 20, { size: 9.5, weight: 700, color: pen.ink.accent });
  pen.text(st(locale, 'levelEnd', { level }), GRID - PAD, y + 20, { size: 9.5, weight: 700, color: pen.ink.muted, align: 'right' });
}

type UnitCard = Extract<ShareCard, { kind: 'unit' }>;
type LevelCard = Extract<ShareCard, { kind: 'hsk' }>;
type StreakCard = Extract<ShareCard, { kind: 'streak' }>;
type InviteCard = Extract<ShareCard, { kind: 'invite' }>;

/** goalOf is a unit's can-do phrase in the card's language, or its title when it has none. */
const goalOf = (id: string, locale: Locale) => UNIT_GOALS[id]?.[locale];

/* ---------------- Proof: what I can do now ---------------- */

/** band fills the coloured top of a proof card down to y. */
function band(pen: Pen, y: number) {
  pen.ctx.fillStyle = pen.ink.band;
  pen.ctx.fillRect(0, 0, GRID, y);
}

function proofUnit(pen: Pen, card: UnitCard, story: boolean, locale: Locale, name: string) {
  const kickerText = st(locale, 'unitChip', { level: card.unit.level, n: card.number });
  // Lay out once off-screen to learn where the band should end, then draw for real.
  const layout = (draw: boolean) => {
    if (draw) kicker(pen, kickerText, pen.ink.onBand, name, locale);
    let y = headline(draw ? pen : scratchPen(pen), st(locale, 'proofUnit', { goal: card.goal[locale] }), 50, {
      size: story ? 32 : 25,
      color: pen.ink.onBand,
      maxLines: story ? 4 : 3,
      min: story ? 22 : 18,
    });
    y += story ? 26 : 18;
    return y;
  };
  const boxTop = layout(false);
  const boxH = story ? 96 : 80;
  band(pen, boxTop + boxH / 2);
  layout(true);
  pen.box(PAD, boxTop, INNER, boxH, 15, pen.ink.tile, undefined, true);
  tag(pen, `${zh(ZH.canSay)} · ${st(locale, 'tagSay')}`, PAD + 12, boxTop, pen.ink.ink);
  pen.text(card.line.pinyin, PAD + 14, boxTop + 24, { size: 10.5, color: pen.ink.muted });
  const zhBase = fitZh(pen, card.line.zh, PAD + 14, boxTop + 26, story ? 26 : 22, INNER - 28);
  const gloss = pen.wrap(card.line.gloss[locale], INNER - 28, 11, 400)[0] ?? '';
  pen.text(gloss, PAD + 14, zhBase + (story ? 20 : 17), { size: 11, color: pen.ink.muted });
  if (!story) return;
  let y = boxTop + boxH + 18;
  tiles(pen, locale, card.stats, y);
  y += 66;
  strip(pen, locale, card.number, card.of, card.unit.level, y);
  // The skills this level has given so far, newest last, ticked off.
  const sofar = levelUnits(card.unit.level).slice(0, card.number).slice(-4);
  const items = sofar.flatMap((u) => goalOf(u.id, locale) ?? []).map(capital);
  const room = Math.floor((pen.height - 66 - (y + 38)) / 22);
  checks(pen, room > 0 ? items.slice(-room) : [], PAD, y + 38, INNER, 1);
}

function proofLevel(pen: Pen, card: LevelCard, story: boolean, locale: Locale, name: string) {
  const title = st(locale, card.minutes > 0 ? 'proofLevelZero' : 'proofLevelTest', { level: card.level });
  const words = card.stats.find((s) => s.label === 'words')?.value ?? 0;
  const units = card.stats.find((s) => s.label === 'units')?.value ?? 0;
  const facts = [card.minutes > 0 ? st(locale, 'levelTime', { time: studyTime(locale, card.minutes) }) : '', st(locale, 'levelFacts', { words: number(locale, words), units })]
    .filter(Boolean)
    .join(' · ');
  const layout = (draw: boolean) => {
    const p = draw ? pen : scratchPen(pen);
    if (draw) kicker(pen, st(locale, 'levelChip'), '#E8C478', name, locale);
    let y = headline(p, title, 50, { size: story ? 32 : 26, color: pen.ink.onBand, maxLines: 2 });
    const lines = p.wrap(facts, INNER, 12, 500).slice(0, 2);
    lines.forEach((line, i) => p.text(line, PAD, y + 22 + i * 16, { size: 12, weight: 500, color: 'rgba(255,255,255,0.78)' }));
    y += 22 + (lines.length - 1) * 16 + (story ? 26 : 18);
    return y;
  };
  const boxTop = layout(false);
  const goals = card.goals.slice(0, story ? 6 : 4).map((g) => g[locale]);
  const boxH = 22 + Math.ceil(goals.length / 2) * 22;
  band(pen, boxTop + boxH / 2 + 10);
  layout(true);
  pen.box(PAD, boxTop, INNER, boxH, 15, pen.ink.tile, undefined, true);
  tag(pen, st(locale, 'tagCan'), PAD + 12, boxTop, pen.ink.accent);
  checks(pen, goals, PAD + 12, boxTop + 15, INNER - 24, 2);
  if (!story) return;
  tiles(pen, locale, card.stats, boxTop + boxH + 22);
  const line = levelLine(card);
  const base = fitZh(pen, line, PAD, boxTop + boxH + 96, 26, INNER);
  if (!card.byTest) pen.text(st(locale, 'levelGloss', { level: card.level }), PAD, base + 22, { size: 12, color: pen.ink.muted });
}

function proofStreak(pen: Pen, card: StreakCard, story: boolean, locale: Locale, name: string) {
  const words = card.stats.find((s) => s.label === 'words')?.value ?? 0;
  const got = [
    words > 0 ? st(locale, 'gotWords', { n: number(locale, words) }) : '',
    card.units > 0 ? st(locale, 'gotUnits', { n: card.units }) : '',
    card.goal ? st(locale, 'gotGoal', { goal: card.goal[locale] }) : '',
  ].filter(Boolean);
  const layout = (draw: boolean) => {
    if (draw) kicker(pen, st(locale, 'streakChip'), pen.ink.onBand, name, locale);
    const y = headline(draw ? pen : scratchPen(pen), st(locale, 'proofStreak', { days: number(locale, card.days) }), 50, {
      size: story ? 34 : 28,
      color: pen.ink.onBand,
      maxLines: 2,
    });
    return y + (story ? 26 : 18);
  };
  const boxTop = layout(false);
  const boxH = got.length > 0 ? 22 + got.length * 22 : 0;
  band(pen, boxTop + (boxH > 0 ? boxH / 2 : 0) + 10);
  layout(true);
  let y = boxTop;
  if (boxH > 0) {
    pen.box(PAD, boxTop, INNER, boxH, 15, pen.ink.tile, undefined, true);
    tag(pen, st(locale, 'tagGot'), PAD + 12, boxTop, pen.ink.ink);
    checks(pen, got, PAD + 12, boxTop + 15, INNER - 24, 1);
    y += boxH;
  }
  if (!story) return;
  y = fitZh(pen, `${zh(ZH.streak)} ${card.days} ${zh(ZH.streakEnd)}`, PAD, y + 22, 22, INNER);
  calendar(pen, card.days, y + 16, pen.ink.accent);
}

/** calendar draws the streak as lit days, up to three rows of ten. */
function calendar(pen: Pen, days: number, y: number, color: string) {
  const cells = Math.min(days, 30);
  const gap = 5;
  const size = (INNER - gap * 9) / 10;
  for (let i = 0; i < cells; i++) {
    pen.ctx.globalAlpha = 0.5 + (0.5 * i) / Math.max(cells - 1, 1);
    pen.box(PAD + (i % 10) * (size + gap), y + Math.floor(i / 10) * (size + gap), size, size * 0.8, 4, color);
  }
  pen.ctx.globalAlpha = 1;
}

/** levelLine is the Chinese a level card prints: "I finished the lessons" when they did, "my Chinese: HSK n" when a test placed them. */
function levelLine(card: LevelCard): string {
  if (card.byTest) return `${zh(ZH.myLevel)}HSK ${card.level}`;
  return card.level === 1 ? `HSK 1 ${zh(ZH.levelOne)}` : `HSK ${card.level}${zh(ZH.levelDone)}`;
}

/* ---------------- Route: the path I walked ---------------- */

/** fork fans the branch lines out from a point to the right edge, labelled, as the roads still open. */
function fork(pen: Pen, locale: Locale, x: number, y: number, h: number, extra?: { label: string; color: string }) {
  const roads = [...LINES.map((l) => ({ label: l.name[locale], color: l.color })), ...(extra ? [extra] : [])];
  const end = GRID - PAD;
  roads.forEach((road, i) => {
    const ty = y - h + (i * h) / Math.max(roads.length - 1, 1);
    pen.path(road.color, 4, (c) => {
      c.moveTo(x, y);
      c.bezierCurveTo(x + (end - x) * 0.45, y, x + (end - x) * 0.45, ty, end, ty);
    }, true);
    pen.text(road.label, end, ty - 7, { size: 9, weight: 800, color: lighten(road.color), align: 'right' });
  });
}

/** lighten lifts the darker line colours so their labels read on a dark card. */
const lighten = (color: string) => ({ '#3D5A99': '#8FA8E8', '#8A5CD6': '#B48CF0' })[color] ?? color;

/** RouteStop is one station on a route card. */
type RouteStop = { title: string; sub: string; state: 'done' | 'now' | 'next' };

/** stops draws stations down a vertical line; the current one glows and carries the learner's sentence. */
function stops(pen: Pen, locale: Locale, list: readonly RouteStop[], top: number, gap: number, sentence: string | null): number {
  const x = PAD + 8;
  const color = HSK_RED;
  let y = top;
  const ys = list.map((s) => {
    const at = y;
    y += gap + (s.state === 'now' && sentence ? 20 : 0);
    return at;
  });
  list.forEach((s, i) => {
    if (i === list.length - 1) return;
    pen.path(color, 5, (c) => {
      c.moveTo(x, ys[i]);
      c.lineTo(x, ys[i + 1]);
    }, list[i + 1].state === 'next');
  });
  list.forEach((s, i) => {
    const sy = ys[i];
    if (s.state === 'done') pen.dot(x, sy, 6, color, pen.ink.bg, 2.5);
    if (s.state === 'now') {
      pen.dot(x, sy, 15, 'rgba(229,72,59,0.28)');
      pen.dot(x, sy, 9, pen.ink.bg, color, 4);
    }
    if (s.state === 'next') pen.dot(x, sy, 6, pen.ink.bg, 'rgba(229,72,59,0.6)', 2.5, [2, 2.5]);
    const alpha = s.state === 'next' ? 0.55 : 1;
    pen.ctx.globalAlpha = alpha;
    pen.text(s.title, x + 20, sy + 1, { size: 12.5, weight: 800 });
    if (s.state === 'now') {
      const w = pen.width(s.title, 12.5, 800);
      const pill = st(locale, 'here').toUpperCase();
      const pw = pen.width(pill, 8, 900, SANS, 0.6) + 10;
      if (x + 20 + w + 8 + pw < GRID - PAD) {
        pen.box(x + 20 + w + 7, sy - 9, pw, 13, 4, color);
        pen.text(pill, x + 20 + w + 12, sy + 1, { size: 8, weight: 900, color: '#14161F', spacing: 0.6 });
      }
    }
    const sub = s.state === 'now' && sentence ? sentence : s.sub;
    if (s.state === 'now' && sentence) fitZh(pen, sub, x + 20, sy + 3, 16, GRID - PAD - x - 20);
    if (!(s.state === 'now' && sentence)) pen.text(sub, x + 20, sy + 15, { size: 10, color: pen.ink.muted });
    pen.ctx.globalAlpha = 1;
  });
  return ys[ys.length - 1];
}

/** routeHeadline draws a white opening and an accent-coloured second part, each wrapped; returns the last baseline. */
function routeHeadline(pen: Pen, first: string, second: string, top: number, size: number, maxLines: number): number {
  let s = size;
  const count = (n: number) => (first ? pen.wrap(first, INNER, n, 800).length : 0) + pen.wrap(second, INNER, n, 800).length;
  while (count(s) > maxLines && s > 16) s -= 1;
  const lead = s * 1.15;
  let y = top + s * 0.85;
  const lines = [...(first ? pen.wrap(first, INNER, s, 800).map((l) => [l, pen.ink.ink] as const) : []), ...pen.wrap(second, INNER, s, 800).map((l) => [l, pen.ink.accent] as const)];
  lines.forEach(([line, color], i) => {
    if (i > 0) y += lead;
    pen.text(line, PAD, y, { size: s, weight: 800, color, spacing: -0.3 });
  });
  return y;
}

function routeUnit(pen: Pen, card: UnitCard, story: boolean, locale: Locale, name: string) {
  kicker(pen, `${st(locale, 'routeKicker')} · HSK ${card.unit.level}`, pen.ink.accent, name, locale);
  const now = st(locale, 'routeNow', { goal: card.goal[locale] });
  let y = routeHeadline(pen, card.fromZero ? st(locale, 'routeZero') : '', now, 50, story ? 25 : 20, story ? 4 : 3);
  const units = levelUnits(card.unit.level);
  const index = units.findIndex((u) => u.id === card.unit.id);
  const before = units.slice(Math.max(0, index - (story ? 4 : 2)), index);
  const after = units[index + 1];
  const list: RouteStop[] = [
    ...before.map((u) => ({ title: u.title[locale], sub: capital(goalOf(u.id, locale) ?? ''), state: 'done' as const })),
    { title: card.unit.title[locale], sub: '', state: 'now' },
    after
      ? { title: after.title[locale], sub: st(locale, 'nextStop'), state: 'next' }
      : { title: `HSK ${card.unit.level + 1}`, sub: st(locale, 'nextStop'), state: 'next' },
  ];
  y = stops(pen, locale, list, y + (story ? 34 : 24), story ? 44 : 30, story ? card.line.zh : null);
  if (!story) return;
  const origin = Math.min(y + 80, pen.height - 72);
  const rise = Math.min(56, origin - y - 30);
  if (rise < 24) return;
  pen.path('rgba(229,72,59,0.6)', 5, (c) => {
    c.moveTo(PAD + 8, y + 26);
    c.lineTo(PAD + 8, origin);
  }, true);
  fork(pen, locale, PAD + 8, origin, rise);
}

function routeLevel(pen: Pen, card: LevelCard, story: boolean, locale: Locale, name: string) {
  kicker(pen, st(locale, 'levelChip'), pen.ink.accent, name, locale);
  const big = story ? 30 : 24;
  let y = 50 + big * 0.85;
  if (card.minutes > 0) {
    pen.text('0 →', PAD, y, { size: big, weight: 800 });
    pen.text(`HSK ${card.level}`, PAD + pen.width('0 → ', big, 800), y, { size: big, weight: 800, color: pen.ink.accent });
    y = routeHeadline(pen, '', st(locale, 'routeLevelTime', { time: studyTime(locale, card.minutes) }), y + 6, big * 0.75, 2);
  }
  if (card.minutes === 0) y = routeHeadline(pen, '', st(locale, 'proofLevelTest', { level: card.level }), 50, big, 2);
  // The finished red line runs in from the left to the level's gold station; every road on from it is still open.
  const h = story ? 176 : 96;
  const base = y + h + (story ? 28 : 16);
  const station = PAD + (story ? 104 : 90);
  pen.path(HSK_RED, 6, (c) => {
    c.moveTo(PAD, base);
    c.lineTo(station, base);
  });
  [0, 0.33, 0.66].forEach((t) => pen.dot(PAD + t * (station - PAD), base, 4.5, HSK_RED, pen.ink.bg, 2.5));
  const next = card.next ? { label: `HSK ${card.next}`, color: HSK_RED } : undefined;
  fork(pen, locale, station, base, h - 8, next);
  pen.dot(station, base, 11, pen.ink.accent, pen.ink.bg, 3);
  pen.text(String(card.level), station, base + 4, { size: 11, weight: 900, color: pen.ink.bg, align: 'center' });
  if (!story) return;
  const words = card.stats.find((s) => s.label === 'words')?.value ?? 0;
  const units = card.stats.find((s) => s.label === 'units')?.value ?? 0;
  const boxTop = base + 30;
  pen.box(PAD, boxTop, INNER, 56, 12, pen.ink.tile);
  const line = levelLine(card);
  fitZh(pen, line, PAD + 12, boxTop + 8, 16, INNER - 24);
  pen.text(st(locale, 'levelFacts', { words: number(locale, words), units }), PAD + 12, boxTop + 44, { size: 11, color: pen.ink.muted });
}

function routeStreak(pen: Pen, card: StreakCard, story: boolean, locale: Locale, name: string) {
  kicker(pen, st(locale, 'streakChip'), pen.ink.accent, name, locale);
  const y = routeHeadline(pen, '', st(locale, 'routeStreak', { days: number(locale, card.days) }), 50, story ? 26 : 21, 3);
  // A winding road: right, down, left, down, right to today, then dotted on to tomorrow.
  const top = y + (story ? 44 : 32);
  const row = story ? 62 : 30;
  const l = PAD + 6;
  const r = GRID - PAD - 6;
  const today = PAD + INNER * 0.6;
  const color = pen.ink.accent;
  pen.path(color, 6, (c) => {
    c.moveTo(l, top);
    c.lineTo(r - 12, top);
    c.quadraticCurveTo(r, top, r, top + 12);
    c.lineTo(r, top + row - 12);
    c.quadraticCurveTo(r, top + row, r - 12, top + row);
    c.lineTo(l + 12, top + row);
    c.quadraticCurveTo(l, top + row, l, top + row + 12);
    c.lineTo(l, top + row * 2 - 12);
    c.quadraticCurveTo(l, top + row * 2, l + 12, top + row * 2);
    c.lineTo(today, top + row * 2);
  });
  pen.path(color, 6, (c) => {
    c.moveTo(today + 14, top + row * 2);
    c.lineTo(r, top + row * 2);
  }, true);
  pen.dot(l, top, 6, color);
  pen.dot(today, top + row * 2, 15, 'rgba(242,165,65,0.25)');
  pen.dot(today, top + row * 2, 9, pen.ink.bg, color, 4);
  pen.text(st(locale, 'day', { n: 1 }), l, top - 12, { size: 10, weight: 800 });
  pen.text(st(locale, 'day', { n: number(locale, card.days) }), today, top + row * 2 + 28, { size: 10.5, weight: 800, color, align: 'center' });
  if (!story) return;
  const words = card.stats.find((s) => s.label === 'words')?.value ?? 0;
  const boxTop = top + row * 2 + 46;
  const facts = [words > 0 ? `${number(locale, words)} ${st(locale, 'words')}` : '', card.units > 0 ? `${card.units} ${st(locale, 'units')}` : ''].filter(Boolean).join(' · ');
  const goal = card.goal ? st(locale, 'gotGoal', { goal: card.goal[locale] }) : '';
  const boxH = 40 + (facts ? 16 : 0) + (goal ? 16 : 0);
  pen.box(PAD, boxTop, INNER, boxH, 12, pen.ink.tile);
  let by = fitZh(pen, `${zh(ZH.streak)} ${card.days} ${zh(ZH.streakEnd)}`, PAD + 12, boxTop + 8, 16, INNER - 24);
  if (facts) pen.text(facts, PAD + 12, (by += 18), { size: 11, color: pen.ink.muted });
  if (goal) pen.text(goal, PAD + 12, (by += 16), { size: 11, weight: 700, color });
}

/**
 * routeInvite asks a friend along: what the app gives them as the headline, then the learner's
 * own stretch of the HSK line with "I'm here", the other lines branching off, and the daily cost.
 */
function routeInvite(pen: Pen, card: InviteCard, story: boolean, locale: Locale, name: string) {
  kicker(pen, st(locale, 'routeKicker'), pen.ink.accent, name, locale);
  let y = routeHeadline(pen, st(locale, 'inviteHead'), st(locale, 'inviteValue'), 50, story ? 27 : 19, story ? 6 : 3);
  const behind = card.done.slice(story ? -2 : -1);
  const done = behind.map((u) => ({ title: u.title[locale], sub: capital(goalOf(u.id, locale) ?? ''), state: 'done' as const }));
  const list: RouteStop[] = card.current
    ? [...done, { title: card.current.title[locale], sub: `HSK ${card.current.level}`, state: 'now' }]
    : done;
  if (list.length > 0) y = stops(pen, locale, list, y + (story ? 44 : 22), story ? 50 : 28, null);
  if (!story) return;
  // The other lines branch off below the learner when there is room; the daily-cost box always follows.
  const origin = Math.min(y + 130, pen.height - 200);
  const rise = Math.min(96, origin - y - 40);
  const branches = rise >= 24;
  if (branches) {
    pen.path('rgba(229,72,59,0.6)', 5, (c) => {
      c.moveTo(PAD + 8, y + 26);
      c.lineTo(PAD + 8, origin);
    }, true);
    fork(pen, locale, PAD + 8, origin, rise);
  }
  const boxTop = Math.min(branches ? origin + 36 : y + 48, pen.height - 120);
  pen.box(PAD, boxTop, INNER, 54, 12, pen.ink.tile);
  pen.text(st(locale, 'inviteDaily'), PAD + 14, boxTop + 23, { size: 14, weight: 800 });
  pen.text(st(locale, 'free'), PAD + 14, boxTop + 41, { size: 11.5, color: pen.ink.muted });
}

/** capital starts a can-do phrase with a capital letter for use as a list item. */
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** scratchPen measures and lays out without touching the visible canvas. */
function scratchPen(pen: Pen): Pen {
  const ctx = document.createElement('canvas').getContext('2d');
  return ctx ? new Pen(ctx, pen.height, pen.ink) : pen;
}

/** CTA is the short call to action under the site address, matched to what the friend will do first. */
function ctaOf(card: ShareCard, locale: Locale): string {
  return st(locale, card.kind === ShareKind.Level ? 'testLevel' : 'ctaStart');
}

/**
 * drawCard paints a share card in the browser and returns it as a PNG. It
 * runs on the learner's phone, so nothing is uploaded and no server is needed.
 */
export async function drawCard(card: ShareCard, format: CardFormat, style: CardStyle, locale: Locale, name: string): Promise<Blob | null> {
  const size = CARD_SIZE[format];
  const canvas = document.createElement('canvas');
  canvas.width = size.w;
  canvas.height = size.h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  await document.fonts?.ready;
  const scale = size.w / GRID;
  ctx.scale(scale, scale);
  const route = style === CardStyle.Route;
  const palette = (route || card.kind === ShareKind.Invite ? ROUTE : PROOF)[card.kind];
  const height = size.h / scale;
  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, GRID, height);
  if (card.kind !== ShareKind.Invite) {
    try {
      const image = new Image();
      image.src = shareImageUri(style);
      await image.decode();
      const top = (image.naturalHeight - size.h) / 2;
      ctx.drawImage(image, 0, top, size.w, size.h, 0, 0, GRID, height);
    } catch {
      // Offline or unavailable artwork keeps the original solid fill.
    }
  }
  const pen = new Pen(ctx, height, palette);
  const story = format === CardFormat.Story;
  const nick = name.trim();
  if (card.kind === ShareKind.Unit) (route ? routeUnit : proofUnit)(pen, card, story, locale, nick);
  if (card.kind === ShareKind.Level) (route ? routeLevel : proofLevel)(pen, card, story, locale, nick);
  if (card.kind === ShareKind.Streak) (route ? routeStreak : proofStreak)(pen, card, story, locale, nick);
  if (card.kind === ShareKind.Invite) routeInvite(pen, card, story, locale, nick);
  footer(pen, locale, ctaOf(card, locale), route || card.kind === ShareKind.Invite);
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}
