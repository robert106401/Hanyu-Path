# 使用数据：指标、事件和后台

Hui 12-16 定：要能看到用户在产品上的使用情况。做法是 App 自己记匿名事件，发到我们自己的 Cloudflare 接口存进 D1，管理员在 **mandarinlines.com/admin** 看后台。不用 Google Analytics（游客和大陆朋友不连 Google）；学习进度仍在 Firebase，不迁移。

## 一、看哪些指标

12-17 Hui 要“尽可能细致”：哪个版本、哪几级、哪条线路、哪个模块用得多（设计文档 https://claude.ai/artifact/VECJcAudEXzm67PpBtbLv7）。后台分 5 个标签页，顶部一排筛选对所有页生效，筛选和标签页记在网址里，可收藏或发给同事：

- **筛选**：时间（今天/7/30/90 天）、版本、级别、线路、界面语言、国家、平台、登录/游客、新/老用户（新 = 设备首次使用当天的事件）。版本、级别、线路记的是事件发生时用户所在的版本/级别/线路。
- **总览**：核心数字（带与上一段同等时长的涨跌）、每天活跃/新增、每天完课、今天已用的 D1 写入额度。
- **模块**：板块排行（人数、占活跃、打开次数、总时长、人均时长），点开看子板块、再点开看具体页面；模块 × 人群交叉表（列可选级别/线路/版本/平台/语言/登录/学习目的/外观，看人数或人均时长，不到 5 人灰显）；页面打开、切换级别、关键动作。
- **学习内容**：课程 → 单元 → 课下钻（开始、完成、完课率、退出率、平均用时）；HSK 各级学到第几单元；退出最多的课、在哪道题退出、错得最多的题；练习、语法条目、单词卡、视频、模拟考、模拟考各部分用时。
- **版本对比**：每个版本的活跃、新增、人均完成课、人均使用时长、新用户次日回访。
- **用户与来源**：首次引导每一步、激活漏斗、留存、活跃天数、来源、学习目的、级别、国家、语言、平台、外观主题。

模块（停留时长的 key）分三层，写在 `src/analytics/screens.ts`：

| 板块 | 子板块 | 具体页面举例 |
| --- | --- | --- |
| learn | learn.hsk / life / work / study / csca | learn.hsk = 路线图；learn.hsk.lesson 上课；learn.hsk.test 跳级测验 |
| review | review.words / grammar / mistakes / videos | review.grammar.point 看语法条目；review.words.practice；review.mistakes.weak 弱项专练 |
| exams | exams | exams.paper 做试卷 |
| talk | talk | – |
| explore | explore.courses / express / study | explore.study.check 奖学金自测；explore.study.<页> |
| me | me.<二级页> | me.privacy、me.membership… |
| start | start.firstRun / placement / landing / test | 首次引导 |

**规则**：新增页面或板块时，在 `screens.ts` 里给它一个 key（新标签页、Explore 分区、Me 页走 view 事件会自动有），后台 `admin.js` 的 `SCREEN` 加中文名，并更新上表。

### 原有指标（仍在，分到各标签页）

| 板块 | 指标 | 回答什么问题 |
| --- | --- | --- |
| 核心数字 | 活跃学习者、新增学习者、日活/周活/月活、粘性（日活÷月活）、完成的课、完课率、人均每天学习分钟、每次打开平均时长、练习/模拟考完成数、已登录占比 | 有多少人在用，用得多深 |
| 增长 | 每天活跃人数、新增人数、每天完成课数（按天曲线） | 在涨还是在掉 |
| 激活漏斗 | 新设备 → 完成引导 → 开始第一课 → 完成第一课 → 完成 3 课 → 之后又回来 | 新用户在哪一步流失 |
| 留存 | 按首次打开那周分组：次日、首周内回来、第 7 天、第 30 天；活跃天数分布 | 来过的人会不会回来，养没养成习惯 |
| 来源与人群 | 新用户来源（utm_source、invite 分享链接、来源网站、direct、app）及激活率；国家/地区；界面语言；平台；当前 HSK 级别；App 版本 | 用户从哪来、哪个市场起量 |
| 学习内容 | 各课程/专线的开始、完成、完课率、中途退出、平均每课时长；退出最多的课；在哪道题退出（含心用完）；错得最多的题（错题率） | 哪些内容受欢迎，哪里太难或有问题（错题率高的题交内容审核线程查） |
| 功能使用 | 各页面打开人数/次数；单词复习、错题、弱项、语法练习；各套模拟考开始/交卷/平均得分率 | 哪些功能有人用 |
| 转化与收入 | UPER 各链接、预科报名、留学资料库外链点击；会员页点 Plus/Pro；分享；Talk 预约；注册/登录；奖学金自测开始/完成；定级/跳级测验 | Explore（营收模块）和会员的转化 |


