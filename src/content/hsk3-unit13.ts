import { HSK3_U13_TEXT } from './hsk3-text/u13';
import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK3_UNIT13 teaches hobbies and music with 2025 level-1 and level-2 words
 * and this unit's level-3 words only. Grammar: 〔三级 168、234〕一边……一边……,
 * 〔三级 150〕—家、—子、—员, 〔三级 162〕动量词 声, 〔三级 160〕量词 段,
 * 〔三级 192〕除了……（以外），……还/也/都…….
 * Story: at the weekend the friends talk about music, painting and games. All text is original.
 */
export const HSK3_UNIT13: Unit = {
  id: 'hsk3-u13',
  level: 3,
  title: { en: 'Hobbies & music', id: 'Hobi & musik' },
  scene: {
    en: 'Rina and her friends talk about music, painting and games',
    id: 'Rina dan teman-temannya mengobrol tentang musik, melukis, dan permainan',
  },
  goal: {
    en: 'I can talk about my hobbies: music, painting and games.',
    id: 'Saya bisa membicarakan hobi saya: musik, melukis, dan permainan.',
  },
  emblem: '音乐',
  lessons: [
    {
      id: 'hsk3-u13-l1',
      title: { en: 'Into music', id: 'Suka musik' },
      teaches: ['兴趣', '感兴趣', '音乐', '耳机', '一边'],
      exercises: [
        {
          kind: K.NewWord,
          word: '兴趣',
          example: say(['你', '有', '什么', '兴趣', '？'], 'What are your interests?', 'Apa minatmu?'),
        },
        {
          kind: K.NewWord,
          word: '感兴趣',
          example: say(
            ['丽娜', '对', '中国', '画', '很', '感兴趣', '。'],
            'Rina is very interested in Chinese painting.',
            'Rina sangat tertarik pada lukisan Tiongkok.',
          ),
        },
        {
          kind: K.NewWord,
          word: '音乐',
          example: say(
            ['李明', '喜欢', '听', '音乐', '。'],
            'Li Ming likes listening to music.',
            'Li Ming suka mendengarkan musik.',
          ),
        },
        { kind: K.ChooseMeaning, word: '音乐', options: ['音乐', '电影', '爱好'] },
        {
          kind: K.NewWord,
          word: '耳机',
          example: say(['这', '是', '我', '的', '新', '耳机', '。'], 'These are my new headphones.', 'Ini earphone baru saya.'),
        },
        { kind: K.Listen, word: '耳机', options: ['耳机', '飞机', '手机'] },
        {
          kind: K.NewWord,
          word: '一边',
          example: say(
            ['王', '老师', '一边', '喝', '茶', '，', '一边', '看', '书', '。'],
            'Teacher Wang drinks tea while reading.',
            'Guru Wang minum teh sambil membaca buku.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 168、234〕 一边……，一边……', id: '〔三级 168、234〕 一边……，一边……' },
            pattern: '一边 + verb 1，一边 + verb 2',
            rule: {
              en: 'Put 一边 before each of two verbs to say someone does both at the same time: 一边吃饭，一边看电视 "watch TV while eating". The subject comes once, at the front.',
              id: 'Letakkan 一边 sebelum dua kata kerja untuk menyatakan seseorang melakukan keduanya bersamaan: 一边吃饭，一边看电视 "makan sambil menonton TV". Subjeknya cukup sekali, di depan.',
            },
            examples: [
              say(
                ['李明', '一边', '吃', '饭', '，', '一边', '看', '电视', '。'],
                'Li Ming watches TV while eating.',
                'Li Ming makan sambil menonton TV.',
              ),
              say(
                ['我们', '一边', '走', '，', '一边', '说话', '。'],
                'We talked as we walked.',
                'Kami berjalan sambil mengobrol.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '一边', '听', '音乐', '，', '一边', '跑步', '。'],
            'I listen to music while I run.',
            'Saya berlari sambil mendengarkan musik.',
          ),
          distractors: ['都', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '对', '什么', '感兴趣', '？'], 'What are you interested in?', 'Kamu tertarik pada apa?'),
          options: [
            say(['我', '对', '音乐', '很', '感兴趣', '。'], 'I am very interested in music.', 'Saya sangat tertarik pada musik.'),
            say(['我', '有', '一', '个', '耳机', '。'], 'I have a headset.', 'Saya punya satu earphone.'),
            say(['今天', '星期天', '。'], 'Today is Sunday.', 'Hari ini hari Minggu.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '音乐', options: ['yìnyuè', 'yīnyuè', 'yīnyuě'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '对', '音乐', '很', '感兴趣', '。'],
            'I am very interested in music.',
            'Saya sangat tertarik pada musik.',
          ),
        },
        { kind: K.Write, word: '音乐', char: '音' },
        { kind: K.Match, words: ['兴趣', '感兴趣', '音乐', '耳机', '一边'] },
      ],
    },
    {
      id: 'hsk3-u13-l2',
      title: { en: 'Painters and stars', id: 'Pelukis dan orang terkenal' },
      teaches: ['画家', '名人', '喜爱', '受', '身边', '面前'],
      exercises: [
        {
          kind: K.NewWord,
          word: '画家',
          example: say(
            ['李明', '喜欢', '的', '画家', '是', '中国', '人', '。'],
            'The painter Li Ming likes is Chinese.',
            'Pelukis yang disukai Li Ming orang Tiongkok.',
          ),
        },
        {
          kind: K.NewWord,
          word: '名人',
          example: say(['这', '位', '画家', '是', '名人', '。'], 'This painter is famous.', 'Pelukis ini orang terkenal.'),
        },
        { kind: K.ChooseMeaning, word: '名人', options: ['名人', '名字', '画家'] },
        {
          kind: K.NewWord,
          word: '喜爱',
          example: say(
            ['大家', '都', '喜爱', '他', '的', '画', '。'],
            'Everyone loves his paintings.',
            'Semua orang menyukai lukisannya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '受',
          example: say(
            ['他', '的', '画', '很', '受', '大家', '喜爱', '。'],
            'His paintings are much loved by everyone.',
            'Lukisannya sangat disukai semua orang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '身边',
          example: say(
            ['丽娜', '身边', '有', '很', '多', '朋友', '。'],
            'Rina has many friends around her.',
            'Di sekitar Rina ada banyak teman.',
          ),
        },
        { kind: K.Listen, word: '身边', options: ['身边', '旁边', '那边'] },
        {
          kind: K.NewWord,
          word: '面前',
          example: say(
            ['她', '在', '大家', '面前', '唱', '歌', '。'],
            'She sings in front of everyone.',
            'Dia bernyanyi di hadapan semua orang.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 150〕 Suffixes —家、—子、—员', id: '〔三级 150〕 Akhiran —家、—子、—员' },
            pattern: 'word + 家 / 子 / 员',
            rule: {
              en: 'Some endings turn a word into a noun. 家 after an art or field means an expert in it: 画 "paint" → 画家 "painter". 子 ends many everyday nouns: 桌子, 椅子, 杯子. 员 after a word means a person with that role or job.',
              id: 'Beberapa akhiran mengubah kata menjadi kata benda. 家 setelah suatu seni atau bidang berarti ahlinya: 画 "melukis" → 画家 "pelukis". 子 ada di akhir banyak kata benda sehari-hari: 桌子, 椅子, 杯子. 员 setelah sebuah kata berarti orang dengan peran atau pekerjaan itu.',
            },
            examples: [
              say(
                ['那', '个', '孩子', '想', '做', '画家', '。'],
                'That child wants to be a painter.',
                'Anak itu ingin menjadi pelukis.',
              ),
              say(
                ['桌子', '上', '有', '一', '个', '杯子', '。'],
                'There is a cup on the table.',
                'Ada sebuah gelas di atas meja.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '位', '画家', '很', '受', '大家', '喜爱', '。'],
            'This painter is much loved by everyone.',
            'Pelukis ini sangat disukai semua orang.',
          ),
          distractors: ['了', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '喜爱', '哪', '位', '画家', '？'], 'Which painter do you love?', 'Pelukis mana yang kamu sukai?'),
          options: [
            say(['我', '在', '大家', '面前', '。'], 'I am in front of everyone.', 'Saya di hadapan semua orang.'),
            say(
              ['我', '喜爱', '一', '位', '中国', '画家', '。'],
              'I love a Chinese painter.',
              'Saya menyukai seorang pelukis Tiongkok.',
            ),
            say(['我', '身边', '有', '书', '。'], 'There are books beside me.', 'Ada buku di sisi saya.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '面前', options: ['miànqián', 'miánqián', 'miànqiǎn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['丽娜', '身边', '有', '很', '多', '朋友', '。'],
            'Rina has many friends around her.',
            'Di sekitar Rina ada banyak teman.',
          ),
        },
        { kind: K.Write, word: '名人', char: '名' },
        { kind: K.Match, words: ['画家', '名人', '喜爱', '身边', '面前'] },
      ],
    },
    {
      id: 'hsk3-u13-l3',
      title: { en: 'What a noise!', id: 'Suara apa itu!' },
      teaches: ['声音', '声', '难听', '开心', '段'],
      exercises: [
        {
          kind: K.NewWord,
          word: '声音',
          example: say(['我', '听见', '一', '个', '声音', '。'], 'I hear a sound.', 'Saya mendengar sebuah suara.'),
        },
        { kind: K.Listen, word: '声音', options: ['声音', '生日', '生病'] },
        {
          kind: K.NewWord,
          word: '声',
          example: say(
            ['小', '狗', '叫', '了', '一', '声', '。'],
            'The puppy barked once.',
            'Anak anjing itu menggonggong sekali.',
          ),
        },
        {
          kind: K.NewWord,
          word: '难听',
          example: say(['这', '个', '声音', '真', '难听', '！'], 'This sound is awful!', 'Suara ini tidak enak didengar!'),
        },
        { kind: K.ChooseMeaning, word: '难听', options: ['难听', '好听', '开心'] },
        {
          kind: K.NewWord,
          word: '开心',
          example: say(
            ['听', '音乐', '的', '时候', '，', '我', '很', '开心', '。'],
            'I feel happy when I listen to music.',
            'Saya senang saat mendengarkan musik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '段',
          example: say(
            ['这', '段', '音乐', '很', '好听', '。'],
            'This piece of music sounds lovely.',
            'Potongan musik ini enak didengar.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 162〕 Verb + 一声', id: '〔三级 162〕 Kata kerja + 一声' },
            pattern: 'verb + (了) + 一声',
            rule: {
              en: '声 counts sounds made by a voice. Put 一声 after a verb such as 叫 or 说 to say the sound was made once, briefly: 狗叫了一声 "the dog barked once". When there is a person as object, it goes before 一声: 叫了我一声.',
              id: '声 menghitung suara yang dibuat oleh mulut. Letakkan 一声 setelah kata kerja seperti 叫 atau 说 untuk menyatakan suara itu dibuat sekali, singkat: 狗叫了一声 "anjing itu menggonggong sekali". Jika ada orang sebagai objek, letakkan sebelum 一声: 叫了我一声.',
            },
            examples: [
              say(['小', '猫', '叫', '了', '一', '声', '。'], 'The kitten meowed once.', 'Anak kucing itu mengeong sekali.'),
              say(
                ['王', '老师', '叫', '了', '我', '一', '声', '。'],
                'Teacher Wang called my name.',
                'Guru Wang memanggil saya.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 160〕 Measure word 段', id: '〔三级 160〕 Kata bantu bilangan 段' },
            pattern: '这 / 那 / 一 + 段 + noun',
            rule: {
              en: '段 counts a piece of something that goes on in time, such as music or a stretch of time: 一段音乐 "a piece of music", 一段时间 "a period of time".',
              id: '段 menghitung sebagian dari sesuatu yang berlangsung dalam waktu, seperti musik atau rentang waktu: 一段音乐 "sepotong musik", 一段时间 "suatu waktu".',
            },
            examples: [
              say(['这', '段', '音乐', '真', '好听', '！'], 'This piece of music is lovely!', 'Potongan musik ini enak sekali!'),
              say(
                ['我', '学', '了', '一', '段', '时间', '的', '画', '。'],
                'I studied painting for a while.',
                'Saya belajar melukis selama beberapa waktu.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '段', '音乐', '我', '很', '喜欢', '。'],
            'I really like this piece of music.',
            'Saya sangat suka potongan musik ini.',
          ),
          distractors: ['声', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['这', '个', '声音', '好听', '吗', '？'], 'Does this sound nice?', 'Apakah suara ini enak didengar?'),
          options: [
            say(['我', '很', '开心', '。'], 'I am happy.', 'Saya senang.'),
            say(['一', '段', '音乐', '。'], 'A piece of music.', 'Sepotong musik.'),
            say(['不', '好听', '，', '太', '难听', '了', '。'], 'No, it sounds terrible.', 'Tidak, terlalu tidak enak didengar.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '开心', options: ['kāixīn', 'kāixìn', 'kǎixīn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '段', '音乐', '很', '好听', '。'],
            'This piece of music sounds lovely.',
            'Potongan musik ini enak didengar.',
          ),
        },
        { kind: K.Write, word: '声', char: '声' },
        { kind: K.Match, words: ['声音', '声', '难听', '开心', '段'] },
      ],
    },
    {
      id: 'hsk3-u13-l4',
      title: { en: 'More than games', id: 'Bukan cuma game' },
      teaches: ['游戏', '除了', '以外', '比如', '半天'],
      exercises: [
        {
          kind: K.NewWord,
          word: '游戏',
          example: say(
            ['弟弟', '喜欢', '玩', '游戏', '。'],
            'My younger brother likes playing games.',
            'Adik laki-laki suka main game.',
          ),
        },
        { kind: K.Listen, word: '游戏', options: ['游戏', '游泳', '有意思'] },
        {
          kind: K.NewWord,
          word: '除了',
          example: say(
            ['除了', '音乐', '，', '我', '还', '喜欢', '运动', '。'],
            'Besides music, I also like sport.',
            'Selain musik, saya juga suka olahraga.',
          ),
        },
        {
          kind: K.NewWord,
          word: '以外',
          example: say(
            ['除了', '李明', '以外', '，', '大家', '都', '来', '了', '。'],
            'Everyone came except Li Ming.',
            'Selain Li Ming, semua orang sudah datang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '比如',
          example: say(
            ['我', '喜欢', '运动', '，', '比如', '跑步', '和', '游泳', '。'],
            'I like sport, for example running and swimming.',
            'Saya suka olahraga, misalnya lari dan berenang.',
          ),
        },
        { kind: K.ChooseMeaning, word: '比如', options: ['比如', '除了', '以外'] },
        {
          kind: K.NewWord,
          word: '半天',
          example: say(
            ['弟弟', '玩', '了', '半天', '游戏', '。'],
            'My younger brother played games for ages.',
            'Adik laki-laki main game lama sekali.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔三级 192〕 除了……（以外），……还 / 也 / 都……',
              id: '〔三级 192〕 除了……（以外），……还 / 也 / 都……',
            },
            pattern: '除了 A（以外），B + 还 / 也 / 都 ……',
            rule: {
              en: 'With 还 or 也 in the second part, 除了 means "besides": A is true and so is something else. With 都 in the second part, it means "except": everything else is true, but not A. 以外 after A can be left out.',
              id: 'Jika bagian kedua memakai 还 atau 也, 除了 berarti "selain itu juga": A benar dan ada hal lain lagi. Jika bagian kedua memakai 都, artinya "kecuali": semua yang lain benar, kecuali A. 以外 setelah A boleh dihilangkan.',
            },
            examples: [
              say(
                ['除了', '游泳', '以外', '，', '丽娜', '还', '喜欢', '跑步', '。'],
                'Besides swimming, Rina also likes running.',
                'Selain berenang, Rina juga suka lari.',
              ),
              say(
                ['除了', '音乐', '以外', '，', '他', '也', '喜欢', '电影', '。'],
                'Besides music, he likes films too.',
                'Selain musik, dia juga suka film.',
              ),
              say(
                ['除了', '弟弟', '，', '大家', '都', '不', '喜欢', '这', '个', '游戏', '。'],
                'Nobody likes this game except my younger brother.',
                'Selain adik laki-laki, semua orang tidak suka game ini.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['除了', '足球', '以外', '，', '弟弟', '还', '喜欢', '篮球', '。'],
            'Besides football, my younger brother also likes basketball.',
            'Selain sepak bola, adik laki-laki juga suka basket.',
          ),
          distractors: ['都', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['星期天', '你', '喜欢', '做', '什么', '？'],
            'What do you like to do on Sundays?',
            'Hari Minggu kamu suka melakukan apa?',
          ),
          options: [
            say(
              ['我', '喜欢', '运动', '，', '比如', '游泳', '。'],
              'I like sport, for example swimming.',
              'Saya suka olahraga, misalnya berenang.',
            ),
            say(['我', '玩', '了', '半天', '。'], 'I played for ages.', 'Saya bermain lama sekali.'),
            say(['除了', '我', '。'], 'Except me.', 'Selain saya.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '半天', options: ['bàntián', 'bāntiān', 'bàntiān'] },
        {
          kind: K.Speak,
          sentence: say(
            ['除了', '音乐', '以外', '，', '我', '还', '喜欢', '运动', '。'],
            'Besides music, I also like sport.',
            'Selain musik, saya juga suka olahraga.',
          ),
        },
        { kind: K.Write, word: '半天', char: '半' },
        { kind: K.Match, words: ['游戏', '除了', '以外', '比如', '半天'] },
      ],
    },
    HSK3_U13_TEXT,
    {
      id: 'hsk3-u13-review',
      title: { en: 'Review: hobbies & music', id: 'Ulasan: hobi & musik' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '耳机', options: ['耳机', '声音', '画家'] },
        { kind: K.Listen, word: '名人', options: ['名人', '名字', '明天'] },
        { kind: K.ChooseMeaning, word: '受', options: ['受', '喜爱', '开心'] },
        {
          kind: K.Build,
          sentence: say(
            ['他', '一边', '唱', '歌', '，', '一边', '跳舞', '。'],
            'He sings while he dances.',
            'Dia bernyanyi sambil menari.',
          ),
          distractors: ['都', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['这', '位', '画家', '的', '画', '怎么样', '？'],
            "What are this painter's paintings like?",
            'Bagaimana lukisan pelukis ini?',
          ),
          options: [
            say(['我', '玩', '了', '半天', '游戏', '。'], 'I played games for ages.', 'Saya main game lama sekali.'),
            say(['很', '受', '大家', '喜爱', '。'], 'Everyone loves them.', 'Sangat disukai semua orang.'),
            say(['小', '狗', '叫', '了', '一', '声', '。'], 'The puppy barked once.', 'Anak anjing itu menggonggong sekali.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['除了', '音乐', '，', '你', '还', '对', '什么', '感兴趣', '？'],
            'Besides music, what else are you interested in?',
            'Selain musik, kamu tertarik pada apa lagi?',
          ),
          options: [
            say(['这', '段', '音乐', '很', '难听', '。'], 'This music sounds awful.', 'Musik ini tidak enak didengar.'),
            say(['我', '有', '新', '耳机', '。'], 'I have new headphones.', 'Saya punya earphone baru.'),
            say(
              ['我', '还', '对', '画', '感兴趣', '。'],
              'I am also interested in painting.',
              'Saya juga tertarik pada lukisan.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '兴趣', options: ['xìngqù', 'xīngqù', 'xìngqū'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '一边', '听', '音乐', '，', '一边', '看', '书', '。'],
            'I listen to music while reading.',
            'Saya membaca buku sambil mendengarkan musik.',
          ),
        },
        { kind: K.Write, word: '耳机', char: '耳' },
        { kind: K.Match, words: ['兴趣', '名人', '声音', '游戏', '半天'] },
      ],
    },
  ],
};
