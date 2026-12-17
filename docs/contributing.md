# 开发规范（Codex 和所有协作者）

这个仓库有好几位开发者同时在改：Hui 本人、Mac 上的 Codex、云端的多个 Claude 线程。下面的规则让大家不互相覆盖、不把坏代码推上线。每条都要照做。

## 1. 什么时候建分支

**每个任务一个新分支，从最新的 main 建。** 一个任务 = 一件能单独看、单独合并的事（例如“HSK 1 第 1 单元配图”“修复设置页按钮”）。

开工前：

```bash
git checkout main
git pull origin main
git checkout -b codex/<主题>
```

- 分支名：`codex/<主题>`，主题用小写英文和连字符，例如 `codex/hsk1-u1-art`、`codex/fix-settings-button`。
- `claude/...` 开头的分支属于云端 Claude 线程，**不要检出后修改、不要推送**。
- 绝不直接在 main 上提交，绝不 `git push origin main`。
- 不要合并 PR，不要删除别人的分支。合并由 Hui 或协调者统一做（Cloudflare 一次只构建一个版本，所以合并是攒一批一起推）。

## 2. 什么时候同步 GitHub

| 时机 | 做什么 |
| --- | --- |
| 开工前 | `git checkout main && git pull origin main`，再建分支 |
| 做完一小步（能编译、检查通过） | `git add <改的文件> && git commit -m "<一句话说明>"` |
| 每天收工前，或任务做完 | `git push -u origin codex/<主题>` |
| 任务做完、检查全过 | 开 PR（base 选 `main`），见第 4 节 |
| main 有了新提交、PR 显示冲突 | 按第 5 节同步 main |

- 小步提交：一次提交只做一件事，提交说明用英文或中文一句话写清改了什么。
- 未完成的工作也要当天推送到自己的分支，免得只存在 Mac 上。还没做完的 PR 开成 Draft。
- `git add` 只加任务里改的文件，别用 `git add -A` 把临时文件、截图、`dist/` 一起加进去。

## 3. 推送前必须跑的检查

```bash
npx tsc --noEmit          # 类型检查，零报错
npm run check:content     # 内容规则（大纲级别、场景词、配图注册表），零报错
```

再按改动范围加跑：

- 改了界面（页面、组件、主题、界面文字、图标）：`npm run check:design`，并在浏览器里（`npx expo start --web`）用 390×844 和 375×667 两种手机尺寸看一遍，截图放进 PR
- 改了语法手册、语法卡：`npm run check:grammar`（必须 0 issues）
- 改了模拟考试：`npm run check:exams`
- 改了定级/跳级：`npm run check:placement`
- 改了分享卡：`npm run check:share`
- 改了 `.web.ts(x)` 平台文件或原生相关代码：`npm run check:platform`、`npm run check:native`
- 改了使用数据（`functions/api/events.ts`、`server/`）：`npm run check:usage`
- 改了 UPER 数据读取：`npm run check:uper-feed`
- 改了课程内容：`npx tsx scripts/audit-syllabus.ts`

有任何一项报错就先修，修不好就在 PR 里写明，不要带着报错推上去说“做完了”。

## 4. 开 PR

- base 选 `main`，标题一句话说明做了什么。
- 正文写：改了什么、为什么、怎么验证的（跑了哪些检查）、还没做的事。
- 界面或图片改动必须附截图（改前/改后）。
- 一个 PR 只做一个任务。顺手发现的别的问题，记在 PR 里或另开分支，不要混进来。
- 改界面的 PR 会被 GitHub 检查 `design-review` 拦住，改内容的 PR 会被 `content-review` 拦住，由专门的审核线程审完后加标签放行。**永远不要自己加 `design-review-passed` / `content-review-passed` 标签。**
- 不改版本号和更新说明（`app.json`、`package.json` 的 version，`src/release/notes.ts`），这些由合并人在上线时统一改。
- 开完 PR 就停在这里，等 Hui 或协调者合并。

## 5. main 更新后怎么同步、解决冲突

```bash
git fetch origin
git merge origin/main      # 分支已经推送过，就用 merge
```

- 分支**已经推送过**：用 `git merge origin/main`，然后正常 `git push`。不要 rebase 后强推（`--force`）已推送的分支。
- 分支**还没推送过**：可以用 `git rebase origin/main`。
- 冲突在生成文件里时，不要手工拼，先接受 main 的版本再重新生成：
  - `data/art-ids.json`、`src/art/wordImages.ts` → `npm run art:sync`
  - `src/content/strokes.ts` → `npx tsx scripts/gen-strokes.ts`
- 解决完冲突重新跑第 3 节的检查再推送。

## 6. 改动范围

- 只改任务需要的文件。不要重排、重命名、格式化别人的代码，不要对整个仓库跑 prettier 或 lint --fix。
- 不升级依赖、不加新依赖，除非任务就是这个；需要时用 `npx expo install <包名>`，并在 PR 里说明原因。
- 不手改 `ios/`、`android/`（它们是生成的，不提交）。

## 7. 网页和手机 App 是同一套代码

- 网页、iPhone、Android 共用 main 一个分支，没有单独的 App 分支或仓库。功能和界面以网页为准。
- 平台差异只放在成对的平台文件里：`name.web.ts(x)` 给网页，`name.ts(x)` 给手机。页面只 `import name`，不在页面里写 `Platform.OS` 判断。
- 每个 `.web` 文件都要有导出相同的手机版文件。

## 8. 设计和内容规则

所有规则从 [RULES.md](RULES.md) 进：设计规范 `docs/design-system.md`，内容规范 `docs/content-rules/`。动手前先读和任务相关的那几份。最硬的几条：

- **只用 2025 新版 HSK 大纲**。HSK 主线零超纲：词和语法都不能超出本级，HSK N 只用 1–N 级，级别不交叉，单元之间生词不重复。旧版（2021）词表不要用。
- 专线（生活、职场、留学）每单元最多 6 个大纲外“场景词”，规则见 `docs/content-rules/tracks.md`。
- 给学习者看的界面中文也要守级别。内容原创，不照抄教材、新闻或网页原文。
- 单词配图照 `docs/art-guide.md`，其他图片照 `docs/image-spec.md`。
- Hui 提出的新要求如果现有规则没覆盖，在同一个 PR 里把规则补进对应文件。

## 9. 不要提交

- 密钥、令牌、密码、`.env*` 文件、Firebase 服务账号、苹果证书（`*.p8`、`*.p12`、`*.key`）。
- `node_modules/`、`dist/`、`.expo/`、本地截图和临时文件。

不确定某个文件该不该提交，就别提交，在 PR 里问。
