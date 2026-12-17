# 留学咨询：奖学金自测、UPER 定制报告、留学资料库

Explore 第一个分区 **Study in China · Kuliah di Tiongkok**。Hui 2026-12-16 定的分工：

| 部分 | 谁负责 | App 做什么 |
| --- | --- | --- |
| 免费奖学金自测 + 即时报告 | 题目和报告模板由 Hui 的同事（UPER 留学顾问）提供 | 做成产品：一题一屏，中文水平从学习进度自动填，报告把“还差什么”连到 App 里的 HSK 课和 CSCA 模拟考；游客提示登录保存 |
| 个人定制留学咨询报告（语言、专业/职业选择、来华适应性三项评测） | **UPER Education 交付**，价格和时间由 UPER 定 | 只导流：说明页 + WhatsApp 预约；“语言”一项可由学习者选择附上 App 里的学习摘要（默认关） |
| 奖学金库、院校与专业库、招生政策资讯 | **数据由 UPER 提供**，有新信息随时更新 | 展示、筛选；浏览免费，收藏/截止日提醒属于 Plus（User Trial 期间全开放） |

## 不编造

- 同事的题目和报告模板到之前，`src/partners/studyAdvice.ts` 里 `CHECK_IS_DRAFT = true`：题目只问事实（想读什么、哪个领域、中文水平、成绩大概、什么时候开始），不判断谁能拿奖学金；题目页和报告页都显示“示例题目/示例报告，最终由 UPER 顾问定”。
- 报告里的说法只用已核实或已审过的：“很多中国大学要求本科国际申请者参加 CSCA”（内容审核定的措辞）；“中文授课学位常要求 HSK 4 或以上，具体由 UPER 顾问按学校确认”（同事给模板时请确认或替换）。
- 资料库 `STUDY_LIBRARY` 在 UPER 数据接入前是空的，页面显示“即将上线 · UPER Education 正在添加”。设计预览用 `src/partners/studyAdviceSample.ts` 的示例数据（虚构的海川大学，每条标“Sample/Contoh”），**只在网页地址带 `?preview=study` 时出现**，学习者默认看不到。

## UPER 数据接口

课程表和资料库共用一套：UPER 维护一个 Google 表格（四个分页 classes / scholarships / universities / news，各自“发布到网络”成 CSV），或 UPER 开发放一个固定地址的 JSON。每列含义、示例和读取方式见 `docs/uper-data.md`；发给 UPER 的说明是 Claude Doc https://claude.ai/artifact/CiZdcXgLhuBGJwg78J3qtk 。App 端读取已做好（`src/partners/uperFeed.ts`），`UPER_FEED_SOURCE` 现在是 Off，拿到 UPER 的链接后再打开（打开算学习者可见改动，要过两审、写发布说明）。

- `min_hsk` 不确定就留空；`deadline` 填日期、`rolling`（无固定截止日，显示“No fixed deadline”）或留空（未公布，不显示），不猜。

## 入口

- Explore 底栏标签：分区顺序 Courses · Express Line · Study in China（Hui 12-17 定放最后），默认打开 Courses；从留学线首页和自测报告进来时直接打开 Study in China。
- Learn › 留学线首页底部虚线入口：“免费奖学金自测、院校、奖学金和顾问”→ Explore › Study in China。
- 自测报告里：继续 HSK（Learn 切到 HSK 线）、CSCA 模拟考（Exams › CSCA）、看奖学金（资料库）、UPER 定制报告。

## 待做（设计通过后）

- 自测结果存进学习进度（登录后随账号同步），现在只在本次打开期间保留。
- 收藏和提醒接入 `src/membership/plans.ts`（新增 Plus 权益行，Hui 点头后改会员对比表）。
- 拿到 UPER 发布的链接后打开 `UPER_FEED_SOURCE`；Pro 会员的咨询折扣等 Hui 和 UPER 定了再加。
