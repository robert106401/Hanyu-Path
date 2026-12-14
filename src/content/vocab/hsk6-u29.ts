import type { WordEntry } from '../types';

/**
 * HSK6_U29_WORDS are the 29 level-6 words of HSK 6 unit 29 (writers, stories,
 * writing craft and adaptations). Levels follow the 2025 syllabus as listed in
 * data/hsk-levels-2025.json.
 */
export const HSK6_U29_WORDS = {
  当代: { hanzi: '当代', pinyin: 'dāngdài', level: 6, gloss: { en: 'contemporary', id: 'kontemporer; masa kini' } },
  才华: { hanzi: '才华', pinyin: 'cáihuá', level: 6, gloss: { en: 'talent', id: 'bakat' } },
  多才多艺: { hanzi: '多才多艺', pinyin: 'duōcái-duōyì', level: 6, gloss: { en: 'multi-talented', id: 'serba bisa' } },
  出名: {
    hanzi: '出名',
    pinyin: 'chūmíng',
    level: 6,
    gloss: { en: 'to become famous; famous', id: 'menjadi terkenal; terkenal' },
  },
  名气: { hanzi: '名气', pinyin: 'míngqi', level: 6, gloss: { en: 'fame; reputation', id: 'nama besar; ketenaran' } },
  著作: { hanzi: '著作', pinyin: 'zhùzuò', level: 6, gloss: { en: 'written work; book', id: 'karya tulis' } },
  散文: { hanzi: '散文', pinyin: 'sǎnwén', level: 6, gloss: { en: 'prose; essay', id: 'prosa; esai' } },
  情节: { hanzi: '情节', pinyin: 'qíngjié', level: 6, gloss: { en: 'plot', id: 'alur cerita' } },
  开头: { hanzi: '开头', pinyin: 'kāitóu', level: 6, gloss: { en: 'beginning; to begin', id: 'awal; memulai' } },
  结尾: { hanzi: '结尾', pinyin: 'jiéwěi', level: 6, gloss: { en: 'ending', id: 'akhir; penutup' } },
  主角: { hanzi: '主角', pinyin: 'zhǔjué', level: 6, gloss: { en: 'leading role; protagonist', id: 'tokoh utama' } },
  悲剧: { hanzi: '悲剧', pinyin: 'bēijù', level: 6, gloss: { en: 'tragedy', id: 'tragedi' } },
  科幻: { hanzi: '科幻', pinyin: 'kēhuàn', level: 6, gloss: { en: 'science fiction', id: 'fiksi ilmiah' } },
  题材: { hanzi: '题材', pinyin: 'tícái', level: 6, gloss: { en: 'subject matter; theme', id: 'tema; bahan cerita' } },
  描写: {
    hanzi: '描写',
    pinyin: 'miáoxiě',
    level: 6,
    gloss: { en: 'to describe; to portray', id: 'menggambarkan; melukiskan' },
  },
  叙述: {
    hanzi: '叙述',
    pinyin: 'xùshù',
    level: 6,
    gloss: { en: 'to narrate; to recount', id: 'menceritakan; menuturkan' },
  },
  塑造: {
    hanzi: '塑造',
    pinyin: 'sùzào',
    level: 6,
    gloss: { en: 'to create (a character); to shape', id: 'menciptakan (tokoh); membentuk' },
  },
  手法: { hanzi: '手法', pinyin: 'shǒufǎ', level: 6, gloss: { en: 'technique; method', id: 'teknik; cara' } },
  暗示: { hanzi: '暗示', pinyin: 'ànshì', level: 6, gloss: { en: 'to hint; hint', id: 'mengisyaratkan; isyarat' } },
  打动: {
    hanzi: '打动',
    pinyin: 'dǎdòng',
    level: 6,
    gloss: { en: 'to move; to touch (emotionally)', id: 'menyentuh hati' },
  },
  剧本: { hanzi: '剧本', pinyin: 'jùběn', level: 6, gloss: { en: 'script; screenplay', id: 'naskah' } },
  改编: { hanzi: '改编', pinyin: 'gǎibiān', level: 6, gloss: { en: 'to adapt', id: 'mengadaptasi' } },
  畅销: { hanzi: '畅销', pinyin: 'chàngxiāo', level: 6, gloss: { en: 'to sell well; best-selling', id: 'laris' } },
  发行: {
    hanzi: '发行',
    pinyin: 'fāxíng',
    level: 6,
    gloss: { en: 'to publish; to release', id: 'menerbitkan; merilis' },
  },
  系列: { hanzi: '系列', pinyin: 'xìliè', level: 6, gloss: { en: 'series', id: 'seri' } },
  漫画: { hanzi: '漫画', pinyin: 'mànhuà', level: 6, gloss: { en: 'comic; cartoon', id: 'komik; kartun' } },
  涌现: { hanzi: '涌现', pinyin: 'yǒngxiàn', level: 6, gloss: { en: 'to emerge in large numbers', id: 'bermunculan' } },
  啦: {
    hanzi: '啦',
    pinyin: 'la',
    level: 6,
    gloss: { en: '(particle: change, excitement, urging)', id: '(partikel: perubahan, kegembiraan, desakan)' },
  },
  嘛: {
    hanzi: '嘛',
    pinyin: 'ma',
    level: 6,
    gloss: {
      en: '(particle: something obvious; softening a request)',
      id: '(partikel: sesuatu yang jelas; melunakkan permintaan)',
    },
  },
} as const satisfies Record<string, WordEntry>;
