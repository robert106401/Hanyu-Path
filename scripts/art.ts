// Word pictures and badges as image files: keeps data/art-ids.json, src/art/wordImages.ts and docs/art-list.csv
// in step with the images in assets/art/words/, and src/art/badgeImages.ts with assets/art/badges/. See docs/art-guide.md.
//
//   npm run art:sync      assign ids to new words, regenerate the registry and the list (writes files)
//   npm run art:missing   list every word that still has no image, unit by unit
//   (npm run check:content runs the same checks without writing and reports the totals)
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { COURSE } from '../src/content/course';
import { LINES, TRACK_UNITS } from '../src/content/lines';

/** HSK_LEVELS lists the course's HSK levels, each of which may have a station picture. */
const HSK_LEVELS = [...new Set(COURSE.map((u) => u.level))];
import { getWord, type WordId } from '../src/content/words';
import { BADGES } from '../src/state/achievements';

const IDS_FILE = 'data/art-ids.json';
const IMAGE_DIR = 'assets/art/words';
const REGISTRY_FILE = 'src/art/wordImages.web.ts';
/**
 * NATIVE_REGISTRY_FILE is the phone apps' twin of the registry. An over-the-air update can carry at most
 * 1,000 files per platform, far fewer than the word pictures, so the phones load each picture from the
 * website instead of bundling it. The address is where the web build puts the file: Metro names it by
 * the md5 of its content, so a redrawn picture gets a new address and no phone keeps a stale copy.
 */
const NATIVE_REGISTRY_FILE = 'src/art/wordImages.ts';
/** ART_HOST serves the web build, and with it every word picture the phone apps load. */
const ART_HOST = 'https://mandarinlines.com';
const LIST_FILE = 'docs/art-list.csv';
const SCENE_DIR = 'src/components/scenes';
const BADGE_DIR = 'assets/art/badges';
const BADGE_REGISTRY_FILE = 'src/art/badgeImages.ts';
const STATION_DIR = 'assets/art/stations';
const STATION_REGISTRY_FILE = 'src/art/stationImages.ts';

/** ART_SPEC is the one image format every word picture uses; docs/art-guide.md explains why. */
export const ART_SPEC = { width: 400, height: 300, maxBytes: 23 * 1024, ext: 'webp' } as const;

/** BADGE_SPEC is the format of badge images: square, transparent, small enough for a grid of 22. */
export const BADGE_SPEC = { width: 256, height: 256, maxBytes: 12 * 1024, ext: 'webp' } as const;

/** STATION_SPEC is the format of a line station's banner (docs/image-spec.md §2.6): wide, opaque, small. */
export const STATION_SPEC = { width: 720, height: 240, maxBytes: 24 * 1024, ext: 'webp' } as const;

/** LOCKED_SUFFIX marks the greyed file a badge shows before it is earned (first-lesson-locked.webp). */
const LOCKED_SUFFIX = '-locked';

/** Priority says whether the app needs a picture for a word (HSK 1–4 and the life/work/study lines) or merely may show one (HSK 5–6). */
const Priority = { Core: 'core', Optional: 'optional' } as const;
type Priority = (typeof Priority)[keyof typeof Priority];

/** Status says what a learner sees for the word today. */
const Status = { Image: 'image', Svg: 'svg', Hanzi: 'hanzi-card' } as const;
type Status = (typeof Status)[keyof typeof Status];

type Scene = { file: string; line: number; parts: string[] };
type Slot = { id: WordId; slug: string; unit: string; priority: Priority; scene?: Scene; status: Status };

/**
 * ArtReport is what check:content prints. errors fail the check (a bad image, or a registry that no longer
 * matches the images); outdated only lists generated files that new words have made old, which art:sync fixes.
 */
export type ArtReport = { errors: string[]; slots: Slot[]; outdated: string[] };

