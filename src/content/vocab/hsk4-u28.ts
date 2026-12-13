import type { WordEntry } from '../types';

/** HSK4_U28_WORDS is the vocabulary of HSK 4 unit 28 (the job interview); every word is 2025 level 4. */
export const HSK4_U28_WORDS = {
  面试: { hanzi: '面试', pinyin: 'miànshì', level: 4, gloss: { en: 'interview', id: 'wawancara kerja' } },
  对方: { hanzi: '对方', pinyin: 'duìfāng', level: 4, gloss: { en: 'the other person', id: 'lawan bicara; pihak lain' } },
  谈: { hanzi: '谈', pinyin: 'tán', level: 4, gloss: { en: 'to talk; to discuss', id: 'berbicara; membahas' } },
  准: { hanzi: '准', pinyin: 'zhǔn', level: 4, gloss: { en: 'accurate', id: 'tepat; akurat' } },
  估计: { hanzi: '估计', pinyin: 'gūjì', level: 4, gloss: { en: 'to estimate; to reckon', id: 'memperkirakan' } },
  仔细: { hanzi: '仔细', pinyin: 'zǐxì', level: 4, gloss: { en: 'carefully; thorough', id: 'teliti; dengan cermat' } },
  细心: { hanzi: '细心', pinyin: 'xìxīn', level: 4, gloss: { en: 'careful; attentive', id: 'cermat; telaten' } },
  粗心: { hanzi: '粗心', pinyin: 'cūxīn', level: 4, gloss: { en: 'careless', id: 'ceroboh' } },
  真正: { hanzi: '真正', pinyin: 'zhēnzhèng', level: 4, gloss: { en: 'real; true', id: 'sejati; sungguh' } },
  肯定: { hanzi: '肯定', pinyin: 'kěndìng', level: 4, gloss: { en: 'certainly; definitely', id: 'pasti' } },
  确实: { hanzi: '确实', pinyin: 'quèshí', level: 4, gloss: { en: 'indeed; really', id: 'memang; benar-benar' } },
  实在: { hanzi: '实在', pinyin: 'shízài', level: 4, gloss: { en: 'really; truly', id: 'sungguh; benar-benar' } },
  完全: { hanzi: '完全', pinyin: 'wánquán', level: 4, gloss: { en: 'completely', id: 'sepenuhnya' } },
  十分: { hanzi: '十分', pinyin: 'shífēn', level: 4, gloss: { en: 'very; extremely', id: 'sangat' } },
  稍: { hanzi: '稍', pinyin: 'shāo', level: 4, gloss: { en: 'a little; briefly', id: 'sedikit; sebentar' } },
  稍微: { hanzi: '稍微', pinyin: 'shāowēi', level: 4, gloss: { en: 'slightly; a bit', id: 'sedikit' } },
  更加: { hanzi: '更加', pinyin: 'gèngjiā', level: 4, gloss: { en: 'even more', id: 'semakin; lebih lagi' } },
  是否: { hanzi: '是否', pinyin: 'shìfǒu', level: 4, gloss: { en: 'whether (or not)', id: 'apakah' } },
  能否: { hanzi: '能否', pinyin: 'néngfǒu', level: 4, gloss: { en: 'whether (one) can', id: 'bisa atau tidak' } },
  答应: { hanzi: '答应', pinyin: 'dāying', level: 4, gloss: { en: 'to agree to; to promise', id: 'menyetujui; berjanji' } },
  拒绝: { hanzi: '拒绝', pinyin: 'jùjué', level: 4, gloss: { en: 'to refuse', id: 'menolak' } },
} as const satisfies Record<string, WordEntry>;
