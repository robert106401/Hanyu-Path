import {
  Character,
  ExerciseKind as K,
  MaterialKind,
  OverhearSetting,
  type Gap,
  type Material,
  type Sentence,
  type Token,
  type Unit,
} from "../types";
import type { WordId } from "../words";

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({
  tokens,
  gloss: { en, id },
});

/**
 * SIGNALS is Ms Zhou's chart of linking words, one job per row: result, contrast, addition,
 * example and steps. A symbol for the job is drawn beside each row.
 */
const SIGNALS: Material = {
  kind: MaterialKind.Notice,
  title: say(
    ["一", "段", "文字", "里", "的", "连接", "词"],
    "Linking words in a paragraph",
    "Kata penghubung dalam paragraf",
  ),
  rows: [
    {
      words: say(
        ["因此", "，", "于是", "，", "所以"],
        "therefore, so, so",
        "karena itu, maka, jadi",
      ),
      side: "→",
    },
    {
      words: say(
        ["然而", "，", "但是", "，", "不过"],
        "however, but, but",
        "namun, tetapi, tapi",
      ),
      side: "↔",
    },
    {
      words: say(
        ["而且", "，", "并且", "，", "此外"],
        "and also, moreover, besides",
        "lagi pula, serta, selain itu",
      ),
      side: "+",
    },
    {
      words: say(
        ["例如", "，", "比如"],
        "for example, such as",
        "misalnya, contohnya",
      ),
      side: "…",
    },
    {
      words: say(
        ["首先", "，", "其次", "，", "最后"],
        "first, next, finally",
        "pertama, kedua, terakhir",
      ),
      side: "1 · 2 · 3",
    },
  ],
};

/** COMPUTER is a short science paragraph whose linking words become the gaps of a cloze. */
const COMPUTER = [
  say(
    [
      "计算机",
      "的",
      "速度",
      "越",
      "来",
      "越",
      "快",
      "，",
      "因此",
      "很",
      "多",
      "研究",
      "都",
      "离",
      "不",
      "开",
      "它",
      "。",
    ],
    "Computers keep getting faster, so a lot of research cannot do without them.",
    "Komputer makin cepat, karena itu banyak penelitian tidak bisa lepas darinya.",
  ),
  say(
    ["然而", "，", "计算机", "并", "不", "会", "自己", "思考", "。"],
    "However, computers cannot think for themselves.",
    "Namun, komputer sama sekali tidak bisa berpikir sendiri.",
  ),
  say(
    ["它", '只_zhi', "能", "按照", "人", "写", "好", "的", "程序", "工作", "。"],
    "They can only work by the programs people have written.",
    "Komputer hanya bisa bekerja menurut program yang ditulis manusia.",
  ),
];

/** HISTORY is a short humanities paragraph; two of its sentences are taken out for the learner to put back. */
const HISTORY = [
  say(
    ["汉字", "的", "历史", "很", "长", "。"],
    "Chinese characters have a long history.",
    "Aksara Mandarin punya sejarah panjang.",
  ),
  say(
    [
      "例如",
      "，",
      "有",
      "的",
      "字",
      "已经",
      "用",
      "了",
      "三",
      "千",
      "多",
      "年",
      "。",
    ],
    "For example, some characters have been in use for over three thousand years.",
    "Misalnya, ada karakter yang sudah dipakai lebih dari tiga ribu tahun.",
  ),
  say(
    [
      "然而",
      "，",
      "今天",
      "的",
      "汉字",
      "跟",
      "古代",
      "的",
      "不",
      "完全",
      "一样",
      "。",
    ],
    "However, today's characters are not quite the same as the ancient ones.",
    "Namun, karakter sekarang tidak sepenuhnya sama dengan yang kuno.",
  ),
  say(
    [
      "因此",
      "，",
      "读",
      "古代",
      "的",
      "书",
      "，",
      "需要",
      "专门",
      "学习",
      "。",
    ],
    "So reading ancient books takes special study.",
    "Karena itu, membaca buku kuno perlu belajar khusus.",
  ),
];

