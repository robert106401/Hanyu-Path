import { readdirSync, readFileSync } from 'node:fs';
import { getWord, WORDS, type WordId } from '../src/content/words';
import { BLANK, hanziCount, paperQuestions, partQuestions, PUNCT, textOf, tokensOf, TURN, turnsOf, wordOfToken, WRITE_MARK } from '../src/exam/paper';
import { EXAM_PAPERS } from '../src/exam/papers';
import { EXAM_SPECS, type PartSpec } from '../src/exam/spec';
import { PartKind, type Ask, type Board, type ExamPaper, type Line, type Part } from '../src/exam/types';
import { syllabusLevel } from './hsk-level';

let failures = 0;
const fail = (where: string, message: string) => {
  failures++;
  console.log(`✗ ${where}: ${message}`);
};

/** sceneSources maps each drawn word to the source of its drawing in src/components/scenes/. */
const sceneSources = new Map(
  readdirSync('src/components/scenes').flatMap((f) => {
    const src = readFileSync(`src/components/scenes/${f}`, 'utf8');
    const heads = [...src.matchAll(/^ {2}'?([^\s:'/]+)'?: \(\) =>/gm)];
    return heads.map((m, i): [string, string] => [m[1], src.slice(m.index, heads[i + 1]?.index ?? src.length)]);
  }),
);

/** illustrated lists the words with a painted illustration (src/art/wordImages.web.ts), which the exam shows first. */
const illustrated = new Set(
  [...readFileSync('src/art/wordImages.web.ts', 'utf8').matchAll(/^ {2}'?([^\s:']+)'?: require\(/gm)].map((m) => m[1]),
);

/** HANZI_IN_DRAWING finds hanzi written into a drawing, as a text child or a label/title/text prop. */
const HANZI_IN_DRAWING = /(?:(?:label|title|text)="[^"]*[\u3400-\u9fff][^"]*")|(?:>[^<>{}]*[\u3400-\u9fff][^<>{}]*<)/;

/** Proper nouns an HSK 1 paper may use: the story names taught in HSK 1 units. 王 and 北京 are taught in HSK 2. */
const HSK1_PROPER = new Set(['丽娜', '李明', '印度尼西亚', '雅加达']);

/** Number words, for spotting 数词+多 (二级语法点 147) in an HSK 1 paper. */
const NUMBERS = new Set(['一', '二', '两', '三', '四', '五', '六', '七', '八', '九', '十', '百', '千']);

const isWordId = (token: string): token is WordId => token in WORDS;

/**
 * checkLine holds one line to the paper's level: every word must be in the
 * vocabulary at or below the level, and checked against the 2025 syllabus by
 * its hanzi. HSK 1 lines are also scanned for level-2 grammar built only from
 * level-1 words.
 */
function checkLine(paper: ExamPaper, where: string, line: Line) {
  checkShapes(paper, where, line);
  const tokens = tokensOf(line);
  checkHidden(paper, where, tokens);
  tokens.forEach((token, i) => {
    if (token === BLANK || token === TURN || (PUNCT as readonly string[]).includes(token)) return;
    const id = wordOfToken(token);
    if (!isWordId(id)) return fail(where, `"${id}" is not a word in src/content/words.ts`);
    const word = getWord(id);
    if (word.proper) {
      if (paper.level === 1 && !HSK1_PROPER.has(id)) fail(where, `proper noun ${id} is not taught in HSK 1`);
      return;
    }
    const found = syllabusLevel(word.hanzi);
    if (!found) return fail(where, `${id} is not in the 2025 syllabus`);
    if (found.level > paper.level) fail(where, `${id} is HSK ${found.level} (${found.parts.join(' + ')}), above HSK ${paper.level}`);
    if (paper.level === 3 && id === '了_liao') fail(where, '动词+得/不+了 is 四级语法点 296');
    if (paper.level > 1) return;
    const next = tokens[i + 1];
    if (id === '的' && (next === undefined || (PUNCT as readonly string[]).includes(next)))
      fail(where, '的 with no noun after it is a 的-phrase (二级语法点 105)');
    if (next === token) fail(where, `${id} ${id} is verb or adjective reduplication (二级语法点 73/79)`);
    if (NUMBERS.has(id) && next === '多') fail(where, `${id}多 is an approximate number (二级语法点 147)`);
  });
}

