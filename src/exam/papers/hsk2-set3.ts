import { PartKind, SectionKind, type ExamPaper } from '../types';

/** HSK2_SET3 is the third original HSK 2 mock paper; level-1 and level-2 words, grammar points 1–148. */
export const HSK2_SET3: ExamPaper = {
  id: 'hsk2-set3',
  level: 2,
  set: 3,
  sections: [
    {
      kind: SectionKind.Listening,
      parts: [
        {
          kind: PartKind.ListenPicture,
          example: { prompt: { talk: '早上 我 吃 了 两 个 鸡蛋 。' }, options: ['鸡蛋', '面包', '苹果'], answer: 0 },
          items: [
            { prompt: { talk: '我 的 手机 坏 了 ， 不 能 打电话 了 。' }, options: ['手表', '手机', '电脑'], answer: 1 },
            { prompt: { talk: '你 看 ， 那 只 狗 在 门口 睡觉 呢 。' }, options: ['猫', '鸟', '狗'], answer: 2 },
            { prompt: { talk: '爸爸 每 天 开车 去 上班 。' }, options: ['开车', '打车', '地铁'], answer: 0 },
            { prompt: { talk: '今天 是 晴 天 ， 我们 出去 走 走 吧 。' }, options: ['下雨', '晴', '雪'], answer: 1 },
            { prompt: { talk: '你 的 新 书 在 桌子 上 。' }, options: ['椅子', '床', '桌子'], answer: 2 },
          ],
        },
        {
          kind: PartKind.ListenMatch,
          boards: [
            {
              options: ['电脑', '苹果', '医院', '火车', '衣服', '猫'],
              example: { prompt: { talk: '女：你 在 做 什么 呢 ？ | 男：我 在 电脑 上 看 电影 。' }, answer: 0 },
              items: [
                { prompt: { talk: '男：你 妈妈 怎么样 了 ？ | 女：她 还 在 医院 ， 明天 就 能 回 家 了 。' }, answer: 2 },
                { prompt: { talk: '女：这 件 衣服 怎么样 ？ | 男：很 漂亮 ， 你 穿 很 好看 。' }, answer: 4 },
                { prompt: { talk: '男：这 是 你 家 的 猫 吗 ？ | 女：是 啊 ， 它 今年 两 岁 了 。' }, answer: 5 },
                { prompt: { talk: '女：你 想 吃 什么 水果 ？ | 男：我 想 吃 苹果 。' }, answer: 1 },
                { prompt: { talk: '男：你 坐 火车 去 北京 吗 ？ | 女：对 ， 坐 火车 比 坐 飞机 便宜 。' }, answer: 3 },
              ],
            },
            {
              options: ['机票', '电视', '面包', '跑步', '书店'],
              items: [
                { prompt: { talk: '女：你 要 去 哪儿 ？ | 男：我 去 书店 买 几 本 书 。' }, answer: 4 },
                { prompt: { talk: '男：你 每 天 都 跑步 吗 ？ | 女：对 ， 每 天 早上 跑 半 个 小时 。' }, answer: 3 },
                { prompt: { talk: '女：你 的 机票 买 好 了 吗 ？ | 男：买 好 了 ， 是 下 个 星期 一 的 。' }, answer: 0 },
                { prompt: { talk: '男：你 晚上 在 家 做 什么 ？ | 女：看 看 电视 ， 有时 看 书 。' }, answer: 1 },
                { prompt: { talk: '女：早饭 你 想 吃 什么 ？ | 男：一 个 面包 ， 再 要 一 杯 咖啡 。' }, answer: 2 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ListenQuestion,
          example: {
            prompt: { talk: '女：你 什么 时候 回 家 ？ | 男：下 个 星期 五 。', question: '男 的 什么 时候 回 家 ？' },
            options: ['这 个 星期 五', '下 个 星期 五', '明天'],
            answer: 1,
          },
          items: [
            {
              prompt: { talk: '男：你 喜欢 什么 运动 ？ | 女：我 最 喜欢 游泳 ， 每 个 星期 去 三 次 。', question: '女 的 喜欢 什么 运动 ？' },
              options: ['跑步', '游泳', '打 篮球'],
              answer: 1,
            },
            {
              prompt: { talk: '女：这 个 字 怎么 读 ？ | 男：我 也 不 认识 ， 你 问 问 老师 吧 。', question: '男 的 让 女 的 做 什么 ？' },
              options: ['问 老师', '看 书', '写 汉字'],
              answer: 0,
            },
            {
              prompt: { talk: '男：你 姐姐 在 哪儿 工作 ？ | 女：她 在 一 家 医院 工作 ， 是 医生 。', question: '女 的 姐姐 是 做 什么 的 ？' },
              options: ['老师', '医生', '学生'],
              answer: 1,
            },
            {
              prompt: { talk: '女：我们 坐 地铁 去 商场 吧 。 | 男：商场 离 这儿 很 近 ， 我们 走路 去 吧 。', question: '他们 可能 怎么 去 商场 ？' },
              options: ['坐 地铁', '打车', '走路'],
              answer: 2,
            },
            {
              prompt: { talk: '男：你 的 房间 在 几 楼 ？ | 女：五 楼 ， 我 每 天 都 走 上去 。', question: '女 的 房间 在 几 楼 ？' },
              options: ['三 楼', '四 楼', '五 楼'],
              answer: 2,
            },
            {
              prompt: { talk: '女：你 昨天 晚上 几 点 睡 的 ？ | 男：十 二 点 多 ， 今天 有点儿 累 。', question: '男 的 今天 怎么样 ？' },
              options: ['有点儿 累', '很 高兴', '生病 了'],
              answer: 0,
            },
            {
              prompt: { talk: '男：这 本 书 你 看 完 了 吗 ？ | 女：还 没有 ， 看 了 一半 。', question: '那 本 书 女 的 看 了 多少 ？' },
              options: ['一半', '都 看 完 了', '还 没有 开始 看'],
              answer: 0,
            },
            {
              prompt: { talk: '女：你 妻子 喜欢 什么 颜色 ？ | 男：她 喜欢 绿色 ， 不 太 喜欢 黑色 。', question: '男 的 妻子 喜欢 什么 颜色 ？' },
              options: ['黑色', '红色', '绿色'],
              answer: 2,
            },
            {
              prompt: { talk: '男：你 怎么 还 在 家 ？ 已经 八 点 了 。 | 女：今天 星期 六 ， 不 上班 。', question: '今天 星期 几 ？' },
              options: ['星期 五', '星期 六', '星期天'],
              answer: 1,
            },
            {
              prompt: { talk: '女：下午 我们 去 看 电影 ， 你 去 吗 ？ | 男：我 下午 要 准备 考试 ， 不 能 去 了 。', question: '男 的 下午 要 做 什么 ？' },
              options: ['看 电影', '准备 考试', '去 上班'],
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
              options: ['打电话', '下雨', '椅子', '茶', '飞机', '车站'],
              example: { prompt: '下雨 了 ， 路上 的 人 很 少 。', answer: 1 },
              items: [
                { prompt: '我 爷爷 每 天 下午 都 喝 茶 。', answer: 3 },
                { prompt: '车站 里 有 很 多 人 ， 都 在 等 车 。', answer: 5 },
                { prompt: '他 正在 给 妈妈 打电话 。', answer: 0 },
                { prompt: '这 是 我 第 一 次 坐 飞机 。', answer: 4 },
                { prompt: '请 坐 ， 这 个 椅子 很 舒服 。', answer: 2 },
              ],
            },
          ],
        },
        {
          kind: PartKind.FillBlank,
          boards: [
            {
              options: ['虽然', '还是', '着', '从', '让', '最'],
              example: { prompt: '你 喝 茶 （） 喝 咖啡 ？', answer: 1 },
              items: [
                { prompt: '门 开 （） ， 他 可能 在 家 。', answer: 2 },
                { prompt: '老师 （） 我们 每 天 写 十 个 汉字 。', answer: 4 },
                { prompt: '（） 外面 很 冷 ， 但是 他 还 去 跑步 了 。', answer: 0 },
                { prompt: '我们 班 小 王 跑 得 （） 快 。', answer: 5 },
                { prompt: '他 （） 学校 回来 了 。', answer: 3 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ReadMatchReply,
          boards: [
            {
              options: [
                '八 点 半 ， 我 坐 地铁 去 。',
                '有 ， 在 我 的 书包 里 ， 你 自己 拿 吧 。',
                '去年 九 月 ， 已经 学 了 一 年 多 了 。',
                '那 你 看 看 这 件 ， 比 那 件 大 。',
                '六 岁 ， 明年 就 要 上 小学 了 。',
                '我 吃 好 了 ， 你们 吃 吧 。',
              ],
              example: { prompt: '你 什么 时候 开始 学 汉语 的 ？', answer: 2 },
              items: [
                { prompt: '你 女儿 多大 了 ？', answer: 4 },
                { prompt: '这 件 衣服 有点儿 小 。', answer: 3 },
                { prompt: '你 怎么 不 吃 了 ？', answer: 5 },
                { prompt: '你 有 笔 吗 ？', answer: 1 },
                { prompt: '你 明天 几 点 到 公司 ？', answer: 0 },
              ],
            },
            {
              options: [
                '非常 好吃 ， 是 你 做 的 吗 ？',
                '那 你 回 家 休息 吧 ， 我 去 告诉 老师 。',
                '还 没有 ， 今天 有点儿 忙 。',
                '谢谢 ， 我 每 天 都 写 半 个 小时 。',
                '去 过_guo ， 那儿 的 东西 有点儿 贵 。',
              ],
              items: [
                { prompt: '你 的 汉字 写 得 真 好看 ！', answer: 3 },
                { prompt: '你 下班 了 吗 ？', answer: 2 },
                { prompt: '我 头 疼 ， 不 想 去 上课 了 。', answer: 1 },
                { prompt: '你 去 过_guo 那 家 商场 吗 ？', answer: 4 },
                { prompt: '这 个 菜 你 觉得 怎么样 ？', answer: 0 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ReadQuestion,
          example: {
            prompt: { text: '我 妹妹 很 喜欢 猫 ， 她 家 里 有 两 只 猫 。', star: '妹妹 家 里 ：' },
            options: ['有 两 只 猫', '有 一 只 狗', '没有 猫'],
            answer: 0,
          },
          items: [
            {
              prompt: { text: '今天 是 星期天 ， 公司 不 上班 ， 我 想 在 家 里 睡 一 天 。', star: '他 今天 ：' },
              options: ['要 上班', '想 在 家 休息', '去 旅游'],
              answer: 1,
            },
            {
              prompt: { text: '我 每 天 早上 七 点 出门 ， 坐 一 个 小时 公交车 到 公司 。', star: '他 每 天 ：' },
              options: ['开车 去 公司', '走路 去 公司', '坐 公交车 去 公司'],
              answer: 2,
            },
            {
              prompt: { text: '小 王 的 汉语 说 得 很 好 ， 因为 她 在 中国 住 了 五 年 。', star: '小 王 ：' },
              options: ['在 中国 住 过_guo', '不 会 说 汉语', '是 中国 人'],
              answer: 0,
            },
            {
              prompt: { text: '医生 说 我 没有 什么 大 问题 ， 吃 几 天 药 就 好 了 。', star: '他 ：' },
              options: ['要 吃 几 天 药', '不 能 吃 东西', '要 在 医院 住'],
              answer: 0,
            },
            {
              prompt: { text: '这 家 饭馆 离 我们 公司 很 近 ， 菜 也 不 贵 ， 我 和 朋友 们 中午 经常 来 这儿 吃 饭 。', star: '这 家 饭馆 ：' },
              options: ['离 公司 很 远', '菜 很 贵', '离 公司 很 近'],
              answer: 2,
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
              options: ['寸', '工', '丁', '几', '果', '也'],
              example: { prompt: { word: '时间', syllables: ['shí', 'jiān'], char: 0, given: '日', side: 'left' }, answer: 0 },
              items: [
                { prompt: { word: '机场', syllables: ['jī', 'chǎng'], char: 0, given: '木', side: 'left' }, answer: 3 },
                { prompt: { word: '红色', syllables: ['hóng', 'sè'], char: 0, given: '纟', side: 'left' }, answer: 1 },
                { prompt: { word: '地铁', syllables: ['dì', 'tiě'], char: 0, given: '土', side: 'left' }, answer: 5 },
                { prompt: { word: '上课', syllables: ['shàng', 'kè'], char: 1, given: '讠', side: 'left' }, answer: 4 },
                { prompt: { word: '打车', syllables: ['dǎ', 'chē'], char: 0, given: '扌', side: 'left' }, answer: 2 },
              ],
            },
          ],
        },
        {
          kind: PartKind.WriteHanzi,
          example: '今天 天气 很 _热 。',
          items: [
            '我 每 天 晚上 十 一 点 _睡 。',
            '这 个 苹果 很 _大 。',
            '你 _看 ， 那 是 我们 的 老师 。',
            '现在 是 下午 三 _点 。',
            '我 _家 离 公司 很 近 。',
          ],
        },
      ],
    },
  ],
};
