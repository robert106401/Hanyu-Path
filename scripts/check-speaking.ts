// Checks how the speaking exercise scores a spoken attempt (src/content/pronunciation.ts):
// fixed cases, then every Speak sentence in the course read with its first two different
// neighbouring characters swapped, which must never pass. Rules: docs/content-rules/lessons.md, 跟读打分.
// Run: npm run check:speaking
import { COURSE } from '../src/content/course';
import { checkReading, PASS_SCORE } from '../src/content/pronunciation';
import { sentenceText } from '../src/content/sentence';
import { ExerciseKind } from '../src/content/types';

const errors: string[] = [];
const expect = (target: string, heard: string, pass: boolean, swapped: string | null = null) => {
  const r = checkReading(target, heard);
  if ((r.score >= PASS_SCORE) !== pass || r.swapped !== swapped) {
    errors.push(`${target} heard as ${heard}: ${r.score}% swapped=${r.swapped}, want ${pass ? 'pass' : 'fail'} swapped=${swapped}`);
  }
};

expect('我是老师', '我是老师', true);
expect('我是老师。', '我是老师', true);
expect('我是老师', '我是师老', false, '老师');
expect('我是学生', '是我学生', false, '我是');
expect('认识你很高兴', '识认你很高兴', false, '认识');
expect('今天我们去北京看朋友', '今天我们去北京看友朋', false, '朋友');
expect('她是我的老师', '他是我的老师', true);
expect('我今年20岁', '我今年二十岁', true);
expect('今天我们去北京看朋友', '今天我们去北京朋友', true);
expect('今天我们去北京看朋友', '今天他们去北京看朋友', true);
expect('谢谢老师', '谢谢老师', true);
expect('我叫丽娜', '丽娜叫我', false);

const walk = (node: unknown): void => {
  if (!node || typeof node !== 'object') return;
  const ex = node as { kind?: string; sentence?: Parameters<typeof sentenceText>[0] };
  if (ex.kind === ExerciseKind.Speak && ex.sentence) {
    const t = [...sentenceText(ex.sentence).replace(/[^一-鿿]/g, '')];
    const i = t.findIndex((c, k) => k + 1 < t.length && c !== t[k + 1]);
    if (i >= 0) {
      const heard = [...t.slice(0, i), t[i + 1], t[i], ...t.slice(i + 2)].join('');
      const r = checkReading(t.join(''), heard);
      if (r.score >= PASS_SCORE || !r.swapped) errors.push(`${t.join('')} heard as ${heard} passes (${r.score}%)`);
    }
    if (checkReading(sentenceText(ex.sentence), sentenceText(ex.sentence)).score !== 100) {
      errors.push(`${sentenceText(ex.sentence)} read correctly scores below 100`);
    }
  }
  Object.values(node).forEach(walk);
};
walk(COURSE);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('Speaking scores OK');