// Drawing primitives say nothing about the picture; the named helpers (Walker, Bus, School…) do.
const PRIMITIVES = new Set([
  'G', 'Path', 'Rect', 'Circle', 'Ellipse', 'Line', 'Polygon', 'Polyline', 'SvgText', 'Text', 'TSpan', 'Defs',
  'LinearGradient', 'RadialGradient', 'Stop', 'ClipPath', 'Mask', 'Use', 'Svg',
]);
const STOPWORDS = new Set([
  'to', 'a', 'an', 'the', 'be', 'of', 'one', 'sb', 'sth', 'someone', 'something', 'some', 's', 'i', 'it', 'is', 'm', 're',
  't', 'll', 've', 'd', 'that', 'this', 'for', 'in', 'on', 'at', 'with', 'and', 'or', 'as', 'by',
]);

/** scenes finds every SVG scene in src/components/scenes/ with its file, line and the helpers it draws with. */
function scenes(): Map<string, Scene> {
  const found = new Map<string, Scene>();
  for (const file of readdirSync(SCENE_DIR).sort()) {
    const lines = readFileSync(`${SCENE_DIR}/${file}`, 'utf8').split('\n');
    let current: { id: string; scene: Scene } | undefined;
    for (const [i, text] of lines.entries()) {
      const start = /^ {2}'?([^\s:'/]+)'?: \(\) =>/.exec(text);
      if (start) {
        current = { id: start[1], scene: { file: `${SCENE_DIR}/${file}`, line: i + 1, parts: [] } };
        found.set(current.id, current.scene);
      }
      if (!current) continue;
      if (/^\};?$/.test(text)) current = undefined;
      for (const [, tag] of text.matchAll(/<([A-Z][A-Za-z0-9]*)/g))
        if (!PRIMITIVES.has(tag) && !current?.scene.parts.includes(tag)) current?.scene.parts.push(tag);
    }
  }
  return found;
}

/** slugFor turns a word into a readable ASCII file name: toneless pinyin plus the first real English word of its meaning. */
function slugFor(id: WordId, taken: Set<string>): string {
  const w = getWord(id);
  const pinyin = w.pinyin
    .normalize('NFD')
    .replace(/ü/g, 'v')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const meaning = w.gloss.en
    .toLowerCase()
    .split(/[^a-z]+/)
    .find((s) => s && !STOPWORDS.has(s));
  const base = [pinyin, meaning].filter(Boolean).join('-').slice(0, 40).replace(/-$/, '') || 'word';
  let slug = base;
  for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
  return slug;
}

/** webpSize reads the pixel size from a WebP header (lossy VP8, lossless VP8L or extended VP8X). */
function webpSize(b: Buffer): { width: number; height: number } | undefined {
  if (b.length < 30 || b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') return undefined;
  const chunk = b.toString('ascii', 12, 16);
  if (chunk === 'VP8 ') return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
  if (chunk === 'VP8L') {
    const bits = b.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (chunk === 'VP8X') return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
  return undefined;
}

const csvCell = (v: string | number) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));

