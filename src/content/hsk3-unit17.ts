import { HSK3_U17_TEXT } from './hsk3-text/u17';
import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK3_UNIT17 shows Rina settling into student life in Beijing, with 2025
 * level-1 and level-2 words, level-3 words planned for units 1–16 and this
 * unit's level-3 words. Grammar: 〔三级 158〕别人、咱们, 〔三级 159〕其他,
 * 〔三级 170〕其实, 〔三级 191〕不怎么样, 〔三级 153〕见面, 〔三级 165〕只是,
 * 〔三级 188、189〕看起来、看上去. Point 159 also lists 别的; it is a unit 8 word
 * and its card belongs there. All text is original.
 */
export const HSK3_UNIT17: Unit = {
  id: 'hsk3-u17',
  level: 3,
  title: { en: 'Student life in Beijing', id: 'Hidup sebagai mahasiswa di Beijing' },
  scene: {
    en: 'Rina meets students from many countries, gets used to Beijing and sees Li Ming again',
    id: 'Rina bertemu mahasiswa dari banyak negara, terbiasa dengan Beijing, dan bertemu Li Ming lagi',
  },
  goal: {
    en: 'I can chat with classmates from other countries and talk about getting used to a new place.',
    id: 'Saya bisa mengobrol dengan teman sekelas dari negara lain dan bercerita tentang menyesuaikan diri di tempat baru.',
  },
  emblem: '校园',
  lessons: [
    {
      id: 'hsk3-u17-l1',
      title: { en: 'New faces on campus', id: 'Wajah baru di kampus' },
      teaches: ['校园', '留学生', '咱们', '别人', '其他'],
      exercises: [
        {
          kind: K.NewWord,
          word: '校园',
          example: say(['这', '个', '大学', '的', '校园', '很', '大', '。'], 'This university has a big campus.', 'Kampus universitas ini besar.'),
        },
        {
          kind: K.NewWord,
          word: '留学生',
          example: say(['校园', '里', '有', '很', '多', '外国', '留学生', '。'], 'There are lots of foreign students on campus.', 'Di kampus ada banyak mahasiswa asing.'),
        },
        { kind: K.Listen, word: '留学生', options: ['留学生', '学生', '大学生'] },
        {
          kind: K.NewWord,
          word: '咱们',
          example: say(['咱们', '一起', '去', '吃', '饭', '吧', '！'], "Let's go and eat together!", 'Ayo kita makan bersama!'),
        },
        {
          kind: K.NewWord,
          word: '别人',
          example: say(['我', '不', '知道', '，', '你', '问', '一下', '别人', '吧', '。'], "I don't know; ask someone else.", 'Saya tidak tahu, tanya orang lain saja.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 158〕 咱们 and 别人', id: '〔三级 158〕 咱们 dan 别人' },
            pattern: '咱们 = you + me (+ others)；别人 = other people',
            rule: {
              en: '咱们 means "we" and always includes the person you are talking to, so it is friendly and good for suggestions: 咱们走吧 "let\'s go". 我们 can leave the listener out. 别人 means "other people", anyone except the person being talked about.',
              id: '咱们 berarti "kita" dan selalu termasuk lawan bicara, jadi terasa akrab dan cocok untuk ajakan: 咱们走吧 "ayo kita pergi". 我们 bisa tidak termasuk lawan bicara. 别人 berarti "orang lain", siapa pun selain orang yang dibicarakan.',
            },
            examples: [
              say(['咱们', '明天', '一起', '去', '照相', '吧', '。'], "Let's go and take photos together tomorrow.", 'Besok ayo kita berfoto bersama.'),
              say(['不要', '问', '别人', '，', '自己', '想', '一下', '。'], "Don't ask others; think about it yourself.", 'Jangan tanya orang lain, pikirkan sendiri.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '其他',
          example: say(['其他', '同学', '都', '去', '上课', '了', '。'], 'The other classmates have all gone to class.', 'Teman-teman sekelas yang lain sudah pergi kuliah.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 159〕 其他 + noun', id: '〔三级 159〕 其他 + kata benda' },
            pattern: '其他 (+ 的) + noun',
            rule: {
              en: '其他 means "the other(s)" or "any other", pointing at the rest of a group: 其他留学生 "the other international students". It often goes with 都 or with a question: 还有其他问题吗？ "Any other questions?"',
              id: '其他 berarti "yang lain", menunjuk sisa dari suatu kelompok: 其他留学生 "mahasiswa asing yang lain". Sering dipakai dengan 都 atau dalam pertanyaan: 还有其他问题吗？ "Ada pertanyaan lain?"',
            },
            examples: [
              say(['其他', '留学生', '都', '来', '了', '。'], 'The other international students have all come.', 'Mahasiswa asing yang lain sudah datang semua.'),
              say(['你', '还', '有', '其他', '问题', '吗', '？'], 'Do you have any other questions?', 'Kamu masih ada pertanyaan lain?'),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '校园', options: ['校园', '学校', '留学生'] },
        {
          kind: K.Build,
          sentence: say(['咱们', '一起', '去', '吃', '饭', '吧', '。'], "Let's go and eat together.", 'Ayo kita makan bersama.'),
          distractors: ['别人', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你们', '班', '有', '留学生', '吗', '？'], 'Are there international students in your class?', 'Di kelasmu ada mahasiswa asing?'),
          options: [
            say(['有', '，', '我们', '班', '有', '很', '多', '留学生', '。'], 'Yes, our class has lots of international students.', 'Ada, di kelas kami ada banyak mahasiswa asing.'),
            say(['咱们', '走', '吧', '。'], "Let's go.", 'Ayo kita pergi.'),
            say(['我', '问', '一下', '别人', '。'], "I'll ask someone else.", 'Saya tanya orang lain dulu.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '咱们', options: ['zánmen', 'zǎnmen', 'zànmen'] },
        {
          kind: K.Speak,
          sentence: say(['咱们', '一起', '去', '吃', '饭', '吧', '！'], "Let's go and eat together!", 'Ayo kita makan bersama!'),
        },
        { kind: K.Write, word: '校园', char: '校' },
        { kind: K.Match, words: ['校园', '留学生', '咱们', '别人', '其他'] },
      ],
    },
    {
      id: 'hsk3-u17-l2',
      title: { en: 'Getting used to Beijing', id: 'Mulai terbiasa dengan Beijing' },
      teaches: ['生活', '习惯', '感到', '其实', '常'],
      exercises: [
        {
          kind: K.NewWord,
          word: '生活',
          example: say(['丽娜', '在', '北京', '的', '生活', '很', '有意思', '。'], "Rina's life in Beijing is very interesting.", 'Kehidupan Rina di Beijing sangat menarik.'),
        },
        {
          kind: K.NewWord,
          word: '习惯',
          example: say(['我', '还', '不', '习惯', '北京', '的', '天气', '。'], "I'm not used to Beijing's weather yet.", 'Saya belum terbiasa dengan cuaca Beijing.'),
        },
        { kind: K.Listen, word: '习惯', options: ['习惯', '喜欢', '学习'] },
        {
          kind: K.NewWord,
          word: '感到',
          example: say(['丽娜', '感到', '很', '开心', '。'], 'Rina feels very happy.', 'Rina merasa sangat senang.'),
        },
        {
          kind: K.NewWord,
          word: '常',
          example: say(['李明', '常', '给', '丽娜', '打电话', '。'], 'Li Ming often phones Rina.', 'Li Ming sering menelepon Rina.'),
        },
        {
          kind: K.NewWord,
          word: '其实',
          example: say(['大家', '说', '北京', '菜', '很', '贵', '，', '其实', '不', '贵', '。'], 'Everyone says Beijing food is expensive, but actually it is not.', 'Semua orang bilang makanan Beijing mahal, sebenarnya tidak.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 170〕 其实: actually', id: '〔三级 170〕 其实: sebenarnya' },
            pattern: '……，其实 + the real situation',
            rule: {
              en: '其实 brings in what is really true, often after what people think or what something seems like: 我以为很难，其实很容易 "I thought it was hard; actually it is easy". It goes before the verb or at the start of the clause.',
              id: '其实 memperkenalkan keadaan yang sebenarnya, sering setelah apa yang orang kira: 我以为很难，其实很容易 "Saya kira sulit, sebenarnya mudah". Diletakkan sebelum kata kerja atau di awal klausa.',
            },
            examples: [
              say(['我', '以为', '很', '难', '，', '其实', '很', '容易', '。'], 'I thought it was hard; actually it is easy.', 'Saya kira sulit, sebenarnya mudah.'),
              say(['其实', '丽娜', '很', '想', '家', '。'], 'Actually, Rina misses home a lot.', 'Sebenarnya Rina sangat rindu rumah.'),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 191〕 不怎么样: not much good', id: '〔三级 191〕 不怎么样: kurang bagus' },
            pattern: 'noun + 不怎么样',
            rule: {
              en: '不怎么样 is a soft, polite way to say something is "not very good" or "so-so": 这家饭馆的菜不怎么样 "the food in this restaurant is nothing special". It is often used about yourself to sound modest.',
              id: '不怎么样 adalah cara halus untuk berkata sesuatu "kurang bagus" atau "biasa saja": 这家饭馆的菜不怎么样 "makanan di restoran ini biasa saja". Sering dipakai untuk diri sendiri supaya terdengar rendah hati.',
            },
            examples: [
              say(['我', '的', '汉语', '不', '怎么样', '。'], 'My Chinese is not very good.', 'Bahasa Mandarin saya kurang bagus.'),
              say(['这', '家', '饭馆', '的', '菜', '不', '怎么样', '。'], 'The food in this restaurant is nothing special.', 'Makanan di restoran ini biasa saja.'),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '生活', options: ['生活', '习惯', '感到'] },
        {
          kind: K.Build,
          sentence: say(['丽娜', '已经', '习惯', '了', '北京', '的', '生活', '。'], "Rina has got used to life in Beijing.", 'Rina sudah terbiasa dengan kehidupan di Beijing.'),
          distractors: ['常', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['北京', '的', '生活', '怎么样', '？', '你', '习惯', '了', '吗', '？'], 'How is life in Beijing? Are you used to it?', 'Bagaimana kehidupan di Beijing? Sudah terbiasa?'),
          options: [
            say(['我', '是', '留学生', '。'], 'I am an international student.', 'Saya mahasiswa asing.'),
            say(['习惯', '了', '，', '其实', '一点儿', '也', '不', '难', '。'], 'Yes, I am. Actually it is not hard at all.', 'Sudah, sebenarnya sama sekali tidak sulit.'),
            say(['我', '常', '打电话', '。'], 'I often make phone calls.', 'Saya sering menelepon.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '觉得', '这', '家', '饭馆', '怎么样', '？'], 'What do you think of this restaurant?', 'Menurutmu restoran ini bagaimana?'),
          options: [
            say(['我', '在', '北京', '生活', '。'], 'I live in Beijing.', 'Saya tinggal di Beijing.'),
            say(['我', '感到', '很', '累', '。'], 'I feel very tired.', 'Saya merasa sangat capek.'),
            say(['不', '怎么样', '，', '菜', '不', '好吃', '。'], 'Not great; the food is not tasty.', 'Biasa saja, makanannya tidak enak.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '生活', options: ['shēnghuó', 'shēnghuò', 'shénghuó'] },
        {
          kind: K.Speak,
          sentence: say(['我', '已经', '习惯', '了', '北京', '的', '生活', '。'], "I've got used to life in Beijing.", 'Saya sudah terbiasa dengan kehidupan di Beijing.'),
        },
        { kind: K.Write, word: '习惯', char: '习' },
        { kind: K.Match, words: ['生活', '习惯', '感到', '其实', '常'] },
      ],
    },
    {
      id: 'hsk3-u17-l3',
      title: { en: 'Long time no see', id: 'Lama tidak bertemu' },
      teaches: ['久', '好久', '见面', '遇见', '分开'],
      exercises: [
        {
          kind: K.NewWord,
          word: '久',
          example: say(['你', '等', '了', '多', '久', '？'], 'How long did you wait?', 'Kamu menunggu berapa lama?'),
        },
        {
          kind: K.NewWord,
          word: '好久',
          example: say(['好久', '不', '见', '！'], 'Long time no see!', 'Lama tidak bertemu!'),
        },
        {
          kind: K.NewWord,
          word: '见面',
          example: say(['丽娜', '和', '李明', '明天', '见面', '。'], 'Rina and Li Ming are meeting tomorrow.', 'Rina dan Li Ming bertemu besok.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 153〕 见面: a verb you can split', id: '〔三级 153〕 见面: kata kerja yang bisa dipisah' },
            pattern: '跟 / 和 + person + 见面；见 + 过 / 了 / 一 + 面',
            rule: {
              en: '见面 is really 见 "see" + 面 "face", so it cannot take an object: say 和李明见面, not 见面李明. 过, 了 or a number go between the two parts: 见过面 "have met", 见一面 "meet once".',
              id: '见面 sebenarnya 见 "melihat" + 面 "muka", jadi tidak bisa diberi objek: katakan 和李明见面, bukan 见面李明. 过, 了, atau bilangan diletakkan di antara kedua bagian: 见过面 "pernah bertemu", 见一面 "bertemu sekali".',
            },
            examples: [
              say(['我', '明天', '跟', '老师', '见面', '。'], "I'm meeting the teacher tomorrow.", 'Besok saya bertemu guru.'),
              say(['我们', '见', '过', '面', '。'], 'We have met before.', 'Kami pernah bertemu.'),
              say(['丽娜', '想', '和', '李明', '见', '一', '面', '。'], 'Rina wants to meet Li Ming.', 'Rina ingin bertemu Li Ming sekali.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '遇见',
          example: say(['我', '在', '校园', '里', '遇见', '了', '李明', '。'], 'I ran into Li Ming on campus.', 'Saya bertemu Li Ming di kampus tanpa sengaja.'),
        },
        { kind: K.Listen, word: '遇见', options: ['遇见', '看见', '再见'] },
        {
          kind: K.NewWord,
          word: '分开',
          example: say(['我们', '在', '机场', '分开', '了', '。'], 'We parted at the airport.', 'Kami berpisah di bandara.'),
        },
        { kind: K.ChooseMeaning, word: '分开', options: ['分开', '见面', '打开'] },
        {
          kind: K.Build,
          sentence: say(['丽娜', '想', '和', '李明', '见', '一', '面', '。'], 'Rina wants to meet Li Ming.', 'Rina ingin bertemu Li Ming sekali.'),
          distractors: ['久', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['好久', '不', '见', '！', '你', '好', '吗', '？'], 'Long time no see! How are you?', 'Lama tidak bertemu! Apa kabar?'),
          options: [
            say(['我', '等', '了', '很', '久', '。'], 'I waited a long time.', 'Saya menunggu lama.'),
            say(['好久', '不', '见', '！', '我', '很', '好', '。'], "Long time no see! I'm fine.", 'Lama tidak bertemu! Saya baik.'),
            say(['我们', '分开', '吧', '。'], "Let's split up.", 'Kita berpisah saja.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '遇见', options: ['yùjiàn', 'yújiàn', 'yùjiān'] },
        {
          kind: K.Speak,
          sentence: say(['好久', '不', '见', '，', '我们', '终于', '见面', '了', '！'], 'Long time no see. We have finally met!', 'Lama tidak bertemu, akhirnya kita bertemu!'),
        },
        { kind: K.Write, word: '见面', char: '面' },
        { kind: K.Match, words: ['久', '好久', '见面', '遇见', '分开'] },
      ],
    },
    {
      id: 'hsk3-u17-l4',
      title: { en: 'Chatting with classmates', id: 'Mengobrol dengan teman sekelas' },
      teaches: ['聊', '聊天儿', '认为', '只是'],
      exercises: [
        {
          kind: K.NewWord,
          word: '聊',
          example: say(['你们', '在', '聊', '什么', '？'], 'What are you chatting about?', 'Kalian sedang mengobrolkan apa?'),
        },
        {
          kind: K.NewWord,
          word: '聊天儿',
          example: say(['下课', '以后', '，', '我们', '常', '一起', '聊天儿', '。'], 'After class we often chat together.', 'Setelah kuliah kami sering mengobrol bersama.'),
        },
        { kind: K.Listen, word: '聊天儿', options: ['聊天儿', '今天', '聊'] },
        {
          kind: K.NewWord,
          word: '认为',
          example: say(['我', '认为', '北京', '是', '一', '个', '很', '好', '的', '城市', '。'], 'I think Beijing is a very good city.', 'Menurut saya Beijing kota yang sangat bagus.'),
        },
        { kind: K.ChooseMeaning, word: '认为', options: ['认为', '认识', '以为'] },
        {
          kind: K.NewWord,
          word: '只是',
          example: say(['我', '不', '累', '，', '只是', '有点儿', '想', '家', '。'], "I'm not tired; it's just that I miss home a little.", 'Saya tidak capek, hanya saja agak rindu rumah.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 165〕 只是: only; it is just that', id: '〔三级 165〕 只是: hanya; hanya saja' },
            pattern: '只是 + verb；……，只是……',
            rule: {
              en: 'Before a verb, 只是 means "only" or "merely": 我只是看一下 "I\'m only having a look". After a first clause, 只是 adds a small "but": 北京很好，只是冬天太冷 "Beijing is great; it\'s just that winter is too cold".',
              id: 'Sebelum kata kerja, 只是 berarti "hanya": 我只是看一下 "Saya hanya melihat-lihat". Setelah klausa pertama, 只是 menambahkan "tetapi" yang ringan: 北京很好，只是冬天太冷 "Beijing bagus, hanya saja musim dinginnya terlalu dingin".',
            },
            examples: [
              say(['我', '只是', '看', '一下', '。'], "I'm only having a look.", 'Saya hanya melihat sebentar.'),
              say(['北京', '很', '好', '，', '只是', '冬天', '太', '冷', '了', '。'], "Beijing is great; it's just that winter is too cold.", 'Beijing bagus, hanya saja musim dinginnya terlalu dingin.'),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 188、189〕 看起来 / 看上去: looks …', id: '〔三级 188、189〕 看起来 / 看上去: kelihatannya …' },
            pattern: 'noun + 看起来 / 看上去 + adjective',
            rule: {
              en: '看起来 and 看上去 mean "looks" or "seems", from what you can see: 他看起来很年轻 "he looks young". The two mean the same here. Add 其实 to say the truth is different: 看上去很难，其实不难.',
              id: '看起来 dan 看上去 berarti "kelihatannya", dari apa yang terlihat: 他看起来很年轻 "dia kelihatan muda". Di sini artinya sama. Tambahkan 其实 untuk berkata kenyataannya lain: 看上去很难，其实不难.',
            },
            examples: [
              say(['这', '个', '留学生', '看', '起来', '很', '年轻', '。'], 'This international student looks young.', 'Mahasiswa asing ini kelihatan muda.'),
              say(['这', '个', '菜', '看', '上去', '很', '好吃', '。'], 'This dish looks tasty.', 'Masakan ini kelihatan enak.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['这', '个', '菜', '看', '起来', '很', '好吃', '。'], 'This dish looks tasty.', 'Masakan ini kelihatan enak.'),
          distractors: ['只是', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '认为', '北京', '怎么样', '？'], 'What do you think of Beijing?', 'Menurutmu Beijing bagaimana?'),
          options: [
            say(['我们', '在', '聊天儿', '。'], 'We are chatting.', 'Kami sedang mengobrol.'),
            say(['他', '看', '上去', '很', '累', '。'], 'He looks tired.', 'Dia kelihatan capek.'),
            say(['我', '认为', '北京', '很', '好', '，', '只是', '冬天', '太', '冷', '了', '。'], "I think Beijing is great; it's just that winter is too cold.", 'Menurut saya Beijing bagus, hanya saja musim dinginnya terlalu dingin.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '聊天儿', options: ['liáotiānr', 'liàotiānr', 'liáotiánr'] },
        {
          kind: K.Speak,
          sentence: say(['你们', '在', '聊', '什么', '？'], 'What are you chatting about?', 'Kalian sedang mengobrolkan apa?'),
        },
        { kind: K.Write, word: '聊', char: '聊' },
        { kind: K.Match, words: ['聊', '聊天儿', '认为', '只是', '咱们'] },
      ],
    },
    HSK3_U17_TEXT,
    {
      id: 'hsk3-u17-review',
      title: { en: 'Review: student life', id: 'Ulasan: hidup mahasiswa' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '留学生', options: ['留学生', '校园', '生活'] },
        { kind: K.Listen, word: '其他', options: ['其他', '其实', '起来'] },
        { kind: K.ChooseMeaning, word: '只是', options: ['只是', '其实', '常'] },
        {
          kind: K.Build,
          sentence: say(['我们', '好久', '没有', '见面', '了', '。'], "We haven't met for a long time.", 'Kami sudah lama tidak bertemu.'),
          distractors: ['遇见', '吗'],
        },
        {
          kind: K.Build,
          sentence: say(['其实', '汉语', '一点儿', '也', '不', '难', '。'], 'Actually Chinese is not hard at all.', 'Sebenarnya bahasa Mandarin sama sekali tidak sulit.'),
          distractors: ['别人', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['新', '的', '校园', '怎么样', '？'], "How's the new campus?", 'Bagaimana kampus barunya?'),
          options: [
            say(['我', '在', '聊天儿', '。'], "I'm chatting.", 'Saya sedang mengobrol.'),
            say(['好久', '不', '见', '。'], 'Long time no see.', 'Lama tidak bertemu.'),
            say(['校园', '很', '大', '，', '留学生', '也', '很', '多', '。'], 'The campus is big, and there are lots of international students.', 'Kampusnya besar, mahasiswa asingnya juga banyak.'),
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '的', '汉语', '怎么样', '了', '？'], "How's your Chinese now?", 'Bagaimana bahasa Mandarinmu sekarang?'),
          options: [
            say(['我', '遇见', '了', '李明', '。'], 'I ran into Li Ming.', 'Saya bertemu Li Ming.'),
            say(['还', '不', '怎么样', '，', '可是', '我', '常', '和', '中国', '同学', '聊天儿', '。'], 'Still not great, but I often chat with Chinese classmates.', 'Masih kurang bagus, tapi saya sering mengobrol dengan teman Tiongkok.'),
            say(['咱们', '走', '吧', '。'], "Let's go.", 'Ayo kita pergi.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '校园', options: ['xiàoyuán', 'xiāoyuán', 'xiàoyuǎn'] },
        {
          kind: K.Speak,
          sentence: say(['咱们', '以后', '常', '见面', '吧', '！'], "Let's meet often from now on!", 'Mulai sekarang ayo kita sering bertemu!'),
        },
        { kind: K.Write, word: '别人', char: '别' },
        { kind: K.Match, words: ['校园', '其他', '别人', '感到', '遇见'] },
      ],
    },
  ],
};
