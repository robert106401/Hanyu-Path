import { ALL_UNITS } from './lines';
import { skillOf, exerciseKey, type Skill } from './lookup';
import { isWordToken, sentenceText } from './sentence';
import { ExerciseKind as K, type Exercise, type Gloss, type GrammarCard, type HskLevel, type Locale, type Sentence, type Unit } from './types';
import { getWord } from './words';

/**
 * Tag labels an exercise for weak-spot statistics: either a 2025 syllabus grammar point ("g:191")
 * or the question type it trains ("t:skillTones"). Tags are plain strings so they can be saved in progress.
 */
export type Tag = `g:${number}` | `t:${Skill}`;

/** TagRef is a tag read back into what it names. */
export type TagRef = { kind: 'grammar'; point: number } | { kind: 'type'; skill: Skill };

/** grammarTag builds the tag of a syllabus grammar point. */
export const grammarTag = (point: number): Tag => `g:${point}`;

/** typeTag builds the tag of a question type. */
export const typeTag = (skill: Skill): Tag => `t:${skill}`;

/** readTag tells what a tag names; it returns null for anything that is not a tag. */
export function readTag(tag: string): TagRef | null {
  const [kind, rest] = tag.split(':');
  if (kind === 'g' && /^\d+$/.test(rest ?? '')) return { kind: 'grammar', point: Number(rest) };
  if (kind === 't' && rest) return { kind: 'type', skill: rest as Skill };
  return null;
}

/** isTag checks a stored string is a well-formed tag. */
export const isTag = (v: string): v is Tag => readTag(v) !== null;

/** CardPoints is a grammar card together with the syllabus points its title cites. */
type CardPoints = { card: GrammarCard; points: readonly number[]; lessonId: string };

/**
 * cardPoints reads the syllabus numbers a card cites at the start of its title,
 * e.g. "〔三级 168、234〕" or "〔一级 17、64–66〕"; cards without one cite nothing.
 */
export function cardPoints(card: GrammarCard): number[] {
  const ref = /^〔[^〕\d]*([\d、,–\-\s]+)〕/.exec(card.title.en)?.[1];
  if (!ref) return [];
  return ref.split(/[、,]/).flatMap((part) => {
    const [from, to] = part.trim().split(/[–-]/).map(Number);
    if (!from) return [];
    if (!to) return [from];
    return Array.from({ length: to - from + 1 }, (_, i) => from + i);
  });
}

/** HANZI_GROUP finds a run of hanzi, with slash-separated alternatives ("吃/喝", "还是 / 或者"). */
export const HANZI_GROUP = /[\u4e00-\u9fff]+(?:\s*\/\s*[\u4e00-\u9fff]+)*/g;

/** PLACEHOLDERS are Chinese grammar terms some patterns use as slots (主语 + 动词); they are not anchors. */
export const PLACEHOLDERS = new Set(['主语', '谓语', '宾语', '动词', '名词', '形容词', '数词', '量词', '副词', '代词', '方位', '读轻声', '动词短语', '名词短语', '句子', '数量', '时间', '处所']);

/** VARIANT_BREAK splits a pattern into the variants it lists: "A · B", "A；B", "A ｜ B", "A → B", "A = B", "A  /  B". */
const VARIANT_BREAK = /\s+·\s+|[；;｜|→=]|\s{2,}\/\s{2,}|　·　/;

/**
 * patternKeys reads the Chinese anchors of a card's pattern as variants: "把 + … + 在 + place" gives one variant
 * [[把], [在]]; "看看 · 说一说" gives two. In a variant each inner list holds alternatives and a sentence must
 * show one of each; optional parts in brackets and slot names such as 动词 are left out.
 */
export const patternKeys = (pattern: string): string[][][] =>
  pattern
    .split(VARIANT_BREAK)
    .map((variant) =>
      [...variant.replace(/[（(][^）)]*[）)]/g, ' ').matchAll(HANZI_GROUP)]
        .map((m) => m[0].split('/').map((k) => k.trim()).filter((k) => !PLACEHOLDERS.has(k)))
        .filter((alts) => alts.length > 0),
    )
    .filter((groups) => groups.length > 0);

/**
 * showsKey tells whether a sentence carries one anchor: a one-character anchor must be a word of its own
 * (so 比 does not match 比赛), a longer one may sit anywhere in the text (是……的 split, 有点儿 inside 有点儿).
 */