/** buildArt works out every picture slot and the files that should exist; it writes nothing. */
function buildArt() {
  const errors: string[] = [];
  const ids: Record<string, string> = existsSync(IDS_FILE) ? JSON.parse(readFileSync(IDS_FILE, 'utf8')) : {};
  const drawn = scenes();

  // Every word a unit teaches gets a slot, under the first unit that teaches it; then any drawn word no unit teaches (exam pictures).
  const slots = new Map<WordId, Omit<Slot, 'slug' | 'status'>>();
  for (const unit of [...COURSE, ...TRACK_UNITS])
    for (const id of unit.lessons.flatMap((l) => l.teaches)) {
      if (slots.has(id)) continue;
      const core = unit.level <= 4 || !unit.id.startsWith('hsk');
      slots.set(id, { id, unit: unit.id, priority: core ? Priority.Core : Priority.Optional, scene: drawn.get(id) });
    }
  for (const [id, scene] of drawn)
    if (!slots.has(id as WordId)) slots.set(id as WordId, { id: id as WordId, unit: '', priority: Priority.Core, scene });

  // Ids are append-only: a word keeps its file name forever, new words get the next free one.
  const nextIds = { ...ids };
  const taken = new Set(Object.values(ids));
  for (const id of slots.keys()) {
    if (nextIds[id]) continue;
    nextIds[id] = slugFor(id, taken);
    taken.add(nextIds[id]);
  }

  const bySlug = new Map(Object.entries(nextIds).map(([id, slug]) => [slug, id]));
  const images = new Set<string>();
  for (const file of existsSync(IMAGE_DIR) ? readdirSync(IMAGE_DIR).sort() : []) {
    if (file.startsWith('.')) continue;
    const path = `${IMAGE_DIR}/${file}`;
    const slug = file.replace(new RegExp(`\\.${ART_SPEC.ext}$`), '');
    if (slug === file) {
      errors.push(`${path}: only .${ART_SPEC.ext} files belong here`);
      continue;
    }
    if (!bySlug.has(slug)) {
      errors.push(`${path}: no word has the id "${slug}" (see docs/art-list.csv)`);
      continue;
    }
    const bytes = statSync(path).size;
    if (bytes > ART_SPEC.maxBytes)
      errors.push(`${path}: ${bytes} bytes, the limit is ${ART_SPEC.maxBytes} bytes (${ART_SPEC.maxBytes / 1024} KB)`);
    const size = webpSize(readFileSync(path));
    if (!size) errors.push(`${path}: not a WebP file`);
    else if (size.width !== ART_SPEC.width || size.height !== ART_SPEC.height)
      errors.push(`${path}: ${size.width}×${size.height}, must be ${ART_SPEC.width}×${ART_SPEC.height}`);
    images.add(slug);
  }

  const full: Slot[] = [...slots.values()].map((s) => {
    const slug = nextIds[s.id];
    const status = images.has(slug) ? Status.Image : s.scene ? Status.Svg : Status.Hanzi;
    return { ...s, slug, status };
  });

  const imaged = Object.entries(nextIds).filter(([, slug]) => images.has(slug));
  const registry = [
    '// Generated by `npm run art:sync` from assets/art/words/ and data/art-ids.json. Do not edit by hand.',
    "import type { ImageSourcePropType } from 'react-native';",
    "import type { WordId } from '../content/words';",
    '',
    '/** WORD_IMAGES maps each word that has a drawn image to its file; WordPicture shows it when the learner picks illustrations. */',
    'export const WORD_IMAGES: Partial<Record<WordId, ImageSourcePropType>> = {',
    ...imaged.map(([id, slug]) => `  '${id}': require('../../${IMAGE_DIR}/${slug}.${ART_SPEC.ext}'),`),
    '};',
    '',
  ].join('\n');

  const nativeRegistry = [
    '// Generated by `npm run art:sync` from assets/art/words/ and data/art-ids.json. Do not edit by hand.',
    '// The phone apps load word pictures from the website; the web build bundles them (wordImages.web.ts).',
    "import type { ImageSourcePropType } from 'react-native';",
    "import type { WordId } from '../content/words';",
    '',
    '/** WORD_IMAGES maps each word that has a drawn image to its address on the website; WordPicture shows it when the learner picks illustrations. */',
    'export const WORD_IMAGES: Partial<Record<WordId, ImageSourcePropType>> = {',
    ...imaged.map(([id, slug]) => {
      const file = `${IMAGE_DIR}/${slug}.${ART_SPEC.ext}`;
      const hash = createHash('md5').update(readFileSync(file)).digest('hex');
      return `  '${id}': { uri: '${ART_HOST}/assets/${IMAGE_DIR}/${slug}.${hash}.${ART_SPEC.ext}' },`;
    }),
    '};',
    '',
  ].join('\n');

  const header = ['file', 'word', 'pinyin', 'english', 'level', 'unit', 'priority', 'status', 'svg_source', 'svg_parts'];
  const list = [
    header.join(','),
    ...full.map((s) => {
      const w = getWord(s.id);
      const source = s.scene ? `${s.scene.file}:${s.scene.line}` : '';
      return [`${s.slug}.${ART_SPEC.ext}`, w.hanzi, w.pinyin, w.gloss.en, w.level, s.unit, s.priority, s.status, source, s.scene?.parts.join(' ') ?? '']
        .map(csvCell)
        .join(',');
    }),
    '',
  ].join('\n');

  const idsJson = `{\n${Object.entries(nextIds)
    .map(([id, slug]) => `  ${JSON.stringify(id)}: ${JSON.stringify(slug)}`)
    .join(',\n')}\n}\n`;

  const outputs: Record<string, string> = {
    [IDS_FILE]: idsJson,
    [REGISTRY_FILE]: registry,
    [NATIVE_REGISTRY_FILE]: nativeRegistry,
    [LIST_FILE]: list,
    [BADGE_REGISTRY_FILE]: badgeRegistry(errors),
    [STATION_REGISTRY_FILE]: stationRegistry(errors),
  };
  return { errors, slots: full, outputs };
}

