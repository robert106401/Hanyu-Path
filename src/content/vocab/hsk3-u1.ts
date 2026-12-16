import type { WordEntry } from "../types";

/**
 * HSK3_U1_WORDS is the vocabulary of HSK 3 unit 1 (new term, new faces): its
 * 26 level-3 words, the level-3 sense 长 zhǎng, and 个个, the reduplicated
 * measure word of 三级语法点 163 (个 + 个, both level 1).
 */
export const HSK3_U1_WORDS = {
  学期: {
    hanzi: "学期",
    pinyin: "xuéqī",
    level: 3,
    gloss: { en: "school term", id: "semester" },
  },
  年级: {
    hanzi: "年级",
    pinyin: "niánjí",
    level: 3,
    gloss: { en: "year (of school), grade", id: "tingkat (angkatan)" },
  },
  班级: {
    hanzi: "班级",
    pinyin: "bānjí",
    level: 3,
    gloss: { en: "class (group of students)", id: "kelas (rombongan)" },
  },
  男生: {
    hanzi: "男生",
    pinyin: "nánshēng",
    level: 3,
    gloss: { en: "male student", id: "mahasiswa laki-laki" },
  },
  女生: {
    hanzi: "女生",
    pinyin: "nǚshēng",
    level: 3,
    gloss: { en: "female student", id: "mahasiswi" },
  },
  来自: {
    hanzi: "来自",
    pinyin: "láizì",
    level: 3,
    gloss: { en: "to come from", id: "berasal dari" },
  },
  长_zhang: {
    hanzi: "长",
    pinyin: "zhǎng",
    level: 3,
    gloss: { en: "to grow; to look (长得…)", id: "tumbuh; berparas (长得…)" },
  },
  像: {
    hanzi: "像",
    pinyin: "xiàng",
    level: 3,
    gloss: { en: "to look like", id: "mirip" },
  },
  头发: {
    hanzi: "头发",
    pinyin: "tóufa",
    level: 3,
    gloss: { en: "hair", id: "rambut" },
  },
  脸: {
    hanzi: "脸",
    pinyin: "liǎn",
    level: 3,
    gloss: { en: "face", id: "wajah" },
  },
  耳朵: {
    hanzi: "耳朵",
    pinyin: "ěrduo",
    level: 3,
    gloss: { en: "ear", id: "telinga" },
  },
  嘴: {
    hanzi: "嘴",
    pinyin: "zuǐ",
    level: 3,
    gloss: { en: "mouth", id: "mulut" },
  },
  身高: {
    hanzi: "身高",
    pinyin: "shēngāo",
    level: 3,
    gloss: { en: "height (of a person)", id: "tinggi badan" },
  },
  矮: {
    hanzi: "矮",
    pinyin: "ǎi",
    level: 3,
    gloss: { en: "short (not tall)", id: "pendek" },
  },
  胖: {
    hanzi: "胖",
    pinyin: "pàng",
    level: 3,
    gloss: { en: "chubby, fat", id: "gemuk" },
  },
  瘦: {
    hanzi: "瘦",
    pinyin: "shòu",
    level: 3,
    gloss: { en: "thin", id: "kurus" },
  },
  又: {
    hanzi: "又",
    pinyin: "yòu",
    level: 3,
    gloss: { en: "both… and… (又…又…)", id: "…dan juga… (又…又…)" },
  },
  老: { hanzi: "老", pinyin: "lǎo", level: 3, gloss: { en: "old", id: "tua" } },
  老人: {
    hanzi: "老人",
    pinyin: "lǎorén",
    level: 3,
    gloss: { en: "old person", id: "orang tua (lansia)" },
  },
  年轻: {
    hanzi: "年轻",
    pinyin: "niánqīng",
    level: 3,
    gloss: { en: "young", id: "muda" },
  },
  出生: {
    hanzi: "出生",
    pinyin: "chūshēng",
    level: 3,
    gloss: { en: "to be born", id: "lahir" },
  },
  男人: {
    hanzi: "男人",
    pinyin: "nánrén",
    level: 3,
    gloss: { en: "man", id: "pria" },
  },
  女人: {
    hanzi: "女人",
    pinyin: "nǚrén",
    level: 3,
    gloss: { en: "woman", id: "wanita" },
  },
  聪明: {
    hanzi: "聪明",
    pinyin: "cōngmíng",
    level: 3,
    gloss: { en: "clever", id: "pintar" },
  },
  可爱: {
    hanzi: "可爱",
    pinyin: "kě'ài",
    level: 3,
    gloss: { en: "cute", id: "lucu" },
  },
  认得: {
    hanzi: "认得",
    pinyin: "rènde",
    level: 3,
    gloss: { en: "to recognise", id: "mengenali" },
  },
  脚: {
    hanzi: "脚",
    pinyin: "jiǎo",
    level: 3,
    gloss: { en: "foot", id: "kaki (telapak)" },
  },
  个个: {
    hanzi: "个个",
    pinyin: "gègè",
    level: 1,
    gloss: { en: "each and every one", id: "masing-masing, semuanya" },
  },
} as const satisfies Record<string, WordEntry>;
