import type { WordEntry } from '../types';

/** HSK1_U14_WORDS is the vocabulary of HSK 1 unit 14: phone calls, meeting up and seeing a doctor. */
export const HSK1_U14_WORDS = {
  喂: { hanzi: '喂', pinyin: 'wèi', level: 1, gloss: { en: 'hello? (on the phone)', id: 'halo? (di telepon)' } },
  电话: { hanzi: '电话', pinyin: 'diànhuà', level: 1, gloss: { en: 'telephone; phone call', id: 'telepon' } },
  打电话: { hanzi: '打电话', pinyin: 'dǎ diànhuà', level: 1, gloss: { en: 'to make a phone call', id: 'menelepon' } },
  这儿: { hanzi: '这儿', pinyin: 'zhèr', level: 1, gloss: { en: 'here', id: 'sini' } },
  那儿: { hanzi: '那儿', pinyin: 'nàr', level: 1, gloss: { en: 'there', id: 'sana' } },

  哪里: { hanzi: '哪里', pinyin: 'nǎlǐ', level: 1, gloss: { en: 'where (formal)', id: 'di mana (formal)' } },
  这里: { hanzi: '这里', pinyin: 'zhèlǐ', level: 1, gloss: { en: 'here (formal)', id: 'di sini (formal)' } },
  那里: { hanzi: '那里', pinyin: 'nàlǐ', level: 1, gloss: { en: 'there (formal)', id: 'di sana (formal)' } },
  见: { hanzi: '见', pinyin: 'jiàn', level: 1, gloss: { en: 'to see; to meet', id: 'bertemu' } },
  回: { hanzi: '回', pinyin: 'huí', level: 1, gloss: { en: 'to go back; to return', id: 'kembali; pulang' } },

  觉得: { hanzi: '觉得', pinyin: 'juéde', level: 1, gloss: { en: 'to feel; to think', id: 'merasa' } },
  病: { hanzi: '病', pinyin: 'bìng', level: 1, gloss: { en: 'illness', id: 'penyakit' } },
  生病: { hanzi: '生病', pinyin: 'shēng bìng', level: 1, gloss: { en: 'to be ill', id: 'sakit' } },
  没事: { hanzi: '没事', pinyin: 'méishì', level: 1, gloss: { en: "it's nothing; I'm fine", id: 'tidak apa-apa' } },
  事: { hanzi: '事', pinyin: 'shì', level: 1, gloss: { en: 'matter; thing to do', id: 'urusan; hal' } },

  医院: { hanzi: '医院', pinyin: 'yīyuàn', level: 1, gloss: { en: 'hospital', id: 'rumah sakit' } },
  看病: { hanzi: '看病', pinyin: 'kàn bìng', level: 1, gloss: { en: 'to see a doctor', id: 'berobat' } },
  再: { hanzi: '再', pinyin: 'zài', level: 1, gloss: { en: 'again', id: 'lagi' } },
  还: { hanzi: '还', pinyin: 'hái', level: 1, gloss: { en: 'also; in addition', id: 'juga; masih' } },
} as const satisfies Record<string, WordEntry>;
