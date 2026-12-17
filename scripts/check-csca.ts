/**
 * check-csca checks every CSCA practice paper (npm run check:csca): four options per
 * question, an answer key in range, both paper languages filled in, balanced markup that
 * MathText can read, an explanation per question naming the key's letter, figures that exist, and paper ids the exam-stats function accepts.
 */
import { existsSync } from 'node:fs';
import { PaperLanguage, type Bi, type CscaPaper, type Figure } from '../src/exam/csca/types';

// Pictures load as their file path here, so each figure can be checked on disk.
require.extensions['.png'] = (module, file) => {
  module.exports = file;
};
const { CSCA_PAPERS } = require('../src/exam/csca/papers') as { CSCA_PAPERS: readonly CscaPaper[] };

const PAPER_ID = /^csca-[a-z]+-(sample|set[1-9])$/;
const COMMANDS = ['frac', 'sqrt', 'vec'];
const issues: string[] = [];

/** markupIssue names what MathText could not read in a text, or returns null. */
function markupIssue(text: string): string | null {
  let depth = 0;
  for (const c of text) {
    if (c === '{') depth++;
    if (c === '}') depth--;
    if (depth < 0) return 'a } without its {';
  }
  if (depth !== 0) return 'a { without its }';
  const unknown = [...text.matchAll(/\\([a-z]+)/g)].map((m) => m[1]).find((k) => !COMMANDS.includes(k));
  if (unknown) return `unknown command \\${unknown}`;
  if (/[\^_](\s|$)/.test(text)) return '^ or _ with nothing after it';
  return null;
}

const checkBi = (where: string, bi: Bi) => {
  for (const l of Object.values(PaperLanguage)) {
    if (!bi[l].trim()) issues.push(`${where}: empty ${l} text`);
    const issue = markupIssue(bi[l]);
    if (issue) issues.push(`${where} (${l}): ${issue}`);
  }
};

const checkFigure = (where: string, figure: Figure | undefined) => {
  for (const f of figure ? [figure, ...(figure.en ? [figure.en] : [])] : []) {
    if (typeof f.src !== 'string' || !existsSync(f.src)) issues.push(`${where}: figure file missing`);
    if (!(f.pt > 0 && f.ratio > 0)) issues.push(`${where}: figure needs a printed width and a ratio`);
  }
};

const ids = new Set<string>();
for (const paper of CSCA_PAPERS) {
  if (!PAPER_ID.test(paper.id)) issues.push(`${paper.id}: id must look like csca-maths-sample or csca-maths-set1`);
  if (ids.has(paper.id)) issues.push(`${paper.id}: id used twice`);
  ids.add(paper.id);
  if (paper.note) checkBi(`${paper.id} note`, paper.note);
  paper.questions.forEach((q, i) => {
    const where = `${paper.id} Q${i + 1}`;
    checkBi(where, q.stem);
    checkFigure(where, q.figure);
    if (q.options.length !== 4) issues.push(`${where}: ${q.options.length} options, not 4`);
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) issues.push(`${where}: answer out of range`);
    if (!q.explanation) issues.push(`${where}: no explanation`);
    if (q.explanation) {
      checkBi(`${where} explanation`, q.explanation);
      // The explanation must name the same letter as the key, so a slip in either shows up.
      const letter = 'ABCD'[q.answer];
      if (!q.explanation.zh.includes(`选 ${letter}`)) issues.push(`${where}: Chinese explanation does not end on 选 ${letter}`);
      if (!q.explanation.en.includes(`Answer ${letter}`)) issues.push(`${where}: English explanation does not say Answer ${letter}`);
    }
    q.options.forEach((o, j) => {
      checkFigure(`${where}${'ABCD'[j]}`, o.figure);
      if (!o.figure) checkBi(`${where}${'ABCD'[j]}`, o.text);
    });
  });
}

const count = CSCA_PAPERS.reduce((n, p) => n + p.questions.length, 0);
if (issues.length) {
  console.error(issues.join('\n'));
  console.error(`✗ ${issues.length} issues`);
  process.exit(1);
}
console.log(`✓ ${CSCA_PAPERS.length} CSCA papers, ${count} questions, no issues`);
