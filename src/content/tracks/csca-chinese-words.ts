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
 * PAIRS is Ms Zhou's slide of close word pairs, each shown with the partner words it usually takes.
 * The two words of a row are drawn beside it.
 */
const PAIRS: Material = {
  kind: MaterialKind.Screen,
  title: say(
    ["周老师", "的", "选", "词", "方法"],
    "Ms Zhou's way to pick words",
    "Cara Bu Zhou memilih kata",
  ),
  rows: [
    {
      words: say(
        ["适合", "你", "，", "衣服", "很", "合适"],
        "suits you; the clothes fit well",
        "cocok untukmu; bajunya pas",
      ),
      side: "适合 · 合适",
    },
    {
      words: say(
        ["改变", "计划", "，", "天气", "变化"],
        "change a plan; the weather changes",
        "mengubah rencana; cuaca berubah",
      ),
      side: "改变 · 变化",
    },
    {
      words: say(
        ["提高", "水平", "，", "增加", "人数"],
        "raise the level; add people",
        "meningkatkan kemampuan; menambah jumlah orang",
      ),
      side: "提高 · 增加",
    },
    {
      words: say(
        ["了解", "情况", "，", "理解", "别人"],
        "know the situation; understand others",
        "tahu keadaannya; memahami orang lain",
      ),
      side: "了解 · 理解",
    },
    {
      words: say(
        ["发现", "问题", "，", "发明", "电话"],
        "find a problem; invent the telephone",
        "menemukan masalah; menciptakan telepon",
      ),
      side: "发现 · 发明",
    },
  ],
};