**口径**
- 一个“学习者”= 一台设备（一个浏览器或一部手机上的 App），用随机匿名 id 区分；同一个人换设备会算两个。
- “活跃”= 那天有任何事件。“访问/打开一次”= 两次事件间隔不超过 30 分钟算同一次。
- 天按 UTC 计（印尼西部时间比 UTC 早 7 小时）。
- 页面打开不含 App 打开时的第一屏（直接落在 Learn 的那次不记）。
- 上线当天，老用户第一次带着新版本打开也会记为“第一次打开”，所以上线头几天的新增偏高。
- 小样本时百分比波动大，先看人数再看比例。
- 停留时长 = 页面在屏幕上的时间：切走、锁屏、关页面时停止计时；一段不动超过 30 分钟按 30 分钟算；在手机上先按页面累加，切到后台时每个页面发一条 screen_time（省额度）。
- 视频时长 = 播放窗口开着的时间；模拟考各部分用时 = 进入该部分到进入下一部分（含交卷）的时间，只算交了卷的。
- 新功能上线前的旧版本没有 screen_time 等新事件，版本对比里它们的人均时长显示为 –。

## 二、事件清单

代码：`src/analytics/events.ts`（类型和名字）、`src/analytics/usageData.ts`（记录和发送）。每个事件有 `item`（主体，如课 id、试卷 id、页面）和 `value`（一个数字，如秒数、分数），其余放 `props`。

| 事件 | 什么时候记 | item / value / props |
| --- | --- | --- |
| first_open | 这台设备第一次打开 | 来源 |
| session_start | 每次打开（间隔 30 分钟算新的一次） | value = 连续天数 |
| view | 打开标签页、Explore 分区、Me 子页、引导/定级/落地页 | 页面，如 `explore.courses`、`me.membership` |
| goals_chosen / start_set | 首次引导选学习目的；选起点（从零/自选级别/测试） | 线路 / 跳过单元数 |
| lesson_start / lesson_done / lesson_quit | 开始、完成、中途退出一课 | 课 id；done：秒数、题数、答错过的题 key；quit：第几题、题 key、是否心用完 |
| practice_start / practice_done | 单词复习、错题、弱项、语法练习 | 类型；秒数、题数、错题数 |
| exam_start / exam_done | 模拟考开始、交卷（含 CSCA） | 试卷 id；总分、满分 |
| test_start / test_done | 跳级/定级测验 | jump/placement；跳过单元数 |
| check_start / check_done | 奖学金自测 | – |
| link_open | 离开 App 的合作方链接（UPER、预科、资料库、测试群） | 链接类型 |
| plan_pick | 会员页点某个方案 | Plus/Pro/Free |
| share / talk_waitlist / sign_in | 分享、Talk 预约、登录或注册成功 | sign_in：方式、是否新账号（邮箱注册才能区分） |
| line_change / locale_change | 换线路、换界面语言 | 线路 / 语言 |
| screen_time | 切走/关页面时，每个用过的页面一条 | 页面 key（三层）；value = 秒；n = 打开次数 |
| level_view | 在 Learn 或模拟考点某一级 | learn/exams；value = 级别（CSCA 记 0） |
| grammar_open | 语法手册打开一个条目 | 大纲序号 |
| word_open | 单词页点开单词卡 | 单词 id |
| video_play | 关掉视频播放窗口时 | 视频 id；value = 秒 |
| exam_part | 模拟考交卷时，每部分一条 | 试卷 id；value = 秒；part、第几部分 |
| onboard_step | 首次引导到达某一步 | intro/account/goal/level/tour |
| theme_change | 换外观主题 | 主题 id |

每批事件还带：界面语言、当前线路、当前 HSK 级别、是否登录、学习目的（如 `hsk+work`）、外观主题、平台、App 版本；国家由 Cloudflare 按请求判断，**IP 不存**。

