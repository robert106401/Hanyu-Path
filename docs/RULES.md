# Mandarin Lines 规则总入口

**写课、改界面、出题、配图之前，先从这里找到对应的规则读一遍。**

## Hui 的长期要求：规则跟着改动一起长

以后任何修改，或者 Hui 对某个页面提出具体问题时，如果发现现有规则覆盖不了，**改完之后要把新规则补进对应的规范文件，和改动放在同一个 PR 里**。规则写成“以后都这样做”的通用说法，再举一个例子；不要只记这一次改了什么。Hui 新定的规则当天补进来。

## 两大块规范

| 规范 | 管什么 | 入口 |
| --- | --- | --- |
| **设计规范** | 长什么样、怎么交互：面板与全屏页、动效、颜色、排版、拼音和翻译怎么显示 | [design-system.md](design-system.md) |
| **内容规范** | 教什么、怎么写：大纲与级别、语法、课和题、专线场景词、测试与模拟考、配图、人物剧情 | [content-rules/README.md](content-rules/README.md) |

一条规则只写在一个地方，别处链接过去。分不清放哪块时：用户“看见/操作”的方式放设计规范，“学到/读到”的内容放内容规范。

## 全部规则文件

设计规范
- [design-system.md](design-system.md)：总原则、半屏面板与全屏页、动效、已定的视觉与交互规则（含拼音、选项翻译、琥珀色、不用单字头像）、规范路线图。
- [image-spec.md](image-spec.md)：单词配图以外的图片（App 图标、启动画面、介绍页配图、分享卡背景、Explore 封面）每类的尺寸、体积、构图、颜色和交付审核方式；Codex 出图只按它做。
- [design-review.md](design-review.md)：设计审核关口：改界面的 PR 怎么自动审、依据、结论分类、存量问题。机器检查 `npm run check:design`。

内容规范
- [content-rules/README.md](content-rules/README.md)：内容总则和目录。
- [content-rules/syllabus.md](content-rules/syllabus.md)：2025 大纲、零超纲、级别不交叉、先教后用、专有名词。
- [content-rules/grammar.md](content-rules/grammar.md)：语法手册、语法卡、课与语法条目的链接。检查脚本 `scripts/check-grammar-book.ts`（`npm run check:grammar`，必须 0 issues）。
- [content-rules/lessons.md](content-rules/lessons.md)：单元和课的结构、题型、跟读打分、打乱顺序、小屏限制。
- [content-rules/tracks.md](content-rules/tracks.md)：生活/职场/留学专线、场景词。
- [content-rules/review.md](content-rules/review.md)：**内容审核（合并前必经）**：依据、四个方面、不编造、待定问题由教研专家定、自动审核流程。
- [test-rules.md](test-rules.md)：定级和跳级测试每种题怎么呈现（英文）。
- [mock-exams.md](mock-exams.md)：模拟考与官方结构对照、卷面呈现规则；另有 [mock-exams-hsk4.md](mock-exams-hsk4.md)、[mock-exams-hsk5-6.md](mock-exams-hsk5-6.md)。
- [art-guide.md](art-guide.md)：单词配图和徽章图片的规格、风格、提交方式。
- [story-bible.md](story-bible.md)：人物、固定事实、各级剧情线。
- [csca/README.md](csca/README.md)：CSCA 官方大纲和样题（仓库内部参考，禁止外传原文）；核对结论 [csca/syllabus-check.md](csca/syllabus-check.md)。
- [hsk5-6-writing-guide.md](hsk5-6-writing-guide.md)：HSK 5–6 写课约定和验收。
- [study-advice.md](study-advice.md)：留学咨询（奖学金自测、UPER 定制报告、留学资料库）的分工、不编造规则、UPER 数据接口。
- [uper-data.md](uper-data.md)：UPER 数据表（课程表+留学资料库）每列规则、读取方式、怎么打开。

使用数据
- [analytics.md](analytics.md)：后台看哪些指标、每个事件什么时候记、隐私说明和开关、新增入口要同时加事件、外链用 `openOutbound`。检查脚本 `npm run check:usage`。

各级单元分工（hsk1-plan.md … hsk4-plan.md、work-*-plan.md、study-plan*.md）是当时的工作计划，记录每个单元教哪些词和语法；通用规则以上面的规范为准。

## 改动流程（Hui 已定）

- **Git 分支、同步 GitHub、推送前检查、开 PR**：见 [contributing.md](contributing.md)（Codex 和所有开发者都照做）。

- **内容审核关口（12-15 定，优先于下面各条）：任何新内容或内容改动，合并前必须经专职审核线程审核通过。** 审核自动触发：改到内容文件的 PR 会被 GitHub 检查 `content-review` 拦住，审核线程每小时自动审，通过后加标签 `content-review-passed` 放行。检查没变绿不能合并。详见 [content-rules/review.md](content-rules/review.md)。
- HSK 3–6 新课：检查（含内容审核）全部通过就攒一批合并上线，上线后汇报，不必每批等 Hui 预览。
- 专线内容、界面和设计改动：先给 Hui 看（截图或预览），他同意再上线。
- 改到界面的 PR 必须先过设计审核（检查 `design-review` 变绿，见 [design-review.md](design-review.md)）。
- 只改文档的 PR：检查通过可以直接合并（改到内容规范的同样要过内容审核），合并后简短汇报。
- 合并要批量做，一批只推一次 main，避免 Cloudflare 构建排队。
- **版本号和更新说明（12-16 定）**：Me › Software version 页显示当前版本和每次发布的更新说明（`src/release/notes.ts`，最新在最上，英文+印尼文）。每批用户能看到的改动上线时，合并人在这一批里加一条发布记录，并把 `app.json` 和 `package.json` 的 version 升到同一个号：有新功能或新内容升第二位（1.1.0 → 1.2.0），只修问题升第三位（1.2.0 → 1.2.1）。说明用学习者看得懂的话写，讲这次改动给用户带来什么好处（能做什么、学得更好在哪），不讲做了什么工程；每个版本挑 1–3 条最有价值的做“重点”（highlights：短标题 + 一句“对你的好处”），其余按价值从高到低排；每条标一个类别：New 新功能 / More to learn 新内容 / Smarter 更聪明（推荐、定级等算法）/ Better 体验提升 / Fixed 问题修复（类别颜色见 `src/release/ReleaseNotes.tsx`）。一条一句，不写 PR 号、技术名词（Expo、组件、e2e 等）和内部用语（Hui 12-16）。例：不写“Weak spots on the Mistakes page”，写“The app finds your weak spots and gives you short practice to fix them”。重要版本（Hui 12-17）：里程碑式的发布升第一位（1.3.3 → 2.0.0），这一条加 `major` 一句话，说清 App 现在整体能给学习者什么，页面上在版本号下显示深色（中性，不用表示奖励的金色）“Major update”小标签和这句话；重点卡片挑这一阶段最有价值的 3 条，其余列最近还没写进说明的改动。只有第一位升了才写 `major`。`npm run check:release` 检查版本号一致、顺序和两种语言。