const STORY = [
  say(
    [
      "他",
      "以前",
      "在",
      "中国",
      "学习",
      "过_guo",
      "一",
      "年",
      "，",
      "这",
      "段",
      "经历",
      "让",
      "他",
      "改变",
      "了",
      "很",
      "多",
      "。",
    ],
    "He once studied in China for a year, and that time changed him a lot.",
    "Dia pernah belajar di Tiongkok setahun, dan pengalaman itu banyak mengubah dirinya.",
  ),
  say(
    ["现在", "他", "对", "中国", "的", "情况", "很", "了解", "。"],
    "Now he knows a lot about how things are in China.",
    "Sekarang dia sangat paham keadaan di Tiongkok.",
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
 * CSCA_CHINESE_WORDS is unit 2 of the study line's CSCA prep pack. In Ms Zhou's online class Rizky
 * learns to choose between words with close meanings by the words around them, the skill behind the
 * outline's gap-filling and word-choice question types (选词填空, 辨析词语); Ayu quizzes him with pairs.
 * It teaches no new words; every item is original practice, not an official question.
 */
export const CSCA_CHINESE_WORDS: Unit = {
  id: "csca-chinese-words",
  level: 5,
  title: { en: "Choosing the right word", id: "Memilih kata yang tepat" },
  scene: {
    en: "In Ms Zhou's class Rizky learns how to choose between close words, and Ayu quizzes him with pairs",
    id: "Di kelas Bu Zhou, Rizky belajar memilih di antara kata yang artinya dekat, dan Ayu mengujinya dengan pasangan kata",
  },
  goal: {
    en: "I can choose between two words with close meanings by looking at the words that come before and after them.",
    id: "Saya bisa memilih di antara dua kata yang artinya dekat dengan melihat kata sebelum dan sesudahnya.",
  },
  emblem: "词",
  lessons: [
    {
      id: "csca-chinese-words-l1",
      title: { en: "Close word pairs", id: "Pasangan kata yang mirip arti" },
      teaches: [],
      exercises: [
        {
          kind: K.Contrast,
          words: ["以为", "认为"],
          note: {
            en: '认为 gives your view (我认为). 以为 is what you thought, usually wrongly, so a "but actually" (其实) often follows.',
            id: '认为 menyatakan pendapatmu (我认为). 以为 adalah yang tadinya kamu kira, biasanya keliru, jadi sering diikuti 其实 ("padahal").',
          },
          sentence: say(
            ["我", "以为", "考试", "很", "难", "，", "其实", "不", "难", "。"],
            "I thought the test would be hard, but it actually was not.",
            "Kukira tesnya sulit, padahal tidak.",
          ),
        },
        {
          kind: K.Contrast,
          words: ["经验", "经历"],
          note: {
            en: "经验 is know-how you have gained (有经验, 教学经验). 经历 is what you have been through, an event or a period of life (这段经历).",
            id: "经验 adalah keahlian yang sudah kamu dapat (有经验, 教学经验). 经历 adalah hal yang pernah kamu jalani, sebuah peristiwa atau masa hidup (这段经历).",
          },
          sentence: say(
            ["周老师", "有", "很", "多", "教", "留学生", "的", "经验", "。"],
            "Ms Zhou has lots of experience teaching international students.",
            "Bu Zhou punya banyak pengalaman mengajar mahasiswa asing.",
          ),
        },
        { kind: K.Match, words: ["适合", "改变", "增加", "理解", "发明"] },
        {
          kind: K.Build,
          sentence: say(
            ["这", "两", "个", "词", "的", "用法", "不", "一样", "。"],
            "These two words are used differently.",
            "Cara pakai dua kata ini berbeda.",
          ),
          distractors: ["经验", "合适"],
        },
      ],
    },
    {
      id: "csca-chinese-words-l2",
      title: { en: "Ms Zhou's word pairs", id: "Pasangan kata dari Bu Zhou" },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: PAIRS,
          question: say(
            [
              "想",
              "说",
              "让",
              "水平",
              "变",
              "高",
              "，",
              "用",
              "哪",
              "一",
              "行",
              "的",
              "词",
              "？",
            ],
            "To say a level gets higher, which row has the word?",
            "Untuk bilang kemampuan jadi lebih tinggi, pakai kata di baris mana?",
          ),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: PAIRS,
          question: say(
            [
              "哪",
              "一",
              "行",
              "的",
              "词",
              "，",
              "一",
              "个",
              "是",
              "找",
              "到",
              "，",
              "一",
              "个",
              "是",
              "第",
              "一",
              "次",
              "做",
              "出来",
              "？",
            ],
            'In which row does one word mean "find" and the other "make for the first time"?',
            'Di baris mana satu kata berarti "menemukan" dan satunya "membuat untuk pertama kali"?',
          ),
          answer: 4,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Ayu,
          audio: say(
            [
              "里兹基",
              "，",
              "周老师",
              "说",
              "，",
              "选",
              "词",
              "的",
              "时候",
              "先",
              "看",
              "前面",
              "和",
              "后面",
              "的",
              "词",
              "，",
              "再",
              "看",
              "句子",
              "的",
              "意思",
              "。",
              "这",
              "个",
              "方法",
              "很",
              "有用",
              "！",
            ],
            "Rizky, Ms Zhou says that when you choose a word, look at the words before and after it first, then at what the sentence means. It really works!",
            "Rizky, kata Bu Zhou, waktu memilih kata, lihat dulu kata sebelum dan sesudahnya, baru arti kalimatnya. Cara ini berguna banget!",
          ),
          question: {
            en: "What method did Ms Zhou give?",
            id: "Cara apa yang diberikan Bu Zhou?",
          },
          options: [
            {
              en: "Look at the words around it, then the meaning of the sentence",
              id: "Lihat kata di sekitarnya, lalu arti kalimatnya",
            },
            {
              en: "Always pick the longest word",
              id: "Selalu pilih kata yang paling panjang",
            },
            { en: "Guess quickly and move on", id: "Tebak cepat lalu lanjut" },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: {
              en: "Choosing between close words",
              id: "Memilih di antara kata yang mirip arti",
            },
            body: {
              en: "Third-party guides to the CSCA Chinese outline list question types such as filling a gap with the right word (选词填空) and telling close words apart (辨析词语). Close words often share a meaning but not a grammar: 改变 takes an object (改变计划), while 变化 usually stands on its own (天气变化). So learn words in pairs, together with the words they usually go with. The items here are our own practice; check the official CSCA notice for the real format.",
              id: "Panduan pihak ketiga tentang kisi-kisi bahasa Mandarin CSCA menyebut jenis soal seperti mengisi celah dengan kata yang tepat (选词填空) dan membedakan kata yang mirip arti (辨析词语). Kata yang mirip sering sama artinya tetapi beda tata bahasanya: 改变 diikuti objek (改变计划), sedangkan 变化 biasanya berdiri sendiri (天气变化). Jadi pelajari kata berpasangan, bersama kata yang biasa menyertainya. Soal di sini latihan buatan kami; cek pengumuman resmi CSCA untuk format yang sebenarnya.",
            },
            example: say(
              [
                "天气",
                "变化",
                "很",
                "大",
                "，",
                "我们",
                "要",
                "改变",
                "计划",
                "。",
              ],
              "The weather is changing a lot, so we need to change our plan.",
              "Cuacanya banyak berubah, jadi kita harus mengubah rencana.",
            ),
          },
        },
      ],
    },
    {
      id: "csca-chinese-words-l3",
      title: { en: "Ayu quizzes Rizky", id: "Ayu menguji Rizky" },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Ayu,
          history: [],
          prompt: say(
            [
              "我",
              "不",
              "理解",
              "他",
              "为什么",
              "生气",
              "。",
              "这里",
              "为什么",
              "用",
              "理解",
              "？",
            ],
            "I don't understand why he's angry. Why is it 理解 here?",
            "Aku tidak mengerti kenapa dia marah. Kenapa di sini pakai 理解?",
          ),
          options: [
            {
              reply: say(
                [
                  "因为",
                  "理解",
                  "是",
                  "明白",
                  "为什么",
                  "，",
                  "了解",
                  "是",
                  "知道",
                  "情况",
                  "。",
                ],
                "理解 means seeing why; 了解 means knowing the facts.",
                "Karena 理解 itu mengerti alasannya, 了解 itu tahu keadaannya.",
              ),
            },
            {
              reply: say(
                ["因为", "理解", "比", "了解", "好听", "。"],
                "理解 sounds nicer than 了解.",
                "Karena 理解 lebih enak didengar daripada 了解.",
              ),
              reaction: say(
                [
                  "不",
                  "是",
                  "好听",
                  "不",
                  "好听",
                  "，",
                  "是",
                  "意思",
                  "不",
                  "一样",
                  "。",
                ],
                "It's not about sounding nice; the meanings differ.",
                "Bukan soal enak didengar, artinya yang beda.",
              ),
            },
            {
              reply: say(
                ["他", "生气", "了", "吗", "？", "为什么", "？"],
                "Is he angry? Why?",
                "Dia marah? Kenapa?",
              ),
              reaction: say(
                [
                  "这",
                  "只是",
                  "一",
                  "个",
                  "句子",
                  "，",
                  "我们",
                  "在",
                  "练习",
                  "啊",
                  "！",
                ],
                "It's just a sentence; we're practising!",
                "Ini cuma contoh kalimat, kita lagi latihan!",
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
              "再",
              "考",
              "你",
              "一",
              "个",
              "。",
              "计划",
              "需要",
              "改",
              "，",
              "用",
              "改变",
              "还是",
              "变化",
              "？",
            ],
            "One more. The plan needs to change: 改变 or 变化?",
            "Satu lagi. Rencananya perlu diubah: 改变 atau 变化?",
          ),
          options: [
            {
              reply: say(
                [
                  "用",
                  "改变",
                  "，",
                  "计划",
                  "是",
                  "我们",
                  "自己",
                  "改",
                  "的",
                  "。",
                ],
                "改变: we change the plan ourselves.",
                "改变, karena rencananya kita sendiri yang ubah.",
              ),
            },
            {
              reply: say(
                ["用", "变化", "，", "天气", "也", "变化", "。"],
                "变化, because the weather 变化 too.",
                "变化, kan cuaca juga 变化.",
              ),
              reaction: say(
                [
                  "天气",
                  "会",
                  "变化",
                  "，",
                  "可是",
                  "计划",
                  "是",
                  "人",
                  "改",
                  "的",
                  "啊",
                  "。",
                ],
                "The weather changes by itself, but people change plans.",
                "Cuaca memang berubah sendiri, tapi rencana itu diubah orang.",
              ),
            },
            {
              reply: say(
                ["我", "没有", "计划", "。"],
                "I don't have a plan.",
                "Aku tidak punya rencana.",
              ),
              reaction: say(
                ["我", "问", "的", "是", "用", "哪", "个", "词", "！"],
                "I'm asking which word to use!",
                "Aku tanya pakai kata yang mana!",
              ),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Advisor,
          prompt: say(
            [
              "两",
              "个",
              "词",
              "意思",
              "差不多",
              "，",
              "你",
              "怎么",
              "选",
              "？",
            ],
            "Two words mean about the same. How do you choose?",
            "Dua kata artinya hampir sama. Bagaimana kamu memilih?",
          ),
          options: [
            say(
              [
                "我",
                "看",
                "它",
                "常常",
                "跟",
                "什么",
                "词",
                "一起",
                "用",
                "。",
              ],
              "I look at which words it usually goes with.",
              "Saya lihat kata itu biasanya dipakai bersama kata apa.",
            ),
            say(
              ["我", "选", "我", "认识", "的", "那", "个", "。"],
              "I pick the one I know.",
              "Saya pilih yang saya tahu.",
            ),
            say(
              ["我", "两", "个", "都", "选", "。"],
              "I pick both.",
              "Saya pilih dua-duanya.",
            ),
          ],
          answer: 0,
        },
        {
          kind: K.Speak,
          sentence: say(
            [
              "选",
              "词",
              "的",
              "时候",
              "，",
              "先",
              "看",
              "前面",
              "和",
              "后面",
              "的",
              "词",
              "。",
            ],
            "When you choose a word, look at the words before and after it first.",
            "Saat memilih kata, lihat dulu kata sebelum dan sesudahnya.",
          ),
        },
      ],
    },
    {
      id: "csca-chinese-words-l4",
      title: { en: "Challenge: pick the word", id: "Tantangan: pilih katanya" },
      teaches: [],
      exercises: [
        {
          kind: K.Cloze,
          lines: STORY,
          gaps: [
            gap(STORY, 0, "经历", ["经验", "经历", "经济", "经过"]),
            gap(STORY, 0, "改变", ["变化", "改变", "发明", "增加"]),
            gap(STORY, 1, "了解", ["理解", "解决", "了解", "解释"]),
          ],
        },
        {
          kind: K.Contrast,
          words: ["适合", "合适"],
          note: {
            en: "适合 is a verb and takes an object: 适合你. 合适 is an adjective and has no object: 很合适.",
            id: "适合 adalah kata kerja dan diikuti objek: 适合你. 合适 adalah kata sifat dan tanpa objek: 很合适.",
          },
          sentence: say(
            ["这", "个", "专业", "很", "适合", "你", "。"],
            "This major really suits you.",
            "Jurusan ini sangat cocok untukmu.",
          ),
        },
        {
          kind: K.Contrast,
          words: ["提高", "增加"],
          note: {
            en: "提高 raises a level or quality (水平, 成绩). 增加 adds to a number or amount (人数, 时间).",
            id: "提高 menaikkan tingkat atau mutu (水平, 成绩). 增加 menambah jumlah atau banyaknya (人数, 时间).",
          },
          sentence: say(
            ["多", "读", "文章", "能", "提高", "阅读", "水平", "。"],
            "Reading more articles raises your reading level.",
            "Banyak membaca artikel bisa meningkatkan kemampuan membaca.",
          ),
        },
        {
          kind: K.Spot,
          material: PAIRS,
          question: say(
            [
              "想",
              "说",
              "知道",
              "一",
              "个",
              "地方",
              "的",
              "情况",
              "，",
              "用",
              "哪",
              "一",
              "行",
              "？",
            ],
            "To say you know how things are in a place, which row do you use?",
            "Untuk bilang kamu tahu keadaan suatu tempat, pakai baris mana?",
          ),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Advisor,
          audio: say(
            [
              "今天",
              "的",
              "练习",
              "，",
              "很",
              "多",
              "同学",
              "把",
              "以为",
              "和",
              "认为",
              "用",
              "错",
              "了",
              "。",
              "以为",
              "常常",
              "是",
              "想",
              "错",
              "了",
              "。",
            ],
            "In today's practice many of you mixed up 以为 and 认为. 以为 usually means you thought wrongly.",
            "Di latihan hari ini banyak yang salah memakai 以为 dan 认为. 以为 biasanya berarti kamu salah mengira.",
          ),
          question: {
            en: "What did Ms Zhou point out?",
            id: "Apa yang ditekankan Bu Zhou?",
          },
          options: [
            {
              en: "以为 usually means you thought wrongly",
              id: "以为 biasanya berarti salah mengira",
            },
            {
              en: "以为 and 认为 mean exactly the same",
              id: "以为 dan 认为 artinya persis sama",
            },
            {
              en: "Nobody made a mistake today",
              id: "Hari ini tidak ada yang salah",
            },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ["我", "认为", "这", "个", "方法", "很", "有用", "。"],
            "I think this method is really useful.",
            "Menurut saya cara ini sangat berguna.",
          ),
          distractors: ["经历", "变化"],
        },
        {
          kind: K.Speak,
          sentence: say(
            ["这", "个", "专业", "很", "适合", "我", "。"],
            "This major really suits me.",
            "Jurusan ini sangat cocok untuk saya.",
          ),
        },
      ],
    },
  ],
};
