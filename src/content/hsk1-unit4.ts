import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT4 teaches family members, where people live and what they do.
 * Story: Rina shows Li Ming a photo of her family in Jakarta. All text is
 * original.
 */
export const HSK1_UNIT4: Unit = {
  id: 'hsk1-u4',
  level: 1,
  title: { en: 'Family & home', id: 'Keluarga & rumah' },
  scene: {
    en: 'Introduce your family, say where you live and what people do',
    id: 'Memperkenalkan keluarga, menyebut tempat tinggal dan pekerjaan',
  },
  goal: {
    en: 'I can introduce my family, say where I live and say what people do.',
    id: 'Saya bisa memperkenalkan keluarga, menyebutkan tempat tinggal saya, dan pekerjaan orang.',
  },
  emblem: '我家',
  lessons: [
    {
      id: 'hsk1-u4-l1',
      title: { en: 'My family', id: 'Keluargaku' },
      teaches: ['家', '爸爸', '妈妈', '和', '口'],
      exercises: [
        { kind: K.NewWord, word: '爸爸' },
        { kind: K.NewWord, word: '妈妈' },
        { kind: K.Listen, word: '妈妈', options: ['爸爸', '妈妈', '哥哥'] },
        {
          kind: K.NewWord,
          word: '和',
          example: say(['爸爸', '和', '妈妈'], 'dad and mum', 'ayah dan ibu'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 23〕 和 joins people and things', id: '〔一级 23〕 和 menghubungkan orang dan benda' },
            pattern: 'A + 和 + B',
            rule: {
              en: '和 means "and" between two nouns or names. It does not join two sentences: for that, just use a comma.',
              id: '和 berarti "dan" di antara dua kata benda atau nama. 和 tidak dipakai untuk menggabungkan dua kalimat: cukup pakai koma.',
            },
            examples: [
              say(['爸爸', '和', '妈妈'], 'dad and mum', 'ayah dan ibu'),
              say(['我', '和', '李明', '是', '学生', '。'], 'Li Ming and I are students.', 'Saya dan Li Ming pelajar.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '爸爸', '和', '妈妈'], 'my dad and mum', 'ayah dan ibu saya'),
          distractors: ['的', '有'],
        },
        { kind: K.NewWord, word: '家', example: say(['我', '家'], 'my family; my home', 'keluarga saya; rumah saya') },
        {
          kind: K.NewWord,
          word: '口',
          example: say(
            ['我', '家', '有', '五', '口', '人', '。'],
            'There are five people in my family.',
            'Keluarga saya ada lima orang.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 12〕 Counting your family with 口', id: '〔一级 12〕 Menghitung anggota keluarga dengan 口' },
            pattern: '我家有 + number + 口人',
            rule: {
              en: 'To say how many people are in your family, use the measure word 口 ("mouth"), not 个. To ask, use 几: 你家有几口人？',
              id: 'Untuk menyebut jumlah anggota keluarga, pakai kata satuan 口 ("mulut"), bukan 个. Untuk bertanya, pakai 几: 你家有几口人？',
            },
            examples: [
              say(
                ['我', '家', '有', '五', '口', '人', '。'],
                'There are five people in my family.',
                'Keluarga saya ada lima orang.',
              ),
              say(
                ['你', '家', '有', '几', '口', '人', '？'],
                'How many people are in your family?',
                'Keluargamu ada berapa orang?',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['你', '家', '有', '几', '口', '人', '？'],
            'How many people are in your family?',
            'Keluargamu ada berapa orang?',
          ),
          distractors: ['个', '岁'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '家', '有', '几', '口', '人', '？'],
            'How many people are in your family?',
            'Keluargamu ada berapa orang?',
          ),
          options: [
            say(['我', '今年', '五', '岁', '。'], 'I am five this year.', 'Tahun ini saya berumur lima tahun.'),
            say(
              ['我', '家', '有', '五', '口', '人', '。'],
              'There are five people in my family.',
              'Keluarga saya ada lima orang.',
            ),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '妈妈', options: ['māma', 'mǎma', 'màma'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '家', '有', '四', '口', '人', '。'],
            'There are four people in my family.',
            'Keluarga saya ada empat orang.',
          ),
        },
        { kind: K.Write, word: '口', char: '口' },
        { kind: K.Match, words: ['家', '爸爸', '妈妈', '和', '口'] },
      ],
    },
    {
      id: 'hsk1-u4-l2',
      title: { en: 'Big and small', id: 'Besar dan kecil' },
      teaches: ['姐姐', '弟弟', '都', '大', '小'],
      exercises: [
        { kind: K.NewWord, word: '姐姐' },
        { kind: K.NewWord, word: '弟弟' },
        { kind: K.Listen, word: '弟弟', options: ['弟弟', '妹妹', '姐姐'] },
        { kind: K.ChooseMeaning, word: '姐姐', options: ['哥哥', '姐姐', '妹妹'] },
        {
          kind: K.NewWord,
          word: '大',
          example: say(['我', '家', '很', '大', '。'], 'My home is very big.', 'Rumah saya sangat besar.'),
        },
        {
          kind: K.NewWord,
          word: '小',
          example: say(['我', '弟弟', '很', '小', '。'], 'My younger brother is very young.', 'Adik laki-laki saya masih kecil.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 15、43〕 Adjectives need 很, not 是', id: '〔一级 15、43〕 Kata sifat memakai 很, bukan 是' },
            pattern: 'A + 很 + adjective',
            rule: {
              en: 'Describe something with 很 before the adjective, never 是: 我家很大, not 我家是大. Here 很 is light and often just means "is".',
              id: 'Untuk menjelaskan sesuatu, pakai 很 sebelum kata sifat, bukan 是: 我家很大, bukan 我家是大. Di sini 很 terdengar ringan dan sering hanya berarti "adalah".',
            },
            examples: [
              say(['我', '家', '很', '小', '。'], 'My home is small.', 'Rumah saya kecil.'),
              say(['我', '姐姐', '很', '高兴', '。'], 'My older sister is happy.', 'Kakak perempuan saya senang.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '家', '很', '大', '。'], 'My home is big.', 'Rumah saya besar.'),
          distractors: ['是', '小'],
        },
        {
          kind: K.NewWord,
          word: '都',
          example: say(
            ['他', '和', '她', '都', '是', '学生', '。'],
            'He and she are both students.',
            'Dia dan dia sama-sama pelajar.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 16〕 都 goes before the verb', id: '〔一级 16〕 都 diletakkan sebelum kata kerja' },
            pattern: 'A 和 B + 都 + verb',
            rule: {
              en: 'Name the people first, then put 都 ("all, both") right before the verb or adjective. It never goes at the start of the sentence.',
              id: 'Sebutkan orangnya dulu, lalu letakkan 都 ("semua, keduanya") tepat sebelum kata kerja atau kata sifat. 都 tidak pernah di awal kalimat.',
            },
            examples: [
              say(['爸爸', '和', '妈妈', '都', '很', '好', '。'], 'Dad and mum are both well.', 'Ayah dan ibu sama-sama baik.'),
              say(
                ['我', '姐姐', '和', '弟弟', '都', '很', '高兴', '。'],
                'My older sister and younger brother are both happy.',
                'Kakak perempuan dan adik laki-laki saya sama-sama senang.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['姐姐', '和', '弟弟', '都', '是', '学生', '。'],
            'My older sister and younger brother are both students.',
            'Kakak perempuan dan adik laki-laki saya sama-sama pelajar.',
          ),
          distractors: ['也', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '有', '姐姐', '吗', '？'], 'Do you have an older sister?', 'Apakah kamu punya kakak perempuan?'),
          options: [
            say(
              ['我', '有', '一', '个', '姐姐', '和', '一', '个', '弟弟', '。'],
              'I have an older sister and a younger brother.',
              'Saya punya satu kakak perempuan dan satu adik laki-laki.',
            ),
            say(['我', '家', '很', '大', '。'], 'My home is big.', 'Rumah saya besar.'),
            say(['我', '今年', '二', '十', '岁', '。'], 'I am 20 this year.', 'Tahun ini saya berumur 20 tahun.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '小', options: ['xiāo', 'xiáo', 'xiǎo'] },
        {
          kind: K.Speak,
          sentence: say(
            ['爸爸', '和', '妈妈', '都', '很', '好', '。'],
            'Dad and mum are both well.',
            'Ayah dan ibu sama-sama baik.',
          ),
        },
        { kind: K.Write, word: '小', char: '小' },
        { kind: K.Match, words: ['姐姐', '弟弟', '都', '大', '小'] },
      ],
    },
    {
      id: 'hsk1-u4-l3',
      title: { en: 'Where do you live?', id: 'Kamu tinggal di mana?' },
      teaches: ['雅加达', '住', '在', '哪儿', '这', '那'],
      exercises: [
        { kind: K.NewWord, word: '雅加达' },
        { kind: K.NewWord, word: '住' },
        {
          kind: K.NewWord,
          word: '在',
          example: say(['我', '住', '在', '雅加达', '。'], 'I live in Jakarta.', 'Saya tinggal di Jakarta.'),
        },
        {
          kind: K.NewWord,
          word: '哪儿',
          example: say(['你', '住', '在', '哪儿', '？'], 'Where do you live?', 'Kamu tinggal di mana?'),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔一级 8、48〕 Questions keep statement order',
              id: '〔一级 8、48〕 Kalimat tanya tetap memakai urutan kalimat biasa',
            },
            pattern: '你住在哪儿？ → 我住在雅加达。',
            rule: {
              en: 'Chinese does not move question words to the front. Put 哪儿 exactly where the answer will go, and keep the rest of the sentence the same.',
              id: 'Bahasa Mandarin tidak memindahkan kata tanya ke depan. Letakkan 哪儿 tepat di posisi jawabannya, dan bagian kalimat lainnya tetap sama.',
            },
            examples: [
              say(['你', '住', '在', '哪儿', '？'], 'Where do you live?', 'Kamu tinggal di mana?'),
              say(['我', '住', '在', '雅加达', '。'], 'I live in Jakarta.', 'Saya tinggal di Jakarta.'),
              say(['你', '家', '在', '哪儿', '？'], 'Where is your home?', 'Rumahmu di mana?'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['你', '住', '在', '哪儿', '？'], 'Where do you live?', 'Kamu tinggal di mana?'),
          distractors: ['什么', '是'],
        },
        { kind: K.Listen, word: '住', options: ['住', '去', '在'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '家', '在', '哪儿', '？'], 'Where is your home?', 'Rumahmu di mana?'),
          options: [
            say(
              ['我', '家', '有', '三', '口', '人', '。'],
              'There are three people in my family.',
              'Keluarga saya ada tiga orang.',
            ),
            say(['我', '家', '在', '雅加达', '。'], 'My home is in Jakarta.', 'Rumah saya di Jakarta.'),
            say(['我', '家', '很', '小', '。'], 'My home is small.', 'Rumah saya kecil.'),
          ],
          answer: 1,
        },
        { kind: K.NewWord, word: '这', example: say(['这', '是', '我', '家', '。'], 'This is my home.', 'Ini rumah saya.') },
        {
          kind: K.NewWord,
          word: '那',
          example: say(['那', '是', '我', '的', '学校', '。'], 'That is my school.', 'Itu sekolah saya.'),
        },
        { kind: K.ChooseMeaning, word: '那', options: ['这', '那', '哪儿'] },
        {
          kind: K.Build,
          sentence: say(['这', '是', '我', '妈妈', '。'], 'This is my mum.', 'Ini ibu saya.'),
          distractors: ['那', '很'],
        },
        { kind: K.Tone, word: '那', options: ['nā', 'ná', 'nà'] },
        { kind: K.Speak, sentence: say(['我', '住', '在', '雅加达', '。'], 'I live in Jakarta.', 'Saya tinggal di Jakarta.') },
        { kind: K.Write, word: '在', char: '在' },
        { kind: K.Match, words: ['住', '在', '哪儿', '这', '那'] },
      ],
    },
    {
      id: 'hsk1-u4-l4',
      title: { en: 'Jobs & friends', id: 'Pekerjaan & teman' },
      teaches: ['工作', '做', '医生', '朋友'],
      exercises: [
        {
          kind: K.NewWord,
          word: '医生',
          example: say(['我', '妈妈', '是', '医生', '。'], 'My mum is a doctor.', 'Ibu saya dokter.'),
        },
        { kind: K.NewWord, word: '工作' },
        {
          kind: K.NewWord,
          word: '做',
          example: say(['你', '做', '什么', '工作', '？'], 'What do you do for work?', 'Apa pekerjaanmu?'),
        },
        {
          kind: K.Build,
          sentence: say(['你', '做', '什么', '工作', '？'], 'What do you do for work?', 'Apa pekerjaanmu?'),
          distractors: ['哪儿', '是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '爸爸', '做', '什么', '工作', '？'], 'What does your dad do?', 'Apa pekerjaan ayahmu?'),
          options: [
            say(['他', '是', '医生', '。'], 'He is a doctor.', 'Dia dokter.'),
            say(['他', '住', '在', '雅加达', '。'], 'He lives in Jakarta.', 'Dia tinggal di Jakarta.'),
            say(['他', '今年', '五', '十', '岁', '。'], 'He is 50 this year.', 'Tahun ini dia berumur 50 tahun.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '医生', options: ['学生', '医生', '老师'] },
        {
          kind: K.NewWord,
          word: '朋友',
          example: say(['他', '是', '我', '的', '朋友', '。'], 'He is my friend.', 'Dia teman saya.'),
        },
        { kind: K.Listen, word: '朋友', options: ['朋友', '名字', '工作'] },
        {
          kind: K.Build,
          sentence: say(['我', '的', '朋友', '也', '是', '医生', '。'], 'My friend is a doctor too.', 'Teman saya juga dokter.'),
          distractors: ['都', '做'],
        },
        { kind: K.Tone, word: '做', options: ['zuō', 'zuó', 'zuò'] },
        { kind: K.Speak, sentence: say(['我', '妈妈', '是', '医生', '。'], 'My mum is a doctor.', 'Ibu saya dokter.') },
        { kind: K.Write, word: '工作', char: '工' },
        { kind: K.Match, words: ['工作', '做', '医生', '朋友', '家'] },
      ],
    },
    {
      id: 'hsk1-u4-review',
      title: { en: 'Family review', id: 'Ulasan keluarga' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '姐姐', options: ['姐姐', '弟弟', '哥哥'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '家', '有', '三', '口', '人', '。'],
            'There are three people in my family.',
            'Keluarga saya ada tiga orang.',
          ),
          distractors: ['个', '是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['那', '是', '你', '弟弟', '吗', '？'], 'Is that your younger brother?', 'Itu adik laki-lakimu?'),
          options: [
            say(
              ['是', '，', '他', '今年', '八', '岁', '。'],
              'Yes, he is eight this year.',
              'Ya, tahun ini dia berumur delapan tahun.',
            ),
            say(['我', '住', '在', '雅加达', '。'], 'I live in Jakarta.', 'Saya tinggal di Jakarta.'),
            say(['我', '妈妈', '是', '医生', '。'], 'My mum is a doctor.', 'Ibu saya dokter.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseMeaning, word: '都', options: ['都', '也', '和'] },
        {
          kind: K.Build,
          sentence: say(
            ['爸爸', '和', '妈妈', '都', '在', '雅加达', '工作', '。'],
            'Dad and mum both work in Jakarta.',
            'Ayah dan ibu sama-sama bekerja di Jakarta.',
          ),
          distractors: ['住', '也'],
        },
        { kind: K.Tone, word: '住', options: ['zhū', 'zhǔ', 'zhù'] },
        { kind: K.ChooseHanzi, word: '哪儿', options: ['那', '哪儿', '这'] },
        {
          kind: K.Build,
          sentence: say(['这', '是', '我', '的', '朋友', '李明', '。'], 'This is my friend Li Ming.', 'Ini teman saya, Li Ming.'),
          distractors: ['那', '很'],
        },
        { kind: K.Listen, word: '工作', options: ['工作', '朋友', '医生'] },
        {
          kind: K.Speak,
          sentence: say(['这', '是', '我', '爸爸', '和', '妈妈', '。'], 'This is my dad and mum.', 'Ini ayah dan ibu saya.'),
        },
        { kind: K.Write, word: '妈妈', char: '妈' },
        { kind: K.Match, words: ['爸爸', '姐姐', '住', '这', '医生'] },
      ],
    },
  ],
};
