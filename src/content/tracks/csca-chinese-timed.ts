import { Character, ExerciseKind as K, OverhearSetting, type Gap, type Passage, type Sentence, type Token, type Unit } from '../types';
import type { WordId } from '../words';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({
  tokens,
  gloss: { en, id },
});

/** gapOn blanks out `word` in line `line` of a cloze text, so the index stays right if the line is reworded. */
const gapOn = (lines: readonly Sentence[], line: number, word: WordId, options: readonly WordId[]): Gap => ({
  line,
  index: lines[line].tokens.indexOf(word),
  options,
});

/** TIPS is a two-line cloze on test strategy: pick the linking word that fits each gap. */
const TIPS: readonly Sentence[] = [
  say(
    ['做', '阅读', '题', '的', '时候', '，', '先', '看', '问题', '，', '然后', '回', '到', '文章', '里', '找', '关键', '词', '。'],
    'On reading questions, read the question first, then go back to the text for the key words.',
    'Saat mengerjakan soal bacaan, baca pertanyaannya dulu, lalu kembali ke teks mencari kata kunci.',
  ),
  say(
    ['如果', '一', '道', '题', '太', '难', '，', '可以', '先', '跳', '过', '，', '最后', '再', '回来', '做', '。'],
    'If a question is too hard, you can skip it and come back at the end.',
    'Kalau satu soal terlalu sulit, boleh dilewati dulu dan dikerjakan lagi di akhir.',
  ),
];

/** LAB is a cloze from a science text, where the gaps test words that look or mean alike. */
const LAB: readonly Sentence[] = [
  say(
    ['实验', '以前', '，', '我们', '先', '测', '了', '水', '的', '温度', '。'],
    'Before the experiment we first measured the water temperature.',
    'Sebelum percobaan kami mengukur suhu air dulu.',
  ),
  say(
    ['加热', '十', '分钟', '以后', '，', '水', '的', '温度', '提高', '了', '很', '多', '。'],
    'After ten minutes of heating, the water temperature had risen a lot.',
    'Setelah dipanaskan sepuluh menit, suhu air naik banyak.',
  ),
];

/** PARAGRAPH is the model paragraph for the insert task: two of its lines are taken out. */
const PARAGRAPH: readonly Sentence[] = [
  say(['电脑', '能', '做', '的', '事情', '越', '来', '越', '多', '。'], 'Computers can do more and more.', 'Komputer bisa melakukan semakin banyak hal.'),
  say(
    ['可是', '它', '其实', '只_zhi', '认识', '两', '个', '数字', '，', '零', '和', '一', '。'],
    'But in fact it only knows two digits, zero and one.',
    'Tetapi sebenarnya ia hanya mengenal dua angka, nol dan satu.',
  ),
  say(
    ['我们', '输入', '的', '文字', '和', '图片', '，', '都', '会', '先', '变成', '零', '和', '一', '。'],
    'The words and pictures we put in are all turned into zeros and ones first.',
    'Tulisan dan gambar yang kita masukkan semuanya diubah dulu menjadi nol dan satu.',
  ),
  say(
    ['电脑', '计算', '的', '速度', '非常', '快', '，', '一', '秒', '能', '计算', '很', '多', '次', '。'],
    'Computers calculate very fast, many times in one second.',
    'Komputer menghitung sangat cepat, berkali-kali dalam satu detik.',
  ),
  say(
    ['所以', '它', '看', '起来', '很', '聪明', '，', '其实', '是', '因为', '它', '算', '得', '又', '快', '又', '准', '。'],
    'So it looks clever, but really it is because it calculates fast and accurately.',
    'Jadi ia tampak pintar, padahal karena ia menghitung cepat dan tepat.',
  ),
];

/** COMPUTER is the challenge reading text, the same paragraph read as a whole. */
const COMPUTER: Passage = {
  title: { en: 'How a computer thinks', id: 'Cara komputer berpikir' },
  lines: PARAGRAPH.map((sentence) => ({ sentence })),
};