function showsKey(s: Sentence, alternatives: readonly string[]): boolean {
  const text = sentenceText(s);
  return alternatives.some((key) =>
    key.length === 1 ? s.tokens.some((tok) => isWordToken(tok) && getWord(tok).hanzi === key) : text.includes(key),
  );
}

/**
 * cardAnchors keeps the pattern anchors the card's own examples actually show, which drops slot words that
 * happen to be real words (HSK 5–6 patterns write 条件、结果 for "condition", "result").
 */
export function cardAnchors(card: GrammarCard, level: HskLevel): string[][][] {
  const shownInExamples = (key: string) => card.examples.some((e) => showsKey(e, [key]));
  const distinctive = (groups: readonly string[][]) => level < 3 || groups.some((alts) => alts.some((k) => !EVERYDAY.has(k)));
  return patternKeys(card.pattern)
    .map((groups) => groups.map((alts) => alts.filter(shownInExamples)).filter((alts) => alts.length > 0))
    .filter((groups) => groups.length > 0 && distinctive(groups));
}

/**
 * EVERYDAY are words so common from HSK 3 on that a pattern anchored on them alone ("A 的 A，B 的 B") would
 * tag nearly every sentence; such a variant needs another anchor too.
 */
const EVERYDAY = new Set(['的', '了', '是', '不', '一', '有', '在', '都', '也', '就', '没', '很', '和', '人', '个']);

const isSentence = (v: unknown): v is Sentence =>
  typeof v === 'object' && v !== null && 'tokens' in v && Array.isArray(v.tokens) && 'gloss' in v;

/** CONTEXT_FIELDS hold scene-setting text (a passage, earlier chat lines) rather than what the question asks. */
const CONTEXT_FIELDS = new Set(['passage', 'history', 'messages']);

/**
 * sentencesOf collects the sentences an exercise asks about, however deep they sit in the exercise data,
 * leaving out the passage or chat history around them and the wrong options of a choice.
 */
export function sentencesOf(ex: Exercise): Sentence[] {
  const found: Sentence[] = [];
  const walk = (v: unknown) => {
    if (isSentence(v)) return void found.push(v);
    if (Array.isArray(v)) return v.forEach(walk);
    if (typeof v !== 'object' || v === null) return;
    // Of a multiple-choice set only the right option counts: a wrong option is not what the learner practised.
    const answer = 'answer' in v && typeof v.answer === 'number' ? v.answer : null;
    for (const [field, child] of Object.entries(v)) {
      if (CONTEXT_FIELDS.has(field)) continue;
      if (field === 'options' && answer !== null && Array.isArray(child)) walk(child[answer]);
      else walk(child);
    }
  };
  walk(ex);
  return found;
}

/** Index is everything worked out once from the course: tags per exercise and where each point is taught. */
type Index = {
  tags: ReadonlyMap<string, readonly Tag[]>;
  /** cards maps a syllabus point to the first card that teaches it, for its name. */
  cards: ReadonlyMap<number, GrammarCard>;
  /** lessons maps a syllabus point to every lesson whose grammar card cites it, in course order. */
  lessons: ReadonlyMap<number, readonly string[]>;
  /** umbrellas are broad points that cards only ever cite next to a narrower one (175 把、被 beside 215 or 218). */
  umbrellas: ReadonlySet<number>;
};

/** PASSAGE_SENTENCES is the most sentences an exercise may show and still be tagged by grammar anchors. */
const PASSAGE_SENTENCES = 6;

/**
 * tagUnit tags one unit's exercises. A graded exercise (not a passage) gets a card's points when one of its sentences shows
 * the card pattern's Chinese anchors anywhere in the same unit (HSK 5–6 units teach grammar in their last
 * lesson, after the texts that use it). A card whose pattern has no Chinese at all (word order, sentence types)
 * tags the graded exercises after it in its own lesson, up to the next card.
 */
