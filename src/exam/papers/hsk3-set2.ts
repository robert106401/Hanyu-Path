import { PartKind, SectionKind, type ExamPaper } from '../types';

/** HSK3_SET2 is the second original HSK 3 mock paper; level 1–3 words, grammar points 1–244. */
export const HSK3_SET2: ExamPaper = {
  id: 'hsk3-set2',
  level: 3,
  set: 2,
  sections: [
    {
      kind: SectionKind.Listening,
      parts: [
        {
          kind: PartKind.ListenMatch,
          boards: [
            {
              options: ['电梯', '相机', '伞', '冰箱', '自行车', '蛋糕'],
              example: {
                prompt: { talk: '男：外面 刮 风 了 ， 好像 要 下雨 。 | 女：那 你 出门 的 时候 带 着 伞 吧 。' },
                answer: 2,
              },
              items: [
                {
                  prompt: { talk: '女：你 每 天 怎么 去 公司 ？ | 男：我 家 离 公司 不 远 ， 我 一般 骑 自行车 去 。' },
                  answer: 4,
                },
                {
                  prompt: { talk: '男：生日 快乐 ！ 这 是 我 给 你 买 的 蛋糕 。 | 女：太 好 了 ， 谢谢 你 ！' },
                  answer: 5,
                },
                {
                  prompt: { talk: '男：电梯 来 了 ， 快 进来 吧 。 | 女：等 一下 ， 我 朋友 马上 就 到 。' },
                  answer: 0,
                },
                {
                  prompt: {
                    talk: '男：冰箱 里 还 有 什么 ？ | 女：只有 几 个 鸡蛋 了 ， 我们 下班 以后 去 超市 吧 。',
                  },
                  answer: 3,
                },
                {
                  prompt: { talk: '女：这 是 你 新 买 的 相机 吗 ？ | 男：对 ， 周末 我 想 去 公园 照相 。' },
                  answer: 1,
                },
              ],
            },
            {
              options: ['羽毛球', '发烧', '地图', '大熊猫', '洗衣机'],
              items: [
                {
                  prompt: { talk: '男：你 在 看 什么 呢 ？ | 女：我 在 看 地图 ， 我 想 找 去 图书馆 的 路 。' },
                  answer: 2,
                },
                {
                  prompt: { talk: '女：我 的 衣服 都 脏 了 。 | 男：没关系 ， 你 可以 用 我 家 的 洗衣机 洗 。' },
                  answer: 4,
                },
                {
                  prompt: { talk: '男：明天 下午 一起 去 打 羽毛球 ， 怎么样 ？ | 女：好 啊 ， 我 好久 没有 打 了 。' },
                  answer: 0,
                },
                {
                  prompt: { talk: '女：动物园 里 的 大熊猫 真 可爱 ！ | 男：是 啊 ， 你 看 ， 它 在 吃 东西 呢 。' },
                  answer: 3,
                },
                {
                  prompt: {
                    talk: '男：你 怎么 了 ？ 看 起来 很 不 舒服 。 | 女：我 有点儿 发烧 ， 想 去 医院 看 看 。',
                  },
                  answer: 1,
                },
              ],
            },
          ],
        },
        {
          kind: PartKind.ListenQuestion,
          example: {
            prompt: {
              talk: '女：你 周末 做 什么 了 ？ | 男：我 去 爬 山 了 ， 现在 腿 还 疼 呢 。',
              question: '男 的 周末 做 什么 了 ？',
            },
            options: ['爬 山', '游泳', '看 电影'],
            answer: 0,
          },
          later: {
            before: 5,
            example: {
              prompt: {
                talk: '女：您 好 ， 我 想 办 一 张 银行卡 。 | 男：好 的 ， 请 给 我 看 一下 您 的 护照 。 | 女：给 您 。 要 等 多 长 时间 ？ | 男：大概 十 分钟 。',
                question: '女 的 要 做 什么 ？',
              },
              options: ['办 银行卡', '换 钱', '买 机票'],
              answer: 0,
            },
          },
          items: [
            {
              prompt: {
                talk: '男：你 怎么 又 迟到 了 ？ | 女：对不起 ， 路上 车 太 多 了 ， 公交车 半天 都 不 来 。',
                question: '女 的 为什么 迟到 了 ？',
              },
              options: ['起床 晚 了', '路上 车 多', '忘 了 时间'],
              answer: 1,
            },
            {
              prompt: {
                talk: '女：这 件 衬衫 有点儿 小 ， 能 换 一 件 大 一点儿 的 吗 ？ | 男：可以 ， 您 再 试 试 这 件 。',
                question: '女 的 觉得 衬衫 怎么样 ？',
              },
              options: ['太 贵 了', '有点儿 小', '颜色 不 好看'],
              answer: 1,
            },
            {
              prompt: {
                talk: '男：听说 你 下 个 月 要 去 北京 留学 ？ | 女：对 ， 我 已经 买 好 机票 了 。',
                question: '女 的 下 个 月 要 做 什么 ？',
              },
              options: ['去 北京 留学', '去 北京 工作', '去 北京 旅游'],
              answer: 0,
            },
            {
              prompt: {
                talk: '女：你 的 汉语 水平 提高 得 真 快 ！ | 男：谢谢 ， 我 每 天 都 坚持 听 一 个 小时 中文 歌 。',
                question: '男 的 每 天 做 什么 ？',
              },
              options: ['写 汉字', '看 新闻', '听 中文 歌'],
              answer: 2,
            },
            {
              prompt: {
                talk: '男：这 个 周末 我们 去 海 边 玩 吧 。 | 女：我 也 想 去 ， 可是 下 星期 一 有 考试 ， 我 得_dei 在 家 复习 。',
                question: '女 的 为什么 不 去 海 边 ？',
              },
              options: ['要 复习', '不 喜欢 海', '生病 了'],
              answer: 0,
            },
            {
              prompt: {
                talk: '男：这 双 鞋 多少 钱 ？ | 女：三 百 八 。 | 男：有点儿 贵 ， 能 便宜 一点儿 吗 ？ | 女：现在 买 两 双 的话 ， 一共 六 百 。',
                question: '买 两 双 鞋 一共 多少 钱 ？',
              },
              options: ['三 百 八', '六 百', '七 百 六'],
              answer: 1,
            },
            {
              prompt: {
                talk: '女：喂 ， 你 到 哪儿 了 ？ 电影 马上 就 要 开始 了 。 | 男：我 已经 到 电影院 门口 了 ， 你 在 哪儿 ？ | 女：我 在 里面 ， 你 进来 吧 。 | 男：好 ， 我 马上 进去 。',
                question: '男 的 现在 在 哪儿 ？',
              },
              options: ['路上', '家 里', '电影院 门口'],
              answer: 2,
            },
            {
              prompt: {
                talk: '男：你 的 手机 怎么 关机 了 ？ 我 给 你 打 了 三 次 电话 。 | 女：不好意思 ， 手机 没有 电 了 。 有 什么 事 吗 ？ | 男：经理 让 你 下午 三 点 去 办公室 开会 。 | 女：好 的 ， 我 知道 了 。',
                question: '经理 让 女 的 做 什么 ？',
              },
              options: ['打 电话', '去 开会', '写 邮件'],
              answer: 1,
            },
            {
              prompt: {
                talk: '女：你 弟弟 今年 上 几 年级 了 ？ | 男：初中 二 年级 。 | 女：学习 怎么样 ？ | 男：别的 都 不错 ， 只是 数学 成绩 有点儿 差 。',
                question: '男 的 的 弟弟 什么 成绩 不 好 ？',
              },
              options: ['数学', '汉语', '体育'],
              answer: 0,
            },
            {
              prompt: {
                talk: '男：这 家 饭馆 的 菜 怎么样 ？ | 女：菜 很 好吃 ， 只是 人 太 多 ， 要 等 很 久 。 | 男：那 我们 叫 外卖 吧 。 | 女：好 ， 我 来 看 看 菜单 。',
                question: '他们 最后 决定 怎么 做 ？',
              },
              options: ['去 那 家 饭馆', '叫 外卖', '自己 做饭'],
              answer: 1,
            },
          ],
        },
        {
          kind: PartKind.ListenQuestion,
          example: {
            prompt: {
              talk: '我 家 附近 新 开 了 一 家 超市 ， 东西 又 新鲜 又 便宜 ， 所以 我 现在 常常 去 那儿 买 菜 。',
              question: '他 为什么 常 去 那 家 超市 ？',
            },
            options: ['东西 便宜', '离 公司 近', '人 很 少'],
            answer: 0,
          },
          items: [
            {
              prompt: {
                talk: '我 每 天 早上 六 点 起床 ， 先 跑步 半 个 小时 ， 然后 洗澡 ， 吃 早饭 ， 七 点 半 出门 上班 。',
                question: '他 每 天 早上 先 做 什么 ？',
              },
              options: ['跑步', '洗澡', '吃 早饭'],
              answer: 0,
            },
            {
              prompt: {
                talk: '小 王 是 我 的 同事 ， 他 个子 不 高 ， 有点儿 胖 ， 很 爱 笑 ， 大家 都 喜欢 跟 他 一起 工作 。',
                question: '关于 小 王 ， 可以 知道 什么 ？',
              },
              options: ['个子 很 高', '很 爱 笑', '很 瘦'],
              answer: 1,
            },
            {
              prompt: {
                talk: '明天 是 妻子 的 生日 ， 我 想 送 她 一 个 礼物 。 她 很 喜欢 听 音乐 ， 所以 我 打算 送 她 一 个 新 耳机 。',
                question: '他 打算 送 妻子 什么 ？',
              },
              options: ['手表', '衣服', '耳机'],
              answer: 2,
            },
            {
              prompt: {
                talk: '这 本 词典 是 我 上 大学 的 时候 买 的 ， 已经 用 了 十 多 年 了 。 虽然 有点儿 旧 了 ， 但是 我 还是 很 喜欢 它 。',
                question: '关于 这 本 词典 ， 可以 知道 什么 ？',
              },
              options: ['是 新 买 的', '用 了 很 久', '非常 贵'],
              answer: 1,
            },
            {
              prompt: {
                talk: '去 机场 的 路上 ， 我 突然 发现 护照 不见 了 。 我 很 着急 ， 马上 给 妈妈 打 电话 ， 她 说 护照 在 家 里 的 桌子 上 。',
                question: '他 的 护照 在 哪儿 ？',
              },
              options: ['机场', '箱子 里', '桌子 上'],
              answer: 2,
            },
            {
              prompt: {
                talk: '我 的 邻居 是 一 位 老人 ， 他 的 孩子 都 在 外地 工作 。 周末 我 常常 去 看 看 他 ， 帮 他 打扫 房间 。',
                question: '他 周末 常常 做 什么 ？',
              },
              options: ['去 外地', '帮 邻居 打扫', '去 公司 工作'],
              answer: 1,
            },
            {
              prompt: {
                talk: '很 多 人 觉得 学 汉语 很 难 ， 其实 只要 每 天 坚持 练习 ， 就 一定 能 学 好 。',
                question: '说话 人 认为 学 汉语 要 怎么样 ？',
              },
              options: ['每 天 练习', '去 中国', '多 买 书'],
              answer: 0,
            },
            {
              prompt: {
                talk: '我们 学校 的 图书馆 很 大 ， 环境 也 很 好 ， 只是 晚上 九 点 就 关 门 了 。',
                question: '学校 的 图书馆 怎么样 ？',
              },
              options: ['不 太 大', '环境 不 好', '晚上 关 门 早'],
              answer: 2,
            },
            {
              prompt: {
                talk: '昨天 晚上 我 看 了 天气 新闻 ， 说 下 个 星期 会 越 来 越 冷 ， 还 可能 下 雪 。 大家 出门 要 多 穿 一点儿 衣服 。',
                question: '下 个 星期 天气 会 怎么样 ？',
              },
              options: ['越 来 越 热', '越 来 越 冷', '一直 下雨'],
              answer: 1,
            },
            {
              prompt: {
                talk: '我 女儿 今年 五 岁 ， 她 特别 喜欢 动物 。 上 个 周末 我们 带 她 去 了 动物园 ， 她 说 最 喜欢 那里 的 大熊猫 。',
                question: '女儿 最 喜欢 什么 动物 ？',
              },
              options: ['马', '大熊猫', '猫'],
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
          kind: PartKind.ReadMatchReply,
          boards: [
            {
              options: [
                '好 的 ， 我 明天 早上 给 你 带 来 。',
                '我 也 不 知道 ， 你 去 问 问 老师 吧 。',
                '是 啊 ， 外面 刮 大 风 ， 你 多 穿 一点儿 。',
                '坐 地铁 吧 ， 比 打车 快 多 了 。',
                '别 担心 ， 医生 说 他 下 个 星期 就 能 出院 了 。',
                '谢谢 ， 这 是 我 第 一 次 做 ， 你 尝 尝 。',
              ],
              items: [
                { prompt: '这 个 蛋糕 是 你 自己 做 的 吗 ？ 看 起来 真 不错 ！', answer: 5 },
                { prompt: '明天 几 点 开会 ？ 我 忘记 了 。', answer: 1 },
                { prompt: '今天 怎么 这么 冷 ？', answer: 2 },
                { prompt: '你 能 把 那 本 词典 借 给 我 吗 ？', answer: 0 },
                { prompt: '我们 怎么 去 机场 ？', answer: 3 },
              ],
            },
            {
              options: [
                '不用 了 ， 我 自己 能 拿 。',
                '我 觉得 白色 的 更 好看 。',
                '他 刚才 出去 了 ， 一会儿 就 回来 。',
                '还 没有 ， 我 打算 下 个 月 去 。',
                '因为 我 想 去 中国 公司 工作 。',
                '对 ， 他 是 我 的 中学 同学 。',
              ],
              items: [
                { prompt: '你 为什么 学 汉语 ？', answer: 4 },
                { prompt: '你 的 书 真 多 ， 我 帮 你 拿 吧 。', answer: 0 },
                { prompt: '老师 在 办公室 吗 ？', answer: 2 },
                { prompt: '你 去 过_guo 长城 吗 ？', answer: 3 },
                { prompt: '这 两 件 衣服 ， 你 觉得 哪 件 好看 ？', answer: 1 },
              ],
            },
          ],
        },
        {
          kind: PartKind.FillBlank,
          boards: [
            {
              options: ['机会', '方便', '一直', '而且', '被', '检查'],
              items: [
                { prompt: '他 （） 在 等 你 ， 你 快 去 吧 。', answer: 2 },
                { prompt: '这 是 一 个 很 好 的 学习 （） ， 你 应该 去 参加 。', answer: 0 },
                { prompt: '我 的 自行车 （） 弟弟 骑 走 了 。', answer: 4 },
                { prompt: '这 家 店 的 衣服 不但 好看 ， （） 很 便宜 。', answer: 3 },
                { prompt: '作业 写 完 以后 ， 你 最好 再 （） 一 遍 。', answer: 5 },
              ],
            },
            {
              options: ['小心', '当然', '刚才', '几乎', '或者', '请客'],
              items: [
                {
                  prompt: 'A： 路上 车 多 ， 骑 车 要 （） 啊 ！ | B： 放心 吧 ， 我 会 骑 慢 一点儿 的 。',
                  answer: 0,
                },
                {
                  prompt:
                    'A： 小 张 （） 还 在 这儿 ， 现在 不 知道 去 哪儿 了 。 | B： 好 ， 那 我 一会儿 再 来 找 他 。',
                  answer: 2,
                },
                { prompt: 'A： 周末 我们 去 看 电影 吧 。 | B： 好 啊 ， 星期 六 （） 星期天 都 可以 。', answer: 4 },
                {
                  prompt: 'A： 这 个 体育馆 你 常 来 吗 ？ | B： 是 啊 ， 我 （） 每 个 周末 都 来 打 球 。',
                  answer: 3,
                },
                { prompt: 'A： 你们 别 拿 钱 了 ， 今天 我 （） 。 | B： 那 下 次 我 请 你 吃 饭 。', answer: 5 },
              ],
            },
          ],
        },
        {
          kind: PartKind.ReadPassage,
          items: [
            {
              body: '我 上 个 月 开始 学 游泳 ， 刚 开始 的 时候 很 害怕 ， 现在 已经 能 游 二 十 米 了 。',
              asks: [{ ask: '他 现在 ：', options: ['能 游 二 十 米', '还 很 害怕', '不 想 学 了'], answer: 0 }],
            },
            {
              body: '小 张 平时 学习 很 忙 ， 很 少 有 时间 锻炼 身体 。 最近 他 常常 感冒 ， 医生 让 他 多 运动 ， 所以 他 决定 每 天 晚上 去 跑步 。',
              asks: [
                {
                  ask: '小 张 为什么 决定 去 跑步 ？',
                  options: ['学习 不 忙 了', '想 认识 朋友', '医生 让 他 多 运动'],
                  answer: 2,
                },
              ],
            },
            {
              body: '这 家 书店 不 大 ， 但是 书 很 多 ， 而且 店 里 还 卖 咖啡 。 很 多 人 周末 喜欢 来 这儿 ， 一边 喝 咖啡 一边 看 书 。',
              asks: [
                {
                  ask: '关于 这 家 书店 ， 可以 知道 什么 ？',
                  options: ['非常 大', '也 卖 咖啡', '周末 人 很 少'],
                  answer: 1,
                },
              ],
            },
            {
              body: '今天 班 里 来 了 一 位 新 同学 ， 她 是 从 云南 来 的 ， 说话 很 好听 ， 也 很 热情 ， 还 请 大家 吃 了 云南 的 水果 。',
              asks: [{ ask: '新 同学 ：', options: ['是 云南 人', '不 爱 说话', '不 喜欢 吃 水果'], answer: 0 }],
            },
            {
              body: '我 女儿 从小 就 喜欢 画 画 ， 她 画 的 动物 特别 可爱 。 去年 她 参加 了 学校 的 比赛 ， 还 得_get 了 第 一 名 。',
              asks: [
                {
                  ask: '关于 女儿 ， 可以 知道 什么 ？',
                  options: ['不 爱 画 画', '画 的 动物 很 可爱', '去年 没有 参加 比赛'],
                  answer: 1,
                },
              ],
            },
            {
              body: '这 条 裙子 是 我 上 个 星期 买 的 ， 颜色 和 大小 都 很 合适 。 可是 洗 了 一 次 以后 就 变 短 了 ， 我 想 去 商场 换 一 条 。',
              asks: [{ ask: '他 为什么 要 去 商场 ？', options: ['换 裙子', '买 上衣', '找 朋友'], answer: 0 }],
            },
            {
              body: '很 多 人 觉得 周末 就 应该 在 家 休息 。 我 觉得 周末 也 可以 做 很 多 有意思 的 事情 ， 比如 跟 朋友 一起 爬 山 ， 去 图书馆 看 书 ， 或者 学 做 新 菜 。 这样 的 周末 不但 不 累 ， 而且 能 让 我 很 开心 。',
              asks: [
                {
                  ask: '说话 人 觉得 周末 ：',
                  options: ['只 能 在 家 休息', '可以 做 很 多 事', '应该 去 工作'],
                  answer: 1,
                },
                { ask: '说话 人 没有 说 周末 可以 ：', options: ['爬 山', '看 书', '看 电影'], answer: 2 },
              ],
            },
            {
              body: '丽娜 是 我 的 留学生 朋友 ， 她 来 北京 两 年 了 。 刚 来 的 时候 ， 她 不 习惯 这里 的 天气 ， 觉得 冬天 太 冷 了 。 现在 她 已经 习惯 了 ， 还 喜欢 上 了 北京 的 冬天 ， 因为 可以 看 雪 。',
              asks: [
                {
                  ask: '刚 来 北京 的 时候 ， 丽娜 觉得 ：',
                  options: ['冬天 太 冷', '东西 太 贵', '汉语 太 难'],
                  answer: 0,
                },
                {
                  ask: '丽娜 现在 为什么 喜欢 北京 的 冬天 ？',
                  options: ['不 冷 了', '可以 看 雪', '可以 过 新年'],
                  answer: 1,
                },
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
            '我 _刚 到 家 ， 一会儿 给 你 打 电话 。',
            '外面 下雨 了 ， 别 忘 了 带 _伞 。',
            '他 的 _脚 疼 ， 今天 不 能 去 踢 足球 了 。',
            '你 的 房间 太 _脏 了 ， 快 打扫 一下 吧 。',
            '这 个 西瓜 很 _甜 ， 你 尝 尝 。',
          ],
        },
        {
          kind: PartKind.WriteSentence,
          items: [
            { word: '照相', picture: '照相', reference: '周末 我 和 朋友 去 公园 照相 。' },
            { word: '打扫', picture: '打扫', reference: '妈妈 正在 打扫 房间 。' },
            { word: '生气', picture: '生气', reference: '他 今天 很 生气 ， 不 想 说话 。' },
            { word: '冰箱', picture: '冰箱', reference: '冰箱 里 有 很 多 水果 。' },
            { word: '爬', picture: '爬', reference: '我们 周末 去 爬 山 了 。' },
          ],
        },
      ],
    },
  ],
};
