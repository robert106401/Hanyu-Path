import { readdirSync, readFileSync } from 'node:fs';
import { getWord, WORDS, type WordId } from '../src/content/words';
import { BLANK, paperQuestions, PUNCT, tokensOf, turnsOf, wordOfToken, WRITE_MARK } from '../src/exam/paper';
import { EXAM_PAPERS } from '../src/exam/papers';
import { EXAM_SPECS } from '../src/exam/spec';
import { PartKind, type Board, type ExamPaper, type Line, type Part } from '../src/exam/types';
import { syllabusLevel } from './hsk-level';

let failures = 0;
const fail = (where: string, message: string) => {
  failures++;
  console.log(`✗ ${where}: ${message}`);
};

const pictured = new Set(
  readdirSync('src/components/scenes').flatMap((f) =>
    [...readFileSync(`src/components/scenes/${f}`, 'utf8').matchAll(/^ {2}'?([^\s:'/]+)'?: \(\) =>/gm)].map((m) => m[1]),
  ),
);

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
  const tokens = tokensOf(line);
  tokens.forEach((token, i) => {
    if (token === BLANK || (PUNCT as readonly string[]).includes(token)) return;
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
    if (paper.level > 1) return;
    const next = tokens[i + 1];
    if (id === '的' && (next === undefined || (PUNCT as readonly string[]).includes(next)))
      fail(where, '的 with no noun after it is a 的-phrase (二级语法点 105)');
    if (next === token) fail(where, `${id} ${id} is verb or adjective reduplication (二级语法点 73/79)`);
    if (NUMBERS.has(id) && next === '多') fail(where, `${id}多 is an approximate number (二级语法点 147)`);
  });
}

/** checkBoard verifies a shared A–F board: its size, and that every option answers exactly one question. */
function checkBoard<O, P>(where: string, board: Board<O, P>, size: number | undefined, hasExample: boolean) {
  if (size !== undefined && board.options.length !== size) fail(where, `board has ${board.options.length} options, official has ${size}`);
  if (Boolean(board.example) !== hasExample) fail(where, hasExample ? 'first board needs the example' : 'only the first board has an example');
  const answers = [...(board.example ? [board.example.answer] : []), ...board.items.map((it) => it.answer)];
  if (new Set(answers).size !== answers.length) fail(where, `options are used twice: ${answers.join(',')}`);
  if (answers.length !== board.options.length) fail(where, `${board.options.length} options but ${answers.length} answers`);
  if (answers.some((a) => a < 0 || a >= board.options.length)) fail(where, 'an answer points past the board');
}

/** checkPick verifies a three-option question. */
function checkPick(where: string, options: readonly unknown[], answer: number) {
  if (options.length !== 3) fail(where, 'needs exactly three options');
  if (new Set(options.map(String)).size !== options.length) fail(where, 'options repeat');
  if (answer < 0 || answer > 2) fail(where, 'answer is not A, B or C');
}

/** checkPicture requires a drawing for every picture option. */
function checkPicture(where: string, word: WordId) {
  if (!pictured.has(word)) fail(where, `${word} has no picture in src/components/scenes/`);
}

/** checkTalk level-checks every spoken turn and the question. */
function checkHeard(paper: ExamPaper, where: string, heard: { talk: string; question?: Line }) {
  for (const turn of turnsOf(heard.talk)) checkLine(paper, where, turn.line);
  if (heard.question) checkLine(paper, where, heard.question);
}

/** checkPart verifies one part's content; examples are held to the same rules as questions. */
function checkPart(paper: ExamPaper, where: string, part: Part) {
  switch (part.kind) {
    case PartKind.ListenPicture:
      for (const it of [part.example, ...part.items]) {
        checkPick(where, it.options, it.answer);
        checkHeard(paper, where, it.prompt);
        it.options.forEach((o) => checkPicture(where, o));
      }
      return;
    case PartKind.ListenReply:
    case PartKind.ListenQuestion:
      for (const it of [part.example, ...part.items]) {
        checkPick(where, it.options, it.answer);
        checkHeard(paper, where, it.prompt);
        it.options.forEach((o) => checkLine(paper, where, o));
      }
      if (part.kind === PartKind.ListenQuestion)
        for (const it of [part.example, ...part.items]) if (!it.prompt.question) fail(where, 'needs a 问 question');
      return;
    case PartKind.ReadQuestion:
      for (const it of [part.example, ...part.items]) {
        checkPick(where, it.options, it.answer);
        checkLine(paper, where, it.prompt.text);
        checkLine(paper, where, it.prompt.star);
        it.options.forEach((o) => checkLine(paper, where, o));
      }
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
      for (const line of [part.example, ...part.items]) {
        checkLine(paper, where, line);
        const written = tokensOf(line).filter((t) => t.startsWith(WRITE_MARK));
        if (written.length !== 1) fail(where, `"${line}" needs exactly one _word`);
        const id = wordOfToken(written[0] ?? '');
        if (isWordId(id) && getWord(id).hanzi.length !== 1) fail(where, `${id}: the written word must be one character`);
      }
      return;
  }
}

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
      const count = 'boards' in part ? part.boards.reduce((n, b) => n + b.items.length, 0) : part.items.length;
      if (count !== partSpec.count) fail(where, `${count} questions, official has ${partSpec.count}`);
      if ('boards' in part) {
        if (part.boards.length !== (partSpec.boards ?? []).length) fail(where, `${part.boards.length} boards, official has ${partSpec.boards?.length}`);
        part.boards.forEach((b, i) => checkBoard(`${where} board ${i + 1}`, b, partSpec.boards?.[i], i === 0));
      } else if (partSpec.boards) fail(where, 'official part uses an A–F board');
      checkPart(paper, where, part);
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