/** HIDDEN_LEVELS maps every listed syllabus word of two or more characters to its level, for checkHidden. */
const HIDDEN_LEVELS = new Map(
  Object.entries((JSON.parse(readFileSync('data/hsk-levels-2025.json', 'utf8')) as { levels: Record<string, number> }).levels).filter(([w]) => w.length > 1),
);

/**
 * checkHidden catches a word above the level that segmentation split into lower-level pieces
 * (当初 → 当 + 初, 吵架 → 吵 + 架): any run of whole tokens that spells a listed word above the
 * paper's level fails. Only runs that start and end on token boundaries count, so 学生 inside
 * 大学生 is not mistaken for anything.
 */
function checkHidden(paper: ExamPaper, where: string, tokens: readonly string[]) {
  const hanzi = tokens.map((t) => {
    const id = wordOfToken(t);
    return isWordId(id) && !getWord(id).proper ? getWord(id).hanzi : null;
  });
  for (let i = 0; i < hanzi.length; i++) {
    let joined = hanzi[i];
    for (let j = i + 1; j < hanzi.length && j < i + 4 && joined !== null; j++) {
      const next = hanzi[j];
      if (next === null) break;
      joined += next;
      const level = HIDDEN_LEVELS.get(joined);
      if (level !== undefined && level > paper.level && !ALLOWED_SPLITS.has(joined))
        fail(where, `${tokens.slice(i, j + 1).join(' ')} spells ${joined}, an HSK ${level} word`);
    }
  }
}

/**
 * ALLOWED_SPLITS are higher-level words whose pieces also make an ordinary low-level phrase:
 * 一个人 (个人), 才+能 (才能), 学+会 resultative (学会), 得_get+了 (得了 第一名), 一道 题 (道 as measure word).
 */
const ALLOWED_SPLITS = new Set<string>(['个人', '才能', '学会', '得了', '一道']);

/** ABOVE_LEVEL lists grammar shapes above a level that can be built from its words, by the highest level they are allowed at. */
const ABOVE_LEVEL: [number, string, RegExp][] = [
  [3, '四级 300 把+宾语+动词+了 (bare)', /把[^，。？！]{1,4}[^，。？！]了[。！？]/],
  [4, '五级 382 动词+不得', /(去|吃|说|碰|动|看)不得/],
  [4, '五级 383/364 不得了', /不得了/],
  [4, '五级 409 再……也……', /再(忙|累|贵|难|远|晚|冷|热|好|多|大|小)也/],
  [4, '五级 385 动词/形容词+得+动词短语', /得(跳|哭|笑|走不|睡不|说不出|吃不下|不知道)/],
  [4, '五级 389 动词+有+宾语', /(写|挂|刻|印|贴)有/],
  [4, '五级 390 把+宾语+一+动词', /把[^，。？！]{1,4}一(关|拉|推|放|拍|扔)[，。！]/],
  [4, '五级 394 被/叫/让+宾语+给+动词', /[被叫让][^，。？！]{1,4}给(弄|拿|吃|喝|用|搬|打|偷|借)/],
  [4, '五级 408 不……不……', /不\S不(知道|行|安全|明白)/],
  [5, '六级 428 啦、嘛', /啦|嘛/],
  [5, '六级 434/435 算了、得了', /算了|(?<![吃记觉懂认不])得了[。！，]/],
  [5, '六级 432 好不容易', /好不容易/],
  [6, '七-九级 525 得要命/要死', /得要命|得要死/],
  [6, '七-九级 526 X都不/没X', /(\S)都[不没]\1/],
  [6, '七-九级 530 别提多……了', /别提/],
  [6, '七-九级 573/575 别说……都、更不用说', /别说[^话]|更不用说/],
  [6, '七-九级 547 罢了、而已', /罢了|而已/],
];

/** checkShapes flags above-level grammar shapes in a line's text. */
function checkShapes(paper: ExamPaper, where: string, line: Line) {
  const text = textOf(line);
  for (const [upTo, point, re] of ABOVE_LEVEL) if (paper.level <= upTo && paper.level >= 3 && re.test(text)) fail(where, `${point}: ${text}`);
}

/**
 * checkBoard verifies a shared A–F board: its size, whether it opens with the
 * example, and that every option answers at most one question, leaving only
 * the spec's distractors unused.
 */
