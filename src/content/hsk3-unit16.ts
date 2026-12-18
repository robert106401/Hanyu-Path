import { HSK3_U16_TEXT } from './hsk3-text/u16';
import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK3_UNIT16 follows Rina's flight to Beijing with 2025 level-1 and level-2
 * words and this unit's level-3 words only. Grammar: 〔三级 166〕马上、一直、刚、刚刚,
 * 〔三级 229〕重动句, 〔三级 170〕就4, 〔三级 160〕张, 〔三级 166〕先 and
 * 〔三级 170〕才2/才3 (先 and 才 are taught in units 7 and 3). Story: the plane is late, Li Ming picks Rina up,
 * she stays in a guesthouse and takes photos at Tiananmen. All text is original.
 */
export const HSK3_UNIT16: Unit = {
  id: 'hsk3-u16',
  level: 3,
  title: { en: 'Arriving in Beijing', id: 'Tiba di Beijing' },
  scene: {
    en: 'Rina flies to Beijing, Li Ming picks her up, and she takes photos at Tiananmen',
    id: 'Rina terbang ke Beijing, Li Ming menjemputnya, dan ia berfoto di Tiananmen',
  },
  goal: {
    en: 'I can talk about arriving in a new city: the flight, being picked up and the first sights.',
    id: 'Saya bisa bercerita tentang tiba di kota baru: penerbangan, dijemput, dan tempat pertama yang dikunjungi.',
  },
  emblem: '北京',
  lessons: [
    {
      id: 'hsk3-u16-l1',
      title: { en: 'The plane is late', id: 'Pesawatnya terlambat' },
      teaches: ['检票', '晚点', '起飞', '马上', '一直', '离开'],
      exercises: [
        {
          kind: K.NewWord,
          word: '检票',
          example: say(['飞机', '八', '点', '检票', '。'], 'Boarding starts at eight.', 'Pemeriksaan tiket pesawat jam delapan.'),
        },
        {
          kind: K.NewWord,
          word: '晚点',
          example: say(['今天', '飞机', '晚点', '了', '。'], 'The plane is late today.', 'Hari ini pesawatnya terlambat.'),
        },
        { kind: K.Listen, word: '晚点', options: ['晚点', '晚上', '检票'] },
        {
          kind: K.NewWord,
          word: '起飞',
          example: say(['飞机', '九', '点', '起飞', '。'], 'The plane takes off at nine.', 'Pesawatnya lepas landas jam sembilan.'),
        },
        {
          kind: K.NewWord,
          word: '马上',
          example: say(['飞机', '马上', '起飞', '了', '。'], 'The plane is about to take off.', 'Pesawatnya segera lepas landas.'),
        },
        {
          kind: K.NewWord,
          word: '一直',
          example: say(
            ['丽娜', '一直', '在', '机场', '等', '。'],
            'Rina has been waiting at the airport the whole time.',
            'Rina terus menunggu di bandara.',
          ),
        },
        {
          kind: K.NewWord,
          word: '离开',
          example: say(['丽娜', '离开', '雅加达', '了', '。'], 'Rina has left Jakarta.', 'Rina sudah meninggalkan Jakarta.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 166〕 马上 / 一直 + verb', id: '〔三级 166〕 马上 / 一直 + kata kerja' },
            pattern: '马上 + verb (+ 了)；一直 + verb',
            rule: {
              en: '马上 means something happens right away or very soon: 我马上来 "I\'m coming right now". With 了 at the end it means "about to": 马上起飞了. 一直 means an action or state goes on without stopping: 一直在等 "have been waiting all along".',
              id: '马上 berarti sesuatu terjadi segera: 我马上来 "Saya segera datang". Dengan 了 di akhir berarti "sebentar lagi": 马上起飞了. 一直 berarti tindakan atau keadaan berlangsung terus: 一直在等 "terus menunggu".',
            },
            examples: [
              say(['请', '等', '一下', '，', '我', '马上', '来', '。'], "Please wait, I'm coming right now.", 'Tunggu sebentar, saya segera datang.'),
              say(['外面', '一直', '在', '下雨', '。'], 'It has been raining outside the whole time.', 'Di luar terus hujan.'),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '离开', options: ['离开', '起飞', '检票'] },
        {
          kind: K.Build,
          sentence: say(['飞机', '晚点', '了', '两', '个', '小时', '。'], 'The plane was two hours late.', 'Pesawatnya terlambat dua jam.'),
          distractors: ['马上', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['飞机', '什么', '时候', '起飞', '？'], 'When does the plane take off?', 'Kapan pesawatnya lepas landas?'),
          options: [
            say(['我', '一直', '在', '机场', '。'], 'I have been at the airport all along.', 'Saya terus di bandara.'),
            say(['马上', '起飞', '了', '。'], "It's about to take off.", 'Sebentar lagi lepas landas.'),
            say(['我', '离开', '家', '了', '。'], 'I have left home.', 'Saya sudah meninggalkan rumah.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '马上', options: ['mǎshàng', 'māshàng', 'mǎshāng'] },
        {
          kind: K.Speak,
          sentence: say(['飞机', '马上', '起飞', '了', '。'], 'The plane is about to take off.', 'Pesawatnya segera lepas landas.'),
        },
        { kind: K.Write, word: '起飞', char: '飞' },
        { kind: K.Match, words: ['检票', '晚点', '起飞', '马上', '一直'] },
      ],
    },
    {
      id: 'hsk3-u16-l2',
      title: { en: 'Li Ming at the airport', id: 'Li Ming di bandara' },
      teaches: ['刚', '刚刚', '直到', '外地', '接'],
      exercises: [
        {
          kind: K.NewWord,
          word: '接',
          example: say(['李明', '去', '机场', '接', '丽娜', '。'], 'Li Ming goes to the airport to pick Rina up.', 'Li Ming pergi ke bandara menjemput Rina.'),
        },
        { kind: K.Listen, word: '接', options: ['接', '见', '家'] },
        {
          kind: K.NewWord,
          word: '刚',
          example: say(['我', '刚', '到', '北京', '。'], 'I have just arrived in Beijing.', 'Saya baru saja tiba di Beijing.'),
        },
        {
          kind: K.NewWord,
          word: '刚刚',
          example: say(['飞机', '刚刚', '到', '。'], 'The plane has only just landed.', 'Pesawatnya barusan tiba.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 166〕 刚 / 刚刚 + verb', id: '〔三级 166〕 刚 / 刚刚 + kata kerja' },
            pattern: '刚 / 刚刚 + verb',
            rule: {
              en: '刚 and 刚刚 go before a verb and mean the action happened only a moment ago: 我刚到 "I have just arrived". 刚刚 sounds a little more "just now". Do not end the sentence with 了 here: say 我刚到, not 我刚到了.',
              id: '刚 dan 刚刚 diletakkan sebelum kata kerja dan berarti tindakan itu baru saja terjadi: 我刚到 "Saya baru saja tiba". 刚刚 terasa lebih "barusan". Jangan akhiri kalimat dengan 了 di sini: katakan 我刚到, bukan 我刚到了.',
            },
            examples: [
              say(['李明', '刚', '下班', '。'], 'Li Ming has just finished work.', 'Li Ming baru saja pulang kerja.'),
              say(['我', '刚刚', '吃', '了', '饭', '。'], 'I have only just eaten.', 'Saya barusan makan.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '直到',
          example: say(
            ['我', '一直', '等', '，', '直到', '晚上', '十', '点', '。'],
            'I kept waiting until ten at night.',
            'Saya terus menunggu sampai jam sepuluh malam.',
          ),
        },
        {
          kind: K.NewWord,
          word: '外地',
          example: say(['很', '多', '外地', '人', '来', '北京', '。'], 'Many people from out of town come to Beijing.', 'Banyak orang dari luar kota datang ke Beijing.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 229〕 Verb + object + verb again + how long', id: '〔三级 229〕 Kata kerja + objek + kata kerja lagi + berapa lama' },
            pattern: 'subject + verb + object + verb + 了 + time',
            rule: {
              en: 'To say how long you did something that has an object, say the verb twice: first with the object, then with the time. 坐飞机坐了七个小时 "sat on the plane for seven hours". You cannot say 坐飞机了七个小时.',
              id: 'Untuk mengatakan berapa lama melakukan sesuatu yang punya objek, ucapkan kata kerjanya dua kali: pertama dengan objek, lalu dengan waktunya. 坐飞机坐了七个小时 "naik pesawat selama tujuh jam". Tidak boleh 坐飞机了七个小时.',
            },
            examples: [
              say(['我', '坐', '飞机', '坐', '了', '七', '个', '小时', '。'], 'I was on the plane for seven hours.', 'Saya naik pesawat selama tujuh jam.'),
              say(['李明', '等', '丽娜', '等', '了', '两', '个', '小时', '。'], 'Li Ming waited for Rina for two hours.', 'Li Ming menunggu Rina selama dua jam.'),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 166〕 先: first; ahead', id: '〔三级 166〕 先: dulu; lebih dulu' },
            pattern: '先 + verb',
            rule: {
              en: '先 before a verb means doing it first, before something or someone else: 你先走吧 "you go ahead (I\'ll come later)". 李明先到了 "Li Ming got there first".',
              id: '先 sebelum kata kerja berarti melakukannya lebih dulu: 你先走吧 "kamu pergi dulu saja (saya menyusul)". 李明先到了 "Li Ming tiba lebih dulu".',
            },
            examples: [
              say(['李明', '先', '到', '了', '机场', '。'], 'Li Ming got to the airport first.', 'Li Ming tiba di bandara lebih dulu.'),
              say(['你', '先', '走', '吧', '，', '我', '马上', '来', '。'], "You go ahead; I'll be right there.", 'Kamu pergi dulu saja, saya segera datang.'),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '外地', options: ['外地', '外国', '外边'] },
        {
          kind: K.Build,
          sentence: say(['丽娜', '坐', '飞机', '坐', '了', '七', '个', '小时', '。'], 'Rina was on the plane for seven hours.', 'Rina naik pesawat selama tujuh jam.'),
          distractors: ['刚', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '是', '什么', '时候', '到', '的', '？'], 'When did you arrive?', 'Kapan kamu tiba?'),
          options: [
            say(['我', '刚刚', '到', '。'], 'I have only just arrived.', 'Saya barusan tiba.'),
            say(['我', '是', '外地', '人', '。'], 'I am from out of town.', 'Saya orang luar kota.'),
            say(['我', '去', '机场', '接', '你', '。'], "I'll go to the airport to pick you up.", 'Saya ke bandara menjemputmu.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '刚刚', options: ['gānggāng', 'gǎnggǎng', 'gànggàng'] },
        {
          kind: K.Speak,
          sentence: say(['谢谢', '你', '来', '接', '我', '！'], 'Thank you for coming to pick me up!', 'Terima kasih sudah datang menjemput saya!'),
        },
        { kind: K.Write, word: '接', char: '接' },
        { kind: K.Match, words: ['刚', '直到', '外地', '接', '离开'] },
      ],
    },
    {
      id: 'hsk3-u16-l3',
      title: { en: 'A guesthouse in the city', id: 'Wisma di tengah kota' },
      teaches: ['宾馆', '城市', '市', '地方', '不久'],
      exercises: [
        {
          kind: K.NewWord,
          word: '宾馆',
          example: say(['丽娜', '这', '几', '天', '住', '在', '宾馆', '。'], 'Rina is staying in a guesthouse these few days.', 'Beberapa hari ini Rina menginap di wisma.'),
        },
        { kind: K.Listen, word: '宾馆', options: ['宾馆', '饭馆', '酒店'] },
        {
          kind: K.NewWord,
          word: '城市',
          example: say(['北京', '是', '一', '个', '很', '大', '的', '城市', '。'], 'Beijing is a very big city.', 'Beijing adalah kota yang sangat besar.'),
        },
        {
          kind: K.NewWord,
          word: '市',
          example: say(['宾馆', '在', '北京', '市', '。'], 'The guesthouse is in Beijing City.', 'Wisma itu ada di Kota Beijing.'),
        },
        {
          kind: K.NewWord,
          word: '地方',
          example: say(['这', '是', '什么', '地方', '？'], 'What place is this?', 'Ini tempat apa?'),
        },
        {
          kind: K.NewWord,
          word: '不久',
          example: say(
            ['到', '宾馆', '不久', '，', '李明', '就', '回', '家', '了', '。'],
            'Not long after they reached the guesthouse, Li Ming went home.',
            'Tidak lama setelah tiba di wisma, Li Ming pulang.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 170〕 就: earlier or quicker than expected', id: '〔三级 170〕 就: lebih awal atau lebih cepat dari dugaan' },
            pattern: 'time / amount + 就 + verb (+ 了)',
            rule: {
              en: 'Put 就 after a time or an amount to show it is early, quick or easy, more than you would expect: 六点就起床了 "got up as early as six". 十分钟就到了 "got there in just ten minutes".',
              id: 'Letakkan 就 setelah waktu atau jumlah untuk menunjukkan bahwa itu lebih awal, cepat, atau mudah dari dugaan: 六点就起床了 "sudah bangun jam enam". 十分钟就到了 "sampai hanya dalam sepuluh menit".',
            },
            examples: [
              say(['丽娜', '早上', '六', '点', '就', '起床', '了', '。'], 'Rina was up as early as six in the morning.', 'Rina sudah bangun jam enam pagi.'),
              say(['宾馆', '不', '远', '，', '十', '分钟', '就', '到', '了', '。'], "The guesthouse isn't far; we got there in just ten minutes.", 'Wismanya tidak jauh, sepuluh menit saja sudah sampai.'),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '城市', options: ['城市', '地方', '宾馆'] },
        {
          kind: K.Build,
          sentence: say(['北京', '是', '一', '个', '很', '大', '的', '城市', '。'], 'Beijing is a very big city.', 'Beijing adalah kota yang sangat besar.'),
          distractors: ['市', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '这', '几', '天', '住', '在', '什么', '地方', '？'], 'Where are you staying these few days?', 'Beberapa hari ini kamu menginap di mana?'),
          options: [
            say(['我', '住', '在', '宾馆', '。'], 'I am staying in a guesthouse.', 'Saya menginap di wisma.'),
            say(['我', '刚', '起床', '。'], 'I have just got up.', 'Saya baru saja bangun.'),
            say(['北京', '很', '大', '。'], 'Beijing is big.', 'Beijing besar.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '城市', options: ['chéngshì', 'chēngshì', 'chéngshí'] },
        {
          kind: K.Speak,
          sentence: say(['这', '个', '地方', '很', '漂亮', '。'], 'This place is very pretty.', 'Tempat ini sangat indah.'),
        },
        { kind: K.Write, word: '城市', char: '城' },
        { kind: K.Match, words: ['宾馆', '城市', '地方', '不久', '接'] },
      ],
    },
    {
      id: 'hsk3-u16-l4',
      title: { en: 'Famous Tiananmen', id: 'Tiananmen yang terkenal' },
      teaches: ['天安门', '听说', '有名', '游客', '后来'],
      exercises: [
        {
          kind: K.NewWord,
          word: '听说',
          example: say(['我', '听说', '北京', '很', '冷', '。'], 'I hear Beijing is cold.', 'Kabarnya Beijing dingin.'),
        },
        {
          kind: K.NewWord,
          word: '天安门',
          example: say(['这', '是', '天安门', '。'], 'This is Tiananmen.', 'Ini Tiananmen.'),
        },
        {
          kind: K.NewWord,
          word: '有名',
          example: say(['天安门', '非常', '有名', '。'], 'Tiananmen is very famous.', 'Tiananmen sangat terkenal.'),
        },
        { kind: K.Listen, word: '有名', options: ['有名', '名字', '有些'] },
        {
          kind: K.NewWord,
          word: '游客',
          example: say(['天安门', '有', '很', '多', '游客', '。'], 'There are lots of tourists at Tiananmen.', 'Di Tiananmen ada banyak wisatawan.'),
        },
        { kind: K.ChooseMeaning, word: '游客', options: ['游客', '游泳', '有名'] },
        {
          kind: K.NewWord,
          word: '后来',
          example: say(
            ['丽娜', '刚', '到', '的', '时候', '很', '累', '，', '后来', '去', '了', '天安门', '。'],
            'Rina was tired when she had just arrived; later she went to Tiananmen.',
            'Rina capek waktu baru tiba; kemudian ia pergi ke Tiananmen.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(['听说', '天安门', '很', '有名', '。'], 'I hear Tiananmen is very famous.', 'Kabarnya Tiananmen sangat terkenal.'),
          distractors: ['游客', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '听说', '过', '天安门', '吗', '？'], 'Have you heard of Tiananmen?', 'Kamu pernah dengar tentang Tiananmen?'),
          options: [
            say(['我', '是', '游客', '。'], 'I am a tourist.', 'Saya wisatawan.'),
            say(['我', '住', '在', '宾馆', '。'], 'I am staying in a guesthouse.', 'Saya menginap di wisma.'),
            say(['听说', '过', '，', '天安门', '很', '有名', '。'], 'Yes, I have. Tiananmen is very famous.', 'Pernah, Tiananmen sangat terkenal.'),
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['北京', '怎么样', '？'], 'How is Beijing?', 'Bagaimana Beijing?'),
          options: [
            say(['北京', '是', '一', '个', '很', '有名', '的', '城市', '，', '游客', '很', '多', '。'], 'Beijing is a famous city with lots of tourists.', 'Beijing kota yang terkenal, wisatawannya banyak.'),
            say(['我', '坐', '了', '飞机', '。'], 'I took the plane.', 'Saya naik pesawat.'),
            say(['飞机', '晚点', '了', '。'], 'The plane was late.', 'Pesawatnya terlambat.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '游客', options: ['yóukè', 'yōukè', 'yóukē'] },
        {
          kind: K.Speak,
          sentence: say(['天安门', '有', '很', '多', '游客', '。'], 'There are lots of tourists at Tiananmen.', 'Di Tiananmen ada banyak wisatawan.'),
        },
        { kind: K.Write, word: '有名', char: '名' },
        { kind: K.Match, words: ['天安门', '听说', '有名', '游客', '后来'] },
      ],
    },
    {
      id: 'hsk3-u16-l5',
      title: { en: 'A camera full of photos', id: 'Kamera penuh foto' },
      teaches: ['相机', '照相', '照片', '张', '照'],
      exercises: [
        {
          kind: K.NewWord,
          word: '相机',
          example: say(['这', '是', '丽娜', '的', '相机', '。'], "This is Rina's camera.", 'Ini kamera Rina.'),
        },
        { kind: K.ChooseMeaning, word: '相机', options: ['相机', '手机', '飞机'] },
        {
          kind: K.NewWord,
          word: '照相',
          example: say(['丽娜', '一直', '在', '照相', '。'], 'Rina has been taking photos the whole time.', 'Rina terus berfoto.'),
        },
        {
          kind: K.NewWord,
          word: '照片',
          example: say(['这', '是', '我', '在', '天安门', '的', '照片', '。'], 'This is my photo at Tiananmen.', 'Ini foto saya di Tiananmen.'),
        },
        { kind: K.Listen, word: '照片', options: ['照片', '照相', '相机'] },
        {
          kind: K.NewWord,
          word: '张',
          example: say(['这', '张', '照片', '很', '好看', '。'], 'This photo is very nice.', 'Foto ini bagus sekali.'),
        },
        {
          kind: K.NewWord,
          word: '照',
          example: say(['李明', '给', '丽娜', '照', '了', '一', '张', '照片', '。'], 'Li Ming took a photo of Rina.', 'Li Ming memotret Rina.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 160〕 张: measure word for flat things', id: '〔三级 160〕 张: kata bantu bilangan untuk benda pipih' },
            pattern: 'number / 这 / 那 + 张 + noun',
            rule: {
              en: '张 counts flat things you can lay down: photos, tickets, tables, beds. 一张照片 "a photo", 两张机票 "two plane tickets", 这张桌子 "this table".',
              id: '张 dipakai untuk benda pipih: foto, tiket, meja, tempat tidur. 一张照片 "sebuah foto", 两张机票 "dua tiket pesawat", 这张桌子 "meja ini".',
            },
            examples: [
              say(['我', '买', '了', '两', '张', '机票', '。'], 'I bought two plane tickets.', 'Saya membeli dua tiket pesawat.'),
              say(['桌子', '上', '有', '三', '张', '照片', '。'], 'There are three photos on the table.', 'Di atas meja ada tiga foto.'),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 170〕 才: later or less than expected', id: '〔三级 170〕 才: lebih lambat atau lebih sedikit dari dugaan' },
            pattern: 'time + 才 + verb；才 + number',
            rule: {
              en: 'After a time, 才 means "not until; only then", so it feels late or slow: 十点才起飞 "didn\'t take off until ten". It is the opposite of 就 and has no 了 at the end. Before a number, 才 means "only", so the amount feels small: 才五百块 "only 500 kuai".',
              id: 'Setelah waktu, 才 berarti "baru", jadi terasa lambat: 十点才起飞 "baru lepas landas jam sepuluh". Ini kebalikan 就 dan tidak memakai 了 di akhir. Sebelum bilangan, 才 berarti "hanya", jadi jumlahnya terasa sedikit: 才五百块 "hanya 500 kuai".',
            },
            examples: [
              say(['飞机', '晚点', '了', '，', '晚上', '十', '点', '才', '起飞', '。'], "The plane was late; it didn't take off until ten at night.", 'Pesawatnya terlambat, baru lepas landas jam sepuluh malam.'),
              say(['这', '个', '相机', '才', '五', '百', '块', '。'], 'This camera was only 500 kuai.', 'Kamera ini hanya 500 kuai.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['李明', '给', '丽娜', '照', '了', '一', '张', '照片', '。'], 'Li Ming took a photo of Rina.', 'Li Ming memotret Rina.'),
          distractors: ['相机', '个'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '照', '了', '几', '张', '照片', '？'], 'How many photos did you take?', 'Kamu memotret berapa foto?'),
          options: [
            say(['我', '有', '一', '个', '相机', '。'], 'I have a camera.', 'Saya punya kamera.'),
            say(['我', '照', '了', '十', '张', '。'], 'I took ten.', 'Saya memotret sepuluh.'),
            say(['我', '喜欢', '照相', '。'], 'I like taking photos.', 'Saya suka berfoto.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '照片', options: ['zhàopiàn', 'zhāopiàn', 'zhàopiān'] },
        {
          kind: K.Speak,
          sentence: say(['请', '你', '给', '我', '照', '一', '张', '，', '好', '吗', '？'], 'Could you take one of me, please?', 'Tolong fotokan saya satu, ya?'),
        },
        { kind: K.Write, word: '照片', char: '照' },
        { kind: K.Match, words: ['相机', '照相', '照', '照片', '张'] },
      ],
    },
    HSK3_U16_TEXT,
    {
      id: 'hsk3-u16-review',
      title: { en: 'Review: arriving in Beijing', id: 'Ulasan: tiba di Beijing' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '宾馆', options: ['宾馆', '城市', '游客'] },
        { kind: K.Listen, word: '起飞', options: ['起飞', '起床', '飞机'] },
        { kind: K.ChooseMeaning, word: '后来', options: ['后来', '不久', '马上'] },
        {
          kind: K.Build,
          sentence: say(['李明', '等', '丽娜', '等', '了', '两', '个', '小时', '。'], 'Li Ming waited for Rina for two hours.', 'Li Ming menunggu Rina selama dua jam.'),
          distractors: ['刚', '吗'],
        },
        {
          kind: K.Build,
          sentence: say(['丽娜', '早上', '六', '点', '就', '起床', '了', '。'], 'Rina was up as early as six in the morning.', 'Rina sudah bangun jam enam pagi.'),
          distractors: ['一直', '吗'],
        },
        {
          kind: K.Build,
          sentence: say(['飞机', '晚上', '十', '点', '才', '起飞', '。'], "The plane didn't take off until ten at night.", 'Pesawatnya baru lepas landas jam sepuluh malam.'),
          distractors: ['就', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '觉得', '北京', '怎么样', '？'], 'What do you think of Beijing?', 'Menurutmu Beijing bagaimana?'),
          options: [
            say(['我', '坐', '了', '飞机', '。'], 'I took the plane.', 'Saya naik pesawat.'),
            say(['北京', '很', '大', '，', '有名', '的', '地方', '很', '多', '。'], 'Beijing is big and has many famous places.', 'Beijing besar, tempat terkenalnya banyak.'),
            say(['我', '是', '七', '点', '起床', '的', '。'], 'I got up at seven.', 'Saya bangun jam tujuh.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '是', '什么', '时候', '离开', '雅加达', '的', '？'], 'When did you leave Jakarta?', 'Kapan kamu meninggalkan Jakarta?'),
          options: [
            say(['我', '是', '昨天', '离开', '的', '。'], 'I left yesterday.', 'Saya berangkat kemarin.'),
            say(['我', '在', '照相', '。'], 'I am taking photos.', 'Saya sedang berfoto.'),
            say(['天安门', '很', '有名', '。'], 'Tiananmen is famous.', 'Tiananmen terkenal.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '照相', options: ['zhàoxiàng', 'zhāoxiàng', 'zhàoxiāng'] },
        {
          kind: K.Speak,
          sentence: say(['听说', '北京', '有', '很', '多', '有名', '的', '地方', '。'], 'I hear Beijing has many famous places.', 'Kabarnya Beijing punya banyak tempat terkenal.'),
        },
        { kind: K.Write, word: '宾馆', char: '宾' },
        { kind: K.Match, words: ['晚点', '检票', '刚刚', '外地', '市'] },
      ],
    },
  ],
};