/**
 * badgeRegistry checks assets/art/badges/ and returns src/art/badgeImages.ts. A badge is listed only when
 * both its earned and its locked file exist, so the app never mixes a painted badge with a drawn one.
 */
function badgeRegistry(errors: string[]): string {
  const ids = new Set(BADGES.map((b) => b.id));
  const files = new Set<string>();
  for (const file of existsSync(BADGE_DIR) ? readdirSync(BADGE_DIR).sort() : []) {
    if (file.startsWith('.')) continue;
    const path = `${BADGE_DIR}/${file}`;
    const name = file.replace(new RegExp(`\\.${BADGE_SPEC.ext}$`), '');
    if (name === file) {
      errors.push(`${path}: only .${BADGE_SPEC.ext} files belong here`);
      continue;
    }
    if (!ids.has(name.replace(new RegExp(`${LOCKED_SUFFIX}$`), ''))) {
      errors.push(`${path}: no badge has this id (see src/state/achievements.ts)`);
      continue;
    }
    const bytes = statSync(path).size;
    if (bytes > BADGE_SPEC.maxBytes)
      errors.push(`${path}: ${Math.round(bytes / 1024)} KB, the limit is ${BADGE_SPEC.maxBytes / 1024} KB`);
    const size = webpSize(readFileSync(path));
    if (!size) errors.push(`${path}: not a WebP file`);
    else if (size.width !== BADGE_SPEC.width || size.height !== BADGE_SPEC.height)
      errors.push(`${path}: ${size.width}×${size.height}, must be ${BADGE_SPEC.width}×${BADGE_SPEC.height}`);
    files.add(name);
  }
  const painted = BADGES.filter((b) => files.has(b.id) && files.has(b.id + LOCKED_SUFFIX));
  const file = (name: string) => `require('../../${BADGE_DIR}/${name}.${BADGE_SPEC.ext}')`;
  return [
    '// Generated by `npm run art:sync` from assets/art/badges/. Do not edit by hand.',
    "import type { ImageSourcePropType } from 'react-native';",
    '',
    '/** BADGE_IMAGES maps each badge with a painted image to its earned and locked files; BadgeSeal draws the rest. */',
    'export const BADGE_IMAGES: Partial<Record<string, { earned: ImageSourcePropType; locked: ImageSourcePropType }>> = {',
    ...painted.map((b) => `  '${b.id}': { earned: ${file(b.id)}, locked: ${file(b.id + LOCKED_SUFFIX)} },`),
    '};',
    '',
  ].join('\n');
}

/**
 * stationRegistry checks assets/art/stations/ and returns src/art/stationImages.ts. Each file is named
 * <line>-<section> after a section of a branch line, or hsk-hsk<n> for an HSK level, so a renamed
 * section shows up as an error here.
 */
function stationRegistry(errors: string[]): string {
  const ids = new Set([...LINES.flatMap((l) => l.sections.map((s) => `${l.id}-${s.id}`)), ...HSK_LEVELS.map((n) => `hsk-hsk${n}`)]);
  const names: string[] = [];
  for (const file of existsSync(STATION_DIR) ? readdirSync(STATION_DIR).sort() : []) {
    if (file.startsWith('.')) continue;
    const path = `${STATION_DIR}/${file}`;
    const name = file.replace(new RegExp(`\\.${STATION_SPEC.ext}$`), '');
    if (name === file) {
      errors.push(`${path}: only .${STATION_SPEC.ext} files belong here`);
      continue;
    }
    if (!ids.has(name)) {
      errors.push(`${path}: no line section has this id (see src/content/lines.ts)`);
      continue;
    }
    const bytes = statSync(path).size;
    if (bytes > STATION_SPEC.maxBytes)
      errors.push(`${path}: ${Math.round(bytes / 1024)} KB, the limit is ${STATION_SPEC.maxBytes / 1024} KB`);
    const size = webpSize(readFileSync(path));
    if (!size) errors.push(`${path}: not a WebP file`);
    else if (size.width !== STATION_SPEC.width || size.height !== STATION_SPEC.height)
      errors.push(`${path}: ${size.width}×${size.height}, must be ${STATION_SPEC.width}×${STATION_SPEC.height}`);
    names.push(name);
  }
  return [
    '// Generated by `npm run art:sync` from assets/art/stations/. Do not edit by hand.',
    "import type { ImageSourcePropType } from 'react-native';",
    '',
    '/** STATION_IMAGES maps a branch line section ("life-eat") to the banner shown under its station strip. */',
    'export const STATION_IMAGES: Partial<Record<string, ImageSourcePropType>> = {',
    ...names.map((n) => `  '${n}': require('../../${STATION_DIR}/${n}.${STATION_SPEC.ext}'),`),
    '};',
    '',
  ].join('\n');
}