function checkBoard<O, P>(where: string, board: Board<O, P>, size: number | undefined, hasExample: boolean, distractors: number) {
  if (size !== undefined && board.options.length !== size) fail(where, `board has ${board.options.length} options, official has ${size}`);
  if (Boolean(board.example) !== hasExample) fail(where, hasExample ? 'this board needs the example' : 'this board has no example on the official paper');
  const answers = [...(board.example ? [board.example.answer] : []), ...board.items.map((it) => it.answer)];
  if (new Set(answers).size !== answers.length) fail(where, `options are used twice: ${answers.join(',')}`);
  if (answers.length !== board.options.length - distractors)
    fail(where, `${board.options.length} options, ${answers.length} answers, official leaves ${distractors} unused`);
  if (answers.some((a) => a < 0 || a >= board.options.length)) fail(where, 'an answer points past the board');
}

/** checkPick verifies a multiple-choice question against the spec's option count. */
function checkPick(where: string, options: readonly unknown[], answer: number, count: number) {
  if (options.length !== count) fail(where, `needs exactly ${count} options`);
  if (new Set(options.map(String)).size !== options.length) fail(where, 'options repeat');
  if (answer < 0 || answer >= options.length) fail(where, 'answer points past the options');
}

/** checkAsk verifies one passage question: its line, options and answer. */
function checkAsk(paper: ExamPaper, where: string, ask: Ask, count: number) {
  checkLine(paper, where, ask.ask);
  checkPick(where, ask.options, ask.answer, count);
  ask.options.forEach((o) => checkLine(paper, where, o));
}

/**
 * ESSAY_CHARS is the least length of each essay the sample asks for, in paper order:
 * 四级 70 题不少于 80 字；五级看图写故事 100 字、命题作文 200 字；六级应用文 150 字、议论文 300 字.
 */
const ESSAY_CHARS: Record<number, readonly number[]> = { 4: [80], 5: [100, 200], 6: [150, 300] };

/** STORY_PICTURES is how many pictures a 五级 picture story shows (写作第一部分：根据下面四张图). */
const STORY_PICTURES = 4;

/** essayIndex counts the essays printed before a part, so each essay is held to its own length. */
function essayIndex(paper: ExamPaper, part: Part): number {
  const parts = paper.sections.flatMap((s) => s.parts);
  return parts.slice(0, parts.indexOf(part)).reduce((n, p) => n + (p.kind === PartKind.WriteEssay ? p.items.length : 0), 0);
}

/**
 * checkPicture requires a drawing for every picture option, and no hanzi in the picture the exam
 * shows: a sign reading 车站 would let a reading item be matched by its characters, which the paper never allows.
 */
function checkPicture(where: string, word: WordId) {
  const drawing = sceneSources.get(word);
  if (!drawing) return fail(where, `${word} has no picture in src/components/scenes/`);
  if (!illustrated.has(word) && HANZI_IN_DRAWING.test(drawing)) fail(where, `${word}'s drawing has hanzi on it; add an illustration or take the writing off`);
}

/** checkTalk level-checks every spoken turn and the question. */
function checkHeard(paper: ExamPaper, where: string, heard: { talk: string; question?: Line }) {
  for (const turn of turnsOf(heard.talk)) checkLine(paper, where, turn.line);
  if (heard.question) checkLine(paper, where, heard.question);
}

/** withExamples lists a part's examples and items together, since examples are held to the same rules. */
function withExamples<T>(part: { example?: T; later?: { example: T }; items: readonly T[] }): T[] {
  return [...(part.example ? [part.example] : []), ...(part.later ? [part.later.example] : []), ...part.items];
}