**规则（以后都这样做）**：新增功能时，如果它是一个值得看转化的入口或动作，要在同一个 PR 里加事件：`events.ts` 加类型、`functions/api/events.ts` 的 `EVENT_NAMES` 加名字、后台需要的话加查询，并更新本文件。外链一律用 `openOutbound(目标, url)` 打开，不直接 `Linking.openURL`，这样点击会被统计。例：新增“预约试听”按钮 → 加 `Outbound.TrialClass` 并用 `openOutbound`。

## 三、隐私

- 只记匿名 id 和行为：没有姓名、邮箱、账号 id、精确位置、IP。不卖、不做广告。
- 文案从“帮我们把产品做得更好”的角度写（Hui 12-17 定），不用“分享匿名使用数据”这类技术说法：开关标题 “Help us improve Mandarin Lines”，说明讲这些数据能让产品哪里变好，再说明匿名、可随时关闭。以后这类授权/隐私开关都先讲对用户的好处。
- Me › 隐私（Privacy）页说明收集什么、不收集什么，有开关；关掉时停止记录并删除这台设备已上传的事件（`DELETE /api/events`）。浏览器开了 Global Privacy Control 的默认关闭。
- 这样做对应印尼个人数据保护法（UU PDP）、尼日利亚 NDPA、加拿大 PIPEDA 的核心要求：说清收集什么、可以关、可以删。北美 13 岁以下（COPPA）的年龄问题等上北美市场时再定。
- 离线单文件版（file://）不记录。

## 四、技术和免费额度

- 接收：`functions/api/events.ts`（Pages Function），存进已有的 D1 库 `mandarinlines-stats`（绑定名 `STATS`，和模拟考热度共用），表 `events`、`devices`，第一次请求时自动建表（`server/usageSchema.ts`）。
- 后台：`public/admin/`（静态页，只在这个页面加载 Firebase 做 Google 登录）+ `functions/api/admin/dashboard.ts`（校验 Firebase ID token，邮箱必须在 Pages 环境变量 `ADMIN_EMAILS` 里，逗号分隔；没设就谁都进不去）。查询都在 `server/dashboard.ts`，一次往返跑完。
- App 每 15 秒或攒满 40 条发一批，切到后台/关页面时立即发；失败会留着下次再发（最多 300 条）。
- 免费额度：D1 每天 10 万行写入、500 万行读取。每条事件约等于 3 行写入（表+两个索引）。细分统计后每个活跃学习者每天约 70 条事件，大约够每天 400–500 个活跃学习者（总览页底部显示今天已用多少）；后台每打开一次会扫描所选时段的事件。接近上限时问 Hui 是否升级 Workers 付费版（$5/月），或改成每天汇总。
- 新列用 `ALTER TABLE` 自动补（`server/usageSchema.ts` 的 `ADDED`），已有的库不用手动迁移。
- 只打开、没有任何操作的设备（只有 first_open/session_start）不计入后台任何数字：多为爬虫、链接预览和扫描程序（12-17 上线首日 29 台里有 14 台，德国 10 台）。总览 KPI 下方单独列出“另有 N 台”及国家（`openOnly`）。真人哪怕只看一眼就走，也会在切走时报一条 screen_time，所以仍会计入。
- D1 不接受超过 5 段的复合查询（`UNION ALL` 等，本地 SQLite 允许 500 段），一条被拒整个后台都打不开（12-17 出过一次）。按多列拆分时用 `json_each` 列名表代替逐列 `UNION ALL`；`npm run check:usage` 会拦。
- 测试：`npm run check:usage` 用本地 SQLite 跑接口校验、删除、补列和全部后台查询（含每个筛选）；`npm run check:usage -- /tmp/demo.json` 另存一份模拟数据，再 `node e2e/admin.mjs /tmp/demo.json` 截后台 5 个标签页（Firebase 用假登录）。真实 App 上报用 `DB=/tmp/usage.db npx tsx e2e/serve-usage.ts` + `node e2e/usage-events.mjs /tmp/usage.db` 检查（走一遍首次引导、切级别、进 Me，再切走页面）。
- 访问量另有 Cloudflare Web Analytics（Cloudflare 自动注入，不用 cookie），在 Cloudflare 控制台看，和本后台互补。

## 五、以后可加

- 每周一自动周报（需要 Cloudflare Cron Worker + 发邮件服务）。
- 错得最多的题显示题目原文、一键转内容审核。
- 用户多了以后：每日汇总表、按人群对比留存。
