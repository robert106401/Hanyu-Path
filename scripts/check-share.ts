// Checks the Chinese printed on share cards: every fixed line stays inside the HSK level
// of the cards it appears on, and every numbered HSK unit has a sentence (and, up to HSK 4, a can-do line) for its card.
// Run: npm run check:share
import { readFileSync } from 'node:fs';
import { COURSE, unitNumber } from '../src/content/course';
import { parseInvite, unitLine, ZH, ZH_LEVEL } from '../src/sharing/card';
import { UNIT_GOALS } from '../src/sharing/goals';

const levels: Record<string, number> = JSON.parse(readFileSync('data/hsk-levels-2025.json', 'utf8')).levels;
const PUNCT = new Set(['，', '。', '！', '？', '：']);
const problems: string[] = [];

for (const [key, max] of Object.entries(ZH_LEVEL)) {
  for (const word of ZH[key as keyof typeof ZH_LEVEL]) {
    if (PUNCT.has(word)) continue;
    const level = levels[word];
    if (level === undefined) problems.push(`${key}: “${word}” is not in the 2025 syllabus`);
    else if (level > max) problems.push(`${key}: “${word}” is HSK ${level}, but the line shows on HSK ${max} cards`);
  }
}

const numbered = COURSE.filter((u) => unitNumber(u) !== undefined);
for (const unit of numbered) {
  if (!unitLine(unit)) problems.push(`${unit.id}: no spoken or built sentence of 4–12 characters for its card`);
  // Finished levels (HSK 1–4) need a can-do line, or their unit cards cannot be shared.
  if (unit.level <= 4 && !UNIT_GOALS[unit.id]) problems.push(`${unit.id}: no can-do line in src/sharing/goals.ts`);
}

const sample = parseInvite('?s=unit&u=hsk1-u6&n=Rina');
if (sample?.kind !== 'unit' || sample.name !== 'Rina') problems.push('parseInvite: a unit link did not round-trip');
if (parseInvite('?s=unit&u=nope')?.kind !== 'invite') problems.push('parseInvite: an unknown unit should fall back to a plain invite');

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`share cards: fixed lines within level, ${numbered.length} units have a card sentence`);