/**
 * CSCA_CHINESE_TIMED is the last unit of the study line's CSCA prep pack. With a clock on the desk,
 * Rizky and Ayu work through short mixed sets in the style of the CSCA Chinese test's six question
 * types (characters, word choice, word contrast, building a paragraph, completing sentences,
 * reading) and talk about pacing. It uses only the verified test facts (90 minutes, 80 questions)
 * and makes no claim about how many questions each type has or how answers are scored. It teaches
 * no new words; every item is original.
 */
export const CSCA_CHINESE_TIMED: Unit = {
  id: 'csca-chinese-timed',
  level: 5,
  title: { en: 'Timed practice', id: 'Latihan berwaktu' },
  scene: {
    en: 'With a clock on the desk, Rizky and Ayu work through short mixed sets at test pace',
    id: 'Dengan jam di meja, Rizky dan Ayu mengerjakan set soal campuran dengan tempo ujian',
  },
  goal: {
    en: 'I can work through a mixed set of CSCA-style Chinese questions at a steady pace and know when to move on.',
    id: 'Saya bisa mengerjakan set soal campuran gaya CSCA dengan tempo stabil dan tahu kapan harus lanjut.',
  },
  emblem: '时',
  lessons: [
    {
      id: 'csca-chinese-timed-l1',
      title: {
        en: 'CSCA set: characters and words',
        id: 'Set CSCA: karakter dan kata',
      },
      teaches: [],
      exercises: [
        {
          kind: K.ChooseHanzi,
          word: '检查',
          options: ['检查', '危险', '经验'],
        },
        { kind: K.ChooseHanzi, word: '清楚', options: ['情况', '清楚', '请'] },
        {
          kind: K.Contrast,
          words: ['发明', '发现'],
          note: {
            en: '发明 is to invent something that did not exist before (paper, the phone). 发现 is to discover or notice something that was already there (a mistake, a rule of nature).',
            id: '发明 berarti menciptakan sesuatu yang sebelumnya belum ada (kertas, telepon). 发现 berarti menemukan atau menyadari sesuatu yang sudah ada (kesalahan, hukum alam).',
          },
          sentence: say(
            ['两', '千', '多', '年', '前', '，', '中国', '人', '就', '发明', '了', '做', '纸', '的', '方法', '。'],
            'Over two thousand years ago people in China invented a way to make paper.',
            'Lebih dari dua ribu tahun lalu orang Tiongkok menemukan cara membuat kertas.',
          ),
        },
        {
          kind: K.Contrast,
          words: ['减少', '降低'],
          note: {
            en: '降低 is for things that go down a scale: temperature, price, level, height. 减少 is for amounts you can count going down: people, time, mistakes.',
            id: '降低 dipakai untuk hal yang turun dalam skala: suhu, harga, tingkat, tinggi. 减少 dipakai untuk jumlah yang bisa dihitung berkurang: orang, waktu, kesalahan.',
          },
          sentence: say(['晚上', '的', '温度', '降低', '了', '很', '多', '。'], 'The temperature dropped a lot at night.', 'Suhu malam hari turun banyak.'),
        },
        {
          kind: K.Cloze,
          lines: TIPS,
          gaps: [gapOn(TIPS, 0, '然后', ['然后', '虽然', '因为']), gapOn(TIPS, 1, '如果', ['如果', '但是', '所以'])],
        },
      ],
    },
    {
      id: 'csca-chinese-timed-l2',
      title: {
        en: 'CSCA set: building a paragraph',
        id: 'Set CSCA: menyusun paragraf',
      },
      teaches: [],
      exercises: [
        {
          kind: K.Order,
          hint: {
            en: 'Put the sentences in order to make one paragraph.',
            id: 'Urutkan kalimat menjadi satu paragraf.',
          },
          items: [
            say(
              ['在', '古代', '，', '人', '们', '把', '字', '写', '在', '竹子', '上', '。'],
              'Long ago people wrote on bamboo.',
              'Dulu orang menulis di bambu.',
            ),
            say(
              ['可是', '竹子', '太', '重', '，', '用', '起来', '不', '方便', '。'],
              'But bamboo was too heavy to use easily.',
              'Tetapi bambu terlalu berat dan tidak praktis.',
            ),
            say(
              ['后来', '，', '人', '们', '开始', '用', '纸', '写', '字', '。'],
              'Later people began to write on paper.',
              'Kemudian orang mulai menulis di kertas.',
            ),
            say(
              ['从', '那', '以后', '，', '读书', '的', '人', '越', '来', '越', '多', '。'],
              'From then on, more and more people read.',
              'Sejak itu orang yang membaca semakin banyak.',
            ),
          ],
        },
        {
          kind: K.Insert,
          lines: PARAGRAPH,
          removed: [1, 3],
          extra: [
            say(
              ['很', '多', '人', '每', '天', '都', '用', '手机', '听', '音乐', '。'],
              'Many people listen to music on their phones every day.',
              'Banyak orang mendengarkan musik di ponsel setiap hari.',
            ),
          ],
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Ayu,
          audio: say(
            [
              '里兹基',
              '，',
              '我',
              '刚才',
              '做',
              '了',
              '二',
              '十',
              '道',
              '题',
              '，',
              '用',
              '了',
              '半',
              '个',
              '小时',
              '，',
              '太',
              '慢',
              '了',
              '！',
              '真',
              '的',
              '考试',
              '，',
              '一',
              '道',
              '题',
              '差不多',
              '只有',
              '一',
              '分钟',
              '。',
            ],
            'Rizky, I just did twenty questions and it took half an hour. Too slow! In the real test it’s only about a minute a question.',
            'Rizky, aku barusan mengerjakan dua puluh soal dan butuh setengah jam. Terlalu lambat! Di tes sungguhan, satu soal kira-kira cuma satu menit.',
          ),
          question: {
            en: 'What is Ayu worried about?',
            id: 'Apa yang dikhawatirkan Ayu?',
          },
          options: [
            {
              en: 'She is working too slowly',
              id: 'Dia mengerjakan terlalu lambat',
            },
            {
              en: 'She got most answers wrong',
              id: 'Sebagian besar jawabannya salah',
            },
            { en: 'She lost her practice book', id: 'Buku latihannya hilang' },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: {
              en: 'Pacing the CSCA Chinese test',
              id: 'Mengatur tempo tes bahasa Mandarin CSCA',
            },
            body: {
              en: 'The CSCA Chinese test gives you 90 minutes for 80 multiple-choice questions, so on average you have a little over one minute per question. How many questions each type has has not been published, so plan by the clock, not by question type. Practise in short sets with a timer, for example ten mixed questions in eleven minutes, and notice which types slow you down. If one question takes too long, move on and come back if time is left, as far as the test system allows. Check the official CSCA notice at csca.cn for the current rules of the online test.',
              id: 'Tes bahasa Mandarin CSCA memberi 90 menit untuk 80 soal pilihan ganda, jadi rata-rata sedikit lebih dari satu menit per soal. Jumlah soal tiap jenis belum diumumkan, jadi atur waktumu berdasarkan jam, bukan jenis soal. Berlatihlah dalam set pendek dengan pengatur waktu, misalnya sepuluh soal campuran dalam sebelas menit, dan perhatikan jenis soal mana yang membuatmu lambat. Kalau satu soal terlalu lama, lanjut dulu dan kembali jika masih ada waktu, sejauh sistem tesnya mengizinkan. Periksa pengumuman resmi CSCA di csca.cn untuk aturan tes daring yang berlaku.',
            },
            example: say(
              ['九', '十', '分钟', '，', '八', '十', '道', '题', '，', '一', '道', '题', '一', '分钟', '左右', '。'],
              'Ninety minutes, eighty questions: about a minute a question.',
              'Sembilan puluh menit, delapan puluh soal: kira-kira satu menit per soal.',
            ),
          },
        },
      ],
    },
    {
      id: 'csca-chinese-timed-l3',
      title: { en: 'Keeping pace with Ayu', id: 'Menjaga tempo bersama Ayu' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Ayu,
          history: [],
          prompt: say(
            [
              '我们',
              '说',
              '好',
              '二',
              '十',
              '分钟',
              '做',
              '二',
              '十',
              '道',
              '题',
              '，',
              '现在',
              '已经',
              '过',
              '了',
              '十',
              '分钟',
              '，',
              '你',
              '做',
              '了',
              '几',
              '道',
              '？',
            ],
            'We said twenty questions in twenty minutes. Ten minutes are gone. How many have you done?',
            'Kita sepakat dua puluh soal dalam dua puluh menit. Sudah lewat sepuluh menit, kamu sudah berapa?',
          ),
          options: [
            {
              reply: say(
                ['我', '做', '了', '十', '二', '道', '，', '比', '计划', '快', '一点儿', '。'],
                'Twelve, a bit ahead of plan.',
                'Dua belas, sedikit lebih cepat dari rencana.',
              ),
            },
            {
              reply: say(['我', '还', '在', '看', '第', '一', '道', '题', '。'], 'I’m still on the first one.', 'Aku masih di soal pertama.'),
              reaction: say(
                ['一', '道', '题', '看', '十', '分钟', '可', '不行', '，', '先', '往', '下', '做', '吧', '。'],
                'Ten minutes on one question won’t do. Move on.',
                'Sepuluh menit untuk satu soal tidak bisa. Lanjut dulu.',
              ),
            },
            {
              reply: say(
                ['二', '十', '分钟', '太', '长', '了', '，', '我', '想', '先', '去', '吃', '饭', '。'],
                'Twenty minutes is too long, I want to eat first.',
                'Dua puluh menit terlalu lama, aku mau makan dulu.',
              ),
              reaction: say(
                ['先', '做', '完', '再', '吃', '，', '考试', '的', '时候', '可', '不', '能', '离开', '座位', '。'],
                'Finish first, then eat. You can’t leave your seat in the test.',
                'Selesaikan dulu baru makan. Saat tes tidak boleh meninggalkan tempat duduk.',
              ),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Ayu,
          history: [],
          prompt: say(
            ['第', '十', '五', '题', '我', '怎么', '也', '选', '不', '出来', '，', '怎么办', '？'],
            'I just can’t choose on question fifteen. What do I do?',
            'Soal nomor lima belas aku benar-benar tidak bisa memilih. Bagaimana?',
          ),
          options: [
            {
              reply: say(
                ['先', '往', '下', '做', '，', '最后', '有时', '间', '再', '回来', '看', '。'],
                'Move on and come back at the end if there’s time.',
                'Lanjut dulu, nanti kalau ada waktu kembali lagi.',
              ),
            },
            {
              reply: say(
                ['我们', '再', '花', '十', '分钟', '一起', '想', '想', '。'],
                'Let’s spend another ten minutes on it together.',
                'Kita pikirkan sepuluh menit lagi bersama.',
              ),
              reaction: say(
                ['那', '后面', '的', '题', '就', '来不及', '做', '了', '。'],
                'Then there won’t be time for the rest.',
                'Nanti soal berikutnya tidak sempat dikerjakan.',
              ),
            },
            {
              reply: say(
                ['这', '道', '题', '太', '难', '，', '我们', '别', '练', '了', '。'],
                'It’s too hard, let’s stop practising.',
                'Soalnya terlalu sulit, kita berhenti latihan saja.',
              ),
              reaction: say(
                ['别', '放弃', '，', '难', '的', '题', '以后', '还', '会', '有', '，', '现在', '正好', '练', '一', '练', '。'],
                'Don’t give up. There will be more hard ones, so this is good practice.',
                'Jangan menyerah. Soal sulit akan ada lagi, jadi ini latihan yang pas.',
              ),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Advisor,
          prompt: say(
            ['考试', '的', '时候', '，', '你', '怎么', '安排', '时间', '？'],
            'How do you plan your time in the test?',
            'Bagaimana kamu mengatur waktu saat tes?',
          ),
          options: [
            say(
              ['一', '道', '题', '一', '分钟', '左右', '，', '难', '的', '先', '跳', '过', '。'],
              'About a minute a question, and I skip the hard ones first.',
              'Kira-kira satu menit per soal, yang sulit dilewati dulu.',
            ),
            say(['我', '先', '把', '最', '难', '的', '题', '做', '完', '。'], 'I finish the hardest ones first.', 'Aku selesaikan yang paling sulit dulu.'),
            say(
              ['我', '不', '看', '时间', '，', '做', '到', '哪儿', '算', '哪儿', '。'],
              'I don’t look at the time, I just get as far as I get.',
              'Aku tidak lihat jam, sampai mana saja.',
            ),
          ],
          answer: 0,
        },
        {
          kind: K.Speak,
          sentence: say(
            ['一', '道', '题', '一', '分钟', '左右', '，', '难', '的', '先', '跳', '过', '。'],
            'About a minute a question; skip the hard ones first.',
            'Kira-kira satu menit per soal; yang sulit dilewati dulu.',
          ),
        },
      ],
    },
    {
      id: 'csca-chinese-timed-l4',
      title: {
        en: 'Challenge: CSCA mini test',
        id: 'Tantangan: tes mini CSCA',
      },
      teaches: [],
      exercises: [
        {
          kind: K.ChooseHanzi,
          word: '经验',
          options: ['检查', '经验', '危险'],
        },
        {
          kind: K.Contrast,
          words: ['发明', '发现'],
          note: {
            en: 'Here the rule was already there to be found, so it is 发现, not 发明.',
            id: 'Di sini aturannya sudah ada dan tinggal ditemukan, jadi pakai 发现, bukan 发明.',
          },
          sentence: say(
            ['做', '实验', '的', '时候', '，', '我们', '发现', '了', '一', '个', '规律', '。'],
            'During the experiment we discovered a pattern.',
            'Saat percobaan kami menemukan sebuah pola.',
          ),
        },
        {
          kind: K.Cloze,
          lines: LAB,
          gaps: [gapOn(LAB, 0, '温度', ['温度', '速度', '态度']), gapOn(LAB, 1, '提高', ['提高', '增加', '提前'])],
        },
        {
          kind: K.ReadPassage,
          passage: COMPUTER,
          part: { index: 1, of: 2 },
          question: {
            prompt: say(['电脑', '认识', '哪', '两', '个', '数字', '？'], 'Which two digits does a computer know?', 'Dua angka apa yang dikenal komputer?'),
            options: [
              say(['零', '和', '一'], 'Zero and one', 'Nol dan satu'),
              say(['一', '和', '二'], 'One and two', 'Satu dan dua'),
              say(['零', '和', '十'], 'Zero and ten', 'Nol dan sepuluh'),
            ],
            answer: 0,
          },
        },
        {
          kind: K.ReadPassage,
          passage: COMPUTER,
          part: { index: 2, of: 2 },
          question: {
            prompt: say(
              ['作者', '认为', '电脑', '为什么', '看', '起来', '很', '聪明', '？'],
              'Why, according to the writer, does a computer look clever?',
              'Menurut penulis, mengapa komputer tampak pintar?',
            ),
            options: [
              say(['因为', '它', '算', '得', '又', '快', '又', '准'], 'Because it calculates fast and accurately', 'Karena menghitung cepat dan tepat'),
              say(['因为', '它', '会', '自己', '思考'], 'Because it can think for itself', 'Karena bisa berpikir sendiri'),
              say(['因为', '它', '认识', '很', '多', '汉字'], 'Because it knows many characters', 'Karena mengenal banyak karakter'),
            ],
            answer: 0,
          },
        },
        {
          kind: K.Build,
          sentence: say(['考试', '的', '时候', '要', '注意', '时间', '。'], 'Watch the time during the test.', 'Saat tes harus memperhatikan waktu.'),
          distractors: ['温度', '速度'],
        },
        {
          kind: K.Speak,
          sentence: say(
            ['九', '十', '分钟', '，', '八', '十', '道', '题', '，', '一', '道', '题', '一', '分钟', '左右', '。'],
            'Ninety minutes, eighty questions: about a minute a question.',
            'Sembilan puluh menit, delapan puluh soal: kira-kira satu menit per soal.',
          ),
        },
      ],
    },
  ],
};