/** gap blanks the first use of word in line of lines, offering options. */
const gap = (
  lines: readonly Sentence[],
  line: number,
  word: WordId,
  options: readonly WordId[],
): Gap => ({
  line,
  index: lines[line].tokens.indexOf(word),
  options,
});

/**
 * CSCA_CHINESE_LOGIC is unit 3 of the study line's CSCA prep pack. Ms Zhou shows how linking words
 * carry a paragraph, and Rizky and Ayu rebuild short science and humanities paragraphs: the skill
 * behind the outline's paragraph-building and sentence-completion question types (选词成段, 补全语句).
 * It teaches no new words; every item is original practice, not an official question.
 */
export const CSCA_CHINESE_LOGIC: Unit = {
  id: "csca-chinese-logic",
  level: 5,
  title: { en: "Following a paragraph", id: "Memahami alur paragraf" },
  scene: {
    en: "Ms Zhou shows how linking words carry a paragraph, and Rizky and Ayu rebuild short science and history texts",
    id: "Bu Zhou menunjukkan bagaimana kata penghubung membawa alur paragraf, lalu Rizky dan Ayu menyusun ulang teks pendek sains dan sejarah",
  },
  goal: {
    en: "I can follow cause, contrast and addition in a short paragraph and put its sentences back in order.",
    id: "Saya bisa mengikuti sebab-akibat, pertentangan, dan tambahan dalam paragraf pendek serta menyusun kalimatnya kembali.",
  },
  emblem: "段",
  lessons: [
    {
      id: "csca-chinese-logic-l1",
      title: { en: "Linking words", id: "Kata penghubung" },
      teaches: [],
      exercises: [
        {
          kind: K.ChooseMeaning,
          word: "因此",
          options: ["然而", "因此", "此外"],
        },
        {
          kind: K.ChooseMeaning,
          word: "尽管",
          options: ["尽管", "否则", "于是"],
        },
        { kind: K.Match, words: ["因此", "然而", "并且", "例如", "否则"] },
        {
          kind: K.Build,
          sentence: say(
            ["他", "很", "努力", "，", "因此", "成绩", "提高", "了", "。"],
            "He worked hard, so his marks went up.",
            "Dia rajin, karena itu nilainya naik.",
          ),
          distractors: ["然而", "例如"],
        },
      ],
    },
    {
      id: "csca-chinese-logic-l2",
      title: {
        en: "Ms Zhou's linking chart",
        id: "Bagan kata penghubung Bu Zhou",
      },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: SIGNALS,
          question: say(
            [
              "前面",
              "和",
              "后面",
              "的",
              "意思",
              "相反",
              "，",
              "用",
              "哪",
              "一",
              "行",
              "？",
            ],
            "When what follows goes against what came before, which row do you use?",
            "Kalau bagian belakang berlawanan dengan bagian depan, pakai baris mana?",
          ),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: SIGNALS,
          question: say(
            [
              "后面",
              "要",
              "说",
              "一",
              "个",
              "例子",
              "，",
              "用",
              "哪",
              "一",
              "行",
              "？",
            ],
            "When an example comes next, which row do you use?",
            "Kalau berikutnya ada contoh, pakai baris mana?",
          ),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Advisor,
          audio: say(
            [
              "读",
              "一",
              "段",
              "文字",
              "的",
              "时候",
              "，",
              "先",
              "找",
              "连接",
              "词",
              "。",
              "看",
              "到",
              "然而",
              "，",
              "就",
              "知道",
              "后面",
              "的",
              "意思",
              "跟",
              "前面",
              "不",
              "一样",
              "。",
            ],
            "When you read a paragraph, look for the linking words first. When you see 然而, you know what follows differs from what came before.",
            "Saat membaca paragraf, cari kata penghubungnya dulu. Kalau melihat 然而, kamu tahu bagian berikutnya berbeda dari sebelumnya.",
          ),
          question: {
            en: "What does Ms Zhou say 然而 tells you?",
            id: "Menurut Bu Zhou, 然而 memberi tahu apa?",
          },
          options: [
            {
              en: "What follows goes against what came before",
              id: "Bagian berikutnya berlawanan dengan sebelumnya",
            },
            {
              en: "A list of examples is coming",
              id: "Akan ada daftar contoh",
            },
            {
              en: "The paragraph is about to end",
              id: "Paragrafnya akan segera selesai",
            },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: {
              en: "Reading a paragraph's logic",
              id: "Membaca logika paragraf",
            },
            body: {
              en: "Third-party guides to the CSCA Chinese outline list question types where you choose words to build a paragraph (选词成段) and complete sentences (补全语句). Both check whether you follow the logic between sentences. Humanities and science texts lean on the same few signals: result (因此, 于是), contrast (然而, 但是), addition (而且, 此外), examples (例如) and steps (首先, 其次, 最后). The items here are our own practice; check the official CSCA notice for the current format.",
              id: "Panduan pihak ketiga tentang kisi-kisi bahasa Mandarin CSCA menyebut jenis soal memilih kata untuk menyusun paragraf (选词成段) dan melengkapi kalimat (补全语句). Keduanya menguji apakah kamu bisa mengikuti logika antarkalimat. Teks humaniora dan sains memakai sinyal yang sama: akibat (因此, 于是), pertentangan (然而, 但是), tambahan (而且, 此外), contoh (例如), dan urutan langkah (首先, 其次, 最后). Soal di sini latihan buatan kami; cek pengumuman resmi CSCA untuk format terbaru.",
            },
            example: say(
              [
                "看",
                "到",
                "然而",
                "，",
                "后面",
                "的",
                "意思",
                "就",
                "要",
                "变",
                "了",
                "。",
              ],
              "When you see 然而, the meaning is about to turn.",
              "Kalau melihat 然而, artinya akan berbalik.",
            ),
          },
        },
      ],
    },
    {
      id: "csca-chinese-logic-l3",
      title: {
        en: "Rebuild a paragraph with Ayu",
        id: "Menyusun paragraf bersama Ayu",
      },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Ayu,
          history: [],
          prompt: say(
            [
              "这",
              "段",
              "文字",
              "先",
              "说",
              "原因",
              "，",
              "后面",
              "说",
              "结果",
              "。",
              "中间",
              "用",
              "哪",
              "个",
              "词",
              "连接",
              "？",
            ],
            "This paragraph gives the cause first and the result after. Which word links them?",
            "Paragraf ini menyebut sebab dulu, lalu akibatnya. Kata apa yang menghubungkannya?",
          ),
          options: [
            {
              reply: say(
                ["用", "因此", "，", "后面", "是", "结果", "。"],
                "因此, because a result follows.",
                "Pakai 因此, karena setelahnya akibat.",
              ),
            },
            {
              reply: say(["用", "然而", "。"], "然而.", "Pakai 然而."),
              reaction: say(
                [
                  "然而",
                  "后面",
                  "的",
                  "意思",
                  "是",
                  "相反",
                  "的",
                  "，",
                  "这里",
                  "不",
                  "是",
                  "啊",
                  "。",
                ],
                "After 然而 the meaning turns the other way, and here it does not.",
                "Setelah 然而 artinya berbalik, di sini kan tidak.",
              ),
            },
            {
              reply: say(["用", "例如", "。"], "例如.", "Pakai 例如."),
              reaction: say(
                [
                  "例如",
                  "后面",
                  "是",
                  "例子",
                  "，",
                  "这里",
                  "说",
                  "的",
                  "是",
                  "结果",
                  "。",
                ],
                "例如 brings an example; this is a result.",
                "Setelah 例如 ada contoh, di sini yang dibahas akibat.",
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
            [
              "这",
              "几",
              "个",
              "句子",
              "的",
              "顺序",
              "乱",
              "了",
              "，",
              "先",
              "放",
              "哪",
              "句",
              "？",
            ],
            "These sentences are out of order. Which goes first?",
            "Urutan kalimat-kalimat ini kacau. Yang mana duluan?",
          ),
          options: [
            {
              reply: say(
                [
                  "先",
                  "找",
                  "首先",
                  "，",
                  "再",
                  "找",
                  "其次",
                  "和",
                  "最后",
                  "。",
                ],
                "Find 首先 first, then 其次 and 最后.",
                "Cari 首先 dulu, lalu 其次 dan 最后.",
              ),
            },
            {
              reply: say(
                ["先", "放", "最", "长", "的", "那", "句", "。"],
                "Put the longest one first.",
                "Taruh yang paling panjang duluan.",
              ),
              reaction: say(
                [
                  "长",
                  "不",
                  "长",
                  "没有",
                  "关系",
                  "，",
                  "要",
                  "看",
                  "意思",
                  "。",
                ],
                "Length doesn't matter; look at the meaning.",
                "Panjang pendek tidak penting, lihat artinya.",
              ),
            },
            {
              reply: say(
                ["随便", "放", "吧", "。"],
                "Put them any way.",
                "Taruh sembarang saja.",
              ),
              reaction: say(
                [
                  "那",
                  "可",
                  "不",
                  "行",
                  "，",
                  "意思",
                  "会",
                  "不",
                  "清楚",
                  "的",
                  "。",
                ],
                "That won't do; the meaning won't be clear.",
                "Tidak bisa begitu, nanti artinya tidak jelas.",
              ),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Advisor,
          prompt: say(
            ["这", "道", "题", "你", "为什么", "选", "否则", "？"],
            "Why did you choose 否则 for this one?",
            "Kenapa kamu memilih 否则 untuk soal ini?",
          ),
          options: [
            say(
              [
                "因为",
                "后面",
                "说",
                "的",
                "是",
                "不",
                "这样",
                "做",
                "的",
                "结果",
                "。",
              ],
              "Because what follows is what happens if you do not do it.",
              "Karena setelahnya akibat kalau tidak melakukannya.",
            ),
            say(
              ["因为", "否则", "是", "我", "最", "喜欢", "的", "词", "。"],
              "Because 否则 is my favourite word.",
              "Karena 否则 kata favorit saya.",
            ),
            say(
              ["因为", "后面", "是", "一", "个", "例子", "。"],
              "Because an example follows.",
              "Karena setelahnya ada contoh.",
            ),
          ],
          answer: 0,
        },
        {
          kind: K.Speak,
          sentence: say(
            ["看", "到", "因此", "，", "后面", "就", "是", "结果", "。"],
            "When you see 因此, a result follows.",
            "Kalau melihat 因此, setelahnya adalah akibat.",
          ),
        },
      ],
    },
    {
      id: "csca-chinese-logic-l4",
      title: {
        en: "Challenge: follow the logic",
        id: "Tantangan: ikuti logikanya",
      },
      teaches: [],
      exercises: [
        {
          kind: K.Cloze,
          lines: COMPUTER,
          gaps: [
            gap(COMPUTER, 0, "因此", ["然而", "因此", "例如", "尽管"]),
            gap(COMPUTER, 1, "然而", ["于是", "并且", "然而", "否则"]),
          ],
        },
        {
          kind: K.Insert,
          lines: HISTORY,
          removed: [1, 3],
          extra: [
            say(
              ["此外", "，", "我", "很", "喜欢", "吃", "饺子", "。"],
              "Besides, I really like dumplings.",
              "Selain itu, saya suka sekali makan pangsit.",
            ),
          ],
        },
        {
          kind: K.Order,
          items: [
            say(
              ["首先", "，", "仔细", "阅读", "实验", "的", "要求", "。"],
              "First, read the lab instructions carefully.",
              "Pertama, baca petunjuk praktikum dengan teliti.",
            ),
            say(
              ["其次", "，", "准备", "好", "需要", "的", "东西", "。"],
              "Next, get everything you need ready.",
              "Kedua, siapkan barang yang diperlukan.",
            ),
            say(
              [
                "然后",
                "，",
                "按照",
                "顺序",
                "做",
                "实验",
                "，",
                "把",
                "数据",
                "记",
                "下来",
                "。",
              ],
              "Then do the experiment in order and note down the data.",
              "Lalu lakukan percobaan sesuai urutan dan catat datanya.",
            ),
            say(
              ["最后", "，", "分析", "数据", "，", "写", "出", "结论", "。"],
              "Finally, analyse the data and write the conclusion.",
              "Terakhir, analisis data dan tulis kesimpulannya.",
            ),
          ],
          hint: { en: "Steps of a lab class", id: "Langkah-langkah praktikum" },
        },
        {
          kind: K.ReadPassage,
          passage: {
            lines: [
              {
                sentence: say(
                  [
                    "很",
                    "多",
                    "人",
                    "认为",
                    "，",
                    "学习",
                    "外语",
                    "越",
                    "早",
                    "越",
                    "好",
                    "。",
                  ],
                  "Many people think the earlier you learn a foreign language, the better.",
                  "Banyak orang berpendapat makin dini belajar bahasa asing makin baik.",
                ),
              },
              {
                sentence: say(
                  [
                    "然而",
                    "，",
                    "也",
                    "有",
                    "研究",
                    "发现",
                    "，",
                    "大人",
                    "学",
                    "得",
                    "并",
                    "不",
                    "慢",
                    "。",
                  ],
                  "However, some research has found that adults do not learn slowly at all.",
                  "Namun, ada juga penelitian yang menemukan orang dewasa sama sekali tidak lambat belajar.",
                ),
              },
              {
                sentence: say(
                  [
                    "因此",
                    "，",
                    "重要",
                    "的",
                    "不",
                    "是",
                    "什么",
                    "时候",
                    "开始",
                    "，",
                    "而",
                    "是",
                    "能",
                    "不",
                    "能",
                    "坚持",
                    "。",
                  ],
                  "So what matters is not when you start but whether you keep going.",
                  "Jadi yang penting bukan kapan mulai, melainkan bisa bertahan atau tidak.",
                ),
              },
            ],
          },
          question: {
            prompt: say(
              ["这", "段", "文字", "的", "观点", "是", "什么", "？"],
              "What is the view of this paragraph?",
              "Apa pendapat paragraf ini?",
            ),
            options: [
              say(
                ["能", "不", "能", "坚持", "最", "重要", "。"],
                "Keeping going matters most.",
                "Bertahan itu yang paling penting.",
              ),
              say(
                ["学习", "外语", "越", "早", "越", "好", "。"],
                "The earlier you learn a language, the better.",
                "Makin dini belajar bahasa makin baik.",
              ),
              say(
                ["大人", "学", "外语", "很", "慢", "。"],
                "Adults learn languages slowly.",
                "Orang dewasa lambat belajar bahasa.",
              ),
            ],
            answer: 0,
          },
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Ayu,
          audio: say(
            [
              "我",
              "发现",
              "了",
              "！",
              "先",
              "找",
              "连接",
              "词",
              "，",
              "一",
              "段",
              "文字",
              "的",
              "意思",
              "就",
              "清楚",
              "多",
              "了",
              "。",
              "我们",
              "明天",
              "再",
              "练",
              "一",
              "套",
              "吧",
              "！",
            ],
            "I've got it! If you find the linking words first, a paragraph gets much clearer. Let's do another set tomorrow!",
            "Aku paham sekarang! Kalau cari kata penghubungnya dulu, arti paragraf jadi jauh lebih jelas. Besok kita latihan satu set lagi ya!",
          ),
          question: { en: "What helped Ayu?", id: "Apa yang membantu Ayu?" },
          options: [
            {
              en: "Finding the linking words first",
              id: "Mencari kata penghubung dulu",
            },
            {
              en: "Reading the questions last",
              id: "Membaca soal paling akhir",
            },
            { en: "Translating every word", id: "Menerjemahkan setiap kata" },
          ],
          answer: 0,
        },
        {
          kind: K.Speak,
          sentence: say(
            [
              "首先",
              "找",
              "连接",
              "词",
              "，",
              "然后",
              "再",
              "看",
              "意思",
              "。",
            ],
            "First find the linking words, then look at the meaning.",
            "Pertama cari kata penghubung, lalu lihat artinya.",
          ),
        },
      ],
    },
  ],
};
