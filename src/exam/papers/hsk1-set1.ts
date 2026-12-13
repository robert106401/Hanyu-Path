import { PartKind, SectionKind, type ExamPaper } from '../types';

/** HSK1_SET1 is the first original HSK 1 mock paper; only level-1 words and grammar points 1–70. */
export const HSK1_SET1: ExamPaper = {
  id: 'hsk1-set1',
  level: 1,
  set: 1,
  sections: [
    {
      kind: SectionKind.Listening,
      parts: [
        {
          kind: PartKind.ListenPicture,
          example: { prompt: { talk: '两 杯 茶' }, options: ['米饭', '狗', '茶'], answer: 2 },
          items: [
            { prompt: { talk: '一 本 书' }, options: ['电脑', '书', '猫'], answer: 1 },
            { prompt: { talk: '看 电视' }, options: ['电视', '飞机', '苹果'], answer: 0 },
            { prompt: { talk: '下雨 了' }, options: ['雪', '下雨', '衣服'], answer: 1 },
            { prompt: { talk: '喝 水' }, options: ['面条儿', '牛奶', '水'], answer: 2 },
            { prompt: { talk: '打电话' }, options: ['打电话', '睡觉', '开车'], answer: 0 },
          ],
        },
        {
          kind: PartKind.ListenReply,
          example: { prompt: { talk: '你 是 哪 国 人 ？' }, options: ['中国 人', '八 点', '很 好'], answer: 0 },
          items: [
            { prompt: { talk: '你 家 有 几 口 人 ？' }, options: ['两 本', '四 口 人', '三 块 钱'], answer: 1 },
            { prompt: { talk: '现在 几 点 ？' }, options: ['九 点 半', '星期 三', '十 岁'], answer: 0 },
            { prompt: { talk: '这 件 衣服 多少 钱 ？' }, options: ['很 好看', '在 商店', '一 百 块'], answer: 2 },
            { prompt: { talk: '你 明天 去 哪儿 ？' }, options: ['去 医院', '和 妈妈', '很 忙'], answer: 0 },
            { prompt: { talk: '你 喜欢 吃 什么 ？' }, options: ['在 家', '饺子', '昨天'], answer: 1 },
          ],
        },
        {
          kind: PartKind.ListenMatch,
          boards: [
            {
              options: ['出租车', '医院', '猫', '水果', '电影', '包子'],
              example: { prompt: { talk: '男：你 的 小 猫 真 漂亮 ！ | 女：谢谢 ！' }, answer: 2 },
              items: [
                { prompt: { talk: '女：请问 ， 医院 在 哪儿 ？ | 男：在 那边 。' }, answer: 1 },
                { prompt: { talk: '男：我们 坐 出租车 去 吧 。 | 女：好 。' }, answer: 0 },
                { prompt: { talk: '女：你 想 买 什么 ？ | 男：我 想 买 一些 水果 。' }, answer: 3 },
                { prompt: { talk: '男：明天 下午 去 看 电影 ， 怎么样 ？ | 女：太 好 了 ！' }, answer: 4 },
                { prompt: { talk: '女：包子 好吃 吗 ？ | 男：很 好吃 ， 你 也 吃 一 个 吧 。' }, answer: 5 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ListenQuestion,
          example: {
            prompt: { talk: '我 哥哥 在 医院 工作 ， 他 是 医生 。', question: '哥哥 做 什么 工作 ？' },
            options: ['医生', '老师', '学生'],
            answer: 0,
          },
          items: [
            {
              prompt: { talk: '今天 是 星期 六 ， 我 不 上班 。', question: '今天 星期 几 ？' },
              options: ['星期 一', '星期 六', '星期日'],
              answer: 1,
            },
            {
              prompt: { talk: '我 女儿 今年 七 岁 ， 儿子 五 岁 。', question: '儿子 多大 了 ？' },
              options: ['七 岁', '五 岁', '十 二 岁'],
              answer: 1,
            },
            {
              prompt: { talk: '昨天 天气 很 冷 ， 今天 不 冷 了 。', question: '今天 天气 怎么样 ？' },
              options: ['很 冷', '下雨 了', '不 冷'],
              answer: 2,
            },
            {
              prompt: { talk: '男：我 想 去 书店 买 一 本 中文 书 。', question: '他 想 买 什么 ？' },
              options: ['衣服', '中文 书', '水果'],
              answer: 1,
            },
            {
              prompt: { talk: '我 和 朋友 中午 在 饭店 吃 饭 。', question: '他们 在 哪儿 吃 饭 ？' },
              options: ['家 里', '学校', '饭店'],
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
              options: ['狗', '飞机', '起床', '苹果', '书', '做饭'],
              example: { prompt: '妈妈 在 看 书 呢 。', answer: 4 },
              items: [
                { prompt: '我 家 有 一 只 小 狗 。', answer: 0 },
                { prompt: '明天 我 坐 飞机 去 中国 。', answer: 1 },
                { prompt: '早上 七 点 ， 我 起床 了 。', answer: 2 },
                { prompt: '这些 苹果 很 便宜 。', answer: 3 },
                { prompt: '爸爸 正在 做饭 。', answer: 5 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ReadMatchReply,
          boards: [
            {
              options: ['会 一点儿 。', '下午 三 点 吧 。', '在 桌子 上 。', '她 在 中学 上学 。', '我 想 喝 一 杯 茶 。', '不客气 。'],
              example: { prompt: '谢谢 你 ！', answer: 5 },
              items: [
                { prompt: '你 的 手机 在 哪儿 ？', answer: 2 },
                { prompt: '你 会 说 汉语 吗 ？', answer: 0 },
                { prompt: '你 想 喝 什么 ？', answer: 4 },
                { prompt: '你 女儿 在 哪儿 上学 ？', answer: 3 },
                { prompt: '我们 几 点 去 ？', answer: 1 },
              ],
            },
          ],
        },
        {
          kind: PartKind.FillBlank,
          boards: [
            {
              options: ['块', '坐', '谁', '吧', '冷', '在'],
              example: { prompt: '这 是 （） 的 手机 ？', answer: 2 },
              items: [
                { prompt: '我 想 （） 出租车 去 医院 。', answer: 1 },
                { prompt: '苹果 五 （） 钱 。', answer: 0 },
                { prompt: '外边 下雨 了 ， 很 （） 。', answer: 4 },
                { prompt: '十 二 点 了 ， 我们 去 吃 饭 （） 。', answer: 3 },
                { prompt: '我 妈妈 （） 医院 工作 。', answer: 5 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ReadQuestion,
          example: {
            prompt: { text: '我 今天 有点儿 忙 ， 明天 去 你 家 吧 。', star: '他 想 什么 时候 去 ？' },
            options: ['今天', '明天', '昨天'],
            answer: 1,
          },
          items: [
            {
              prompt: { text: '我 叫 李明 ， 是 中国 人 ， 现在 在 印度尼西亚 学习 。', star: '李明 现在 在 哪儿 ？' },
              options: ['中国', '印度尼西亚', '饭店'],
              answer: 1,
            },
            {
              prompt: { text: '这 个 杯子 太 小 了 ， 我 想 买 个 大 杯子 。', star: '他 觉得 这 个 杯子 怎么样 ？' },
              options: ['很 大', '太 小 了', '很 漂亮'],
              answer: 1,
            },
            {
              prompt: { text: '我 星期日 上午 去 商店 买 衣服 ， 下午 在 家 休息 。', star: '星期日 下午 他 做 什么 ？' },
              options: ['买 衣服', '休息', '去 商店'],
              answer: 1,
            },
            {
              prompt: { text: '我 有 一 个 姐姐 ， 没有 妹妹 。', star: '他 有 妹妹 吗 ？' },
              options: ['没有', '有 一 个', '有 两 个'],
              answer: 0,
            },
            {
              prompt: { text: '明天 是 星期天 ， 学生 们 不 上课 。', star: '学生 们 明天 上课 吗 ？' },
              options: ['上课', '不 上课', '上午 上课'],
              answer: 1,
            },
          ],
        },
      ],
    },
  ],
};