/** checkPart verifies one part's content against its spec. */
function checkPart(paper: ExamPaper, where: string, part: Part, spec: PartSpec) {
  const n = spec.options ?? 3;
  switch (part.kind) {
    case PartKind.ListenPicture:
      for (const it of withExamples(part)) {
        checkPick(where, it.options, it.answer, n);
        checkHeard(paper, where, it.prompt);
        it.options.forEach((o) => checkPicture(where, o));
      }
      return;
    case PartKind.ListenReply:
    case PartKind.ListenQuestion:
      for (const it of withExamples<(typeof part.items)[number]>(part)) {
        checkPick(where, it.options, it.answer, n);
        checkHeard(paper, where, it.prompt);
        it.options.forEach((o) => checkLine(paper, where, o));
        if (part.kind === PartKind.ListenQuestion && !it.prompt.question) fail(where, 'needs a 问 question');
      }
      return;
    case PartKind.ReadQuestion:
      for (const it of withExamples(part)) {
        checkPick(where, it.options, it.answer, n);
        checkLine(paper, where, it.prompt.text);
        checkLine(paper, where, it.prompt.star);
        it.options.forEach((o) => checkLine(paper, where, o));
      }
      return;
    case PartKind.ListenPassage:
      for (const p of withExamples(part)) {
        for (const turn of turnsOf(p.body)) checkLine(paper, where, turn.line);
        p.asks.forEach((a) => checkAsk(paper, where, a, n));
      }
      return;
    case PartKind.ReadPassage:
      for (const p of withExamples(part)) {
        checkLine(paper, where, p.body);
        p.asks.forEach((a) => checkAsk(paper, where, a, n));
      }
      return;
    case PartKind.WriteSentence:
      for (const it of withExamples(part)) {
        checkLine(paper, where, it.word);
        checkLine(paper, where, it.reference);
        checkPicture(where, it.picture);
        if (!tokensOf(it.reference).includes(it.word)) fail(where, `reference "${it.reference}" does not use ${it.word}`);
      }
      return;
    case PartKind.Cloze:
      for (const text of part.items) {
        checkLine(paper, where, text.body);
        text.options.forEach((o) => checkLine(paper, where, o));
        const gaps = tokensOf(text.body).filter((t) => t === BLANK).length;
        const spare = spec.distractors ?? 0;
        if (gaps + spare !== text.options.length || gaps !== text.answers.length)
          fail(where, `${gaps} gaps, ${text.options.length} options, ${text.answers.length} answers: the sample gives one option per gap plus ${spare} left over`);
        if (new Set(text.answers).size !== text.answers.length || text.answers.some((a) => a < 0 || a >= text.options.length))
          fail(where, `answers ${text.answers.join(',')} must each use a different option`);
      }
      return;
    case PartKind.ClozePick:
      for (const text of part.items) {
        checkLine(paper, where, text.body);
        const gaps = tokensOf(text.body).filter((t) => t === BLANK).length;
        if (gaps !== text.gaps.length) fail(where, `${gaps} gaps in the text, ${text.gaps.length} gap questions`);
        for (const gap of text.gaps) {
          checkPick(where, gap.options, gap.answer, n);
          gap.options.forEach((o) => checkLine(paper, where, o));
        }
      }
      return;
    case PartKind.Order:
      for (const story of part.items) {
        story.paragraphs.forEach((p) => checkLine(paper, where, p));
        if (story.paragraphs.length !== story.order.length) fail(where, `${story.paragraphs.length} paragraphs, ${story.order.length} positions`);
        if ([...story.order].sort().join() !== story.paragraphs.map((_, i) => i).join()) fail(where, `order ${letters(story.order)} must use every paragraph once`);
      }
      return;
    case PartKind.WriteEssay:
      part.items.forEach((essay, i) => {
        checkLine(paper, where, essay.topic);
        checkLine(paper, where, essay.reference);
        const wanted = ESSAY_CHARS[paper.level]?.[essayIndex(paper, part) + i];
        if (essay.minChars !== wanted) fail(where, `essay asks for ${essay.minChars} characters, official is ${wanted}`);
        const length = hanziCount(textOf(essay.reference));
        if (length < essay.minChars) fail(where, `reference essay has ${length} characters, fewer than ${essay.minChars}`);
        const story = paper.level === 5 && essay.minChars === ESSAY_CHARS[5][0];
        if (story !== Boolean(essay.pictures)) fail(where, story ? `the picture story needs ${STORY_PICTURES} pictures` : 'only the 五级 picture story shows pictures');
        if (essay.pictures && essay.pictures.length !== STORY_PICTURES) fail(where, `${essay.pictures.length} pictures, official shows ${STORY_PICTURES}`);
        essay.pictures?.forEach((w) => checkPicture(where, w));
      });
      return;
    case PartKind.ListenMatch:
      for (const b of part.boards) {
        b.options.forEach((o) => checkPicture(where, o));
        for (const it of [...(b.example ? [b.example] : []), ...b.items]) checkHeard(paper, where, it.prompt);
      }
      return;
    case PartKind.ReadMatchPicture:
      for (const b of part.boards) {
        b.options.forEach((o) => checkPicture(where, o));
        for (const it of [...(b.example ? [b.example] : []), ...b.items]) checkLine(paper, where, it.prompt);
      }
      return;
    case PartKind.ReadMatchReply:
      for (const b of part.boards) {
        b.options.forEach((o) => checkLine(paper, where, o));
        for (const it of [...(b.example ? [b.example] : []), ...b.items]) checkLine(paper, where, it.prompt);
      }
      return;
    case PartKind.FillBlank:
      for (const b of part.boards) {
        b.options.forEach((o) => checkLine(paper, where, o));
        for (const it of [...(b.example ? [b.example] : []), ...b.items]) {
          checkLine(paper, where, it.prompt);
          if (tokensOf(it.prompt).filter((t) => t === BLANK).length !== 1) fail(where, `"${it.prompt}" needs exactly one （）`);
        }
      }
      return;
    case PartKind.Component:
      for (const b of part.boards)
        for (const it of [...(b.example ? [b.example] : []), ...b.items]) {
          checkLine(paper, where, it.prompt.word);
          const word = getWord(it.prompt.word);
          if (it.prompt.char >= word.hanzi.length) fail(where, `${it.prompt.word} has no character ${it.prompt.char}`);
          const joined = it.prompt.syllables.join('').toLowerCase();
          if (it.prompt.syllables.length !== word.hanzi.length || joined !== word.pinyin.replace(/\s/g, '').toLowerCase())
            fail(where, `${it.prompt.word}: syllables ${it.prompt.syllables.join(' ')} do not spell ${word.pinyin}`);
        }
      return;
    case PartKind.WriteHanzi:
      for (const line of withExamples(part)) {
        checkLine(paper, where, line);
        const written = tokensOf(line).filter((t) => t.startsWith(WRITE_MARK));
        if (written.length !== 1) fail(where, `"${line}" needs exactly one _word`);
        const id = wordOfToken(written[0] ?? '');
        if (isWordId(id) && getWord(id).hanzi.length !== 1) fail(where, `${id}: the written word must be one character`);
      }
      return;
  }
}

