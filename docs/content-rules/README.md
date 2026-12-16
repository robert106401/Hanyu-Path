# 内容规范

管“教什么、怎么写”。界面上怎么显示（拼音位置、翻译何时出现、颜色）见 [设计规范](../design-system.md)。总入口：[RULES.md](../RULES.md)。

## 总则

1. **唯一标准是 2025 年 11 月发布的《HSK 考试大纲》（HSK 3.0）。** 旧版（2021）词表作废。词表 `data/hsk-levels-2025.json`，语法 `data/hsk-grammar-2025.md`、`data/hsk-grammar-2025-level5-9.md`。
2. **HSK 主线零超纲、级别不交叉。** 细则见 [syllabus.md](syllabus.md)。
3. **大纲优先，故事服从大纲。** 剧情需要超纲词时，换说法或推迟情节，不放宽词汇。
4. **内容原创。** 参考《新概念汉语》等教材的只是体系和难度梯度，不使用教材原文；大纲例句只作理解用，不照抄新闻或教材。
5. **界面语言英文 + 印尼文。** 两种翻译都要自然，由印尼母语者和教研老师复核。
6. **审核顺序：** 自动检查 → 内容审核（合并前必经，见 [review.md](review.md)）→ 发布试用 → 教研老师审核。老师对等级、用法、翻译的意见直接改内容，再回头更新规范。
7. **正确性永远第一位，不编造。** 每条结论要有依据；不确定的提出来讨论，教研专家确定后才执行（[review.md](review.md) 第 4 节）。

## 章节

| 章 | 文件 |
| --- | --- |
| 词汇与大纲 | [syllabus.md](syllabus.md) |
| 语法 | [grammar.md](grammar.md) |
| 课和题 | [lessons.md](lessons.md) |
| 专线与场景词 | [tracks.md](tracks.md) |
| 内容审核（合并前必经） | [review.md](review.md) |
| 定级/跳级测试 | [../test-rules.md](../test-rules.md) |
| 模拟考 | [../mock-exams.md](../mock-exams.md) |
| 配图 | [../art-guide.md](../art-guide.md) |
| 人物与剧情 | [../story-bible.md](../story-bible.md) |
| HSK 5–6 写课 | [../hsk5-6-writing-guide.md](../hsk5-6-writing-guide.md) |

## 每次写课都要跑的检查

```
npx tsc --noEmit
npm run check:content        # 词级别、先教后用、题目结构、听力选项读音、场景词
npm run check:exams          # 改了模拟考时
npx tsx scripts/audit-syllabus.ts   # 全课程跨级、覆盖、语法编号
npm run check:grammar        # 语法手册：每点有例句、不超级、子项全覆盖
npx tsx scripts/audit-pinyin.ts     # 拼音对照大纲、大纲专有名词（只报告，差异交审核）
```

界面自动走一遍（两种屏幕 390×844、375×667，`errs` 和 `offscreen` 都为空）的做法见 [hsk5-6-writing-guide.md](../hsk5-6-writing-guide.md) 第 4 节。
