import { PartKind, SectionKind, type ExamPaper } from '../types';

/** HSK2_SET2 is the second original HSK 2 mock paper; level-1 and level-2 words, grammar points 1–148. */
export const HSK2_SET2: ExamPaper = {
  id: 'hsk2-set2',
  level: 2,
  set: 2,
  sections: [
    {
      kind: SectionKind.Listening,
      parts: [
        {
          kind: PartKind.ListenPicture,
          example: { prompt: { talk: '你 看 ， 外面 下 雪 了 ！' }, options: ['雪', '下雨', '晴'], answer: 0 },
          items: [
            { prompt: { talk: '我 给 妈妈 买 了 一些 花 。' }, options: ['鱼', '花', '鸡蛋'], answer: 1 },
            { prompt: { talk: '这 是 我 的 新 书包 。' }, options: ['笔', '本子', '书包'], answer: 2 },
            { prompt: { talk: '孩子 们 在 外面 踢 足球 。' }, options: ['足球', '篮球', '游泳'], answer: 0 },
            { prompt: { talk: '我 的 房间 在 三 楼 。' }, options: ['床', '楼', '门'], answer: 1 },
            { prompt: { talk: '这 是 我 爷爷 ， 他 今年 八 十 岁 了 。' }, options: ['奶奶', '小孩儿', '爷爷'], answer: 2 },
          ],
        },
        {
          kind: PartKind.ListenMatch,
          boards: [
            {
              options: ['药', '咖啡', '门票', '跳舞', '网上', '酒店'],
              example: { prompt: { talk: '男：请问 ， 门票 多少 钱 ？ | 女：一 个 人 五 十 块 。' }, answer: 2 },
              items: [
                { prompt: { talk: '女：你 吃 药 了 吗 ？ | 男：还 没有 ， 我 一会儿 吃 。' }, answer: 0 },
                { prompt: { talk: '男：我们 住 哪 家 酒店 ？ | 女：就 住 车站 旁边 那 家 吧 。' }, answer: 5 },
                { prompt: { talk: '女：你 在 网上 买 什么 呢 ？ | 男：我 想 买 一 本 书 。' }, answer: 4 },
                { prompt: { talk: '男：你 要 咖啡 还是 奶茶 ？ | 女：咖啡 ， 谢谢 。' }, answer: 1 },
                { prompt: { talk: '女：你 姐姐 会 跳舞 吗 ？ | 男：会 ， 她 经常 跳舞 。' }, answer: 3 },
              ],
            },
            {
              options: ['累', '公交车', '笔', '奶奶', '考试'],
              items: [
                { prompt: { talk: '女：这 是 谁 的 笔 ？ | 男：是 我 的 ， 谢谢 你 。' }, answer: 2 },
                { prompt: { talk: '男：明天 的 考试 你 准备 好 了 吗 ？ | 女：准备 好 了 。' }, answer: 4 },
                { prompt: { talk: '女：去 商场 坐 几 路 公交车 ？ | 男：坐 三 路 。' }, answer: 1 },
                { prompt: { talk: '男：你 奶奶 身体 怎么样 ？ | 女：很 好 ， 她 每 天 早上 都 去 走路 。' }, answer: 3 },
                { prompt: { talk: '女：你 怎么 了 ？ | 男：我 有点儿 累 ， 想 睡 一会儿 。' }, answer: 0 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ListenQuestion,
          example: {
            prompt: { talk: '女：你 每 天 怎么 去 学校 ？ | 男：坐 公交车 ， 有时 走路 。', question: '男 的 怎么 去 学校 ？' },
            options: ['开车', '坐 公交车', '打车'],
            answer: 1,
          },
          items: [
            {
              prompt: { talk: '男：你 的 新 工作 怎么样 ？ | 女：很 有意思 ， 但是 有点儿 累 。', question: '女 的 觉得 新 工作 怎么样 ？' },
              options: ['没意思', '有意思', '不 累'],
              answer: 1,
            },
            {
              prompt: { talk: '女：这 条 裤子 多少 钱 ？ | 男：一 百 二 十 块 。', question: '裤子 多少 钱 ？' },
              options: ['一 百 二 十 块', '一 百 块', '两 百 块'],
              answer: 0,
            },
            {
              prompt: { talk: '男：外面 很 冷 ， 你 多 穿 一点儿 。 | 女：好 ， 我 知道 了 。', question: '天气 怎么样 ？' },
              options: ['很 热', '很 冷', '下雨 了'],
              answer: 1,
            },
            {
              prompt: { talk: '女：你 下午 去 哪儿 了 ？ | 男：我 跟 朋友 去 商场 买 东西 了 。', question: '男 的 下午 去 哪儿 了 ？' },
              options: ['商场', '医院', '学校'],
              answer: 0,
            },
            {
              prompt: { talk: '男：你 来 中国 多 长 时间 了 ？ | 女：快 一 年 了 。', question: '女 的 来 中国 多 长 时间 了 ？' },
              options: ['一 个 月', '快 一 年 了', '两 年 多'],
              answer: 1,
            },
            {
              prompt: { talk: '女：你 弟弟 多大 了 ？ | 男：他 比 我 小 三 岁 ， 今年 十 八 。', question: '男 的 今年 多大 ？' },
              options: ['十 五 岁', '十 八 岁', '二 十 一 岁'],
              answer: 2,
            },
            {
              prompt: { talk: '男：我们 几 点 在 电影院 门口 见 ？ | 女：七 点 半 吧 ， 电影 八 点 开始 。', question: '电影 几 点 开始 ？' },
              options: ['七 点', '七 点 半', '八 点'],
              answer: 2,
            },
            {
              prompt: { talk: '女：你 看 ， 这 是 我 画 的 鸟 。 | 男：画 得 真 好 ！', question: '女 的 画 了 什么 ？' },
              options: ['鸟', '鱼', '花'],
              answer: 0,
            },
            {
              prompt: { talk: '男：你 生病 了 ？ | 女：没有 ， 昨天 睡 得 太 晚 了 ， 有点儿 累 。', question: '女 的 怎么 了 ？' },
              options: ['生病 了', '头 疼', '有点儿 累'],
              answer: 2,
            },
            {
              prompt: { talk: '女：喂 ， 你 到 车站 了 吗 ？ | 男：还 没有 呢 ， 路上 车 太 多 了 。', question: '男 的 现在 在 哪儿 ？' },
              options: ['车站', '路上', '家 里'],
              answer: 1,
            },
          ],
        },
      ],
    },
    {
      kind: SectionKind.Reading,
      parts: [
        {
          kind: PartKind.ReadMatchPicture,
          boards: [
            {
              options: ['门', '走路', '药', '生日', '画', '鱼'],
              example: { prompt: '我 每 天 走路 去 上班 。', answer: 1 },
              items: [
                { prompt: '今天 是 我 的 生日 ， 朋友 们 都 来 了 。', answer: 3 },
                { prompt: '这 条 鱼 真 大 啊 ！', answer: 5 },
                { prompt: '医生 说 我 要 吃 三 天 药 。', answer: 2 },
                { prompt: '门 开 着 ， 你 进来 吧 。', answer: 0 },
                { prompt: '她 画 的 画 真 好看 。', answer: 4 },
              ],
            },
          ],
        },
        {
          kind: PartKind.FillBlank,
          boards: [
            {
              options: ['往', '但是', '每', '得', '自己', '比'],
              example: { prompt: '他 汉字 写 （） 很 好看 。', answer: 3 },
              items: [
                { prompt: '你 （） 前 走 ， 就 能 看见 车站 。', answer: 0 },
                { prompt: '今天 （） 昨天 热 。', answer: 5 },
                { prompt: '我 （） 天 晚上 都 看 书 。', answer: 2 },
                { prompt: '这 件 事 我 想 （） 做 。', answer: 4 },
                { prompt: '这 家 饭馆 很 小 ， （） 菜 很 好吃 。', answer: 1 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ReadMatchReply,
          boards: [
            {
              options: [
                '地铁 站 离 我 家 太 远 了 。',
                '不好意思 ， 我 晚上 有 事 。',
                '我 从小 就 在 中国 学习 。',
                '第 三 题 我 不 太 懂 。',
                '等 一下 ， 我 洗 完 手 就 走 。',
                '不 是 ， 我 的 是 黑色 的 。',
              ],
              example: { prompt: '你 的 汉语 怎么 说 得 这么 好 ？', answer: 2 },
              items: [
                { prompt: '我们 什么 时候 出门 ？', answer: 4 },
                { prompt: '这 是 你 的 手机 吧 ？', answer: 5 },
                { prompt: '你 为什么 不 坐 地铁 ？', answer: 0 },
                { prompt: '晚上 一起 去 唱 歌 ， 怎么样 ？', answer: 1 },
                { prompt: '这些 题 你 都 会 吗 ？', answer: 3 },
              ],
            },
            {
              options: [
                '阴 天 ， 可能 要 下雨 。',
                '我 也 不 知道 ， 你 问 问 老师 吧 。',
                '我 喜欢 游泳 和 跑步 。',
                '请 进 ， 坐 吧 。',
                '他 是 医生 ， 在 医院 上班 。',
              ],
              items: [
                { prompt: '你 的 爱好 是 什么 ？', answer: 2 },
                { prompt: '我 可以 进来 吗 ？', answer: 3 },
                { prompt: '外面 天气 怎么样 ？', answer: 0 },
                { prompt: '你 丈夫 做 什么 工作 ？', answer: 4 },
                { prompt: '这 个 词 是 什么 意思 ？', answer: 1 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ReadQuestion,
          example: {
            prompt: { text: '爸爸 让 我 每 天 早上 去 跑步 ， 他 说 这样 对 身体 好 。', star: '跑步 ：' },
            options: ['对 身体 好', '很 累', '没意思'],
            answer: 0,
          },
          items: [
            {
              prompt: { text: '因为 下雨 了 ， 所以 我们 今天 不 去 旅游 了 。', star: '他们 今天 ：' },
              options: ['去 旅游 了', '不 去 旅游 了', '去 跑步 了'],
              answer: 1,
            },
            {
              prompt: { text: '我 和 我 丈夫 是 在 大学 认识 的 ， 我们 都 是 老师 。', star: '他们 是 在 哪儿 认识 的 ？' },
              options: ['大学', '公司', '饭馆'],
              answer: 0,
            },
            {
              prompt: { text: '这 家 商场 的 衣服 不 太 贵 ， 颜色 也 很 多 。', star: '这 家 商场 ：' },
              options: ['衣服 很 贵', '衣服 颜色 很 多', '没有 衣服'],
              answer: 1,
            },
            {
              prompt: { text: '我 的 手机 坏 了 ， 不 能 打电话 ， 有 事 你 可以 来 我 家 找 我 。', star: '他 的 手机 ：' },
              options: ['是 新 的', '在 家 里', '坏 了'],
              answer: 2,
            },
            {
              prompt: { text: '我们 班 有 二 十 多 个 学生 ， 一半 是 外国 人 。', star: '他们 班 ：' },
              options: ['有 二 十 多 个 学生', '都 是 外国 人', '没有 外国 人'],
              answer: 0,
            },
          ],
        },
      ],
    },
    {
      kind: SectionKind.Writing,
      parts: [
        {
          kind: PartKind.Component,
          boards: [
            {
              options: ['门', '也', '口', '先', '马', '又'],
              example: { prompt: { word: '你们', syllables: ['nǐ', 'men'], char: 1, given: '亻', side: 'left' }, answer: 0 },
              items: [
                { prompt: { word: '她', syllables: ['tā'], char: 0, given: '女', side: 'left' }, answer: 1 },
                { prompt: { word: '吗', syllables: ['ma'], char: 0, given: '口', side: 'left' }, answer: 4 },
                { prompt: { word: '洗手间', syllables: ['xǐ', 'shǒu', 'jiān'], char: 0, given: '氵', side: 'left' }, answer: 3 },
                { prompt: { word: '汉语', syllables: ['Hàn', 'yǔ'], char: 0, given: '氵', side: 'left' }, answer: 5 },
                { prompt: { word: '和', syllables: ['hé'], char: 0, given: '禾', side: 'left' }, answer: 2 },
              ],
            },
          ],
        },
        {
          kind: PartKind.WriteHanzi,
          example: '这 是 我 的 _书 。',
          items: ['外面 下 _雨 了 。', '我 今年 二 十 _岁 。', '这 件 衣服 太 _贵 了 。', '我 每 天 _喝 一 杯 牛奶 。', '请 _问 ， 车站 在 哪儿 ？'],
        },
      ],
    },
  ],
};