/** checkArt reports image problems, how many pictures are drawn and which generated files are out of date; it writes nothing. */
export function checkArt(): ArtReport {
  const { errors, slots, outputs } = buildArt();
  const stale = Object.entries(outputs)
    .filter(([file, text]) => !existsSync(file) || readFileSync(file, 'utf8') !== text)
    .map(([file]) => file);
  // The registry decides what the app shows, so it must match the images; the id file and the list
  // only fall behind when a content change adds words, which must not block that change.
  if (stale.includes(NATIVE_REGISTRY_FILE)) errors.push(`${NATIVE_REGISTRY_FILE} does not match ${IMAGE_DIR}/: run npm run art:sync`);
  if (stale.includes(REGISTRY_FILE)) errors.push(`${REGISTRY_FILE} does not match ${IMAGE_DIR}/: run npm run art:sync`);
  if (stale.includes(BADGE_REGISTRY_FILE)) errors.push(`${BADGE_REGISTRY_FILE} does not match ${BADGE_DIR}/: run npm run art:sync`);
  if (stale.includes(STATION_REGISTRY_FILE)) errors.push(`${STATION_REGISTRY_FILE} does not match ${STATION_DIR}/: run npm run art:sync`);
  return { errors, slots, outdated: stale.filter((f) => f !== REGISTRY_FILE && f !== NATIVE_REGISTRY_FILE && f !== BADGE_REGISTRY_FILE && f !== STATION_REGISTRY_FILE) };
}

/** summarise counts, per HSK level and per line, how many word pictures are images yet ("HSK 1 12/306"). */
export function summarise(slots: Slot[]): string[] {
  const groups = new Map<string, { total: number; done: number }>();
  for (const s of slots) {
    const key = /^hsk\d/.exec(s.unit)?.[0].toUpperCase().replace('HSK', 'HSK ') ?? (s.unit.split('-')[0] || 'other');
    const g = groups.get(key) ?? { total: 0, done: 0 };
    g.total++;
    if (s.status === Status.Image) g.done++;
    groups.set(key, g);
  }
  return [...groups].map(([key, g]) => `${key} ${g.done}/${g.total}`);
}

function main() {
  const mode = process.argv[2];
  if (mode === 'missing') {
    const byUnit = new Map<string, string[]>();
    for (const s of buildArt().slots.filter((s) => s.status !== Status.Image))
      byUnit.set(s.unit || 'other', [...(byUnit.get(s.unit || 'other') ?? []), `${getWord(s.id).hanzi} ${s.slug}`]);
    for (const [unit, words] of byUnit) console.log(`${unit} (${words.length}): ${words.join(', ')}`);
    return;
  }
  if (mode !== 'sync') throw new Error('usage: tsx scripts/art.ts sync|missing');
  const { errors, slots, outputs } = buildArt();
  mkdirSync('src/art', { recursive: true });
  mkdirSync(IMAGE_DIR, { recursive: true });
  for (const [file, text] of Object.entries(outputs)) writeFileSync(file, text);
  console.log(`word pictures that are images: ${summarise(slots).join(', ')}`);
  for (const e of errors) console.log(`✗ ${e}`);
  process.exit(errors.length ? 1 : 0);
}

if (process.argv[1]?.endsWith('art.ts')) main();
