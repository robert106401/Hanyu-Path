# HSK 2 单元文件模板

规则和分工见 [hsk2-plan.md](hsk2-plan.md)。每个 HSK 2 单元新建下面三个文件（把 `N` 换成单元编号），共享文件各加一行。

## 自动检查（`npm run check:content`）对 HSK 2 单元的要求

- 单元 `id` 必须是 `hsk2-uN`，`level: 2`；在 `course.ts` 里排在全部 HSK 1 之后、按编号排列。
- 全部 300 个 2025 一级词都可以直接用（`vocab/hsk1-all.ts` 已定义，不用再加）。一级词不能写进 `teaches`。
- `teaches` 只能是 `data/hsk2-units-2025.json` 分给第 N 单元的二级词（专有名词除外），而且分到的词必须全部教到。
- 二级词只能用本单元或前面 HSK 2 单元已经教过的；三级及以上一个都不能出现。
- 每个教的词都要在 `src/components/scenes/` 里有图。

## `src/content/vocab/hsk2-uN.ts`

```ts
import type { WordEntry } from '../types';

/** HSK2_UN_WORDS is the vocabulary of HSK 2 unit N (topic). */
export const HSK2_UN_WORDS = {
  丈夫: { hanzi: '丈夫', pinyin: 'zhàngfu', level: 2, gloss: { en: 'husband', id: 'suami' } },
} as const satisfies Record<string, WordEntry>;
```

## `src/components/scenes/hsk2-uN.tsx`

```tsx
import type { ReactNode } from 'react';
import { G, Rect } from 'react-native-svg';
import type { HSK2_UN_WORDS } from '../../content/vocab/hsk2-uN';
import { COLORS } from '../../theme';

/** HSK2_UN_SCENES draws every word taught in HSK 2 unit N (topic). */
export const HSK2_UN_SCENES: Record<keyof typeof HSK2_UN_WORDS, () => ReactNode> = {
  丈夫: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
    </G>
  ),
};
```

## `src/content/hsk2-unitN.ts`

照抄 `hsk1-unit5.ts` 的结构：`export const HSK2_UNITN: Unit = { id: 'hsk2-uN', level: 2, … }`；语法卡标题前写大纲编号，例如“〔二级 136〕”。

## 共享文件各加一行

- `src/content/words.ts`：`import { HSK2_UN_WORDS } from './vocab/hsk2-uN';` 和 `...HSK2_UN_WORDS,`
- `src/components/pictures.tsx`：`import { HSK2_UN_SCENES } from './scenes/hsk2-uN';` 和 `...HSK2_UN_SCENES,`
- `src/content/course.ts`：import 和 `HSK2_UNITN,`（写在 `// HSK 2 units go below` 下面）
- 写字题用到新汉字时跑 `npx tsx scripts/gen-strokes.ts`，不要手改 `strokes.ts`。

## 同一个字有两个读音

一个字在大纲里有两个用法、读音不同时（比如第 11 单元的“过”：动词 guò 和助词 guo），第二个读音用 `字_拼音` 作键，`hanzi` 仍写原字：

```ts
过: { hanzi: '过', pinyin: 'guò', level: 2, gloss: { en: 'to pass; to spend (time)', id: 'melewati' } },
过_guo: { hanzi: '过', pinyin: 'guo', level: 2, gloss: { en: '(particle: have done before)', id: '(partikel: pernah)' } },
```

`check:content` 按 `hanzi` 核对等级和分词表，所以两个键都算第 11 单元的“过”。
