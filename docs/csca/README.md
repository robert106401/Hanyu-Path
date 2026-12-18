# CSCA 官方资料（仅内部参考）

这里放 Hui 下载的 CSCA（来华留学本科学业水平测试）2025 版官方考试大纲和官方样题，供写 CSCA 单元、出模拟卷、做审核时对照。

## 使用限制（必须遵守）

每份文件页眉都写着：**未经国家留学基金委授权，个人和机构不得擅自出版本大纲/样题，不得擅自将其用于商业用途传播。** 已向 Hui 说明这条限制，他决定样题照用并标明出处。规则：

- **大纲**只放在这个私有仓库里，不进 App、不进网站、不进 `public/`，不在任何用户能看到的地方展示原文，也不发给外部服务。
- **官方样题例外（Hui 12-16 定）**：数学、物理、化学三份官方样题可以原样做成 App 里的模拟考，必须标明“官方样题”（Hui 12-17 定，不写“原题”）（`CscaSource.OfficialSample`），一字不改（连原卷的笔误也保留，在代码注释里说明），图片从原 PDF 取、去掉水印。数据在 `src/exam/csca/papers/*-sample.ts`，图片在 `assets/csca/`。
- 除此之外，App 里的 CSCA 题目、课文、例句全部原创；原创题不照抄、不改写官方样题（换数字、换选项也不行），可以参考题型、话题范围和难度，原创卷不加来源标签（`CscaSource.Original`，Hui 12-18 定），只有官方样题标“官方样题”。
- App 里可以用自己的话说明官方公布的考试事实（时长、满分、题型名称、文理两种卷、话题范围），并注明以官方通知为准。

## 文件

| 文件 | 内容 |
| --- | --- |
| `official/syllabus-chinese-humanities-2025.pdf` | 文科中文考试大纲（2025 版） |
| `official/syllabus-chinese-science-2025.pdf` | 理科中文考试大纲（2025 版） |
| `official/syllabus-maths-2025.pdf` | 数学考试大纲（2025 版） |
| `official/syllabus-physics-2025.pdf` | 物理考试大纲（2025 版） |
| `official/syllabus-chemistry-2025.pdf` | 化学考试大纲（2025 版） |
| `official/sample-maths.pdf` | 数学样题，20 题，附参考答案 |
| `official/sample-physics.pdf` | 物理样题，20 题，附参考答案 |
| `official/sample-chemistry.pdf` | 化学样题，20 题，附参考答案，卷首给原子量 |

官方没有给专业中文（文科/理科）样题，Hui 上传的只有数理化三份。

核对结论、和之前转载版的差异、现有单元的问题：见 [syllabus-check.md](syllabus-check.md)。写 CSCA 内容的规则见 [content-rules/tracks.md](../content-rules/tracks.md) 的 CSCA 一节。

## 官方样题模拟考（App）

- 考试页 Exams › CSCA：四科按官方顺序排，专业中文暂无卷子（显示“即将上线”）。
- 每份样题 20 题；时间按真考节奏折算（48 题 60 分钟 → 20 题 25 分钟），介绍页写明真考题量和时长。
- 卷面语言可选中文或 English（真考数理化可选中英文），英文用样题自带的英文版，原卷英文版图片标签不同的（化学第 16、18 题）用英文版图片。
- 只显示答对几题，不换算成百分制（官方没有公布计分方法）。
- 公式用 `MathText` 的小标记写（`^{}` `_{}` `\frac{}{}` `\sqrt{}` `\vec{}`），`npm run check:csca` 检查标记、四个选项、答案范围、图片文件和中英文都有。截图巡检：`node e2e/csca-exam.mjs`。
