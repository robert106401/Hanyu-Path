import { PartKind, SectionKind, type ExamPaper } from '../types';

/** HSK2_SET1 is the first original HSK 2 mock paper; level-1 and level-2 words, grammar points 1–148. */
export const HSK2_SET1: ExamPaper = {
  id: 'hsk2-set1',
  level: 2,
  set: 1,
  sections: [
    {
      kind: SectionKind.Listening,
      parts: [
        {
          kind: PartKind.ListenPicture,
          example: { prompt: { talk: '我 经常 坐 地铁 去 公司 。' }, options: ['地铁', '飞机', '出租车'], answer: 0 },
          items: [
            { prompt: { talk: '妹妹 每 天 晚上 都 去 游泳 。' }, options: ['跑步', '游泳', '跳舞'], answer: 1 },
            { prompt: { talk: '这 条 裤子 太 长 了 。' }, options: ['裤子', '书包', '笔'], answer: 0 },
            { prompt: { talk: '我 的 眼睛 有点儿 疼 ， 想 去 医院 看 看 。' }, options: ['头', '手', '眼睛'], answer: 2 },
            { prompt: { talk: '我 想 买 一 杯 咖啡 。' }, options: ['咖啡', '鱼', '药'], answer: 0 },
            { prompt: { talk: '他 在 门口 等 你 呢 。' }, options: ['床', '机场', '门口'], answer: 2 },
          ],
        },
        {
          kind: PartKind.ListenMatch,
          boards: [
            {
              options: ['生日', '足球', '洗手间', '打车', '手表', '药店'],
              example: { prompt: { talk: '女：你 怎么 来 的 ？ | 男：我 是 打车 来 的 。' }, answer: 3 },
              items: [
                { prompt: { talk: '男：你 哪儿 不 舒服 ？ | 女：我 头 疼 ， 想 去 药店 买 一些 药 。' }, answer: 5 },
                { prompt: { talk: '女：请问 ， 洗手间 在 哪儿 ？ | 男：往 前 走 ， 在 左边 。' }, answer: 2 },
                { prompt: { talk: '男：明天 是 你 的 生日 ， 这 是 送 给 你 的 。 | 女：太 好 了 ， 谢谢 ！' }, answer: 0 },
                { prompt: { talk: '女：现在 几 点 了 ？ | 男：我 看 看 手表 ， 快 九 点 了 。' }, answer: 4 },
                { prompt: { talk: '女：下午 我们 一起 去 踢 足球 吧 。 | 男：好 啊 ， 几 点 ？' }, answer: 1 },
              ],
            },
            {
              options: ['篮球', '鸟', '机场', '画', '鱼'],
              items: [
                { prompt: { talk: '男：你 在 画 什么 ？ | 女：我 在 画 我们 家 的 小 猫 。' }, answer: 3 },
                { prompt: { talk: '女：你 的 飞机 几 点 到 ？ | 男：下午 三 点 ， 我 已经 在 机场 了 。' }, answer: 2 },
                { prompt: { talk: '女：这 条 鱼 多少 钱 ？ | 男：三 十 五 块 。' }, answer: 4 },
                { prompt: { talk: '女：你 篮球 打 得 真 好 ！ | 男：我 从小 就 喜欢 打 篮球 。' }, answer: 0 },
                { prompt: { talk: '男：你 看 ， 那 只 鸟 多 漂亮 啊 ！ | 女：是 啊 ， 它 飞 得 很 高 。' }, answer: 1 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ListenQuestion,
          example: {
            prompt: { talk: '女：你 每 天 几 点 起床 ？ | 男：六 点 半 ， 我 七 点 就 要 出门 。', question: '男 的 几 点 起床 ？' },
            options: ['六 点 半', '七 点', '八 点'],
            answer: 0,
          },
          items: [
            {
              prompt: { talk: '男：你 的 汉语 说 得 真 好 ！ | 女：哪里 ， 我 学 了 两 年 了 。', question: '女 的 学 汉语 多 长 时间 了 ？' },
              options: ['一 年', '两 年', '三 年'],
              answer: 1,
            },
            {
              prompt: { talk: '女：你 觉得 哪 件 好看 ？ | 男：我 觉得 红色 的 比 白色 的 好看 。', question: '男 的 觉得 哪 个 颜色 好看 ？' },
              options: ['红色', '白色', '黑色'],
              answer: 0,
            },
            {
              prompt: { talk: '男：喂 ， 你 到 哪儿 了 ？ | 女：我 还 在 地铁 上 ， 快 到 了 。', question: '女 的 现在 在 哪儿 ？' },
              options: ['家 里', '地铁 上', '车站'],
              answer: 1,
            },
            {
              prompt: { talk: '女：你 为什么 没有 去 上班 ？ | 男：我 身体 不 舒服 ， 在 家 休息 了 一 天 。', question: '男 的 为什么 没有 去 上班 ？' },
              options: ['太 忙 了', '下雨 了', '身体 不 舒服'],
              answer: 2,
            },
            {
              prompt: { talk: '男：你 和 你 姐姐 谁 高 ？ | 女：我 比 她 高 一点儿 。', question: '谁 高 一点儿 ？' },
              options: ['女 的', '她 姐姐', '男 的'],
              answer: 0,
            },
            {
              prompt: { talk: '女：我们 坐 公交车 去 ， 还是 打车 去 ？ | 男：打车 吧 ， 公交车 太 慢 了 。', question: '他们 可能 怎么 去 ？' },
              options: ['坐 公交车', '打车', '走路'],
              answer: 1,
            },
            {
              prompt: { talk: '男：你 在 找 什么 ？ | 女：我 的 手机 ， 你 看见 了 吗 ？', question: '女 的 在 找 什么 ？' },
              options: ['手机', '手表', '书包'],
              answer: 0,
            },
            {
              prompt: { talk: '女：你 去 过_guo 中国 吗 ？ | 男：去 过_guo 一 次 ， 是 去年 去 的 。', question: '男 的 去 过_guo 几 次 中国 ？' },
              options: ['一 次', '两 次', '没有 去 过_guo'],
              answer: 0,
            },
            {
              prompt: { talk: '男：考试 准备 得 怎么样 了 ？ | 女：还 没有 准备 好 呢 ， 明天 就 要 考 了 。', question: '女 的 什么 时候 考试 ？' },
              options: ['今天', '明天', '下 个 星期'],
              answer: 1,
            },
            {
              prompt: { talk: '女：你 每 天 走路 去 公司 吗 ？ | 男：对 ， 我 家 离 公司 很 近 。', question: '男 的 家 离 公司 怎么样 ？' },
              options: ['很 远', '在 公司 里', '很 近'],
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
              options: ['洗', '花', '床', '跑步', '送', '笑'],
              example: { prompt: '爷爷 每 天 早上 都 在 外面 跑步 。', answer: 3 },
              items: [
                { prompt: '这 是 我 送 给 你 的 ， 希望 你 喜欢 。', answer: 4 },
                { prompt: '我 正在 洗 衣服 ， 一会儿 给 你 打电话 。', answer: 0 },
                { prompt: '她 笑 得 很 高兴 。', answer: 5 },
                { prompt: '门口 有 很 多 花 ， 真 漂亮 。', answer: 1 },
                { prompt: '太 累 了 ， 我 想 在 床 上 休息 一会儿 。', answer: 2 },
              ],
            },
          ],
        },
        {
          kind: PartKind.FillBlank,
          boards: [
            {
              options: ['因为', '离', '别', '已经', '一起', '次'],
              example: { prompt: '晚上 我们 （） 去 看 电影 吧 。', answer: 4 },
              items: [
                { prompt: '我 家 （） 学校 不 远 ， 走路 十 分钟 。', answer: 1 },
                { prompt: '外面 下雨 了 ， 你 （） 出去 了 。', answer: 2 },
                { prompt: '他 （） 回 家 了 ， 你 明天 再 来 吧 。', answer: 3 },
                { prompt: '这 个 电影 我 看 过_guo 两 （） 。', answer: 5 },
                { prompt: '（） 今天 下雨 ， 所以 我 没有 去 跑步 。', answer: 0 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ReadMatchReply,
          boards: [
            {
              options: [
                '好 ， 外面 雨 太 大 了 。',
                '会 ， 他 游 得 很 快 。',
                '没有 ， 我 也 是 第 一 次 来 。',
                '两 千 多 块 ， 是 我 爸爸 送 给 我 的 。',
                '可以 ， 给 我 吧 。',
                '没有 什么 问题 ， 回 家 多 休息 吧 。',
              ],
              example: { prompt: '你 的 新 手机 真 好看 ， 多少 钱 ？', answer: 3 },
              items: [
                { prompt: '你 能 帮 我 拿 一下 书包 吗 ？', answer: 4 },
                { prompt: '你 来 过_guo 这 家 饭馆 吗 ？', answer: 2 },
                { prompt: '医生 ， 我 的 病 怎么样 ？', answer: 5 },
                { prompt: '我们 等 一会儿 再 走 吧 。', answer: 0 },
                { prompt: '你 弟弟 会 游泳 吗 ？', answer: 1 },
              ],
            },
            {
              options: [
                '你 可以 坐 地铁 ， 很 快 。',
                '昨天 打 篮球 了 ， 现在 有点儿 疼 。',
                '是 我 女儿 画 的 ， 她 八 岁 了 。',
                '绿茶 ， 我 不 太 喜欢 红茶 。',
                '我 在 准备 明天 的 考试 。',
              ],
              items: [
                { prompt: '这 是 谁 画 的 ？ 画 得 真 好 ！', answer: 2 },
                { prompt: '你 怎么 还 没有 睡觉 ？', answer: 4 },
                { prompt: '请问 ， 去 机场 怎么 走 ？', answer: 0 },
                { prompt: '你 喜欢 喝 红茶 还是 绿茶 ？', answer: 3 },
                { prompt: '你 的 手 怎么 了 ？', answer: 1 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ReadQuestion,
          example: {
            prompt: { text: '我 哥哥 很 喜欢 运动 ， 每 个 星期 都 去 打 两 次 篮球 。', star: '哥哥 ：' },
            options: ['不 喜欢 运动', '经常 打 篮球', '每 天 游泳'],
            answer: 1,
          },
          items: [
            {
              prompt: { text: '虽然 这 家 饭馆 的 菜 有点儿 贵 ， 但是 非常 好吃 ， 我 经常 来 。', star: '这 家 饭馆 的 菜 ：' },
              options: ['很 便宜', '不 好吃', '很 好吃'],
              answer: 2,
            },
            {
              prompt: { text: '我 已经 到 机场 了 ， 现在 在 等 飞机 。', star: '他 现在 ：' },
              options: ['在 家 里', '在 机场', '在 飞机 上'],
              answer: 1,
            },
            {
              prompt: { text: '明天 是 我 妻子 的 生日 ， 我 想 给 她 买 一 块 手表 。', star: '他 想 ：' },
              options: ['送 妻子 手表', '去 旅游', '买 花'],
              answer: 0,
            },
            {
              prompt: { text: '小 王 的 爱好 是 跳舞 ， 她 每 天 晚上 都 去 跳舞 。', star: '小 王 ：' },
              options: ['喜欢 唱 歌', '很 喜欢 跳舞', '是 老师'],
              answer: 1,
            },
            {
              prompt: { text: '这 个 房间 太 小 了 ， 我们 还是 找 一 个 大 一点儿 的 吧 。', star: '这 个 房间 ：' },
              options: ['太 小 了', '很 大', '不错'],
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
              options: ['子', '生', '月', '木', '也', '青'],
              example: { prompt: { word: '他们', syllables: ['tā', 'men'], char: 0, given: '亻', side: 'left' }, answer: 4 },
              items: [
                { prompt: { word: '好吃', syllables: ['hǎo', 'chī'], char: 0, given: '女', side: 'left' }, answer: 0 },
                { prompt: { word: '姓名', syllables: ['xìng', 'míng'], char: 0, given: '女', side: 'left' }, answer: 1 },
                { prompt: { word: '明天', syllables: ['míng', 'tiān'], char: 0, given: '日', side: 'left' }, answer: 2 },
                { prompt: { word: '休息', syllables: ['xiū', 'xi'], char: 0, given: '亻', side: 'left' }, answer: 3 },
                { prompt: { word: '晴', syllables: ['qíng'], char: 0, given: '日', side: 'left' }, answer: 5 },
              ],
            },
          ],
        },
        {
          kind: PartKind.WriteHanzi,
          example: '我 家 有 三 _口 人 。',
          items: [
            '我们 一起 去 _吃 饭 吧 。',
            '今天 很 _冷 ， 你 多 穿 一些 衣服 。',
            '你 想 _买 什么 ？',
            '我 是 _坐 飞机 来 的 。',
            '我 的 _手 有点儿 疼 。',
          ],
        },
      ],
    },
  ],
};