/** checkExamples holds a part's 示例 to the spec: present when the paper prints one, and where. */
function checkExamples(where: string, part: Part, spec: PartSpec) {
  const wanted = spec.example ?? true;
  if ('boards' in part) return;
  if (Boolean('example' in part && part.example) !== wanted) fail(where, wanted ? 'needs its 示例' : 'the official paper prints no 示例 here');
  const later = 'later' in part ? part.later : undefined;
  if (later?.before !== spec.laterExample) fail(where, `second 示例 before item ${later?.before}, official is before ${spec.laterExample}`);
  if (spec.passages && 'items' in part) {
    const shape = part.items.map((p) => ('asks' in p ? p.asks.length : 'answers' in p ? p.answers.length : 'gaps' in p ? p.gaps.length : 'order' in p ? p.order.length : 1));
    if (shape.join(',') !== spec.passages.join(',')) fail(where, `passages carry ${shape.join(',')} questions, planned ${spec.passages.join(',')}`);
  }
}

/**
 * checkAnswerOrder keeps the answer key from following a pattern a test taker
 * could spot. On an A–F board the questions must not take the options in their
 * printed order (or its reverse), nor may a cloze passage's gaps. In a part of separate choices no letter may
 * come three times running, take much more than its share, or go unused.
 */
function checkAnswerOrder(where: string, part: Part, spec: PartSpec) {
  const keyed = partQuestions(part, 0, 0, 1).flatMap((q) => (q.no > 0 && q.expected.kind === 'choice' ? [{ board: q.board, index: q.expected.index }] : []));
  if ('boards' in part) {
    part.boards.forEach((_, b) => {
      const seq = keyed.filter((q) => q.board === b).map((q) => q.index);
      if (longestRun(seq, 1) >= seq.length - 1 || longestRun(seq, -1) >= seq.length - 1)
        fail(`${where} board ${b + 1}`, `answers ${letters(seq)} nearly follow the printed order of the options`);
    });
    return;
  }
  if (part.kind === PartKind.Cloze) {
    part.items.forEach((passage, i) => {
      const n = passage.answers.length;
      if (longestRun(passage.answers, 1) === n || longestRun(passage.answers, -1) === n)
        fail(`${where} passage ${i + 1}`, `gaps take the sentences in their printed order ${letters(passage.answers)}`);
    });
    return;
  }
  if (part.kind === PartKind.Order) {
    // The paragraphs are printed shuffled: the story order must not nearly follow A B C D E (or its reverse).
    // Every order of five has a run of three (the sample's B A E D C too), so a run of four is the limit.
    part.items.forEach((story, i) => {
      const n = story.order.length;
      if (longestRun(story.order, 1) >= n - 1 || longestRun(story.order, -1) >= n - 1)
        fail(`${where} story ${i + 1}`, `story order ${letters(story.order)} is close to the printed order`);
    });
    return;
  }
  const seq = keyed.map((q) => q.index);
  if (seq.length === 0) return;
  const options = spec.options ?? 3;
  if (/(.)\1\1/.test(letters(seq))) fail(where, `answers ${letters(seq)} repeat one letter three times running`);
  const cap = Math.ceil(seq.length / options) + 1;
  for (let o = 0; o < options; o++) {
    const used = seq.filter((a) => a === o).length;
    if (used > cap) fail(where, `answers ${letters(seq)} use ${LETTERS_AF[o]} ${used} times, at most ${cap}`);
    if (used === 0 && seq.length >= 2 * options) fail(where, `answers ${letters(seq)} never use ${LETTERS_AF[o]}`);
  }
}

