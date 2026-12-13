import { PartKind, SectionKind, type ExamPaper } from '../types';

/** HSK3_SET1 is the first original HSK 3 mock paper; words of levels 1–3 and grammar points 1–244 only. */
export const HSK3_SET1: ExamPaper = {
  id: 'hsk3-set1',
  level: 3,
  set: 1,
  sections: [
    {
      kind: SectionKind.Listening,
      parts: [
        {
          kind: PartKind.ListenMatch,
          boards: [
            {
              options: ['冰箱', '搬家', '电梯', '自行车', '照相', '行李'],
              example: { prompt: { talk: '男：这 个 箱子 太 大 了 ， 我们 坐 电梯 吧 。 | 女：好 ， 电梯 在 左边 。' }, answer: 2 },
              items: [
                { prompt: { talk: '女：你们 什么 时候 搬家 ？ | 男：下 个 周末 ， 新 房子 离 公司 很 近 。' }, answer: 1 },
                { prompt: { talk: '男：你 的 行李 都 准备 好 了 吗 ？ | 女：还 没有 ， 护照 我 还 没有 找 到 呢 。' }, answer: 5 },
                { prompt: { talk: '女：这儿 真 漂亮 ， 你 帮 我 照相 吧 。 | 男：好 ， 你 往 左边 站_stand 一点儿 。' }, answer: 4 },
                { prompt: { talk: '男：冰箱 里 还 有 什么 吃 的 ？ | 女：有 鸡蛋 和 西瓜 ， 你 自己 拿 吧 。' }, answer: 0 },
                { prompt: { talk: '女：你 每 天 怎么 去 上班 ？ | 男：骑 自行车 ， 二 十 分钟 就 到 了 。' }, answer: 3 },
              ],
            },
            {
              options: ['筷子', '宾馆', '礼物', '伞', '地图'],
              items: [
                { prompt: { talk: '男：请问 ， 去 火车 站 怎么 走 ？ | 女：你 看 ， 地图 上 这儿 就 是 ， 往 前 走 五 分钟 。' }, answer: 4 },
                { prompt: { talk: '女：先生 ， 您 住 几 天 ？ | 男：住 三 天 ， 这 是 我 的 护照 。' }, answer: 1 },
                { prompt: { talk: '男：外面 下雨 了 ， 你 带 伞 了 吗 ？ | 女：带 了 ， 在 我 的 书包 里 。' }, answer: 3 },
                { prompt: { talk: '女：你 会 用 筷子 吗 ？ | 男：会 ， 我 在 中国 住 了 两 年 ， 早 就 习惯 了 。' }, answer: 0 },
                { prompt: { talk: '男：这 是 送 给 你 的 生日 礼物 ， 打开 看 看 吧 。 | 女：太 好 了 ， 是 一 本 词典 ！ 谢谢 你 ！' }, answer: 2 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ListenQuestion,
          example: {
            prompt: {
              talk: '女：你 怎么 还 不 下班 ？ | 男：今天 的 工作 还 没有 完成 ， 我 得_dei 再 等 一会儿 。',
              question: '男 的 为什么 还 不 下班 ？',
            },
            options: ['工作 没有 完成', '在 等 朋友', '不 想 回 家'],
            answer: 0,
          },
          items: [
            {
              prompt: { talk: '男：你 最近 怎么 瘦 了 这么 多 ？ | 女：我 每 天 下班 以后 都 去 公园 跑步 。', question: '女 的 为什么 瘦 了 ？' },
              options: ['生病 了', '每 天 跑步', '工作 太 忙'],
              answer: 1,
            },
            {
              prompt: {
                talk: '女：这 个 周末 去 爬 山 ， 你 去 不 去 ？ | 男：我 很 想 去 ， 可是 我 得_dei 在 家 照顾 生病 的 妈妈 。',
                question: '男 的 周末 要 做 什么 ？',
              },
              options: ['爬 山', '去 医院', '照顾 妈妈'],
              answer: 2,
            },
            {
              prompt: {
                talk: '男：这 家 饭馆 的 菜 又 便宜 又 好吃 。 | 女：是 啊 ， 所以 每 天 中午 人 都 特别 多 。',
                question: '关于 这 家 饭馆 ， 可以 知道 什么 ？',
              },
              options: ['人 很 多', '菜 很 贵', '离 公司 远'],
              answer: 0,
            },
            {
              prompt: {
                talk: '女：你 的 护照 办 好 了 吗 ？ | 男：办 好 了 ， 下 个 月 我 就 可以 去 中国 留学 了 。',
                question: '男 的 下 个 月 要 做 什么 ？',
              },
              options: ['办 护照', '去 中国 留学', '换 工作'],
              answer: 1,
            },
            {
              prompt: {
                talk: '男：喂 ， 你 到 机场 了 吗 ？ | 女：到 了 ， 可是 飞机 晚点 了 ， 我 还 要 等 一 个 多 小时 。',
                question: '女 的 现在 怎么样 ？',
              },
              options: ['已经 上 飞机 了', '在 出租车 上', '在 等 飞机'],
              answer: 2,
            },
            {
              prompt: {
                talk: '女：明天 的 会议 几 点 开始 ？ | 男：上午 九 点 ， 你 别 迟到 了 。 | 女：放心 吧 ， 我 会 早 一点儿 出发 的 。 | 男：会议 室 在 三 层 ， 别 走 错 了 。',
                question: '会议 在 哪儿 开 ？',
              },
              options: ['一 层', '三 层', '九 层'],
              answer: 1,
            },
            {
              prompt: {
                talk: '男：你 去 过_guo 长城 吗 ？ | 女：还 没有 ， 一直 想 去 。 | 男：这 个 周末 我们 一起 去 吧 ， 我 开车 。 | 女：太 好 了 ， 我 带 一些 吃 的 。',
                question: '他们 周末 打算 做 什么 ？',
              },
              options: ['在 家 休息', '去 长城', '去 公园'],
              answer: 1,
            },
            {
              prompt: {
                talk: '女：你好 ， 我 想 换 一 个 房间 。 | 男：请问 您 的 房间 有 什么 问题 ？ | 女：空调 坏 了 ， 房间 里 太 热 了 。 | 男：好 的 ， 我 马上 给 您 换 一 个 。',
                question: '女 的 为什么 要 换 房间 ？',
              },
              options: ['房间 太 小', '没有 电视', '空调 坏 了'],
              answer: 2,
            },
            {
              prompt: {
                talk: '男：听说 你 下 个 月 要 结婚 了 ？ | 女：是 啊 ， 你 一定 要 来 啊 。 | 男：当然 ， 我 一定 去 。 | 女：太 好 了 ， 我们 中秋节 那 天 请客 。',
                question: '女 的 什么 时候 结婚 ？',
              },
              options: ['新年', '中秋节', '周末'],
              answer: 1,
            },
            {
              prompt: {
                talk: '女：这 个 箱子 太 大 了 。 | 男：我 来 帮 你 搬 吧 。 | 女：谢谢 ， 放 在 门口 就 行 。 | 男：好 的 ， 里面 都 是 书 吧 ？',
                question: '男 的 要 帮 女 的 做 什么 ？',
              },
              options: ['搬 箱子', '买 书', '开 门'],
              answer: 0,
            },
          ],
          later: {
            before: 5,
            example: {
              prompt: {
                talk: '男：你 的 新 房子 怎么样 ？ | 女：很 不错 ， 又 大 又 干净 。 | 男：离 你 公司 远 吗 ？ | 女：不 远 ， 坐 地铁 二 十 分钟 就 到 了 。',
                question: '女 的 觉得 新 房子 怎么样 ？',
              },
              options: ['很 不错', '太 小 了', '离 公司 远'],
              answer: 0,
            },
          },
        },
        {
          kind: PartKind.ListenQuestion,
          example: {
            prompt: {
              talk: '我们 公司 离 家 很 远 ， 每 天 早上 我 都 要 先 坐 公交车 ， 然后 换 地铁 ， 路上 差不多 要 一 个 小时 。',
              question: '说话 人 每 天 在 路上 要 多 长 时间 ？',
            },
            options: ['半 个 小时', '一 个 小时', '两 个 小时'],
            answer: 1,
          },
          items: [
            {
              prompt: {
                talk: '我 弟弟 特别 喜欢 动物 ， 周末 常常 去 动物园 看 大熊猫 ， 他 说 以后 想 做 动物 医生 。',
                question: '弟弟 周末 常常 去 哪儿 ？',
              },
              options: ['动物园', '医院', '公园'],
              answer: 0,
            },
            {
              prompt: { talk: '这 家 宾馆 环境 很 好 ， 离 火车 站 也 近 ， 就 是 房间 有点儿 小 。', question: '关于 这 家 宾馆 ， 可以 知道 什么 ？' },
              options: ['房间 很 大', '离 火车 站 近', '环境 不 好'],
              answer: 1,
            },
            {
              prompt: {
                talk: '今天 是 我 第 一 天 上班 ， 同事 们 都 很 热情 ， 经理 还 请 我们 吃 了 午饭 。 我 觉得 这 个 工作 一定 很 有意思 。',
                question: '经理 今天 做 了 什么 ？',
              },
              options: ['给 大家 开会', '请 大家 吃 午饭', '送 他 礼物'],
              answer: 1,
            },
            {
              prompt: {
                talk: '我 的 手机 丢 了 ， 里面 有 很 多 重要 的 照片 和 朋友 的 电话 号码 ， 我 现在 非常 着急 ， 不 知道 怎么办 。',
                question: '说话 人 为什么 着急 ？',
              },
              options: ['迟到 了', '生病 了', '手机 丢 了'],
              answer: 2,
            },
            {
              prompt: { talk: '北方 的 冬天 很 冷 ， 常常 下 雪 。 南方 的 冬天 不 太 冷 ， 很 少 下 雪 。', question: '南方 的 冬天 怎么样 ？' },
              options: ['常常 下 雪', '不 太 冷', '特别 冷'],
              answer: 1,
            },
            {
              prompt: { talk: '坐 高铁 去 那 个 城市 只_zhi 要 两 个 小时 ， 比 坐 飞机 还 方便 。', question: '说话 人 觉得 坐 高铁 怎么样 ？' },
              options: ['很 方便', '太 贵 了', '太 慢 了'],
              answer: 0,
            },
            {
              prompt: { talk: '我 妹妹 今年 上 初中 了 ， 她 数学 特别 好 ， 可是 外语 不 太 好 。', question: '妹妹 什么 不 太 好 ？' },
              options: ['数学', '外语', '体育'],
              answer: 1,
            },
            {
              prompt: {
                talk: '明天 我们 去 爬 山 ， 早上 七 点 在 学校 门口 见面 。 大家 别 忘 了 带 水 和 雨衣 ， 听说 明天 下午 可能 会 下雨 。',
                question: '大家 要 带 什么 ？',
              },
              options: ['伞 和 水', '雨衣 和 水', '相机'],
              answer: 1,
            },
            {
              prompt: {
                talk: '我 和 丈夫 都 很 喜欢 旅游 ， 每 年 放假 的 时候 ， 我们 都 会 去 一 个 新 的 地方 。 去年 我们 去 了 长城 ， 今年 打算 去 海 边 。',
                question: '他们 今年 打算 去 哪儿 ？',
              },
              options: ['长城', '山 上', '海 边'],
              answer: 2,
            },
            {
              prompt: {
                talk: '现在 很 多 人 喜欢 在 网上 买 东西 ， 又 方便 又 便宜 ， 可是 有时 买 的 东西 和 照片 上 不 一样 。',
                question: '在 网上 买 东西 有 什么 问题 ？',
              },
              options: ['东西 有时 和 照片 上 不 一样', '不 方便', '太 贵'],
              answer: 0,
            },
          ],
        },
      ],
    },
    {
      kind: SectionKind.Reading,
      parts: [
        {
          kind: PartKind.ReadMatchReply,
          boards: [
            {
              options: [
                '当然 可以 ， 你 想 借 多 久 ？',
                '不 用 了 ， 谢谢 ， 我 自己 能 拿 。',
                '那 我们 打车 去 吧 ， 十 分钟 就 能 到 。',
                '没关系 ， 我 也 刚 到 。',
                '他 去 银行 了 ， 一会儿 就 回来 。',
                '我 今天 有点儿 感冒 ， 想 早 一点儿 回 家 休息 。',
              ],
              items: [
                { prompt: '对不起 ， 路上 车 太 多 了 ， 我 来 晚 了 。', answer: 3 },
                { prompt: '我 能 借 一下 你 的 词典 吗 ？', answer: 0 },
                { prompt: '经理 ， 我 下午 想 请假 ， 可以 吗 ？', answer: 5 },
                { prompt: '公交车 太 慢 了 ， 我们 要 迟到 了 。', answer: 2 },
                { prompt: '请问 ， 经理 在 办公室 吗 ？', answer: 4 },
              ],
            },
            {
              options: [
                '是 啊 ， 我们 已经 认识 十 年 了 。',
                '因为 我 对 中国 文化 很 感兴趣 。',
                '我 在 楼 下 的 超市 买 的 ， 很 新鲜 。',
                '好 的 ， 我们 下 次 一定 注意 。',
                '我 也 觉得 ， 这 个 城市 变化 真 大 。',
                '别 着急 ， 你 再 认真 想 想 放 在 哪儿 了 。',
              ],
              items: [
                { prompt: '你 为什么 选择 来 中国 留学 ？', answer: 1 },
                { prompt: '这些 水果 真 好吃 ， 在 哪儿 买 的 ？', answer: 2 },
                { prompt: '我 的 银行卡 不见 了 ， 怎么办 ？', answer: 5 },
                { prompt: '你们 是 大学 同学 吧 ？', answer: 0 },
                { prompt: '图书馆 里 不 能 吃 东西 。', answer: 3 },
              ],
            },
          ],
        },
        {
          kind: PartKind.FillBlank,
          boards: [
            {
              options: ['习惯', '一直', '机会', '突然', '合适', '安静'],
              items: [
                { prompt: '这 件 衬衫 太 大 了 ， 你 穿 不 太 （） 。', answer: 4 },
                { prompt: '我 在 这儿 住 了 两 年 ， 已经 （） 这里 的 生活 了 。', answer: 0 },
                { prompt: '图书馆 里 很 （） ， 大家 都 在 认真 看 书 。', answer: 5 },
                { prompt: '上午 天气 很 好 ， 可是 下午 （） 下雨 了 。', answer: 3 },
                { prompt: '这 是 一 个 很 好 的 学习 （） ， 你 一定 要 去 。', answer: 2 },
              ],
            },
            {
              options: ['打算', '一块儿', '终于', '检查', '其实', '记得'],
              items: [
                { prompt: 'A： 放假 以后 你 （） 做 什么 ？ | B： 我 想 去 南方 旅游 。', answer: 0 },
                { prompt: 'A： 你 （） 把 门 关 好 了 吗 ？ | B： 放心 吧 ， 我 关 了 。', answer: 5 },
                { prompt: 'A： 考试 结束 了 ， 我 （） 可以 休息 几 天 了 。 | B： 是 啊 ， 这 个 学期 太 累 了 。', answer: 2 },
                { prompt: 'A： 你 看 起来 很 年轻 啊 ！ | B： 谢谢 ， （） 我 已经 四 十 岁 了 。', answer: 4 },
                { prompt: 'A： 明天 我们 （） 去 图书馆 吧 。 | B： 好 啊 ， 几 点 见 ？', answer: 1 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ReadPassage,
          items: [
            {
              body: '下 个 星期 一 公司 要 开 一 个 很 重要 的 会议 ， 经理 让 大家 星期 五 以前 把 自己 的 问题 发 到 他 的 邮箱 。',
              asks: [{ ask: '经理 让 大家 ：', options: ['星期 五 开会', '把 问题 发 到 邮箱', '下 个 星期 请假'], answer: 1 }],
            },
            {
              body: '我 的 邻居 是 一 位 老人 ， 他 一 个 人 住 ， 孩子 都 在 外地 工作 。 我 常常 帮 他 买 东西 ， 他 也 常常 请 我 去 他 家 喝 茶 。',
              asks: [{ ask: '关于 邻居 ， 可以 知道 ：', options: ['一 个 人 住', '孩子 在 附近', '不 喜欢 喝 茶'], answer: 0 }],
            },
            {
              body: '很 多 人 觉得 学习 汉字 很 难 ， 其实 只要 每 天 坚持 练习 ， 找 到 好 的 方法 ， 汉字 也 不 是 很 难 学 。',
              asks: [{ ask: '说话 人 认为 学习 汉字 ：', options: ['没有 办法', '需要 坚持', '非常 容易'], answer: 1 }],
            },
            {
              body: '这 个 小区 环境 很 好 ， 有 花园 ， 有 超市 ， 旁边 还 有 一 个 小学 ， 所以 很 多 年轻 夫妻 都 喜欢 住 在 这里 。',
              asks: [{ ask: '年轻 夫妻 喜欢 这 个 小区 ， 是 因为 ：', options: ['房子 很 便宜', '离 公司 近', '旁边 有 小学'], answer: 2 }],
            },
            {
              body: '我 每 天 早上 骑 自行车 上班 。 骑 自行车 不但 能 锻炼 身体 ， 而且 很 方便 。',
              asks: [{ ask: '说话 人 觉得 骑 自行车 上班 ：', options: ['对 身体 好', '很 累', '太 慢 了'], answer: 0 }],
            },
            {
              body: '昨天 我 去 商场 买 了 一 双 鞋 ， 回 家 以后 发现 有点儿 小 ， 今天 我 又 去 商场 换 了 一 双 大 一点儿 的 。',
              asks: [{ ask: '说话 人 今天 去 商场 做 什么 ？', options: ['买 衣服', '换 鞋', '看 电影'], answer: 1 }],
            },
            {
              body: '我 叫 丽娜 ， 来自 印度尼西亚 ， 现在 在 北京 的 一 个 大学 学习 汉语 。 刚 来 的 时候 ， 我 不 习惯 这里 的 天气 ， 冬天 太 冷 了 ， 我 常常 感冒 。 现在 我 已经 习惯 了 ， 还 认识 了 很 多 中国 朋友 。',
              asks: [
                { ask: '丽娜 刚 来 北京 的 时候 ：', options: ['常常 感冒', '没有 朋友', '不 会 说 汉语'], answer: 0 },
                { ask: '丽娜 现在 ：', options: ['想 回 国', '习惯 了 北京 的 天气', '在 学习 数学'], answer: 1 },
              ],
            },
            {
              body: '周末 我 和 爸爸 妈妈 一起 去 了 动物园 。 那 天 天气 很 好 ， 动物园 里 人 特别 多 。 我们 看 了 大熊猫 ， 还 看 了 很 多 别的 动物 。 中午 我们 在 草地 上 吃 了 妈妈 做 的 蛋糕 ， 下午 四 点 才 回 家 。',
              asks: [
                { ask: '他们 中午 在 哪儿 吃 东西 ？', options: ['饭馆', '草地 上', '家 里'], answer: 1 },
                { ask: '他们 几 点 回 家 ？', options: ['中午', '下午 两 点', '下午 四 点'], answer: 2 },
              ],
            },
          ],
        },
      ],
    },
    {
      kind: SectionKind.Writing,
      parts: [
        {
          kind: PartKind.WriteHanzi,
          items: [
            '我们 下午 三 点 在 学校 门口 _见 吧 。',
            '这 个 苹果 很 _甜 。',
            '我 的 手机 _丢 了 。',
            '请 把 门 _关 上 。',
            '我 家 _离 公司 不 远 。',
          ],
        },
        {
          kind: PartKind.WriteSentence,
          items: [
            { word: '搬家', picture: '搬家', reference: '我们 下 个 月 搬家 。' },
            { word: '锻炼', picture: '锻炼', reference: '爷爷 每 天 早上 都 去 公园 锻炼 身体 。' },
            { word: '照相', picture: '照相', reference: '我们 在 长城 上 照相 了 。' },
            { word: '迟到', picture: '迟到', reference: '他 今天 上班 迟到 了 。' },
            { word: '行李', picture: '行李', reference: '你 的 行李 太 多 了 ， 我 帮 你 拿 吧 。' },
          ],
        },
      ],
    },
  ],
};
