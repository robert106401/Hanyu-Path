import { BRAND_COLORS, ICON_RADIUS, iconTransform, markParts } from '../brand/mark';
import { STANDARD_UI } from '../palette';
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

const [HSK_RED, LIFE_GREEN, WORK_BLUE, STUDY_PURPLE] = BRAND_COLORS.lines;
const SMALL = 9;
const BODY = 12;

type Palette = { bg: string; ink: string; muted: string; accent: string; line: string };

function paletteFor(card: ShareCard, route: boolean): Palette {
  const id = card.kind === ShareKind.Unit ? card.unit.id : '';
  const accent = id.startsWith('life-') ? LIFE_GREEN
    : id.startsWith('work-') ? WORK_BLUE
    : id.startsWith('study-') ? STUDY_PURPLE
    : HSK_RED;
  return route
    ? { bg: BRAND_COLORS.night, ink: BRAND_COLORS.station, muted: STANDARD_UI.line, line: STANDARD_UI.muted, accent }
    : { bg: STANDARD_UI.bg, ink: STANDARD_UI.ink, muted: STANDARD_UI.muted, line: STANDARD_UI.lineEdge, accent };
}

/** Pen wraps a canvas context with the few drawing moves a card needs, all in grid units. */
class Pen {
  constructor(
    readonly ctx: CanvasRenderingContext2D,
    readonly height: number,
    readonly ink: Palette,
  ) {}

  // Each card has one fitted headline size plus body and caption.
  titleSize = 20;

  font(size: number, weight: number, family = SANS, spacing = 0) {
    this.ctx.font = `${weight} ${size}px ${family}`;
    if ('letterSpacing' in this.ctx) this.ctx.letterSpacing = `${spacing}px`;
  }

  text(value: string, x: number, y: number, o: { size: number; maxWidth?: number; weight?: number; color?: string; family?: string; align?: CanvasTextAlign; spacing?: number }) {
    this.font(o.size, o.weight ?? 400, o.family, o.spacing);
    this.ctx.fillStyle = o.color ?? this.ink.ink;
    this.ctx.textAlign = o.align ?? 'left';
    const available = o.align === 'right' ? x - PAD : o.align === 'center' ? INNER : GRID - PAD - x;
    this.ctx.fillText(value, x, y, o.maxWidth ?? available);
  }

  width(value: string, size: number, weight: number, family = SANS, spacing = 0): number {
    this.font(size, weight, family, spacing);
    return this.ctx.measureText(value).width;
  }

  /** Keep a level or streak together and colour only the result, never its caption. */
  title(line: string, y: number, emphasize = false) {
    const size = this.titleSize;
    const options = { size, weight: 800, spacing: -0.3 };
    const result = line.match(/HSK\s\d|[\d.,]+\s(?:days|hari)/);
    const color = this.ink.accent === HSK_RED ? HSK_RED : this.ink.ink;
    if (!result || result.index === undefined) {
      this.text(line, PAD, y, { ...options, color: emphasize ? color : this.ink.ink });
      return;
    }
    const before = line.slice(0, result.index);
    const after = line.slice(result.index + result[0].length);
    let x = PAD;
    for (const part of [before, result[0], after]) {
      if (!part) continue;
      this.text(part, x, y, { ...options, color: part === result[0] ? color : this.ink.ink });
      x += this.width(part, size, 800, SANS, options.spacing);
    }
  }

  /** wrap breaks text into lines that fit a width: at spaces for Latin text, between any characters for Chinese. */
  wrap(value: string, max: number, size: number, weight: number, family = SANS): string[] {
    const cjk = /[㐀-鿿]/.test(value);
    const parts = cjk ? [...value] : value.replace(/(HSK|[\d.,]+) (\d|days|hari)\b/g, '$1\u00A0$2').split(' ');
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
    const { ctx } = this;
    ctx.save();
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
    ctx.setLineDash(dotted ? [width, width * 2] : []);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.setLineDash([]);
  }

