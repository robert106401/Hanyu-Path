import { readdirSync, readFileSync } from 'node:fs';
import { checkUnit } from '../src/content/check';
import { COURSE, unitNumber } from '../src/content/course';
import { getWord, WORDS, type WordId } from '../src/content/words';
import { syllabusLevel } from './hsk-level';

let failures = 0;
const fail = (message: string) => {
  failures++;
  console.log(`✗ ${message}`);
};

// Every word's level tag must match the 2025 HSK 3.0 syllabus. Words are
// looked up by their hanzi: a second reading of a character gets its own key
// (过 guò and 过_guo for the particle guo) but is still the same syllabus word.
for (const [id, word] of Object.entries(WORDS)) {
  if ('proper' in word) continue;
  const found = syllabusLevel(word.hanzi);
  if (!found) {
    fail(`${id}: not in the HSK 3.0 levels 1–3 list`);
    continue;
  }
  if (found.level !== word.level)
    fail(`${id}: tagged HSK ${word.level}, syllabus says HSK ${found.level} (${found.parts.join(' + ')})`);
}

// The HSK 2 plan must hand out every level-2 word exactly once.
const { units: hsk2Plan } = JSON.parse(readFileSync('data/hsk2-units-2025.json', 'utf8')) as { units: Record<string, string[]> };
const { levels } = JSON.parse(readFileSync('data/hsk-levels-2025.json', 'utf8')) as { levels: Record<string, number> };
const planned = Object.values(hsk2Plan).flat();
for (const w of planned) if (levels[w] !== 2) fail(`hsk2 plan: ${w} is not a 2025 level-2 word`);
for (const w of new Set(planned)) if (planned.indexOf(w) !== planned.lastIndexOf(w)) fail(`hsk2 plan: ${w} is assigned twice`);
for (const [w, level] of Object.entries(levels)) if (level === 2 && !planned.includes(w)) fail(`hsk2 plan: ${w} is not assigned`);

// Every taught word needs a picture; scene files key their drawings by the word.
const pictured = new Set(
  readdirSync('src/components/scenes').flatMap((f) =>
    [...readFileSync(`src/components/scenes/${f}`, 'utf8').matchAll(/^ {2}'?([^\s:'/]+)'?: \(\) =>/gm)].map((m) => m[1]),
  ),
);

const known = new Set<WordId>();
for (const unit of COURSE) {
  const before = failures;
  const number = unitNumber(unit);
  if (!number) fail(`${unit.id}: id must be hsk${unit.level}-u<number>`);
  const taught = unit.lessons.flatMap((l) => l.teaches);
  for (const id of taught) {
    const { level, proper } = getWord(id);
    if (level > unit.level) fail(`${unit.id}: teaches ${id} (HSK ${level}) in an HSK ${unit.level} unit`);
    if (!proper && level < unit.level)
      fail(`${unit.id}: teaches ${id} (HSK ${level}) again; lower-level words are not new words here`);
    if (!pictured.has(id)) fail(`${unit.id}: ${id} has no picture in src/components/scenes/`);
  }

  // HSK 2 units may use every level-1 word, and teach only the level-2 words the plan gives them.
  if (unit.level === 2) {
    for (const id of Object.keys(WORDS) as WordId[]) if (getWord(id).level === 1) known.add(id);
    const mine = hsk2Plan[String(number)] ?? [];
    const taughtHanzi = taught.map((id) => getWord(id).hanzi);
    for (const id of taught)
      if (!getWord(id).proper && !mine.includes(getWord(id).hanzi))
        fail(`${unit.id}: ${id} is not assigned to HSK 2 unit ${number}`);
    for (const w of mine) if (!taughtHanzi.includes(w)) fail(`${unit.id}: assigned word ${w} is never taught`);
  }

  const issues = checkUnit(unit, known);
  for (const { lesson, exercise, message } of issues) fail(`${unit.id} / ${lesson} #${exercise}: ${message}`);
  if (failures === before) console.log(`✓ ${unit.id}: ${unit.lessons.length} lessons, no issues`);
}
process.exit(failures > 0 ? 1 : 0);
