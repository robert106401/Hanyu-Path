import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK2_UNIT13 is the HSK 2 finale: Rina's birthday party on 17 August, using
 * 2025 level-1 words, unit 12 words and this unit's level-2 words only.
 * Grammar: 〔二级 113〕要……了, 〔二级 136〕请/叫 + someone + verb, and a review of
 * 〔二级 135〕是……的 and 〔二级 133〕. All text is original.
 */
export const HSK2_UNIT13: Unit = {
  id: 'hsk2-u13',
  level: 2,
  title: { en: "Rina's birthday party", id: 'Pesta ulang tahun Rina' },
  scene: {
    en: 'Everyone comes to Rina’s home for her birthday: a present, wishes and lots of laughing',
    id: 'Semua datang ke rumah Rina untuk ulang tahunnya: hadiah, ucapan, dan banyak tawa',
  },
  emblem: '生日',
  lessons: [
    {
      id: 'hsk2-u13-l1',
      title: { en: 'The birthday is coming', id: 'Ulang tahun sudah dekat' },
      teaches: ['生日', '告诉', '手表'],
      exercises: [
        {
          kind: K.NewWord,
          word: '生日',
          example: say(['今天', '是', '丽娜', '的', '生日', '。'], "Today is Rina's birthday.", 'Hari ini ulang tahun Rina.'),
        },
        {
          kind: K.NewWord,
          word: '告诉',
          example: say(
            ['请', '告诉', '我', '你', '的', '名字', '。'],
            'Please tell me your name.',
            'Tolong beri tahu saya namamu.',
          ),
        },
        { kind: K.Listen, word: '告诉', options: ['告诉', '高兴', '知道'] },
        {
          kind: K.NewWord,
          word: '手表',
          example: say(
            ['我', '给', '丽娜', '买', '了', '一', '个', '手表', '。'],
            'I bought Rina a watch.',
            'Saya membelikan Rina jam tangan.',
          ),
        },
        { kind: K.ChooseMeaning, word: '手表', options: ['手表', '手机', '电脑'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 113〕 要……了: about to happen', id: '〔二级 113〕 要……了: akan segera terjadi' },
            pattern: '要 + verb + 了',
            rule: {
              en: 'Put 要 before the verb and 了 at the end to say something is about to happen: 生日要到了 "the birthday is coming soon". It is about the near future, so do not use it for things that already happened.',
              id: 'Letakkan 要 sebelum kata kerja dan 了 di akhir untuk mengatakan sesuatu akan segera terjadi: 生日要到了 "ulang tahunnya sudah dekat". Ini tentang waktu dekat, jadi jangan dipakai untuk hal yang sudah terjadi.',
            },
            examples: [
              say(
                ['丽娜', '的', '生日', '要', '到', '了', '。'],
                "Rina's birthday is coming soon.",
                'Ulang tahun Rina sudah dekat.',
              ),
              say(['要', '下雨', '了', '。'], "It's about to rain.", 'Sebentar lagi hujan.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '的', '生日', '要', '到', '了', '。'],
            'My birthday is coming soon.',
            'Ulang tahun saya sudah dekat.',
          ),
          distractors: ['吗', '是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '的', '生日', '是', '几', '月', '几', '号', '？'],
            'When is your birthday?',
            'Ulang tahunmu tanggal berapa?',
          ),
          options: [
            say(['我', '要', '一', '个', '手表', '。'], 'I want a watch.', 'Saya mau jam tangan.'),
            say(
              ['我', '的', '生日', '是', '八', '月', '九', '号', '。'],
              'My birthday is on 9 August.',
              'Ulang tahun saya tanggal 9 Agustus.',
            ),
            say(['我', '很', '好', '。'], "I'm fine.", 'Saya baik.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '生日', options: ['shēngrì', 'shéngrì', 'shēngrí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['丽娜', '的', '生日', '要', '到', '了', '。'],
            "Rina's birthday is coming soon.",
            'Ulang tahun Rina sudah dekat.',
          ),
        },
        { kind: K.Write, word: '生日', char: '生' },
        { kind: K.Match, words: ['生日', '告诉', '手表'] },
      ],
    },
    {
      id: 'hsk2-u13-l2',
      title: { en: 'Happy birthday!', id: 'Selamat ulang tahun!' },
      teaches: ['快乐', '笑', '不好意思'],
      exercises: [
        {
          kind: K.NewWord,
          word: '快乐',
          example: say(['生日', '快乐', '！'], 'Happy birthday!', 'Selamat ulang tahun!'),
        },
        { kind: K.ChooseMeaning, word: '快乐', options: ['快乐', '漂亮', '便宜'] },
        {
          kind: K.NewWord,
          word: '笑',
          example: say(['大家', '都', '笑', '了', '。'], 'Everyone laughed.', 'Semua orang tertawa.'),
        },
        { kind: K.Listen, word: '笑', options: ['笑', '小', '叫'] },
        {
          kind: K.NewWord,
          word: '不好意思',
          example: say(['不好意思', '，', '我', '来', '晚', '了', '。'], "Sorry, I'm late.", 'Maaf, saya terlambat.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 136〕 请 / 叫 + someone + verb', id: '〔二级 136〕 请 / 叫 + seseorang + kata kerja' },
            pattern: 'A + 请 / 叫 + B + verb',
            rule: {
              en: 'The person after 请 or 叫 is the one who does the next action: 丽娜请大家来 "Rina invites everyone to come". 请 is polite (to invite, to ask kindly); 叫 is plain (to tell someone to do something).',
              id: 'Orang setelah 请 atau 叫 adalah yang melakukan tindakan berikutnya: 丽娜请大家来 "Rina mengundang semua orang datang". 请 sopan (mengundang, meminta dengan halus); 叫 biasa (menyuruh seseorang melakukan sesuatu).',
            },
            examples: [
              say(
                ['丽娜', '请', '大家', '来', '她', '家', '。'],
                'Rina invites everyone to her home.',
                'Rina mengundang semua orang ke rumahnya.',
              ),
              say(
                ['妈妈', '叫', '我', '回', '家', '吃', '饭', '。'],
                'Mum tells me to come home to eat.',
                'Ibu menyuruh saya pulang untuk makan.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '请', '我们', '去', '她', '家', '。'],
            'Rina invites us to her home.',
            'Rina mengundang kami ke rumahnya.',
          ),
          distractors: ['的', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['今天', '是', '我', '的', '生日', '！'], 'Today is my birthday!', 'Hari ini ulang tahun saya!'),
          options: [
            say(['生日', '快乐', '！'], 'Happy birthday!', 'Selamat ulang tahun!'),
            say(['不好意思', '。'], 'Sorry.', 'Maaf.'),
            say(['我', '是', '坐', '飞机', '来', '的', '。'], 'I came by plane.', 'Saya datang naik pesawat.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '怎么', '来', '晚', '了', '？'], 'Why are you late?', 'Kenapa kamu terlambat?'),
          options: [
            say(['生日', '快乐', '！'], 'Happy birthday!', 'Selamat ulang tahun!'),
            say(['我', '希望', '出国', '。'], 'I hope to go abroad.', 'Saya berharap ke luar negeri.'),
            say(['不好意思', '，', '我', '今天', '很', '忙', '。'], "Sorry, I've been busy today.", 'Maaf, hari ini saya sibuk.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '笑', options: ['xiāo', 'xiǎo', 'xiào'] },
        {
          kind: K.Speak,
          sentence: say(['不好意思', '，', '我', '来', '晚', '了', '。'], "Sorry, I'm late.", 'Maaf, saya terlambat.'),
        },
        { kind: K.Write, word: '笑', char: '笑' },
        { kind: K.Match, words: ['快乐', '笑', '不好意思', '生日', '手表'] },
      ],
    },
    {
      id: 'hsk2-u13-review',
      title: { en: 'Review: the party', id: 'Ulasan: pestanya' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '生日', options: ['生日', '手表', '快乐'] },
        { kind: K.Listen, word: '快乐', options: ['快乐', '开', '块'] },
        {
          kind: K.Build,
          sentence: say(
            ['李明', '告诉', '我', '，', '他', '是', '坐', '飞机', '来', '的', '。'],
            'Li Ming told me he came by plane.',
            'Li Ming memberi tahu saya bahwa ia datang naik pesawat.',
          ),
          distractors: ['吗', '了'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['这', '个', '手表', '是', '在', '哪儿', '买', '的', '？'],
            'Where was this watch bought?',
            'Jam tangan ini dibeli di mana?',
          ),
          options: [
            say(['是', '我', '的', '生日', '。'], "It's my birthday.", 'Ini ulang tahun saya.'),
            say(['不好意思', '。'], 'Sorry.', 'Maaf.'),
            say(['是', '在', '网上', '买', '的', '。'], 'It was bought online.', 'Dibeli di internet.'),
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '希望', '明年', '做', '什么', '？'],
            'What do you hope to do next year?',
            'Kamu berharap melakukan apa tahun depan?',
          ),
          options: [
            say(
              ['我', '希望', '明年', '出国', '学习', '。'],
              'I hope to study abroad next year.',
              'Saya berharap tahun depan belajar di luar negeri.',
            ),
            say(['大家', '都', '笑', '了', '。'], 'Everyone laughed.', 'Semua orang tertawa.'),
            say(['生日', '快乐', '！'], 'Happy birthday!', 'Selamat ulang tahun!'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '手表', options: ['shǒubiǎo', 'shōubiǎo', 'shǒubiāo'] },
        {
          kind: K.Speak,
          sentence: say(
            ['生日', '快乐', '！', '大家', '都', '很', '高兴', '。'],
            'Happy birthday! Everyone is very happy.',
            'Selamat ulang tahun! Semua orang sangat senang.',
          ),
        },
        { kind: K.Write, word: '手表', char: '表' },
        { kind: K.Match, words: ['生日', '快乐', '笑', '告诉', '不好意思'] },
      ],
    },
  ],
};
