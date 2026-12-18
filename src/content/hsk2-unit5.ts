import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK2_UNIT5 teaches sports and hobbies: ball games, running, swimming and
 * dancing, how often and how well people do them, and comparing with 比.
 * Story: sports at school — Li Ming plays football, Rina runs, her older
 * sister dances and everyone goes swimming. Uses only 2025 HSK level 1 words
 * plus this unit's level 2 words, and grammar points 75, 86, 87, 95, 100,
 * 122, 131, 133 and 134. All text is original.
 */
export const HSK2_UNIT5: Unit = {
  id: 'hsk2-u5',
  level: 2,
  title: { en: 'Sports & hobbies', id: 'Olahraga & hobi' },
  scene: {
    en: 'Talk about sports, how often you do them and who is faster',
    id: 'Berbicara tentang olahraga, seberapa sering, dan siapa yang lebih cepat',
  },
  goal: {
    en: 'I can talk about sports, say how often I do them and compare who is faster.',
    id: 'Saya bisa membicarakan olahraga, seberapa sering saya melakukannya, dan membandingkan siapa yang lebih cepat.',
  },
  emblem: '运动',
  lessons: [
    {
      id: 'hsk2-u5-l1',
      title: { en: 'My hobby', id: 'Hobiku' },
      teaches: ['爱好', '运动', '打', '球', '篮球'],
      exercises: [
        {
          kind: K.NewWord,
          word: '爱好',
          example: say(['你', '的', '爱好', '是', '什么', '？'], 'What is your hobby?', 'Apa hobimu?'),
        },
        {
          kind: K.NewWord,
          word: '运动',
          example: say(['李明', '很', '喜欢', '运动', '。'], 'Li Ming really likes sport.', 'Li Ming sangat suka olahraga.'),
        },
        { kind: K.ChooseMeaning, word: '爱好', options: ['爱好', '运动', '喜欢'] },
        {
          kind: K.NewWord,
          word: '球',
          example: say(['这', '是', '李明', '的', '球', '。'], 'This is Li Ming’s ball.', 'Ini bola Li Ming.'),
        },
        {
          kind: K.NewWord,
          word: '打',
          example: say(['我们', '去', '打', '球', '吧', '！'], 'Let’s go and play ball!', 'Ayo kita main bola!'),
        },
        {
          kind: K.NewWord,
          word: '篮球',
          example: say(
            ['弟弟', '喜欢', '打', '篮球', '。'],
            'My younger brother likes playing basketball.',
            'Adik laki-laki suka main basket.',
          ),
        },
        { kind: K.Listen, word: '篮球', options: ['篮球', '爱好', '运动'] },
        {
          kind: K.Build,
          sentence: say(['我', '的', '爱好', '是', '打', '篮球', '。'], 'My hobby is playing basketball.', 'Hobiku main basket.'),
          distractors: ['很', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '的', '爱好', '是', '什么', '？'], 'What is your hobby?', 'Apa hobimu?'),
          options: [
            say(['我', '的', '爱好', '是', '打', '篮球', '。'], 'My hobby is playing basketball.', 'Hobiku main basket.'),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
            say(['篮球', '很', '大', '。'], 'The basketball is big.', 'Bola basketnya besar.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '球', options: ['qiū', 'qiú', 'qiǔ'] },
        { kind: K.ChooseHanzi, word: '运动', options: ['运动', '爱好', '篮球'] },
        { kind: K.Speak, sentence: say(['我', '的', '爱好', '是', '运动', '。'], 'My hobby is sport.', 'Hobiku olahraga.') },
        { kind: K.Write, word: '爱好', char: '爱' },
        { kind: K.Match, words: ['爱好', '运动', '打', '球', '篮球'] },
      ],
    },
    {
      id: 'hsk2-u5-l2',
      title: { en: 'Football and running', id: 'Sepak bola dan lari' },
      teaches: ['足球', '踢', '跑', '跑步', '经常', '有时'],
      exercises: [
        {
          kind: K.NewWord,
          word: '足球',
          example: say(['这', '是', '一', '个', '足球', '。'], 'This is a football.', 'Ini sebuah bola sepak.'),
        },
        {
          kind: K.NewWord,
          word: '踢',
          example: say(['李明', '踢', '足球', '。'], 'Li Ming plays football.', 'Li Ming bermain sepak bola.'),
        },
        { kind: K.ChooseHanzi, word: '踢', options: ['踢', '打', '跑'] },
        {
          kind: K.NewWord,
          word: '跑',
          example: say(
            ['你', '看', '，', '弟弟', '在', '跑', '！'],
            'Look, my younger brother is running!',
            'Lihat, adik sedang berlari!',
          ),
        },
        {
          kind: K.NewWord,
          word: '跑步',
          example: say(['丽娜', '早上', '跑步', '。'], 'Rina goes running in the morning.', 'Rina lari pagi.'),
        },
        { kind: K.Listen, word: '跑步', options: ['跑步', '足球', '篮球'] },
        {
          kind: K.NewWord,
          word: '经常',
          example: say(
            ['李明', '经常', '踢', '足球', '。'],
            'Li Ming often plays football.',
            'Li Ming sering bermain sepak bola.',
          ),
        },
        {
          kind: K.NewWord,
          word: '有时',
          example: say(['我', '有时', '去', '跑步', '。'], 'I sometimes go running.', 'Saya kadang-kadang pergi lari.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 86、87〕How often: 经常 and 有时', id: '〔二级 86、87〕Seberapa sering: 经常 dan 有时' },
            pattern: 'person + 经常 / 有时 + verb',
            rule: {
              en: '经常 (often) and 有时 (sometimes) go after the person and before the verb, never at the end of the sentence.',
              id: '经常 (sering) dan 有时 (kadang-kadang) diletakkan setelah orangnya dan sebelum kata kerja, tidak pernah di akhir kalimat.',
            },
            examples: [
              say(['丽娜', '经常', '跑步', '。'], 'Rina often goes running.', 'Rina sering lari.'),
              say(
                ['李明', '有时', '打', '篮球', '。'],
                'Li Ming sometimes plays basketball.',
                'Li Ming kadang-kadang main basket.',
              ),
              say(['爸爸', '不', '经常', '运动', '。'], 'Dad does not exercise often.', 'Ayah tidak sering berolahraga.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['李明', '经常', '踢', '足球', '。'],
            'Li Ming often plays football.',
            'Li Ming sering bermain sepak bola.',
          ),
          distractors: ['打', '有时'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '经常', '运动', '吗', '？'], 'Do you exercise often?', 'Kamu sering berolahraga?'),
          options: [
            say(['我', '有时', '跑步', '。'], 'I go running sometimes.', 'Saya kadang-kadang lari.'),
            say(['我', '是', '中国', '人', '。'], 'I am Chinese.', 'Saya orang Tiongkok.'),
            say(['足球', '很', '好', '。'], 'Football is good.', 'Sepak bola itu bagus.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '踢', options: ['tī', 'tí', 'tǐ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['李明', '经常', '踢', '足球', '。'],
            'Li Ming often plays football.',
            'Li Ming sering bermain sepak bola.',
          ),
        },
        { kind: K.Write, word: '有时', char: '时' },
        { kind: K.Match, words: ['足球', '踢', '跑步', '经常', '有时'] },
      ],
    },
    {
      id: 'hsk2-u5-l3',
      title: { en: 'How well do you swim?', id: 'Seberapa baik kamu berenang?' },
      teaches: ['游泳', '跳舞', '快', '慢', '得', '游'],
      exercises: [
        {
          kind: K.NewWord,
          word: '游泳',
          example: say(['我们', '去', '游泳', '吧', '！'], 'Let’s go swimming!', 'Ayo kita berenang!'),
        },
        {
          kind: K.NewWord,
          word: '跳舞',
          example: say(['姐姐', '喜欢', '跳舞', '。'], 'My older sister likes dancing.', 'Kakak perempuan suka menari.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 75〕跑步 and 游泳 split in two', id: '〔二级 75〕跑步 dan 游泳 bisa dipisah' },
            pattern: '跑步 → 跑跑步 · 游泳 → 游游泳',
            rule: {
              en: '跑步 and 游泳 are verb + object words. To say "do a bit of it", repeat only the first part: 跑跑步 (go for a little run), 游游泳 (have a swim).',
              id: '跑步 dan 游泳 adalah kata kerja + objek. Untuk mengatakan "sedikit melakukannya", ulangi bagian pertama saja: 跑跑步 (lari sebentar), 游游泳 (berenang sebentar).',
            },
            examples: [
              say(
                ['晚上', '我们', '去', '游', '游泳', '吧', '。'],
                'Let’s go for a swim this evening.',
                'Malam ini ayo kita berenang sebentar.',
              ),
              say(
                ['有', '时间', '去', '跑', '跑步', '吧', '。'],
                'When you have time, go for a little run.',
                'Kalau ada waktu, larilah sebentar.',
              ),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '跳舞', options: ['跳舞', '游泳', '跑步'] },
        { kind: K.NewWord, word: '快', example: say(['火车', '很', '快', '。'], 'The train is fast.', 'Keretanya cepat.') },
        {
          kind: K.NewWord,
          word: '慢',
          example: say(['爸爸', '开车', '很', '慢', '。'], 'Dad drives slowly.', 'Ayah menyetir pelan.'),
        },
        { kind: K.Listen, word: '慢', options: ['慢', '快', '跑'] },
        {
          kind: K.NewWord,
          word: '得',
          example: say(['李明', '跑', '得', '很', '快', '。'], 'Li Ming runs fast.', 'Li Ming berlari cepat.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔二级 100、122〕How well: verb + 得 + adjective',
              id: '〔二级 100、122〕Seberapa baik: kata kerja + 得 + kata sifat',
            },
            pattern: 'verb + 得 + 很 + adjective',
            rule: {
              en: 'To say how well or how fast someone does something, put 得 after the verb, then the description. If the verb has an object (游泳, 跑步), say the verb again: 游泳游得很好.',
              id: 'Untuk mengatakan seberapa baik atau cepat seseorang melakukan sesuatu, letakkan 得 setelah kata kerja, lalu keterangannya. Jika kata kerja punya objek (游泳, 跑步), ulangi kata kerjanya: 游泳游得很好.',
            },
            examples: [
              say(['李明', '跑', '得', '很', '快', '。'], 'Li Ming runs fast.', 'Li Ming berlari cepat.'),
              say(
                ['姐姐', '游泳', '游', '得', '很', '好', '。'],
                'My older sister swims well.',
                'Kakak perempuan berenang dengan baik.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '游',
          example: say(['丽娜', '游', '得', '很', '慢', '。'], 'Rina swims slowly.', 'Rina berenang pelan.'),
        },
        {
          kind: K.Build,
          sentence: say(
            ['姐姐', '游泳', '游', '得', '很', '好', '。'],
            'My older sister swims well.',
            'Kakak perempuan berenang dengan baik.',
          ),
          distractors: ['的', '快'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '游泳', '游', '得', '怎么样', '？'], 'How well do you swim?', 'Bagaimana renangmu?'),
          options: [
            say(['我', '游', '得', '很', '慢', '。'], 'I swim slowly.', 'Saya berenang pelan.'),
            say(['我', '喜欢', '游泳', '。'], 'I like swimming.', 'Saya suka berenang.'),
            say(['我', '去', '游泳', '。'], 'I am going swimming.', 'Saya pergi berenang.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '快', options: ['kuāi', 'kuǎi', 'kuài'] },
        { kind: K.Speak, sentence: say(['李明', '跑', '得', '很', '快', '。'], 'Li Ming runs fast.', 'Li Ming berlari cepat.') },
        { kind: K.Write, word: '打', char: '打' },
        { kind: K.Match, words: ['游泳', '跳舞', '得', '快', '慢'] },
      ],
    },
    {
      id: 'hsk2-u5-l4',
      title: { en: 'Who is faster?', id: 'Siapa yang lebih cepat?' },
      teaches: ['比', '地'],
      exercises: [
        {
          kind: K.NewWord,
          word: '比',
          example: say(['李明', '比', '我', '快', '。'], 'Li Ming is faster than me.', 'Li Ming lebih cepat daripada saya.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 95、131〕A 比 B + adjective', id: '〔二级 95、131〕A 比 B + kata sifat' },
            pattern: 'A + 比 + B + adjective',
            rule: {
              en: '比 compares two things: A is more … than B. Do not put 很 before the adjective: say 李明比丽娜快, not 李明比丽娜很快.',
              id: '比 membandingkan dua hal: A lebih … daripada B. Jangan letakkan 很 sebelum kata sifat: katakan 李明比丽娜快, bukan 李明比丽娜很快.',
            },
            examples: [
              say(['李明', '比', '丽娜', '快', '。'], 'Li Ming is faster than Rina.', 'Li Ming lebih cepat daripada Rina.'),
              say(
                ['足球', '比', '篮球', '小', '。'],
                'A football is smaller than a basketball.',
                'Bola sepak lebih kecil daripada bola basket.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['姐姐', '比', '丽娜', '大', '。'],
            'Rina’s older sister is older than her.',
            'Kakak perempuan lebih tua daripada Rina.',
          ),
          distractors: ['很', '没有'],
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 134〕Comparing how well', id: '〔二级 134〕Membandingkan seberapa baik' },
            pattern: 'A + 比 + B + verb + 得 + adj · A + verb + 得 + 比 + B + adj',
            rule: {
              en: 'Combine 比 with 得 to compare how people do something. 比 B can go before the verb or after 得; both mean the same.',
              id: 'Gabungkan 比 dengan 得 untuk membandingkan cara orang melakukan sesuatu. 比 B bisa diletakkan sebelum kata kerja atau setelah 得; artinya sama.',
            },
            examples: [
              say(
                ['李明', '比', '我', '跑', '得', '快', '。'],
                'Li Ming runs faster than me.',
                'Li Ming berlari lebih cepat daripada saya.',
              ),
              say(
                ['李明', '跑', '得', '比', '我', '快', '。'],
                'Li Ming runs faster than me.',
                'Li Ming berlari lebih cepat daripada saya.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 133〕A 没有 B + adjective', id: '〔二级 133〕A 没有 B + kata sifat' },
            pattern: 'A + 没有 + B + adjective',
            rule: {
              en: 'To say A is not as … as B, use 没有 in place of 比. 我没有李明快 means "I am not as fast as Li Ming".',
              id: 'Untuk mengatakan A tidak se… B, pakai 没有 sebagai ganti 比. 我没有李明快 berarti "saya tidak secepat Li Ming".',
            },
            examples: [
              say(['我', '没有', '李明', '快', '。'], 'I am not as fast as Li Ming.', 'Saya tidak secepat Li Ming.'),
              say(
                ['弟弟', '没有', '姐姐', '大', '。'],
                'The younger brother is not as old as the older sister.',
                'Adik laki-laki tidak setua kakak perempuan.',
              ),
            ],
          },
        },
        { kind: K.ChooseHanzi, word: '比', options: ['比', '地', '得'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '和', '李明', '，', '谁', '跑', '得', '快', '？'],
            'You and Li Ming: who runs faster?',
            'Kamu dan Li Ming, siapa yang lari lebih cepat?',
          ),
          options: [
            say(
              ['李明', '比', '我', '跑', '得', '快', '。'],
              'Li Ming runs faster than me.',
              'Li Ming berlari lebih cepat daripada saya.',
            ),
            say(['李明', '喜欢', '跑步', '。'], 'Li Ming likes running.', 'Li Ming suka lari.'),
            say(['我们', '去', '跑步', '吧', '。'], 'Let’s go running.', 'Ayo kita lari.'),
          ],
          answer: 0,
        },
        {
          kind: K.NewWord,
          word: '地',
          example: say(
            ['大家', '高兴', '地', '踢', '足球', '。'],
            'Everyone is happily playing football.',
            'Semua orang bermain sepak bola dengan gembira.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 100〕地 or 得?', id: '〔二级 100〕地 atau 得?' },
            pattern: 'adjective + 地 + verb · verb + 得 + adjective',
            rule: {
              en: 'Both are read "de". 地 comes before the verb and says how someone does it (高兴地踢 = kicks happily). 得 comes after the verb and says how well it turns out (踢得很好 = plays well).',
              id: 'Keduanya dibaca "de". 地 sebelum kata kerja dan menunjukkan caranya (高兴地踢 = menendang dengan gembira). 得 setelah kata kerja dan menunjukkan hasilnya (踢得很好 = bermain dengan baik).',
            },
            examples: [
              say(
                ['大家', '高兴', '地', '踢', '足球', '。'],
                'Everyone is happily playing football.',
                'Semua orang bermain sepak bola dengan gembira.',
              ),
              say(
                ['李明', '足球', '踢', '得', '很', '好', '。'],
                'Li Ming plays football well.',
                'Li Ming bermain sepak bola dengan baik.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '地', options: ['地', '比', '踢'] },
        {
          kind: K.Build,
          sentence: say(
            ['李明', '跑', '得', '比', '我', '快', '。'],
            'Li Ming runs faster than me.',
            'Li Ming berlari lebih cepat daripada saya.',
          ),
          distractors: ['地', '很'],
        },
        { kind: K.Tone, word: '比', options: ['bī', 'bí', 'bǐ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['李明', '比', '我', '跑', '得', '快', '。'],
            'Li Ming runs faster than me.',
            'Li Ming berlari lebih cepat daripada saya.',
          ),
        },
        { kind: K.Write, word: '比', char: '比' },
        { kind: K.Match, words: ['比', '地', '得', '快', '慢'] },
      ],
    },
    {
      id: 'hsk2-u5-review',
      title: { en: 'Sports review', id: 'Ulasan olahraga' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '足球', options: ['足球', '篮球', '跑步'] },
        { kind: K.ChooseMeaning, word: '经常', options: ['经常', '有时', '运动'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '有时', '和', '朋友', '打', '篮球', '。'],
            'I sometimes play basketball with friends.',
            'Saya kadang-kadang main basket dengan teman.',
          ),
          distractors: ['踢', '得'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '喜欢', '什么', '运动', '？'], 'What sport do you like?', 'Kamu suka olahraga apa?'),
          options: [
            say(['我', '喜欢', '游泳', '。'], 'I like swimming.', 'Saya suka berenang.'),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
            say(['运动', '在', '学校', '。'], 'Sport is at school.', 'Olahraga ada di sekolah.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '慢', options: ['mān', 'mán', 'màn'] },
        { kind: K.ChooseHanzi, word: '跳舞', options: ['跳舞', '跑步', '游泳'] },
        {
          kind: K.Build,
          sentence: say(
            ['李明', '比', '丽娜', '游', '得', '快', '。'],
            'Li Ming swims faster than Rina.',
            'Li Ming berenang lebih cepat daripada Rina.',
          ),
          distractors: ['没有', '地'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '跑步', '跑', '得', '快', '吗', '？'], 'Do you run fast?', 'Kamu larinya cepat?'),
          options: [
            say(
              ['我', '跑', '得', '不', '快', '，', '我', '没有', '你', '快', '。'],
              'Not fast. I am not as fast as you.',
              'Tidak cepat. Saya tidak secepat kamu.',
            ),
            say(['我', '在', '跑步', '。'], 'I am running.', 'Saya sedang lari.'),
            say(['我', '喜欢', '球', '。'], 'I like balls.', 'Saya suka bola.'),
          ],
          answer: 0,
        },
        { kind: K.Listen, word: '游泳', options: ['游泳', '运动', '有时'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '经常', '跑步', '，', '有时', '游泳', '。'],
            'I often go running and sometimes swimming.',
            'Saya sering lari dan kadang-kadang berenang.',
          ),
        },
        { kind: K.Write, word: '地', char: '地' },
        { kind: K.Match, words: ['爱好', '踢', '游泳', '比', '地'] },
      ],
    },
  ],
};
