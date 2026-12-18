import { HSK3_U1_TEXT } from './hsk3-text/u1';
import {
  Character,
  ExerciseKind as K,
  type Sentence,
  type Token,
  type Unit,
} from "./types";

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({
  tokens,
  gloss: { en, id },
});

/**
 * HSK3_UNIT1 opens HSK 3: Rina's third year starts in Jakarta and new
 * classmates arrive, so everyone describes looks, height and age. It uses
 * 2025 level-1 and level-2 words and this unit's level-3 words only.
 * Grammar: 〔三级 149〕老 + surname, 〔三级 163〕个个, 〔三级 180〕appositive
 * phrases (我们学生), 〔三级 204〕several modifiers before a noun and
 * 〔三级 233〕又……又……. All text is original.
 */
export const HSK3_UNIT1: Unit = {
  id: "hsk3-u1",
  level: 3,
  title: { en: "New term, new faces", id: "Semester baru, wajah baru" },
  scene: {
    en: "Rina’s third year begins and new classmates join: who is tall, who is short, and who looks like whom",
    id: "Tahun ketiga Rina dimulai dan ada teman baru: siapa yang tinggi, siapa yang pendek, dan siapa mirip siapa",
  },
  goal: {
    en: 'I can describe people: tall or short, young or old, and who looks like whom.',
    id: 'Saya bisa menggambarkan orang: tinggi atau pendek, muda atau tua, dan siapa mirip siapa.',
  },
  emblem: "像",
  lessons: [
    {
      id: "hsk3-u1-l1",
      title: { en: "A new term begins", id: "Semester baru dimulai" },
      teaches: ["学期", "年级", "班级", "男生", "女生", "来自"],
      exercises: [
        {
          kind: K.NewWord,
          word: "学期",
          example: say(
            ["新", "学期", "开始", "了", "。"],
            "The new term has started.",
            "Semester baru sudah dimulai.",
          ),
        },
        {
          kind: K.NewWord,
          word: "年级",
          example: say(
            ["丽娜", "是", "大学", "三", "年级", "的", "学生", "。"],
            "Rina is a third-year university student.",
            "Rina mahasiswi tahun ketiga.",
          ),
        },
        {
          kind: K.ChooseMeaning,
          word: "年级",
          options: ["年级", "学期", "时间"],
        },
        {
          kind: K.NewWord,
          word: "班级",
          example: say(
            ["我们", "班级", "有", "二", "十", "个", "学生", "。"],
            "Our class has twenty students.",
            "Kelas kami punya dua puluh mahasiswa.",
          ),
        },
        {
          kind: K.NewWord,
          word: "男生",
          example: say(
            ["我们", "班", "有", "八", "个", "男生", "。"],
            "There are eight male students in our class.",
            "Di kelas kami ada delapan mahasiswa laki-laki.",
          ),
        },
        {
          kind: K.NewWord,
          word: "女生",
          example: say(
            ["我们", "班", "女生", "比", "男生", "多", "。"],
            "Our class has more female students than male students.",
            "Di kelas kami mahasiswi lebih banyak daripada mahasiswa laki-laki.",
          ),
        },
        { kind: K.Listen, word: "女生", options: ["女生", "男生", "学生"] },
        {
          kind: K.NewWord,
          word: "来自",
          example: say(
            ["两", "个", "新", "同学", "来自", "中国", "。"],
            "Two new classmates come from China.",
            "Dua teman baru berasal dari Tiongkok.",
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: "〔三级 180〕 我们学生: two names for the same people",
              id: "〔三级 180〕 我们学生: dua sebutan untuk orang yang sama",
            },
            pattern: "我们 / 他们 + 学生 / 两个",
            rule: {
              en: 'Put two words for the same people side by side: 我们学生 "we students", 他们两个 "the two of them". The second word says who 我们 or 他们 are, and no 的 goes between them.',
              id: 'Letakkan dua kata untuk orang yang sama berdampingan: 我们学生 "kami para mahasiswa", 他们两个 "mereka berdua". Kata kedua menjelaskan siapa 我们 atau 他们, dan tidak memakai 的 di antaranya.',
            },
            examples: [
              say(
                ["我们", "学生", "都", "喜欢", "新", "学期", "。"],
                "We students all like the new term.",
                "Kami para mahasiswa semua suka semester baru.",
              ),
              say(
                ["他们", "两", "个", "都", "来自", "中国", "。"],
                "The two of them both come from China.",
                "Mereka berdua berasal dari Tiongkok.",
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ["我们", "三", "年级", "学生", "都", "来", "了", "。"],
            "All of us third-year students have come.",
            "Kami mahasiswa tahun ketiga sudah datang semua.",
          ),
          distractors: ["吗", "的"],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ["你", "是", "几", "年级", "的", "学生", "？"],
            "What year are you in?",
            "Kamu mahasiswa tahun ke berapa?",
          ),
          options: [
            say(
              ["新", "学期", "开始", "了", "。"],
              "The new term has started.",
              "Semester baru sudah dimulai.",
            ),
            say(
              ["我", "是", "大学", "二", "年级", "的", "学生", "。"],
              "I'm a second-year university student.",
              "Saya mahasiswa tahun kedua.",
            ),
            say(
              ["我们", "班", "有", "十", "个", "女生", "。"],
              "Our class has ten female students.",
              "Kelas kami punya sepuluh mahasiswi.",
            ),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ["新", "同学", "来自", "哪儿", "？"],
            "Where do the new classmates come from?",
            "Teman baru berasal dari mana?",
          ),
          options: [
            say(
              ["他们", "来自", "中国", "。"],
              "They come from China.",
              "Mereka berasal dari Tiongkok.",
            ),
            say(
              ["他们", "是", "男生", "。"],
              "They are male students.",
              "Mereka mahasiswa laki-laki.",
            ),
            say(
              ["他们", "今天", "很", "忙", "。"],
              "They are busy today.",
              "Mereka sibuk hari ini.",
            ),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: "学期", options: ["xuéqī", "xuēqí", "xuéqí"] },
        {
          kind: K.Speak,
          sentence: say(
            ["我们", "班级", "有", "很", "多", "新", "同学", "。"],
            "Our class has lots of new classmates.",
            "Kelas kami punya banyak teman baru.",
          ),
        },
        { kind: K.Write, word: "年级", char: "级" },
        { kind: K.Match, words: ["学期", "年级", "班级", "男生", "女生"] },
      ],
    },
    {
      id: "hsk3-u1-l2",
      title: { en: "Who do you look like?", id: "Kamu mirip siapa?" },
      teaches: ["长_zhang", "像", "头发", "脸", "耳朵", "嘴"],
      exercises: [
        {
          kind: K.NewWord,
          word: "长_zhang",
          example: say(
            ["丽娜", "长_zhang", "得", "很", "漂亮", "。"],
            "Rina is very pretty.",
            "Rina cantik sekali.",
          ),
        },
        {
          kind: K.NewWord,
          word: "像",
          example: say(
            ["丽娜", "长_zhang", "得", "像", "妈妈", "。"],
            "Rina looks like her mum.",
            "Rina mirip ibunya.",
          ),
        },
        { kind: K.ChooseMeaning, word: "像", options: ["像", "叫", "姓"] },
        {
          kind: K.NewWord,
          word: "头发",
          example: say(
            ["姐姐", "的", "头发", "很", "长", "。"],
            "Big sister's hair is long.",
            "Rambut kakak perempuan panjang.",
          ),
        },
        {
          kind: K.NewWord,
          word: "脸",
          example: say(
            ["她", "的", "脸", "很", "小", "，", "眼睛", "很", "大", "。"],
            "Her face is small and her eyes are big.",
            "Wajahnya kecil dan matanya besar.",
          ),
        },
        { kind: K.Listen, word: "头发", options: ["头发", "头", "后面"] },
        {
          kind: K.NewWord,
          word: "耳朵",
          example: say(
            ["小", "猫", "的", "耳朵", "很", "小", "。"],
            "The kitten's ears are small.",
            "Telinga anak kucing kecil.",
          ),
        },
        {
          kind: K.NewWord,
          word: "嘴",
          example: say(
            [
              "弟弟",
              "的",
              "嘴",
              "很",
              "大",
              "，",
              "眼睛",
              "也",
              "很",
              "大",
              "。",
            ],
            "Little brother has a big mouth and big eyes too.",
            "Mulut adik laki-laki besar, matanya juga besar.",
          ),
        },
        { kind: K.ChooseMeaning, word: "嘴", options: ["嘴", "耳朵", "眼睛"] },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: "〔三级 163〕 个个: every single one",
              id: "〔三级 163〕 个个: setiap orang / setiap satu",
            },
            pattern: "个个 + 都 + description",
            rule: {
              en: 'Say a measure word twice to mean "every one of them": 个个都很高 "every one of them is tall". It comes after the group it talks about and is usually followed by 都.',
              id: 'Ulangi kata satuan untuk berarti "setiap satu dari mereka": 个个都很高 "semuanya tinggi". Letaknya setelah kelompok yang dibicarakan dan biasanya diikuti 都.',
            },
            examples: [
              say(
                ["我们", "班", "的", "男生", "个个", "都", "很", "高", "。"],
                "Every male student in our class is tall.",
                "Mahasiswa laki-laki di kelas kami semuanya tinggi.",
              ),
              say(
                ["这些", "小", "猫", "个个", "都", "很", "漂亮", "。"],
                "Every one of these kittens is pretty.",
                "Anak-anak kucing ini semuanya cantik.",
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ["他们", "个个", "都", "长_zhang", "得", "很", "高", "。"],
            "Every one of them is tall.",
            "Mereka semuanya tinggi.",
          ),
          distractors: ["像", "吗"],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ["你", "长_zhang", "得", "像", "谁", "？"],
            "Who do you look like?",
            "Kamu mirip siapa?",
          ),
          options: [
            say(
              ["我", "长_zhang", "得", "像", "爸爸", "。"],
              "I look like my dad.",
              "Saya mirip ayah saya.",
            ),
            say(
              ["我", "的", "头发", "很", "长", "。"],
              "My hair is long.",
              "Rambut saya panjang.",
            ),
            say(
              ["我", "是", "女生", "。"],
              "I'm a female student.",
              "Saya mahasiswi.",
            ),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: "嘴", options: ["zuǐ", "zuì", "zuī"] },
        {
          kind: K.Speak,
          sentence: say(
            ["丽娜", "长_zhang", "得", "像", "妈妈", "。"],
            "Rina looks like her mum.",
            "Rina mirip ibunya.",
          ),
        },
        { kind: K.Write, word: "耳朵", char: "耳" },
        { kind: K.Match, words: ["长_zhang", "像", "头发", "脸", "耳朵"] },
      ],
    },
    {
      id: "hsk3-u1-l3",
      title: { en: "Tall, short, thin", id: "Tinggi, pendek, kurus" },
      teaches: ["身高", "矮", "胖", "瘦", "又"],
      exercises: [
        {
          kind: K.NewWord,
          word: "身高",
          example: say(
            ["你", "的", "身高", "是", "多少", "？"],
            "How tall are you?",
            "Berapa tinggi badanmu?",
          ),
        },
        {
          kind: K.NewWord,
          word: "矮",
          example: say(
            ["弟弟", "比", "丽娜", "矮", "。"],
            "Little brother is shorter than Rina.",
            "Adik laki-laki lebih pendek daripada Rina.",
          ),
        },
        { kind: K.ChooseMeaning, word: "矮", options: ["矮", "高", "长"] },
        {
          kind: K.NewWord,
          word: "胖",
          example: say(
            ["我们", "家", "的", "猫", "很", "胖", "。"],
            "Our cat is very chubby.",
            "Kucing kami gemuk sekali.",
          ),
        },
        {
          kind: K.NewWord,
          word: "瘦",
          example: say(
            ["姐姐", "很", "瘦", "。"],
            "Big sister is thin.",
            "Kakak perempuan kurus.",
          ),
        },
        { kind: K.Listen, word: "瘦", options: ["瘦", "手", "说"] },
        {
          kind: K.NewWord,
          word: "又",
          example: say(
            ["李明", "又", "高", "又", "瘦", "。"],
            "Li Ming is tall and thin.",
            "Li Ming tinggi dan kurus.",
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: "〔三级 233〕 又……又……: both… and…",
              id: "〔三级 233〕 又……又……: …dan juga…",
            },
            pattern: "又 + adjective + 又 + adjective",
            rule: {
              en: 'Put 又 before each of two adjectives to say something has both qualities at once: 又高又瘦 "tall and thin". No 很 is needed before the adjectives.',
              id: 'Letakkan 又 sebelum dua kata sifat untuk mengatakan sesuatu punya dua sifat sekaligus: 又高又瘦 "tinggi dan kurus". Tidak perlu 很 sebelum kata sifat.',
            },
            examples: [
              say(
                ["李明", "又", "高", "又", "瘦", "。"],
                "Li Ming is tall and thin.",
                "Li Ming tinggi dan kurus.",
              ),
              say(
                [
                  "这",
                  "个",
                  "饭馆",
                  "的",
                  "菜",
                  "又",
                  "好吃",
                  "又",
                  "便宜",
                  "。",
                ],
                "This restaurant's food is tasty and cheap.",
                "Makanan di rumah makan ini enak dan murah.",
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ["我", "的", "新", "同学", "又", "高", "又", "瘦", "。"],
            "My new classmate is tall and thin.",
            "Teman baru saya tinggi dan kurus.",
          ),
          distractors: ["胖", "吗"],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ["你", "的", "新", "同学", "长_zhang", "得", "怎么样", "？"],
            "What does your new classmate look like?",
            "Teman barumu seperti apa rupanya?",
          ),
          options: [
            say(
              ["他", "今天", "不", "上课", "。"],
              "He doesn't have class today.",
              "Hari ini dia tidak kuliah.",
            ),
            say(
              ["他", "又", "高", "又", "瘦", "。"],
              "He is tall and thin.",
              "Dia tinggi dan kurus.",
            ),
            say(
              ["他", "在", "看", "书", "。"],
              "He is reading.",
              "Dia sedang membaca.",
            ),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ["你", "弟弟", "高", "不", "高", "？"],
            "Is your little brother tall?",
            "Adikmu tinggi tidak?",
          ),
          options: [
            say(
              ["他", "在", "学校", "。"],
              "He's at school.",
              "Dia di sekolah.",
            ),
            say(
              ["他", "喜欢", "吃", "面条儿", "。"],
              "He likes noodles.",
              "Dia suka mi.",
            ),
            say(
              ["他", "有点儿", "矮", "。"],
              "He's a bit short.",
              "Dia agak pendek.",
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: "胖", options: ["pàng", "pāng", "páng"] },
        {
          kind: K.Speak,
          sentence: say(
            ["她", "又", "高", "又", "漂亮", "。"],
            "She is tall and pretty.",
            "Dia tinggi dan cantik.",
          ),
        },
        { kind: K.Write, word: "又", char: "又" },
        { kind: K.Match, words: ["身高", "矮", "胖", "瘦", "又"] },
      ],
    },
    {
      id: "hsk3-u1-l4",
      title: { en: "Young and old", id: "Muda dan tua" },
      teaches: ["年轻", "老", "老人", "出生", "男人", "女人"],
      exercises: [
        {
          kind: K.NewWord,
          word: "年轻",
          example: say(
            ["丽娜", "的", "妈妈", "很", "年轻", "。"],
            "Rina's mum is young.",
            "Ibu Rina masih muda.",
          ),
        },
        {
          kind: K.NewWord,
          word: "老",
          example: say(
            ["我们", "家", "的", "狗", "老", "了", "。"],
            "Our dog has got old.",
            "Anjing kami sudah tua.",
          ),
        },
        { kind: K.ChooseMeaning, word: "年轻", options: ["年轻", "老", "新"] },
        {
          kind: K.NewWord,
          word: "老人",
          example: say(
            ["那", "个", "老人", "是", "我", "的", "爷爷", "。"],
            "That old man is my grandpa.",
            "Orang tua itu kakek saya.",
          ),
        },
        {
          kind: K.NewWord,
          word: "出生",
          example: say(
            ["丽娜", "是", "在", "雅加达", "出生", "的", "。"],
            "Rina was born in Jakarta.",
            "Rina lahir di Jakarta.",
          ),
        },
        { kind: K.Listen, word: "出生", options: ["出生", "出来", "学生"] },
        {
          kind: K.NewWord,
          word: "男人",
          example: say(
            ["那", "个", "男人", "是", "医生", "。"],
            "That man is a doctor.",
            "Pria itu dokter.",
          ),
        },
        {
          kind: K.NewWord,
          word: "女人",
          example: say(
            ["那", "个", "女人", "是", "丽娜", "的", "妈妈", "。"],
            "That woman is Rina's mum.",
            "Wanita itu ibu Rina.",
          ),
        },
        {
          kind: K.ChooseMeaning,
          word: "女人",
          options: ["女人", "男人", "老人"],
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: "〔三级 149〕 老 + surname: friendly name",
              id: "〔三级 149〕 老 + marga: panggilan akrab",
            },
            pattern: "老 + surname",
            rule: {
              en: 'Friends and colleagues often call a grown-up 老 + surname, like 老王. Here 老 does not mean "old"; it is a friendly way to say the name. Do not use it for teachers or people you should be polite to.',
              id: 'Teman dan rekan kerja sering memanggil orang dewasa dengan 老 + marga, seperti 老王. Di sini 老 tidak berarti "tua"; ini cara akrab menyebut nama. Jangan dipakai untuk guru atau orang yang perlu dihormati.',
            },
            examples: [
              say(
                ["公司", "里", "的", "人", "都", "叫", "他", "老", "王", "。"],
                "Everyone at the company calls him Lao Wang.",
                "Semua orang di kantor memanggilnya Lao Wang.",
              ),
              say(
                ["老", "王", "是", "我", "爸爸", "的", "朋友", "。"],
                "Lao Wang is my dad's friend.",
                "Lao Wang teman ayah saya.",
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ["那", "个", "老人", "是", "在", "北京", "出生", "的", "。"],
            "That old man was born in Beijing.",
            "Orang tua itu lahir di Beijing.",
          ),
          distractors: ["吗", "了"],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ["你", "是", "在", "哪儿", "出生", "的", "？"],
            "Where were you born?",
            "Kamu lahir di mana?",
          ),
          options: [
            say(["我", "很", "年轻", "。"], "I'm young.", "Saya masih muda."),
            say(
              ["我", "是", "在", "雅加达", "出生", "的", "。"],
              "I was born in Jakarta.",
              "Saya lahir di Jakarta.",
            ),
            say(
              ["我", "认识", "那", "个", "男人", "。"],
              "I know that man.",
              "Saya kenal pria itu.",
            ),
          ],
          answer: 1,
        },
        {
          kind: K.Tone,
          word: "年轻",
          options: ["niánqīng", "niánqíng", "niānqīng"],
        },
        {
          kind: K.Speak,
          sentence: say(
            ["丽娜", "是", "在", "雅加达", "出生", "的", "。"],
            "Rina was born in Jakarta.",
            "Rina lahir di Jakarta.",
          ),
        },
        { kind: K.Write, word: "老", char: "老" },
        { kind: K.Match, words: ["老", "老人", "年轻", "出生", "男人"] },
      ],
    },
    {
      id: "hsk3-u1-l5",
      title: { en: "Clever and cute", id: "Pintar dan lucu" },
      teaches: ["聪明", "可爱", "认得", "脚"],
      exercises: [
        {
          kind: K.NewWord,
          word: "聪明",
          example: say(
            ["这", "个", "孩子", "很", "聪明", "。"],
            "This child is very clever.",
            "Anak ini pintar sekali.",
          ),
        },
        {
          kind: K.NewWord,
          word: "可爱",
          example: say(
            ["这", "只", "小", "猫", "很", "可爱", "。"],
            "This kitten is very cute.",
            "Anak kucing ini lucu sekali.",
          ),
        },
        {
          kind: K.ChooseMeaning,
          word: "可爱",
          options: ["可爱", "聪明", "漂亮"],
        },
        {
          kind: K.NewWord,
          word: "认得",
          example: say(
            ["你", "还", "认得", "我", "吗", "？"],
            "Do you still recognise me?",
            "Kamu masih mengenali saya?",
          ),
        },
        {
          kind: K.NewWord,
          word: "脚",
          example: say(
            ["弟弟", "的", "脚", "很", "大", "。"],
            "Little brother's feet are big.",
            "Kaki adik laki-laki besar.",
          ),
        },
        { kind: K.Listen, word: "脚", options: ["脚", "叫", "教"] },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: "〔三级 204〕 Several describing words before a noun",
              id: "〔三级 204〕 Beberapa keterangan sebelum kata benda",
            },
            pattern: "(whose) + 这/那 + 个 + description + 的 + noun",
            rule: {
              en: 'In Chinese every describing part comes before the noun, in this order: whose or where, then 这/那 + measure word, then a description + 的, then the noun: 我们班那个很高的男生 "that tall guy in our class".',
              id: 'Dalam bahasa Mandarin semua keterangan ada sebelum kata benda, dengan urutan: milik siapa atau di mana, lalu 这/那 + kata satuan, lalu keterangan + 的, lalu kata bendanya: 我们班那个很高的男生 "cowok tinggi di kelas kami itu".',
            },
            examples: [
              say(
                [
                  "前面",
                  "那",
                  "个",
                  "头发",
                  "很",
                  "长",
                  "的",
                  "女生",
                  "是",
                  "丽娜",
                  "。",
                ],
                "That girl in front with long hair is Rina.",
                "Mahasiswi berambut panjang di depan itu Rina.",
              ),
              say(
                [
                  "我们",
                  "班",
                  "那",
                  "个",
                  "很",
                  "高",
                  "的",
                  "男生",
                  "来自",
                  "北京",
                  "。",
                ],
                "That tall guy in our class comes from Beijing.",
                "Mahasiswa tinggi di kelas kami itu berasal dari Beijing.",
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            [
              "那",
              "个",
              "又",
              "高",
              "又",
              "瘦",
              "的",
              "男生",
              "是",
              "我",
              "的",
              "同学",
              "。",
            ],
            "That tall, thin guy is my classmate.",
            "Mahasiswa yang tinggi dan kurus itu teman sekelas saya.",
          ),
          distractors: ["矮", "吗"],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ["你", "认得", "那", "个", "女生", "吗", "？"],
            "Do you recognise that girl?",
            "Kamu kenal mahasiswi itu?",
          ),
          options: [
            say(
              ["她", "的", "脚", "很", "大", "。"],
              "Her feet are big.",
              "Kakinya besar.",
            ),
            say(
              [
                "认得",
                "，",
                "她",
                "是",
                "我们",
                "班",
                "的",
                "新",
                "同学",
                "。",
              ],
              "Yes, she's a new classmate in our class.",
              "Kenal, dia teman baru di kelas kami.",
            ),
            say(
              ["我", "是", "在", "中国", "出生", "的", "。"],
              "I was born in China.",
              "Saya lahir di Tiongkok.",
            ),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ["你", "的", "新", "朋友", "怎么样", "？"],
            "What's your new friend like?",
            "Teman barumu bagaimana?",
          ),
          options: [
            say(
              ["今天", "是", "新", "学期", "。"],
              "Today is the new term.",
              "Hari ini semester baru.",
            ),
            say(
              ["我", "是", "在", "雅加达", "出生", "的", "。"],
              "I was born in Jakarta.",
              "Saya lahir di Jakarta.",
            ),
            say(
              ["她", "又", "聪明", "又", "漂亮", "。"],
              "She is clever and pretty.",
              "Dia pintar dan cantik.",
            ),
          ],
          answer: 2,
        },
        {
          kind: K.Tone,
          word: "聪明",
          options: ["cōngming", "cóngmíng", "cōngmíng"],
        },
        {
          kind: K.Speak,
          sentence: say(
            [
              "那",
              "个",
              "很",
              "可爱",
              "的",
              "小",
              "女孩儿",
              "是",
              "我",
              "妹妹",
              "。",
            ],
            "That cute little girl is my little sister.",
            "Gadis kecil yang lucu itu adik perempuan saya.",
          ),
        },
        { kind: K.Write, word: "认得", char: "认" },
        { kind: K.Match, words: ["聪明", "可爱", "认得", "脚", "身高"] },
      ],
    },
    HSK3_U1_TEXT,
    {
      id: "hsk3-u1-review",
      title: { en: "Review: new faces", id: "Ulasan: wajah baru" },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: "耳朵", options: ["耳朵", "头发", "嘴"] },
        { kind: K.Listen, word: "胖", options: ["胖", "忙", "旁边"] },
        {
          kind: K.ChooseMeaning,
          word: "来自",
          options: ["来自", "出生", "认得"],
        },
        {
          kind: K.Build,
          sentence: say(
            [
              "我们",
              "班",
              "的",
              "新",
              "同学",
              "又",
              "聪明",
              "又",
              "可爱",
              "。",
            ],
            "The new classmates in our class are clever and lovely.",
            "Teman baru di kelas kami pintar dan menyenangkan.",
          ),
          distractors: ["矮", "了"],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ["你", "能", "介绍", "一下", "你", "的", "好", "朋友", "吗", "？"],
            "Can you tell me about your good friend?",
            "Bisa ceritakan tentang sahabatmu?",
          ),
          options: [
            say(
              ["我", "不", "认得", "那", "个", "人", "。"],
              "I don't recognise that person.",
              "Saya tidak mengenali orang itu.",
            ),
            say(
              [
                "她",
                "是",
                "大学",
                "三",
                "年级",
                "的",
                "学生",
                "，",
                "又",
                "聪明",
                "又",
                "可爱",
                "。",
              ],
              "She's a third-year student, clever and lovely.",
              "Dia mahasiswi tahun ketiga, pintar dan menyenangkan.",
            ),
            say(
              ["我们", "的", "狗", "老", "了", "。"],
              "Our dog has got old.",
              "Anjing kami sudah tua.",
            ),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ["你们", "班级", "有", "多少", "个", "学生", "？"],
            "How many students are in your class?",
            "Kelasmu punya berapa mahasiswa?",
          ),
          options: [
            say(
              [
                "有",
                "二",
                "十",
                "个",
                "，",
                "十",
                "二",
                "个",
                "女生",
                "，",
                "八",
                "个",
                "男生",
                "。",
              ],
              "Twenty: twelve women and eight men.",
              "Dua puluh: dua belas mahasiswi dan delapan mahasiswa.",
            ),
            say(
              ["他们", "个个", "都", "很", "高", "。"],
              "Every one of them is tall.",
              "Mereka semuanya tinggi.",
            ),
            say(
              ["我们", "是", "三", "年级", "。"],
              "We're in third year.",
              "Kami tahun ketiga.",
            ),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: "像", options: ["xiàng", "xiǎng", "xiāng"] },
        {
          kind: K.Speak,
          sentence: say(
            [
              "我",
              "长_zhang",
              "得",
              "像",
              "妈妈",
              "，",
              "又",
              "高",
              "又",
              "瘦",
              "。",
            ],
            "I look like my mum: tall and thin.",
            "Saya mirip ibu saya: tinggi dan kurus.",
          ),
        },
        { kind: K.Write, word: "胖", char: "胖" },
        { kind: K.Match, words: ["老人", "年轻", "矮", "嘴", "像"] },
      ],
    },
  ],
};
