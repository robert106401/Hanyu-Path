import { PartKind, SectionKind, type ExamPaper } from '../types';

/** HSK1_SET3 is the third original HSK 1 mock paper; only level-1 words and grammar points 1–70. */
export const HSK1_SET3: ExamPaper = {
  id: 'hsk1-set3',
  level: 1,
  set: 3,
  sections: [
    {
      kind: SectionKind.Listening,
      parts: [
        {
          kind: PartKind.ListenPicture,
          example: { prompt: { talk: '两 个 包子' }, options: ['包子', '面包', '饺子'], answer: 0 },
          items: [
            { prompt: { talk: '吃 面条儿' }, options: ['米饭', '鸡蛋', '面条儿'], answer: 2 },
            { prompt: { talk: '一 杯 牛奶' }, options: ['茶', '牛奶', '水'], answer: 1 },
            { prompt: { talk: '下 雪 了' }, options: ['雪', '热', '下雨'], answer: 0 },
            { prompt: { talk: '坐 火车' }, options: ['飞机', '出租车', '火车'], answer: 2 },
            { prompt: { talk: '两 件 衣服' }, options: ['衣服', '书', '杯子'], answer: 0 },
          ],
        },
        {
          kind: PartKind.ListenReply,
          example: { prompt: { talk: '你 今年 多大 ？' }, options: ['八 点', '二 十 岁', '星期 二'], answer: 1 },
          items: [
            { prompt: { talk: '你 爸爸 做 什么 工作 ？' }, options: ['在 家 里', '很 高兴', '他 是 老师'], answer: 2 },
            { prompt: { talk: '今天 几 月 几 号 ？' }, options: ['三 口 人', '十 月 八 号', '下午 两 点'], answer: 1 },
            { prompt: { talk: '你 在 哪儿 工作 ？' }, options: ['在 一 家 公司', '很 忙', '明天 上午'], answer: 0 },
            { prompt: { talk: '你 哪 天 去 中国 ？' }, options: ['在 学校', '和 爸爸', '星期 五'], answer: 2 },
            { prompt: { talk: '你 有 几 个 孩子 ？' }, options: ['五 块 钱', '两 个', '很 小'], answer: 1 },
          ],
        },
        {
          kind: PartKind.ListenMatch,
          boards: [
            {
              options: ['书店', '面包', '睡觉', '飞机', '老师', '电视'],
              example: { prompt: { talk: '男：她 是 谁 ？ | 女：她 是 我们 的 汉语 老师 。' }, answer: 4 },
              items: [
                { prompt: { talk: '女：你 怎么 去 中国 ？ | 男：我 坐 飞机 去 。' }, answer: 3 },
                { prompt: { talk: '男：这 个 书店 很 大 ！ | 女：是 ， 书 也 很 多 。' }, answer: 0 },
                { prompt: { talk: '女：爸爸 呢 ？ | 男：他 在 房间 里 看 电视 。' }, answer: 5 },
                { prompt: { talk: '男：你 早饭 吃 什么 ？ | 女：一 个 面包 和 一 杯 牛奶 。' }, answer: 1 },
                { prompt: { talk: '女：太 晚 了 ， 睡觉 吧 。 | 男：好 ， 妈妈 。' }, answer: 2 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ListenQuestion,
          example: {
            prompt: { talk: '我 妹妹 喜欢 唱 歌 ， 也 喜欢 看 电影 。', question: '妹妹 喜欢 做 什么 ？' },
            options: ['做饭', '开车', '唱 歌'],
            answer: 2,
          },
          items: [
            {
              prompt: { talk: '我 家 在 超市 后 边 。', question: '他 家 在 哪儿 ？' },
              options: ['超市 后 边', '医院 前 边', '学校 里'],
              answer: 0,
            },
            {
              prompt: { talk: '女：我 今天 买 了 三 本 书 ， 一 本 是 中文 书 。', question: '她 买 了 几 本 书 ？' },
              options: ['一 本', '两 本', '三 本'],
              answer: 2,
            },
            {
              prompt: { talk: '男：我 星期 六 不 上班 ， 在 家 休息 。', question: '他 星期 六 做 什么 ？' },
              options: ['上班', '休息', '上课'],
              answer: 1,
            },
            {
              prompt: { talk: '这 个 杯子 二 十 块 钱 ， 那 个 十 块 。', question: '这 个 杯子 多少 钱 ？' },
              options: ['二 十 块', '十 块', '三 十 块'],
              answer: 0,
            },
            {
              prompt: { talk: '女：今天 下午 我 要 去 看 我 妈妈 。', question: '她 下午 去 看 谁 ？' },
              options: ['老师', '朋友', '妈妈'],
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
              options: ['杯子', '开车', '雪', '鸡蛋', '电影院', '学生'],
              example: { prompt: '外边 下 雪 了 ， 很 冷 。', answer: 2 },
              items: [
                { prompt: '学生 们 在 上课 呢 。', answer: 5 },
                { prompt: '我 有 一 个 很 漂亮 的 杯子 。', answer: 0 },
                { prompt: '早上 我 吃 了 两 个 鸡蛋 。', answer: 3 },
                { prompt: '我 爸爸 开车 去 公司 。', answer: 1 },
                { prompt: '我们 在 电影院 前 边 见 吧 。', answer: 4 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ReadMatchReply,
          boards: [
            {
              options: [
                '不 是 ， 是 我 姐姐 的 书 。',
                '没有 ， 我 家 有 一 只 猫 。',
                '吃 了 ， 我 吃 了 面条儿 。',
                '我 也 很 高兴 。',
                '不 冷 ， 今天 很 热 。',
                '有 ， 下午 我 不 上班 。',
              ],
              example: { prompt: '你 好 ， 认识 你 很 高兴 ！', answer: 3 },
              items: [
                { prompt: '你 吃 饭 了 吗 ？', answer: 2 },
                { prompt: '明天 你 有 时间 吗 ？', answer: 5 },
                { prompt: '这 是 你 的 书 吗 ？', answer: 0 },
                { prompt: '外边 冷 吗 ？', answer: 4 },
                { prompt: '你 家 有 狗 吗 ？', answer: 1 },
              ],
            },
          ],
        },
        {
          kind: PartKind.FillBlank,
          boards: [
            {
              options: ['本', '呢', '几', '和', '去', '会'],
              example: { prompt: '我 （） 写 汉字 ， 也 会 说 汉语 。', answer: 5 },
              items: [
                { prompt: '我 （） 妈妈 都 喜欢 喝 茶 。', answer: 3 },
                { prompt: '我 想 买 一 （） 中文 书 。', answer: 0 },
                { prompt: '明天 我 想 （） 商店 买 衣服 。', answer: 4 },
                { prompt: '我 很 好 ， 你 （） ？', answer: 1 },
                { prompt: '现在 （） 点 了 ？', answer: 2 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ReadQuestion,
          example: {
            prompt: { text: '我 今天 不 去 上班 ， 我 生病 了 。', star: '他 今天 怎么 了 ？' },
            options: ['生病 了', '很 忙', '去 上班 了'],
            answer: 0,
          },
          items: [
            {
              prompt: { text: '丽娜 是 印度尼西亚 人 ， 她 住 在 雅加达 。', star: '丽娜 住 在 哪儿 ？' },
              options: ['中国', '学校', '雅加达'],
              answer: 2,
            },
            {
              prompt: { text: '我 有 两 个 孩子 ， 一 个 儿子 ， 一 个 女儿 。', star: '他 有 几 个 女儿 ？' },
              options: ['一 个', '两 个', '三 个'],
              answer: 0,
            },
            {
              prompt: { text: '我 喜欢 吃 饺子 ， 不 喜欢 吃 面包 。', star: '他 喜欢 吃 什么 ？' },
              options: ['面包', '饺子', '苹果'],
              answer: 1,
            },
            {
              prompt: { text: '我 上午 八 点 上课 ， 十 二 点 下课 。', star: '他 几 点 下课 ？' },
              options: ['八 点', '十 点', '十 二 点'],
              answer: 2,
            },
            {
              prompt: { text: '我 昨天 没有 去 学校 ， 我 在 家 看 书 。', star: '他 昨天 在 哪儿 ？' },
              options: ['家 里', '学校', '书店'],
              answer: 0,
            },
          ],
        },
      ],
    },
  ],
};