function tagUnit({ lessons, level }: Unit, out: Map<string, Tag[]>, cards: CardPoints[]) {
  const taught = lessons.flatMap((lesson) =>
    lesson.exercises.flatMap((ex) => {
      if (ex.kind !== K.Grammar) return [];
      const points = cardPoints(ex.card);
      cards.push({ card: ex.card, points, lessonId: lesson.id });
      const variants = cardAnchors(ex.card, level);
      return points.length > 0 && variants.length > 0 ? [{ points, variants }] : [];
    }),
  );
  for (const lesson of lessons) {
    let positional: readonly number[] = [];
    lesson.exercises.forEach((ex, i) => {
      if (ex.kind === K.Grammar) {
        positional = patternKeys(ex.card.pattern).length === 0 ? cardPoints(ex.card) : [];
        return;
      }
      const skill = skillOf(ex);
      if (!skill) return;
      const sentences = sentencesOf(ex);
      const points = new Set(positional);
      // A whole text (cloze, ordering) shows many structures at once; it counts only toward its question type.
      if (sentences.length <= PASSAGE_SENTENCES) for (const t of taught) {
        const shown = sentences.some((s) => t.variants.some((groups) => groups.every((alts) => showsKey(s, alts))));
        if (shown) t.points.forEach((p) => points.add(p));
      }
      out.set(exerciseKey(lesson.id, i), [...[...points].sort((a, b) => a - b).map(grammarTag), typeTag(skill)]);
    });
  }
}

let built: Index | null = null;

/** index builds the tag index on first use; it walks the whole course once (a few milliseconds). */
function index(): Index {
  if (built) return built;
  const tags = new Map<string, Tag[]>();
  const found: CardPoints[] = [];
  for (const unit of ALL_UNITS) tagUnit(unit, tags, found);
  const cards = new Map<number, GrammarCard>();
  const lessons = new Map<number, string[]>();
  for (const { card, points, lessonId } of found) {
    for (const p of points) {
      if (!cards.has(p)) cards.set(p, card);
      lessons.set(p, [...(lessons.get(p) ?? []), lessonId]);
    }
  }
  const umbrellas = new Set<number>();
  for (const p of lessons.keys()) {
    const citing = found.filter((c) => c.points.includes(p));
    const titles = new Set(citing.map((c) => c.card.title.en));
    // Word-class points come before sentence patterns in the syllabus, so the broad one is never a card's highest number.
    if (titles.size > 1 && citing.every((c) => Math.max(...c.points) > p)) umbrellas.add(p);
  }
  built = { tags, cards, lessons, umbrellas };
  return built;
}

/** tagsOf lists an exercise's tags (grammar points first, then its question type); empty for ungraded or unknown keys. */
export const tagsOf = (key: string): readonly Tag[] => index().tags.get(key) ?? [];

/** grammarPointsOf lists the syllabus grammar points an exercise practises. */
export const grammarPointsOf = (key: string): number[] =>
  tagsOf(key).flatMap((t) => {
    const ref = readTag(t);
    return ref?.kind === 'grammar' ? [ref.point] : [];
  });

/** taggedKeys lists every graded exercise key in the course, in course order. */
export const taggedKeys = (): readonly string[] => [...index().tags.keys()];

/** keysOfPoint lists every graded exercise tagged with a syllabus grammar point, in course order. */
export const keysOfPoint = (point: number): readonly string[] => {
  const tag = grammarTag(point);
  return taggedKeys().filter((k) => tagsOf(k).includes(tag));
};

/** lessonsOfPoint lists the lessons whose grammar card teaches a syllabus point, in course order. */
export const lessonsOfPoint = (point: number): readonly string[] => index().lessons.get(point) ?? [];

/**
 * isUmbrella tells a broad point that the course always teaches through narrower ones on different cards
 * (175 "把、被" comes with 215 or 218). Its name would mislead, so weak spots name the narrower point instead.
 */
export const isUmbrella = (point: number): boolean => index().umbrellas.has(point);

/** pointCard is the first grammar card that teaches a syllabus point, or null when the course has none. */
export const pointCard = (point: number): GrammarCard | null => index().cards.get(point) ?? null;

/** cardHeading strips the syllabus reference from a card title, leaving the learner-facing name. */
export const cardHeading = (title: Gloss, locale: Locale): string => title[locale].replace(/^〔[^〕]*〕\s*/, '');

/**
 * pointName names a grammar point for weak spots and the mistake book: the heading and pattern of the
 * card that teaches it. The grammar handbook will bring general titles; until then this keeps names honest.
 */
export function pointName(point: number, locale: Locale): { title: string; pattern: string } {
  const card = pointCard(point);
  if (!card) return { title: `#${point}`, pattern: '' };
  return { title: cardHeading(card.title, locale), pattern: card.pattern };
}
