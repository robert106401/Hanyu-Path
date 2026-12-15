import { readdirSync, readFileSync } from 'node:fs';
import { checkUnit } from '../src/content/check';
import { checkArt, summarise } from './art';
import { COURSE, unitNumber } from '../src/content/course';
import { TRACK_UNITS } from '../src/content/lines';
import { untopicedUnits } from '../src/content/topics';
import { SCENE_WORDS_PER_UNIT } from '../src/content/types';
import { getWord, WORDS, type WordId } from '../src/content/words';
import { syllabusLevel } from './hsk-level';

let failures = 0;
const fail = (message: string) => {
  failures++;
  console.log(`✗ ${message}`);
};

// Each HSK level from 2 up hands out its words to units in data/hsk<level>-units-2025.json.
// `senses` lists word ids for a higher-level reading of a lower-level hanzi
// (还 huán is level 3 though 还 hái is level 1); those are tagged with the plan's level.
// A plan marked `draft` (HSK 5–6 while only sample units exist) hands out some words so far;
// the full-coverage check runs once the draft flag is removed.
type UnitPlan = { units: Record<string, string[]>; senses?: Record<string, string[]>; draft?: boolean };
const { levels } = JSON.parse(readFileSync('data/hsk-levels-2025.json', 'utf8')) as { levels: Record<string, number> };
const plans = new Map<number, UnitPlan>();
for (const file of readdirSync('data')) {
  const match = /^hsk(\d)-units-2025\.json$/.exec(file);
  if (match) plans.set(Number(match[1]), JSON.parse(readFileSync(`data/${file}`, 'utf8')) as UnitPlan);
}
for (const level of new Set(COURSE.map((u) => u.level)))
  if (level >= 2 && !plans.has(level)) fail(`HSK ${level} units exist but data/hsk${level}-units-2025.json is missing`);
const senseLevel = new Map<string, number>();
for (const [level, plan] of plans) for (const id of Object.values(plan.senses ?? {}).flat()) senseLevel.set(id, level);

// The plan for each level must hand out every word of that level exactly once.
for (const [level, plan] of plans) {
  const planned = Object.values(plan.units).flat();
  for (const w of planned) if (levels[w] !== level) fail(`hsk${level} plan: ${w} is not a 2025 level-${level} word`);
  for (const w of new Set(planned))
    if (planned.indexOf(w) !== planned.lastIndexOf(w)) fail(`hsk${level} plan: ${w} is assigned twice`);
  if (plan.draft) {
    console.log(`… hsk${level} plan is a draft: ${planned.length} words assigned so far`);
    continue;
  }
  // A level-N word whose hanzi a lower level already uses (盘) is planned as a sense id (盘_pan6).
  const sensed = Object.values(plan.senses ?? {})
    .flat()
    .map((id) => id.split('_')[0]);
  for (const [w, l] of Object.entries(levels))
    if (l === level && !planned.includes(w) && !sensed.includes(w)) fail(`hsk${level} plan: ${w} is not assigned`);
}

// Every word's level tag must match the 2025 HSK 3.0 syllabus. Words are
// looked up by their hanzi: a second reading of a character gets its own key
// (过 guò and 过_guo for the particle guo) but is still the same syllabus word,
// unless the plan lists that key as a higher-level sense.
for (const [id, word] of Object.entries(WORDS)) {
  if ('proper' in word) continue;
  // A scene word is one the syllabus places above the line's level (HSK 5–6) or nowhere at all, not even
  // as a compound of listed words; a word at or below its level is ordinary and may not pose as a scene word.
  if ('scene' in word) {
    const found = syllabusLevel(word.hanzi);
    if (found && found.level <= word.level)
      fail(`${id}: marked as a scene word but the syllabus has it at HSK ${found.level} (${found.parts.join(' + ')})`);
    continue;
  }
  const found = syllabusLevel(word.hanzi);
  if (!found) {
    fail(`${id}: not in the HSK 3.0 levels 1–6 list`);
    continue;
  }
  const expected = senseLevel.get(id) ?? found.level;
  if (expected !== word.level)
    fail(
      `${id}: tagged HSK ${word.level}, syllabus says HSK ${expected} (${senseLevel.has(id) ? 'sense listed in the unit plan' : found.parts.join(' + ')})`,
    );
}

// Every taught word up to HSK 4 needs a picture; scene files key their drawings by the word.
// From HSK 5 most new words are abstract, so pictures are optional there.
const pictured = new Set(
  readdirSync('src/components/scenes').flatMap((f) =>
    [...readFileSync(`src/components/scenes/${f}`, 'utf8').matchAll(/^ {2}'?([^\s:'/]+)'?: \(\) =>/gm)].map(
      (m) => m[1],
    ),
  ),
);

