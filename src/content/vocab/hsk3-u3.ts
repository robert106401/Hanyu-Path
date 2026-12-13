import type { WordEntry } from '../types';

/**
 * HSK3_U3_WORDS is the vocabulary of HSK 3 unit 3 (study habits & grades):
 * 26 level-3 words and the sense 只 zhǐ "only" (the measure word 只 zhī is level 1).
 */
export const HSK3_U3_WORDS = {
  成绩: { hanzi: '成绩', pinyin: 'chéngjì', level: 3, gloss: { en: 'grades; results', id: 'nilai; prestasi' } },
  数学: { hanzi: '数学', pinyin: 'shùxué', level: 3, gloss: { en: 'maths', id: 'matematika' } },
  差: { hanzi: '差', pinyin: 'chà', level: 3, gloss: { en: 'to lack; poor (quality)', id: 'kurang; jelek' } },
  难: { hanzi: '难', pinyin: 'nán', level: 3, gloss: { en: 'difficult', id: 'sulit' } },
  容易: { hanzi: '容易', pinyin: 'róngyì', level: 3, gloss: { en: 'easy', id: 'mudah' } },
  只_zhi: { hanzi: '只', pinyin: 'zhǐ', level: 3, gloss: { en: 'only', id: 'hanya' } },
  复习: { hanzi: '复习', pinyin: 'fùxí', level: 3, gloss: { en: 'to review (lessons)', id: 'mengulang pelajaran' } },
  认真: {
    hanzi: '认真',
    pinyin: 'rènzhēn',
    level: 3,
    gloss: { en: 'serious; conscientious', id: 'serius; sungguh-sungguh' },
  },
  努力: { hanzi: '努力', pinyin: 'nǔlì', level: 3, gloss: { en: 'to work hard', id: 'berusaha keras' } },
  简单: { hanzi: '简单', pinyin: 'jiǎndān', level: 3, gloss: { en: 'simple', id: 'sederhana; mudah' } },
  必须: { hanzi: '必须', pinyin: 'bìxū', level: 3, gloss: { en: 'must', id: 'harus' } },
  一定: { hanzi: '一定', pinyin: 'yídìng', level: 3, gloss: { en: 'surely; certain', id: 'pasti; tentu' } },
  外语: { hanzi: '外语', pinyin: 'wàiyǔ', level: 3, gloss: { en: 'foreign language', id: 'bahasa asing' } },
  语言: { hanzi: '语言', pinyin: 'yǔyán', level: 3, gloss: { en: 'language', id: 'bahasa' } },
  方法: { hanzi: '方法', pinyin: 'fāngfǎ', level: 3, gloss: { en: 'method', id: 'metode; cara' } },
  才: { hanzi: '才', pinyin: 'cái', level: 3, gloss: { en: 'just (now); only then', id: 'baru' } },
  只有: { hanzi: '只有', pinyin: 'zhǐyǒu', level: 3, gloss: { en: 'only if', id: 'hanya jika' } },
  水平: { hanzi: '水平', pinyin: 'shuǐpíng', level: 3, gloss: { en: 'level; standard', id: 'tingkat; kemampuan' } },
  提高: { hanzi: '提高', pinyin: 'tígāo', level: 3, gloss: { en: 'to raise; to improve', id: 'meningkatkan' } },
  越: { hanzi: '越', pinyin: 'yuè', level: 3, gloss: { en: 'the more …', id: 'makin …' } },
  只要: { hanzi: '只要', pinyin: 'zhǐyào', level: 3, gloss: { en: 'as long as', id: 'asalkan' } },
  常用: { hanzi: '常用', pinyin: 'chángyòng', level: 3, gloss: { en: 'in common use', id: 'sering dipakai' } },
  初中: { hanzi: '初中', pinyin: 'chūzhōng', level: 3, gloss: { en: 'junior high school', id: 'SMP' } },
  迟到: { hanzi: '迟到', pinyin: 'chídào', level: 3, gloss: { en: 'to be late', id: 'terlambat' } },
  图书馆: { hanzi: '图书馆', pinyin: 'túshūguǎn', level: 3, gloss: { en: 'library', id: 'perpustakaan' } },
  用: { hanzi: '用', pinyin: 'yòng', level: 3, gloss: { en: 'to use', id: 'memakai; menggunakan' } },
  有用: { hanzi: '有用', pinyin: 'yǒuyòng', level: 3, gloss: { en: 'useful', id: 'berguna' } },
} as const satisfies Record<string, WordEntry>;