/** longestRun measures the longest subsequence of `seq` that rises (dir 1) or falls (dir -1). */
function longestRun(seq: readonly number[], dir: 1 | -1): number {
  const best = seq.map(() => 1);
  seq.forEach((a, i) => {
    for (let j = 0; j < i; j++) if ((a - seq[j]) * dir > 0) best[i] = Math.max(best[i], best[j] + 1);
  });
  return Math.max(0, ...best);
}

const LETTERS_AF = 'ABCDEF';
const letters = (seq: readonly number[]) => seq.map((i) => LETTERS_AF[i]).join('');

for (const paper of EXAM_PAPERS) {
  const spec = EXAM_SPECS[paper.level];
  const before = failures;
  if (paper.sections.length !== spec.sections.length) fail(paper.id, `${paper.sections.length} sections, official has ${spec.sections.length}`);
  spec.sections.forEach((sectionSpec, s) => {
    const section = paper.sections[s];
    if (!section) return;
    if (section.kind !== sectionSpec.kind) fail(paper.id, `section ${s + 1} is ${section.kind}, official is ${sectionSpec.kind}`);
    if (section.parts.length !== sectionSpec.parts.length)
      fail(paper.id, `${section.kind} has ${section.parts.length} parts, official has ${sectionSpec.parts.length}`);
    sectionSpec.parts.forEach((partSpec, p) => {
      const part = section.parts[p];
      const where = `${paper.id} ${section.kind} part ${p + 1}`;
      if (!part) return;
      if (part.kind !== partSpec.kind) return fail(where, `is ${part.kind}, official is ${partSpec.kind}`);
      const count = paperQuestions({ ...paper, sections: [{ kind: section.kind, parts: [part] }] }).filter((q) => q.no > 0).length;
      if (count !== partSpec.count) fail(where, `${count} questions, official has ${partSpec.count}`);
      if ('boards' in part) {
        if (part.boards.length !== (partSpec.boards ?? []).length) fail(where, `${part.boards.length} boards, official has ${partSpec.boards?.length}`);
        part.boards.forEach((b, i) =>
          checkBoard(`${where} board ${i + 1}`, b, partSpec.boards?.[i], i === 0 && (partSpec.example ?? true), partSpec.distractors ?? 0),
        );
      } else if (partSpec.boards) fail(where, 'official part uses an A–F board');
      checkExamples(where, part, partSpec);
      checkPart(paper, where, part, partSpec);
      checkAnswerOrder(where, part, partSpec);
    });
  });
  const numbered = paperQuestions(paper).filter((q) => q.no > 0);
  if (numbered.length !== spec.questions) fail(paper.id, `${numbered.length} questions, official has ${spec.questions}`);
  if (numbered.some((q, i) => q.no !== i + 1)) fail(paper.id, 'questions are not numbered 1..N in order');
  if (failures === before) console.log(`✓ ${paper.id}: HSK ${paper.level} 第${paper.set}套 matches the official structure, ${numbered.length} questions, no word above HSK ${paper.level}`);
}

const ids = EXAM_PAPERS.map((p) => p.id);
if (new Set(ids).size !== ids.length) fail('papers', 'paper ids repeat');

if (failures > 0) {
  console.log(`\n${failures} problem(s) found.`);
  process.exit(1);
}
console.log('\nAll mock papers pass.');
