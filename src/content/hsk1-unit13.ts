import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT13 teaches hobbies: singing, films, what you know how to do (会)
 * and what you are able to do (能), plus describing nouns and adding a
 * similar fact with 也. Story: at the Chinese corner, Rina, Li Ming and the
 * teacher talk about what they like. Only 2025 HSK 1 words and grammar
 * points 4, 39 and 60 are new; serial verbs (去电影院看电影) and 了 wait for
 * the units that teach them. All text is original.
 */
export const HSK1_UNIT13: Unit = {
  id: 'hsk1-u13',
  level: 1,
  title: { en: 'Hobbies', id: 'Hobi' },
  scene: {
    en: 'Talk about songs and films, and say what you can and can’t do',
    id: 'Membicarakan lagu dan film, serta menyebut hal yang bisa dan tidak bisa kamu lakukan',
  },
  goal: {
    en: "I can talk about songs and films and say what I can and can't do.",
    id: 'Saya bisa membicarakan lagu dan film, serta apa yang bisa dan tidak bisa saya lakukan.',
  },
  emblem: '唱歌',
  lessons: [
    {
      id: 'hsk1-u13-l1',
      title: { en: 'Songs', id: 'Lagu' },
      teaches: ['歌', '唱', '好听', '爱'],
      exercises: [
        { kind: K.NewWord, word: '歌', example: say(['中国', '歌'], 'Chinese songs', 'lagu Tiongkok') },
        {
          kind: K.NewWord,
          word: '唱',
          example: say(['李明', '喜欢', '唱', '歌', '。'], 'Li Ming likes singing.', 'Li Ming suka menyanyi.'),
        },
        {
          kind: K.NewWord,
          word: '好听',
          example: say(['中国', '歌', '很', '好听', '。'], 'Chinese songs sound nice.', 'Lagu Tiongkok enak didengar.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 39〕 Describing words go before the noun', id: '〔一级 39〕 Kata penjelas di depan kata benda' },
            pattern: 'describer + (的) + noun',
            rule: {
              en: 'In Chinese the describing part always comes before the noun, the opposite of Indonesian. A noun can sit right in front: 中国歌, 中国菜. A phrase such as 很好听 needs 的: 很好听的歌. Number + measure word also come first: 两个朋友.',
              id: 'Dalam bahasa Mandarin, bagian penjelas selalu di depan kata benda, kebalikan dari bahasa Indonesia. Kata benda bisa langsung di depan: 中国歌 (lagu Tiongkok), 中国菜. Frasa seperti 很好听 memakai 的: 很好听的歌. Angka + kata satuan juga di depan: 两个朋友.',
            },
            examples: [
              say(['我', '喜欢', '中国', '歌', '。'], 'I like Chinese songs.', 'Saya suka lagu Tiongkok.'),
              say(
                ['这', '是', '很', '好听', '的', '歌', '。'],
                'This is a really nice song.',
                'Ini lagu yang sangat enak didengar.',
              ),
              say(
                ['他', '有', '两', '个', '中国', '朋友', '。'],
                'He has two Chinese friends.',
                'Dia punya dua teman orang Tiongkok.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '是', '很', '好听', '的', '歌', '。'],
            'This is a really nice song.',
            'Ini lagu yang sangat enak didengar.',
          ),
          distractors: ['杯', '都'],
        },
        {
          kind: K.NewWord,
          word: '爱',
          example: say(['李明', '爱', '唱', '歌', '。'], 'Li Ming loves singing.', 'Li Ming sangat suka menyanyi.'),
        },
        { kind: K.Listen, word: '唱', options: ['唱', '茶', '想'] },
        { kind: K.ChooseMeaning, word: '好听', options: ['好听', '高兴', '喜欢'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '喜欢', '唱', '歌', '吗', '？'], 'Do you like singing?', 'Kamu suka menyanyi?'),
          options: [
            say(['喜欢', '，', '我', '很', '爱', '唱', '歌', '。'], 'Yes, I love singing.', 'Suka, saya sangat suka menyanyi.'),
            say(['我', '喜欢', '喝', '茶', '。'], 'I like drinking tea.', 'Saya suka minum teh.'),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '歌', options: ['gē', 'gé', 'gè'] },
        {
          kind: K.Speak,
          sentence: say(['中国', '歌', '很', '好听', '。'], 'Chinese songs sound nice.', 'Lagu Tiongkok enak didengar.'),
        },
        { kind: K.Write, word: '歌', char: '歌' },
        { kind: K.Match, words: ['唱', '歌', '好听', '爱', '喜欢'] },
      ],
    },
    {
      id: 'hsk1-u13-l2',
      title: { en: 'Films', id: 'Film' },
      teaches: ['看', '电影', '电影院', '好玩儿'],
      exercises: [
        { kind: K.NewWord, word: '看' },
        {
          kind: K.NewWord,
          word: '电影',
          example: say(['丽娜', '喜欢', '看', '电影', '。'], 'Rina likes watching films.', 'Rina suka menonton film.'),
        },
        {
          kind: K.NewWord,
          word: '电影院',
          example: say(['电影院', '在', '哪儿', '？'], 'Where is the cinema?', 'Bioskopnya di mana?'),
        },
        {
          kind: K.NewWord,
          word: '好玩儿',
          example: say(['这', '个', '电影', '很', '好玩儿', '。'], 'This film is a lot of fun.', 'Film ini seru sekali.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 60〕 ……，也……: adding a similar fact', id: '〔一级 60〕 ……，也……: menambah hal yang mirip' },
            pattern: 'A + verb …，B + 也 + verb …',
            rule: {
              en: '也 means "also". It always goes right before the verb or adjective, never at the start of the sentence. Use it to join two similar facts about two people, or two things about one person: 我爱唱歌，也爱看电影.',
              id: '也 berarti "juga". Selalu diletakkan tepat sebelum kata kerja atau kata sifat, tidak pernah di awal kalimat. Pakai untuk menggabungkan dua hal yang mirip tentang dua orang, atau dua hal tentang satu orang: 我爱唱歌，也爱看电影.',
            },
            examples: [
              say(
                ['丽娜', '喜欢', '看', '电影', '，', '李明', '也', '喜欢', '看', '电影', '。'],
                'Rina likes watching films, and Li Ming does too.',
                'Rina suka menonton film, Li Ming juga suka menonton film.',
              ),
              say(
                ['我', '爱', '唱', '歌', '，', '也', '爱', '看', '电影', '。'],
                'I love singing, and I love watching films too.',
                'Saya suka menyanyi, juga suka menonton film.',
              ),
              say(
                ['中国', '歌', '很', '好听', '，', '印度尼西亚', '歌', '也', '很', '好听', '。'],
                'Chinese songs sound nice, and so do Indonesian songs.',
                'Lagu Tiongkok enak didengar, lagu Indonesia juga enak didengar.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '喜欢', '看', '电影', '，', '我', '弟弟', '也', '喜欢', '。'],
            'I like watching films, and so does my younger brother.',
            'Saya suka menonton film, adik saya juga suka.',
          ),
          distractors: ['都', '吗'],
        },
        { kind: K.Listen, word: '电影', options: ['电影', '电影院', '好听'] },
        { kind: K.ChooseHanzi, word: '电影院', options: ['电影院', '饭店', '学校'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '想', '看', '电影', '吗', '？'], 'Do you want to watch a film?', 'Kamu mau menonton film?'),
          options: [
            say(
              ['想', '，', '我', '很', '喜欢', '看', '电影', '。'],
              'Yes, I really like watching films.',
              'Mau, saya sangat suka menonton film.',
            ),
            say(['电影院', '很', '大', '。'], 'The cinema is big.', 'Bioskopnya besar.'),
            say(['我', '不', '是', '老师', '。'], "I'm not a teacher.", 'Saya bukan guru.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['这', '个', '电影', '好玩儿', '吗', '？'], 'Is this film fun?', 'Film ini seru?'),
          options: [
            say(['我', '想', '去', '电影院', '。'], 'I want to go to the cinema.', 'Saya ingin pergi ke bioskop.'),
            say(['很', '好玩儿', '。'], "It's a lot of fun.", 'Seru sekali.'),
            say(['我', '有', '一', '个', '朋友', '。'], 'I have a friend.', 'Saya punya seorang teman.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '看', options: ['kān', 'kǎn', 'kàn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '喜欢', '看', '电影', '，', '你', '呢', '？'],
            'I like watching films. And you?',
            'Saya suka menonton film. Kamu?',
          ),
        },
        { kind: K.Write, word: '看', char: '看' },
        { kind: K.Match, words: ['看', '电影', '电影院', '好玩儿', '好听'] },
      ],
    },
    {
      id: 'hsk1-u13-l3',
      title: { en: 'What can you do?', id: 'Kamu bisa apa?' },
      teaches: ['会', '玩'],
      exercises: [
        {
          kind: K.NewWord,
          word: '会',
          example: say(
            ['李明', '会', '唱', '中国', '歌', '。'],
            'Li Ming can sing Chinese songs.',
            'Li Ming bisa menyanyi lagu Tiongkok.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔一级 4〕 会 + verb: a skill you have learned',
              id: '〔一级 4〕 会 + kata kerja: keterampilan yang dipelajari',
            },
            pattern: 'who + 会 / 不会 + verb',
            rule: {
              en: '会 before a verb means you can do it because you have learned how: 会唱歌, 会做中国菜. Say 不会 for "can\'t" and ask with 会…吗？ A short answer is just 会 or 不会.',
              id: '会 sebelum kata kerja berarti kamu bisa melakukannya karena sudah belajar caranya: 会唱歌, 会做中国菜. Katakan 不会 untuk "tidak bisa" dan bertanya dengan 会…吗？ Jawaban singkatnya cukup 会 atau 不会.',
            },
            examples: [
              say(['妈妈', '会', '做', '中国', '菜', '。'], 'Mum can cook Chinese food.', 'Ibu bisa memasak masakan Tiongkok.'),
              say(
                ['我', '不', '会', '唱', '中国', '歌', '。'],
                "I can't sing Chinese songs.",
                'Saya tidak bisa menyanyi lagu Tiongkok.',
              ),
              say(['你', '会', '唱', '歌', '吗', '？'], 'Can you sing?', 'Kamu bisa menyanyi?'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '会', '做', '中国', '菜', '。'],
            'I can cook Chinese food.',
            'Saya bisa memasak masakan Tiongkok.',
          ),
          distractors: ['是', '个'],
        },
        {
          kind: K.NewWord,
          word: '玩',
          example: say(['弟弟', '很', '喜欢', '玩', '。'], 'Her younger brother loves to play.', 'Adiknya sangat suka bermain.'),
        },
        { kind: K.Listen, word: '会', options: ['会', '岁', '水'] },
        { kind: K.ChooseMeaning, word: '玩', options: ['玩', '看', '唱'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '会', '唱', '中国', '歌', '吗', '？'],
            'Can you sing Chinese songs?',
            'Kamu bisa menyanyi lagu Tiongkok?',
          ),
          options: [
            say(['我', '是', '印度尼西亚', '人', '。'], 'I am Indonesian.', 'Saya orang Indonesia.'),
            say(['我', '喜欢', '玩', '。'], 'I like to play.', 'Saya suka bermain.'),
            say(
              ['不', '会', '，', '我', '会', '唱', '印度尼西亚', '歌', '。'],
              'No, but I can sing Indonesian songs.',
              'Tidak bisa, saya bisa menyanyi lagu Indonesia.',
            ),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '的', '朋友', '会', '唱', '歌', '，', '也', '会', '做', '菜', '。'],
            'My friend can sing, and can cook too.',
            'Teman saya bisa menyanyi, juga bisa memasak.',
          ),
          distractors: ['都', '吗'],
        },
        { kind: K.Tone, word: '会', options: ['huī', 'huí', 'huì'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '会', '唱', '歌', '，', '你', '会', '吗', '？'],
            'I can sing. Can you?',
            'Saya bisa menyanyi. Kamu bisa?',
          ),
        },
        { kind: K.Write, word: '会', char: '会' },
        { kind: K.Match, words: ['会', '玩', '唱', '看', '好玩儿'] },
      ],
    },
    {
      id: 'hsk1-u13-l4',
      title: { en: 'Can you make it?', id: 'Kamu bisa datang?' },
      teaches: ['能', '看见', '听见'],
      exercises: [
        {
          kind: K.NewWord,
          word: '能',
          example: say(['明天', '你', '能', '去', '吗', '？'], 'Can you go tomorrow?', 'Besok kamu bisa pergi?'),
        },
        {
          kind: K.NewWord,
          word: '看见',
          example: say(['我', '没有', '看见', '他', '。'], "I didn't see him.", 'Saya tidak melihat dia.'),
        },
        {
          kind: K.NewWord,
          word: '听见',
          example: say(['我', '没有', '听见', '。'], "I didn't hear it.", 'Saya tidak mendengarnya.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 4〕 能 + verb: able to, possible', id: '〔一级 4〕 能 + kata kerja: mampu, memungkinkan' },
            pattern: 'who + 能 / 不能 + verb',
            rule: {
              en: "能 means you are able to, or the situation lets you: 明天我能去. Compare: 会 is a skill you learned, 能 is whether you can right now. 我会唱歌 (I know how), but 今天我不能唱 (today I can't). 能 goes well with 看见 and 听见.",
              id: '能 berarti kamu mampu, atau keadaannya memungkinkan: 明天我能去. Bandingkan: 会 adalah keterampilan yang dipelajari, 能 soal bisa atau tidak saat ini. 我会唱歌 (saya tahu caranya), tetapi 今天我不能唱 (hari ini saya tidak bisa). 能 sering dipakai dengan 看见 dan 听见.',
            },
            examples: [
              say(
                ['明天', '我', '不', '能', '去', '，', '我', '要', '工作', '。'],
                "I can't go tomorrow. I have to work.",
                'Besok saya tidak bisa pergi, saya harus bekerja.',
              ),
              say(
                ['我', '会', '唱', '歌', '，', '今天', '不', '能', '唱', '。'],
                "I can sing, but I can't sing today.",
                'Saya bisa menyanyi, tetapi hari ini tidak bisa.',
              ),
              say(['你', '能', '看见', '李明', '吗', '？'], 'Can you see Li Ming?', 'Kamu bisa melihat Li Ming?'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '能', '看见', '电影院', '。'], 'I can see the cinema.', 'Saya bisa melihat bioskop.'),
          distractors: ['会', '个'],
        },
        { kind: K.Listen, word: '听见', options: ['听见', '看见', '电影'] },
        { kind: K.ChooseMeaning, word: '能', options: ['能', '会', '想'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '明天', '能', '去', '电影院', '吗', '？'],
            'Can you go to the cinema tomorrow?',
            'Besok kamu bisa pergi ke bioskop?',
          ),
          options: [
            say(['我', '不', '会', '。'], "I don't know how.", 'Saya tidak tahu caranya.'),
            say(['能', '，', '明天', '我', '能', '去', '。'], 'Yes, I can go tomorrow.', 'Bisa, besok saya bisa pergi.'),
            say(['电影', '很', '好玩儿', '。'], 'The film is fun.', 'Filmnya seru.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '能', '听见', '吗', '？'], 'Can you hear me?', 'Kamu bisa dengar?'),
          options: [
            say(['能', '听见', '。'], 'Yes, I can hear you.', 'Bisa dengar.'),
            say(['我', '会', '唱', '歌', '。'], 'I can sing.', 'Saya bisa menyanyi.'),
            say(['我', '没有', '看见', '。'], "I didn't see it.", 'Saya tidak melihatnya.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '能', options: ['nēng', 'néng', 'nèng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['明天', '我', '不', '能', '去', '，', '我', '要', '工作', '。'],
            "I can't go tomorrow. I have to work.",
            'Besok saya tidak bisa pergi, saya harus bekerja.',
          ),
        },
        { kind: K.Write, word: '能', char: '能' },
        { kind: K.Match, words: ['能', '看见', '听见', '会', '看'] },
      ],
    },
    {
      id: 'hsk1-u13-review',
      title: { en: 'Hobbies review', id: 'Ulasan hobi' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '好玩儿', options: ['好玩儿', '好听', '电影'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '爱', '看', '中国', '电影', '。'],
            'I love watching Chinese films.',
            'Saya sangat suka menonton film Tiongkok.',
          ),
          distractors: ['杯', '个'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '会', '做', '中国', '菜', '吗', '？'],
            'Can you cook Chinese food?',
            'Kamu bisa memasak masakan Tiongkok?',
          ),
          options: [
            say(
              ['不', '会', '，', '我', '会', '做', '印度尼西亚', '菜', '。'],
              'No, but I can cook Indonesian food.',
              'Tidak bisa, saya bisa memasak masakan Indonesia.',
            ),
            say(['我', '能', '看见', '。'], 'I can see it.', 'Saya bisa melihatnya.'),
            say(['中国', '菜', '很', '好听', '。'], 'Chinese food sounds nice.', 'Masakan Tiongkok enak didengar.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseMeaning, word: '爱', options: ['爱', '喜欢', '想'] },
        {
          kind: K.Build,
          sentence: say(
            ['李明', '会', '唱', '歌', '，', '丽娜', '也', '会', '。'],
            'Li Ming can sing, and so can Rina.',
            'Li Ming bisa menyanyi, Rina juga bisa.',
          ),
          distractors: ['都', '吗'],
        },
        { kind: K.Tone, word: '唱', options: ['chāng', 'cháng', 'chàng'] },
        { kind: K.ChooseHanzi, word: '看见', options: ['看见', '听见', '再见'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['这', '个', '中国', '歌', '好听', '吗', '？'],
            'Does this Chinese song sound nice?',
            'Lagu Tiongkok ini enak didengar?',
          ),
          options: [
            say(['我', '不', '能', '去', '。'], "I can't go.", 'Saya tidak bisa pergi.'),
            say(['我', '没有', '看见', '。'], "I didn't see it.", 'Saya tidak melihatnya.'),
            say(
              ['很', '好听', '，', '我', '也', '很', '喜欢', '。'],
              'It sounds great. I like it too.',
              'Enak sekali, saya juga suka.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Listen, word: '能', options: ['能', '你', '您'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '爱', '唱', '歌', '，', '也', '爱', '看', '电影', '。'],
            'I love singing, and I love watching films too.',
            'Saya suka menyanyi, juga suka menonton film.',
          ),
        },
        { kind: K.Write, word: '爱', char: '爱' },
        { kind: K.Match, words: ['爱', '歌', '电影院', '听见', '能'] },
      ],
    },
  ],
};