  /** check draws a neutral tick in a circle. */
  check(x: number, y: number) {
    this.dot(x, y, 7, this.ink.ink);
    this.path(this.ink.bg, 1.8, (c) => {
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
function kicker(pen: Pen, label: string, name: string, locale: Locale) {
  mark(pen, PAD, 23, 16);
  const byline = name ? st(locale, 'byName', { name }) : '';
  const right = Math.min(90, pen.width(byline, SMALL, 600));
  const room = INNER - 22 - (byline ? right + 10 : 0);
  pen.text(label.toUpperCase(), PAD + 22, 35, { size: SMALL, weight: 800, spacing: 1.2, maxWidth: room });
  if (byline) pen.text(byline, GRID - PAD, 35, { size: SMALL, weight: 600, align: 'right', maxWidth: right });
}

/** footer signs every card the same way: the learner's slogan at the left, the call to action and site at the right. */
function footer(pen: Pen, locale: Locale, cta: string, rule: boolean) {
  const y = pen.height - 18;
  if (rule) pen.path(pen.ink.line, 1, (c) => {
    c.moveTo(PAD, y - 38);
    c.lineTo(GRID - PAD, y - 38);
  });
  pen.text(zh(ZH.cardSlogan), PAD, y - 15, { size: SMALL, weight: 700, family: SERIF });
  pen.text(st(locale, 'cardSlogan'), PAD, y, { size: SMALL, color: pen.ink.muted });
  pen.text(cta, GRID - PAD, y - 15, { size: SMALL, weight: 800, align: 'right' });
  pen.text(new URL(SHARE_URL).host, GRID - PAD, y, { size: SMALL, color: pen.ink.muted, align: 'right' });
}

/** headline draws big bold text, shrinking until it fits in at most maxLines; returns the last baseline. */
function headline(pen: Pen, value: string, top: number, o: { size: number; maxLines: number; min?: number }): number {
  let size = o.size;
  let lines = pen.wrap(value, INNER, size, 800);
  while (lines.length > o.maxLines && size > (o.min ?? 18)) {
    size -= 1;
    lines = pen.wrap(value, INNER, size, 800);
  }
  pen.titleSize = size;
  const lead = size * 1.12;
  lines.forEach((line, i) => pen.title(line, top + size * 0.85 + i * lead));
  return top + size * 0.85 + (lines.length - 1) * lead;
}

function fitZh(pen: Pen, value: string, x: number, top: number, max: number): number {
  const size = pen.width(value, pen.titleSize, 700, SANS, 1) <= max * 1.1 ? pen.titleSize : BODY;
  pen.text(value, x, top + size, { size, weight: 700, spacing: 1, maxWidth: max });
  return top + size;
}

/** tag draws a neutral label that names what the box under it proves. */
function tag(pen: Pen, label: string, x: number, y: number) {
  const text = label.toUpperCase();
  const w = pen.width(text, SMALL, 800, SANS, 0.8) + 14;
  pen.box(x, y - 8, w, 16, 8, pen.ink.bg, pen.ink.line);
  pen.text(text, x + 7, y + 3, { size: SMALL, weight: 800, color: pen.ink.ink, spacing: 0.8 });
}

/** checks lays out ticked lines in one or two columns; returns the bottom edge. */
function checks(pen: Pen, items: readonly string[], x: number, y: number, w: number, columns: 1 | 2): number {
  const colW = (w - (columns - 1) * 10) / columns;
  let bottom = y;
  items.forEach((item, i) => {
    const cx = x + (i % columns) * (colW + 10);
    const cy = y + Math.floor(i / columns) * 22;
    pen.check(cx + 7, cy + 7);
    const size = pen.width(item, BODY, 700) <= colW - 20 ? BODY : SMALL;
    pen.text(item, cx + 20, cy + 11, { size, weight: 700, maxWidth: colW - 20 });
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
    pen.text(number(locale, s.value), x + w / 2, y + 22, { size: BODY, weight: 800, align: 'center' });
    pen.text(st(locale, s.label).toUpperCase(), x + w / 2, y + 35, { size: SMALL, weight: 700, align: 'center', color: pen.ink.muted, spacing: 0.4 });
  });
}

/** strip draws a unit's place in its level as a short line: done, here, still to come. */
function strip(pen: Pen, locale: Locale, at: number, of: number, level: number, y: number) {
  const x = (i: number) => PAD + 6 + (i * (INNER - 12)) / Math.max(of - 1, 1);
  pen.path(pen.ink.line, 4, (c) => {
    c.moveTo(x(0), y);
    c.lineTo(x(of - 1), y);
  }, true);
  pen.path(pen.ink.accent, 4, (c) => {
    c.moveTo(x(0), y);
    c.lineTo(x(at - 1), y);
  });
  for (let i = 0; i < of; i++) {
    if (i < at - 1) pen.dot(x(i), y, 3.5, pen.ink.accent);
    if (i > at - 1) pen.dot(x(i), y, 3, pen.ink.bg, pen.ink.line, 1.5);
  }
  pen.dot(x(at - 1), y, 7, pen.ink.bg, pen.ink.accent, 3);
  pen.text(st(locale, 'unitOf', { n: at, of }), PAD, y + 20, { size: SMALL, weight: 700, color: pen.ink.ink });
  pen.text(st(locale, 'levelEnd', { level }), GRID - PAD, y + 20, { size: SMALL, weight: 700, color: pen.ink.muted, align: 'right' });
}

type UnitCard = Extract<ShareCard, { kind: 'unit' }>;
type LevelCard = Extract<ShareCard, { kind: 'hsk' }>;
type StreakCard = Extract<ShareCard, { kind: 'streak' }>;
type InviteCard = Extract<ShareCard, { kind: 'invite' }>;

/** goalOf is a unit's can-do phrase in the card's language, or its title when it has none. */
const goalOf = (id: string, locale: Locale) => UNIT_GOALS[id]?.[locale];

/* ---------------- Proof: what I can do now ---------------- */

function proofUnit(pen: Pen, card: UnitCard, story: boolean, locale: Locale, name: string) {
  const kickerText = st(locale, 'unitChip', { level: card.unit.level, n: card.number });
  const boxTop = (() => {
    kicker(pen, kickerText, name, locale);
    const y = headline(pen, st(locale, 'proofUnit', { goal: card.goal[locale] }), 50, {
      size: story ? 32 : 25,
      maxLines: story ? 4 : 3,
      min: story ? 22 : 18,
    });
    return y + (story ? 26 : 18);
  })();
  const boxH = story ? 96 : 82;
  pen.box(PAD, boxTop, INNER, boxH, 15, pen.ink.bg, pen.ink.line);
  tag(pen, `${zh(ZH.canSay)} · ${st(locale, 'tagSay')}`, PAD + 12, boxTop);
  pen.text(card.line.pinyin, PAD + 14, boxTop + 24, { size: SMALL, color: pen.ink.muted });
  const zhBase = fitZh(pen, card.line.zh, PAD + 14, boxTop + 26, INNER - 28);
  const gloss = card.line.gloss[locale];
  pen.text(gloss, PAD + 14, zhBase + (story ? 20 : 17), { size: SMALL, color: pen.ink.muted, maxWidth: INNER - 28 });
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
  const boxTop = (() => {
    kicker(pen, st(locale, 'levelChip'), name, locale);
    let y = headline(pen, title, 50, { size: story ? 32 : 26, maxLines: 2 });
    const lines = pen.wrap(facts, INNER, 12, 500).slice(0, 2);
    lines.forEach((line, i) => pen.text(line, PAD, y + 22 + i * 16, { size: BODY, weight: 500, color: pen.ink.muted }));
    y += 22 + (lines.length - 1) * 16 + (story ? 26 : 18);
    return y;
  })();
  const goals = card.goals.slice(0, story ? 6 : 4).map((g) => g[locale]);
  const boxH = 22 + Math.ceil(goals.length / 2) * 22;
  pen.box(PAD, boxTop, INNER, boxH, 15, pen.ink.bg, pen.ink.line);
  tag(pen, st(locale, 'tagCan'), PAD + 12, boxTop);
  checks(pen, goals, PAD + 12, boxTop + 15, INNER - 24, 2);
  if (!story) return;
  tiles(pen, locale, card.stats, boxTop + boxH + 22);
  const line = levelLine(card);
  const base = fitZh(pen, line, PAD, boxTop + boxH + 96, INNER);
  if (!card.byTest) pen.text(st(locale, 'levelGloss', { level: card.level }), PAD, base + 22, { size: BODY, color: pen.ink.muted });
}

function proofStreak(pen: Pen, card: StreakCard, story: boolean, locale: Locale, name: string) {
  const words = card.stats.find((s) => s.label === 'words')?.value ?? 0;
  const got = [
    words > 0 ? st(locale, 'gotWords', { n: number(locale, words) }) : '',
    card.units > 0 ? st(locale, 'gotUnits', { n: card.units }) : '',
    card.goal ? st(locale, 'gotGoal', { goal: card.goal[locale] }) : '',
  ].filter(Boolean);
  const boxTop = (() => {
    kicker(pen, st(locale, 'streakChip'), name, locale);
    const y = headline(pen, st(locale, 'proofStreak', { days: number(locale, card.days) }), 50, {
      size: story ? 34 : 28,
      maxLines: 2,
    });
    return y + (story ? 26 : 18);
  })();
  const boxH = got.length > 0 ? 22 + got.length * 22 : 0;
  let y = boxTop;
  if (boxH > 0) {
    pen.box(PAD, boxTop, INNER, boxH, 15, pen.ink.bg, pen.ink.line);
    tag(pen, st(locale, 'tagGot'), PAD + 12, boxTop);
    checks(pen, got, PAD + 12, boxTop + 15, INNER - 24, 1);
    y += boxH;
  }
  if (!story) return;
  y = fitZh(pen, `${zh(ZH.streak)} ${card.days} ${zh(ZH.streakEnd)}`, PAD, y + 22, INNER);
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
function fork(pen: Pen, locale: Locale, x: number, y: number, h: number, extra?: string) {
  const roads = [...LINES.map((l) => l.name[locale]), ...(extra ? [extra] : [])];
  const end = GRID - PAD;
  roads.forEach((road, i) => {
    const ty = y - h + (i * h) / Math.max(roads.length - 1, 1);
    pen.path(pen.ink.line, 2, (c) => {
      c.moveTo(x, y);
      c.bezierCurveTo(x + (end - x) * 0.45, y, x + (end - x) * 0.45, ty, end, ty);
    }, true);
    const labelWidth = pen.width(road, SMALL, 800);
    pen.box(end - labelWidth - 2, ty - 16, labelWidth + 3, 11, 0, pen.ink.bg);
    pen.text(road, end, ty - 7, { size: SMALL, weight: 800, color: pen.ink.muted, align: 'right' });
  });
}

/** RouteStop is one station on a route card. */
type RouteStop = { title: string; sub: string; state: 'done' | 'now' | 'next' };

/** stops draws stations down a vertical line; the current one carries the learner's sentence. */
function stops(pen: Pen, locale: Locale, list: readonly RouteStop[], top: number, gap: number, sentence: string | null): number {
  const x = PAD + 8;
  const color = pen.ink.accent;
  let y = top;
  const ys = list.map((s) => {
    const at = y;
    y += gap + (s.state === 'now' && sentence ? 20 : 0);
    return at;
  });
  list.forEach((s, i) => {
    if (i === list.length - 1) return;
    pen.path(list[i + 1].state === 'next' ? pen.ink.line : color, 5, (c) => {
      c.moveTo(x, ys[i]);
      c.lineTo(x, ys[i + 1]);
    }, list[i + 1].state === 'next');
  });
  list.forEach((s, i) => {
    const sy = ys[i];
    if (s.state === 'done') pen.dot(x, sy, 6, color, pen.ink.bg, 2.5);
    if (s.state === 'now') {
      pen.dot(x, sy, 9, pen.ink.bg, color, 4);
    }
    if (s.state === 'next') pen.dot(x, sy, 6, pen.ink.bg, pen.ink.line, 2.5, [2, 2.5]);
    pen.text(s.title, x + 20, sy + 1, { size: BODY, weight: 800 });
    if (s.state === 'now') {
      const w = pen.width(s.title, BODY, 800);
      const pill = st(locale, 'here').toUpperCase();
      const pw = pen.width(pill, SMALL, 900, SANS, 0.6) + 10;
      if (x + 20 + w + 8 + pw < GRID - PAD) {
        pen.box(x + 20 + w + 7, sy - 9, pw, 13, 4, pen.ink.bg, pen.ink.line);
        pen.text(pill, x + 20 + w + 12, sy + 1, { size: SMALL, weight: 900, color: pen.ink.ink, spacing: 0.6 });
      }
    }
    const sub = s.state === 'now' && sentence ? sentence : s.sub;
    if (s.state === 'now' && sentence) fitZh(pen, sub, x + 20, sy + 3, GRID - PAD - x - 20);
    if (!(s.state === 'now' && sentence)) pen.text(sub, x + 20, sy + 15, { size: SMALL, color: pen.ink.muted });
  });
  return ys[ys.length - 1];
}

/** routeHeadline draws a white opening and an accent-coloured second part, each wrapped; returns the last baseline. */
function routeHeadline(pen: Pen, first: string, second: string, top: number, size: number, maxLines: number): number {
  let s = size;
  const count = (n: number) => (first ? pen.wrap(first, INNER, n, 800).length : 0) + pen.wrap(second, INNER, n, 800).length;
  while (count(s) > maxLines && s > 16) s -= 1;
  pen.titleSize = s;
  const lead = s * 1.15;
  let y = top + s * 0.85;
  const opening = first ? pen.wrap(first, INNER, s, 800) : [];
  const lines = [...opening, ...pen.wrap(second, INNER, s, 800)];
  lines.forEach((line, i) => {
    if (i > 0) y += lead;
    pen.title(line, y, !!first && i >= opening.length);
  });
  return y;
}

function routeUnit(pen: Pen, card: UnitCard, story: boolean, locale: Locale, name: string) {
  kicker(pen, `${st(locale, 'routeKicker')} · HSK ${card.unit.level}`, name, locale);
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
  const origin = Math.min(y + 100, pen.height - 72);
  const rise = Math.min(70, origin - y - 30);
  if (rise < 54) return;
  pen.path(pen.ink.line, 5, (c) => {
    c.moveTo(PAD + 8, y + 26);
    c.lineTo(PAD + 8, origin);
  }, true);
  fork(pen, locale, PAD + 8, origin, rise);
}

function routeLevel(pen: Pen, card: LevelCard, story: boolean, locale: Locale, name: string) {
  kicker(pen, st(locale, 'levelChip'), name, locale);
  const big = story ? 30 : 24;
  let y = 50 + big * 0.85;
  if (card.minutes > 0) {
    pen.text('0 →', PAD, y, { size: big, weight: 800 });
    pen.text(`HSK ${card.level}`, PAD + pen.width('0 → ', big, 800), y, { size: big, weight: 800, color: pen.ink.accent });
    pen.titleSize = big;
    y += 20;
    pen.text(st(locale, 'routeLevelTime', { time: studyTime(locale, card.minutes) }), PAD, y, { size: BODY, weight: 800 });
  }
  if (card.minutes === 0) y = routeHeadline(pen, '', st(locale, 'proofLevelTest', { level: card.level }), 50, big, 2);
  // The completed line runs in from the left to the level's station; every road on from it is still open.
  const h = story ? 176 : Math.min(96, 218 - y);
  const base = y + h + (story ? 28 : 16);
  const station = PAD + (story ? 104 : 90);
  pen.path(pen.ink.accent, 6, (c) => {
    c.moveTo(PAD, base);
    c.lineTo(station, base);
  });
  [0, 0.33, 0.66].forEach((t) => pen.dot(PAD + t * (station - PAD), base, 4.5, pen.ink.accent, pen.ink.bg, 2.5));
  const next = card.next ? `HSK ${card.next}` : undefined;
  fork(pen, locale, station, base, h - 8, next);
  pen.dot(station, base, 11, pen.ink.bg, pen.ink.accent, 3);
  pen.text(String(card.level), station, base + 4, { size: SMALL, weight: 900, color: pen.ink.ink, align: 'center' });
  if (!story) return;
  const words = card.stats.find((s) => s.label === 'words')?.value ?? 0;
  const units = card.stats.find((s) => s.label === 'units')?.value ?? 0;
  const boxTop = base + 30;
  pen.box(PAD, boxTop, INNER, 56, 12, pen.ink.bg, pen.ink.line);
  const line = levelLine(card);
  fitZh(pen, line, PAD + 12, boxTop + 4, INNER - 24);
  pen.text(st(locale, 'levelFacts', { words: number(locale, words), units }), PAD + 12, boxTop + 44, { size: SMALL, color: pen.ink.muted });
}

function routeStreak(pen: Pen, card: StreakCard, story: boolean, locale: Locale, name: string) {
  kicker(pen, st(locale, 'streakChip'), name, locale);
  const y = routeHeadline(pen, '', st(locale, 'routeStreak', { days: number(locale, card.days) }), 50, story ? 26 : 21, 3);
  // A winding road: right, down, left, down, right to today, then dotted on to tomorrow.
  const top = y + (story ? 44 : 32);
  const row = story ? 62 : Math.min(30, (pen.height - 95 - top) / 2);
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
  pen.path(pen.ink.line, 4, (c) => {
    c.moveTo(today + 14, top + row * 2);
    c.lineTo(r, top + row * 2);
  }, true);
  pen.dot(l, top, 6, color);
  pen.dot(today, top + row * 2, 9, pen.ink.bg, color, 4);
  pen.text(st(locale, 'day', { n: 1 }), l, top - 12, { size: SMALL, weight: 800 });
  pen.text(st(locale, 'day', { n: number(locale, card.days) }), today, top + row * 2 + 28, { size: SMALL, weight: 800, align: 'center' });
  if (!story) return;
  const words = card.stats.find((s) => s.label === 'words')?.value ?? 0;
  const boxTop = top + row * 2 + 46;
  const facts = [words > 0 ? `${number(locale, words)} ${st(locale, 'words')}` : '', card.units > 0 ? `${card.units} ${st(locale, 'units')}` : ''].filter(Boolean).join(' · ');
  const goal = card.goal ? st(locale, 'gotGoal', { goal: card.goal[locale] }) : '';
  const boxH = 40 + (facts ? 16 : 0) + (goal ? 16 : 0);
  pen.box(PAD, boxTop, INNER, boxH, 12, pen.ink.bg, pen.ink.line);
  let by = fitZh(pen, `${zh(ZH.streak)} ${card.days} ${zh(ZH.streakEnd)}`, PAD + 12, boxTop + 4, INNER - 24);
  if (facts) pen.text(facts, PAD + 12, (by += 18), { size: SMALL, color: pen.ink.muted });
  if (goal) pen.text(goal, PAD + 12, (by += 16), { size: SMALL, weight: 700 });
}

/**
 * routeInvite asks a friend along: what the app gives them as the headline, then the learner's
 * own stretch of the HSK line with "I'm here", the other lines branching off, and the daily cost.
 */
function routeInvite(pen: Pen, card: InviteCard, story: boolean, locale: Locale, name: string) {
  kicker(pen, st(locale, 'routeKicker'), name, locale);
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
  const branches = rise >= 54;
  if (branches) {
    pen.path(pen.ink.line, 5, (c) => {
      c.moveTo(PAD + 8, y + 26);
      c.lineTo(PAD + 8, origin);
    }, true);
    fork(pen, locale, PAD + 8, origin, rise);
  }
  const boxTop = Math.min(branches ? origin + 36 : y + 48, pen.height - 120);
  pen.box(PAD, boxTop, INNER, 54, 12, pen.ink.bg, pen.ink.line);
  pen.text(st(locale, 'inviteDaily'), PAD + 14, boxTop + 23, { size: BODY, weight: 800 });
  pen.text(st(locale, 'free'), PAD + 14, boxTop + 41, { size: SMALL, color: pen.ink.muted });
}

/** capital starts a can-do phrase with a capital letter for use as a list item. */
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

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
  const palette = paletteFor(card, route);
  const height = size.h / scale;
  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, GRID, height);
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
