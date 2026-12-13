import type { WordEntry } from '../types';

/** HSK2_U5_WORDS is the vocabulary of HSK 2 unit 5 (sports & hobbies). Every word is 2025 HSK level 2. */
export const HSK2_U5_WORDS = {
  爱好: { hanzi: '爱好', pinyin: 'àihào', level: 2, gloss: { en: 'hobby', id: 'hobi' } },
  运动: { hanzi: '运动', pinyin: 'yùndòng', level: 2, gloss: { en: 'sport; to exercise', id: 'olahraga; berolahraga' } },
  打: {
    hanzi: '打',
    pinyin: 'dǎ',
    level: 2,
    gloss: { en: 'to play (ball games with the hands)', id: 'bermain (bola dengan tangan)' },
  },
  球: { hanzi: '球', pinyin: 'qiú', level: 2, gloss: { en: 'ball', id: 'bola' } },
  篮球: { hanzi: '篮球', pinyin: 'lánqiú', level: 2, gloss: { en: 'basketball', id: 'bola basket' } },
  足球: { hanzi: '足球', pinyin: 'zúqiú', level: 2, gloss: { en: 'football; soccer', id: 'sepak bola' } },
  踢: {
    hanzi: '踢',
    pinyin: 'tī',
    level: 2,
    gloss: { en: 'to kick; to play (football)', id: 'menendang; bermain (sepak bola)' },
  },
  跑: { hanzi: '跑', pinyin: 'pǎo', level: 2, gloss: { en: 'to run', id: 'berlari' } },
  跑步: { hanzi: '跑步', pinyin: 'pǎobù', level: 2, gloss: { en: 'to go running; to jog', id: 'lari; joging' } },
  经常: { hanzi: '经常', pinyin: 'jīngcháng', level: 2, gloss: { en: 'often', id: 'sering' } },
  有时: { hanzi: '有时', pinyin: 'yǒushí', level: 2, gloss: { en: 'sometimes', id: 'kadang-kadang' } },
  游: { hanzi: '游', pinyin: 'yóu', level: 2, gloss: { en: 'to swim', id: 'berenang' } },
  游泳: { hanzi: '游泳', pinyin: 'yóuyǒng', level: 2, gloss: { en: 'to go swimming', id: 'berenang' } },
  跳舞: { hanzi: '跳舞', pinyin: 'tiàowǔ', level: 2, gloss: { en: 'to dance', id: 'menari' } },
  得: {
    hanzi: '得',
    pinyin: 'de',
    level: 2,
    gloss: { en: '(links a verb to how well it is done)', id: '(menghubungkan kata kerja dengan hasilnya)' },
  },
  快: { hanzi: '快', pinyin: 'kuài', level: 2, gloss: { en: 'fast', id: 'cepat' } },
  慢: { hanzi: '慢', pinyin: 'màn', level: 2, gloss: { en: 'slow', id: 'lambat' } },
  比: { hanzi: '比', pinyin: 'bǐ', level: 2, gloss: { en: 'than (compared with)', id: 'daripada (dibandingkan)' } },
  地: {
    hanzi: '地',
    pinyin: 'de',
    level: 2,
    gloss: { en: '(turns an adjective into "-ly")', id: '(membuat kata sifat menjadi keterangan cara)' },
  },
} as const satisfies Record<string, WordEntry>;
