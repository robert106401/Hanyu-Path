import { PartKind, SectionKind, type ExamPaper } from '../types';

/** HSK1_SET2 is the second original HSK 1 mock paper; only level-1 words and grammar points 1–70. */
export const HSK1_SET2: ExamPaper = {
  id: 'hsk1-set2',
  level: 1,
  set: 2,
  sections: [
    {
      kind: SectionKind.Listening,
      parts: [
        {
          kind: PartKind.ListenPicture,
          example: { prompt: { talk: '一 只 猫' }, options: ['狗', '猫', '鸡蛋'], answer: 1 },
          items: [
            { prompt: { talk: '开车' }, options: ['开车', '火车', '飞机'], answer: 0 },
            { prompt: { talk: '三 个 鸡蛋' }, options: ['面包', '包子', '鸡蛋'], answer: 2 },
            { prompt: { talk: '睡觉' }, options: ['起床', '睡觉', '做饭'], answer: 1 },
            { prompt: { talk: '电影院' }, options: ['电影院', '医院', '学校'], answer: 0 },
            { prompt: { talk: '天气 很 热' }, options: ['冷', '下雨', '热'], answer: 2 },
          ],
        },
        {
          kind: PartKind.ListenReply,
          example: {
            prompt: { talk: '你好 ， 请问 你 叫 什么 名字 ？' },
            options: ['我 叫 丽娜 。', '我 很 好 。', '我 是 中国 人 。'],
            answer: 0,
          },
          items: [
            { prompt: { talk: '你 今天 去 学校 吗 ？' }, options: ['不 去', '学生', '今天'], answer: 0 },
            { prompt: { talk: '你 什么 时候 回 家 ？' }, options: ['和 朋友', '晚上 七 点', '在 学校'], answer: 1 },
            { prompt: { talk: '这 是 谁 的 书 ？' }, options: ['很 好看 。', '三 本 。', '是 老师 的 书 。'], answer: 2 },
            { prompt: { talk: '你 喜欢 什么 水果 ？' }, options: ['苹果', '牛奶', '米饭'], answer: 0 },
            { prompt: { talk: '你 坐 什么 车 去 公司 ？' }, options: ['九 点', '出租车', '公司 里'], answer: 1 },
          ],
        },
        {
          kind: PartKind.ListenMatch,
          boards: [
            {
              options: ['打电话', '医生', '饺子', '下雨', '电脑', '衣服'],
              example: { prompt: { talk: '男：喂 ， 你 在 哪儿 ？ | 女：我 在 家 呢 。' }, answer: 0 },
              items: [
                { prompt: { talk: '女：外边 下雨 了 吗 ？ | 男：下雨 了 ， 不要 去 了 。' }, answer: 3 },
                { prompt: { talk: '男：你 怎么 了 ？ | 女：我 生病 了 ， 想 去 看病 。' }, answer: 1 },
                { prompt: { talk: '女：这 件 衣服 怎么样 ？ | 男：很 漂亮 ， 也 不 贵 。' }, answer: 5 },
                { prompt: { talk: '男：你 会 做 饺子 吗 ？ | 女：会 ， 我们 今天 晚上 吃 饺子 吧 。' }, answer: 2 },
                { prompt: { talk: '女：你 在 做 什么 呢 ？ | 男：我 在 电脑 上 看 电影 。' }, answer: 4 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ListenQuestion,
          example: {
            prompt: { talk: '我 的 朋友 是 中国 人 ， 他 会 说 汉语 。', question: '朋友 是 哪 国 人 ？' },
            options: ['中国 人', '印度尼西亚 人', '不 知道'],
            answer: 0,
          },
          items: [
            {
              prompt: { talk: '男：我 下午 两 点 去 医院 看病 。', question: '他 几 点 去 医院 ？' },
              options: ['一 点', '两 点', '十 点'],
              answer: 1,
            },
            {
              prompt: { talk: '这 个 饭店 的 菜 很 好吃 ， 也 很 便宜 。', question: '饭店 的 菜 怎么样 ？' },
              options: ['很 贵', '不 好吃', '很 便宜'],
              answer: 2,
            },
            {
              prompt: { talk: '我 的 猫 在 椅子 下 ， 不 在 桌子 上 。', question: '猫 在 哪儿 ？' },
              options: ['椅子 下', '桌子 上', '房间 外'],
              answer: 0,
            },
            {
              prompt: { talk: '男：今天 我 很 忙 ， 不 能 和 你 去 看 电影 了 。', question: '他 今天 怎么样 ？' },
              options: ['很 高兴', '很 忙', '生病 了'],
              answer: 1,
            },
            {
              prompt: { talk: '男：我 去年 九 月 来 中国 学习 汉语 。', question: '他 什么 时候 来 中国 ？' },
              options: ['今年', '明年', '去年'],
              answer: 2,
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
              options: ['唱', '出租车', '米饭', '茶', '写', '小朋友'],
              example: { prompt: '她 喜欢 唱 歌 。', answer: 0 },
              items: [
                { prompt: '我们 在 前 边 坐 出租车 吧 。', answer: 1 },
                { prompt: '我 中午 吃 了 一些 米饭 。', answer: 2 },
                { prompt: '老师 喜欢 喝 茶 。', answer: 3 },
                { prompt: '小朋友 们 在 外边 玩 呢 。', answer: 5 },
                { prompt: '我 在 写 汉字 。', answer: 4 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ReadMatchReply,
          boards: [
            {
              options: ['可以 ， 请 坐 。', '我 去 超市 买 东西 。', '有 两 只 。', '非常 好看 ！', '对不起 ， 我 病 了 。', '是 ， 他 是 大学生 。'],
              example: { prompt: '你 去 哪儿 ？', answer: 1 },
              items: [
                { prompt: '那 个 人 是 你 哥哥 吗 ？', answer: 5 },
                { prompt: '这 个 电影 怎么样 ？', answer: 3 },
                { prompt: '你 今天 怎么 没有 来 上课 ？', answer: 4 },
                { prompt: '我 可以 坐 这儿 吗 ？', answer: 0 },
                { prompt: '你 家 有 几 只 狗 ？', answer: 2 },
              ],
            },
          ],
        },
        {
          kind: PartKind.FillBlank,
          boards: [
            {
              options: ['喝', '后', '多少', '认识', '都', '能'],
              example: { prompt: '你 （） 他 吗 ？', answer: 3 },
              items: [
                { prompt: '妈妈 ， 我 想 （） 牛奶 。', answer: 0 },
                { prompt: '这 本 书 （） 钱 ？', answer: 2 },
                { prompt: '我 和 妹妹 （） 喜欢 看 电影 。', answer: 4 },
                { prompt: '医院 （） 边 有 一 家 超市 。', answer: 1 },
                { prompt: '你 明天 （） 来 我 家 吗 ？', answer: 5 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ReadQuestion,
          example: {
            prompt: { text: '现在 是 上午 十 点 ， 我 在 公司 上班 。', star: '他 现在 在 哪儿 ？' },
            options: ['家 里', '公司', '学校'],
            answer: 1,
          },
          items: [
            {
              prompt: { text: '我 的 同学 李明 是 中国 人 ， 他 会 说 汉语 ， 也 会 写 汉字 。', star: '李明 会 做 什么 ？' },
              options: ['开车', '写 汉字', '做饭'],
              answer: 1,
            },
            {
              prompt: { text: '这 件 衣服 三 百 块 ， 太 贵 了 ， 我 不 买 了 。', star: '他 觉得 衣服 怎么样 ？' },
              options: ['太 贵 了', '很 便宜', '不 漂亮'],
              answer: 0,
            },
            {
              prompt: { text: '明天 上午 有 雨 ， 下午 天气 很 好 。', star: '明天 下午 天气 怎么样 ？' },
              options: ['下雨', '很 好', '很 冷'],
              answer: 1,
            },
            {
              prompt: { text: '我 早上 六 点 起床 ， 七 点 吃 早饭 。', star: '他 几 点 吃 早饭 ？' },
              options: ['七 点', '六 点', '八 点'],
              answer: 0,
            },
            {
              prompt: { text: '爸爸 在 看 电视 ， 妈妈 在 打电话 。', star: '妈妈 在 做 什么 ？' },
              options: ['看 电视', '做饭', '打电话'],
              answer: 2,
            },
          ],
        },
      ],
    },
  ],
};