const known = new Set<WordId>();
for (const unit of COURSE) {
  const before = failures;
  const number = unitNumber(unit);
  if (!number) fail(`${unit.id}: id must be hsk${unit.level}-u<number>`);
  const taught = unit.lessons.flatMap((l) => l.teaches);
  for (const id of taught) {
    const word = getWord(id);
    const { level, proper } = word;
    if (level > unit.level) fail(`${unit.id}: teaches ${id} (HSK ${level}) in an HSK ${unit.level} unit`);
    // A life or work scene word (助理, 二维码…) that the syllabus places at this unit's level is new here too.
    const sceneAtLevel = 'scene' in word && syllabusLevel(word.hanzi)?.level === unit.level;
    if (!proper && level < unit.level && !sceneAtLevel)
      fail(`${unit.id}: teaches ${id} (HSK ${level}) again; lower-level words are not new words here`);
    if (unit.level <= 4 && !pictured.has(id)) fail(`${unit.id}: ${id} has no picture in src/components/scenes/`);
  }

  // An HSK N unit (N ≥ 2) may use every lower-level word and the level-N words and senses
  // its plan gives units 1..k-1 (so units can be built in parallel, in any merge order),
  // and teach only the level-N words and senses its plan gives it.
  const plan = plans.get(unit.level);
  const allowed = new Set(known);
  if (plan) {
    const earlier = Object.entries(plan.units)
      .filter(([n]) => Number(n) < (number ?? 0))
      .flatMap(([, ws]) => ws);
    const earlierSenses = Object.entries(plan.senses ?? {})
      .filter(([n]) => Number(n) < (number ?? 0))
      .flatMap(([, ids]) => ids);
    for (const id of Object.keys(WORDS) as WordId[]) {
      const { level, hanzi } = getWord(id);
      if (level < unit.level) allowed.add(id);
      else if (level === unit.level && (senseLevel.has(id) ? earlierSenses.includes(id) : earlier.includes(hanzi)))
        allowed.add(id);
    }
    const mine = plan.units[String(number)] ?? [];
    const mySenses = plan.senses?.[String(number)] ?? [];
    const taughtHanzi = taught.filter((id) => !senseLevel.has(id)).map((id) => getWord(id).hanzi);
    for (const id of taught) {
      if (getWord(id).proper) continue;
      const assigned = senseLevel.has(id) ? mySenses.includes(id) : mine.includes(getWord(id).hanzi);
      if (!assigned) fail(`${unit.id}: ${id} is not assigned to HSK ${unit.level} unit ${number}`);
    }
    for (const w of mine) if (!taughtHanzi.includes(w)) fail(`${unit.id}: assigned word ${w} is never taught`);
    for (const id of mySenses)
      if (!taught.includes(id as WordId)) fail(`${unit.id}: assigned sense ${id} is never taught`);
  }

  const issues = checkUnit(unit, allowed);
  for (const id of taught) known.add(id);
  for (const { lesson, exercise, message } of issues) fail(`${unit.id} / ${lesson} #${exercise}: ${message}`);
  if (failures === before) console.log(`✓ ${unit.id}: ${unit.lessons.length} lessons, no issues`);
}
// Life and work units: HSK words up to the unit's level are all known (the HSK line teaches them);
// a unit teaches only scene words and names, at most SCENE_WORDS_PER_UNIT scene words, each with a picture.
const trackKnown = new Set<WordId>();
for (const unit of TRACK_UNITS) {
  const before = failures;
  if (!/^(life|work|study|csca)-[a-z0-9-]+$/.test(unit.id)) fail(`${unit.id}: id must start with life-, work-, study- or csca-`);
  if (!unit.goal) fail(`${unit.id}: a life or work unit needs a goal (what the learner can do afterwards)`);
  const taught = unit.lessons.flatMap((l) => l.teaches);
  const scene = taught.filter((id) => 'scene' in getWord(id));
  if (scene.length > SCENE_WORDS_PER_UNIT)
    fail(`${unit.id}: teaches ${scene.length} scene words, the limit is ${SCENE_WORDS_PER_UNIT}`);
  for (const id of taught) {
    const w = getWord(id);
    if (!('scene' in w) && !w.proper)
      fail(`${unit.id}: teaches ${id}, an HSK word; life and work units only teach scene words and names`);
    if ('scene' in w && w.level !== unit.level)
      fail(`${unit.id}: scene word ${id} is tagged HSK ${w.level}, the unit is HSK ${unit.level}`);
    if (trackKnown.has(id)) fail(`${unit.id}: ${id} is already taught by an earlier life or work unit`);
    if (!pictured.has(id)) fail(`${unit.id}: ${id} has no picture in src/components/scenes/`);
  }
  const allowed = new Set<WordId>([...known, ...trackKnown]);
  for (const id of Object.keys(WORDS) as WordId[]) {
    const w = getWord(id);
    if (!('scene' in w) && !w.proper && w.level <= unit.level) allowed.add(id);
  }
  const issues = checkUnit(unit, allowed);
  for (const id of taught) trackKnown.add(id);
  for (const { lesson, exercise, message } of issues) fail(`${unit.id} / ${lesson} #${exercise}: ${message}`);
  // Every HSK unit needs exactly one topic for the Words page's topic view (src/content/topics.ts).
  for (const id of untopicedUnits()) fail(`${id} is filed under no topic, or more than one, in src/content/topics.ts`);

  if (failures === before)
    console.log(`✓ ${unit.id}: ${unit.lessons.length} lessons, ${scene.length} scene words, no issues`);
}

// Lesson titles must be unique: the path shows them side by side and learners pick lessons by name.
const titles = [...COURSE, ...TRACK_UNITS].flatMap((u) =>
  u.lessons.map((l) => ({ unit: u.id, lesson: l.id, title: l.title.en })),
);
for (const { unit, lesson, title } of titles)
  if (titles.find((t) => t.title === title)?.lesson !== lesson)
    fail(`${unit} / ${lesson}: lesson title "${title}" is already used`);

// Every HSK unit needs exactly one topic for the Words page's topic view (src/content/topics.ts).
for (const id of untopicedUnits()) fail(`${id} is filed under no topic, or more than one, in src/content/topics.ts`);

// Word pictures drawn as image files (docs/art-guide.md): bad files fail, missing ones are only counted.
const art = checkArt();
for (const e of art.errors) fail(`art: ${e}`);
console.log(`… art: word pictures that are images: ${summarise(art.slots).join(', ')} (npm run art:missing lists the rest)`);
if (art.outdated.length) console.log(`… art: ${art.outdated.join(', ')} are out of date; run npm run art:sync`);

process.exit(failures > 0 ? 1 : 0);
