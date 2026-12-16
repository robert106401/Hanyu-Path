import type { WordEntry } from '../types';

/** HSK2_U10_WORDS is the vocabulary of HSK 2 unit 10 (a day out). */
export const HSK2_U10_WORDS = {
  旅游: { hanzi: '旅游', pinyin: 'lǚyóu', level: 2, gloss: { en: 'to travel; tourism', id: 'berwisata' } },
  票: { hanzi: '票', pinyin: 'piào', level: 2, gloss: { en: 'ticket', id: 'tiket; karcis' } },
  门票: { hanzi: '门票', pinyin: 'ménpiào', level: 2, gloss: { en: 'admission ticket', id: 'tiket masuk' } },
  出去: { hanzi: '出去', pinyin: 'chūqù', level: 2, gloss: { en: 'to go out', id: 'keluar (menjauh)' } },
  进去: { hanzi: '进去', pinyin: 'jìnqù', level: 2, gloss: { en: 'to go in', id: 'masuk (menjauh)' } },
  进: { hanzi: '进', pinyin: 'jìn', level: 2, gloss: { en: 'to enter', id: 'masuk' } },
  出: { hanzi: '出', pinyin: 'chū', level: 2, gloss: { en: 'to go out; to exit', id: 'keluar' } },
  进来: { hanzi: '进来', pinyin: 'jìnlái', level: 2, gloss: { en: 'to come in', id: 'masuk (mendekat)' } },
  出来: { hanzi: '出来', pinyin: 'chūlái', level: 2, gloss: { en: 'to come out', id: 'keluar (mendekat)' } },
  回来: { hanzi: '回来', pinyin: 'huílái', level: 2, gloss: { en: 'to come back', id: 'kembali (ke sini)' } },
  上来: { hanzi: '上来', pinyin: 'shànglái', level: 2, gloss: { en: 'to come up', id: 'naik (ke sini)' } },
  上去: { hanzi: '上去', pinyin: 'shàngqù', level: 2, gloss: { en: 'to go up', id: 'naik (ke sana)' } },
  下来: { hanzi: '下来', pinyin: 'xiàlái', level: 2, gloss: { en: 'to come down', id: 'turun (ke sini)' } },
  下去: { hanzi: '下去', pinyin: 'xiàqù', level: 2, gloss: { en: 'to go down', id: 'turun (ke sana)' } },
  回去: { hanzi: '回去', pinyin: 'huíqù', level: 2, gloss: { en: 'to go back', id: 'kembali (ke sana)' } },
  过来: { hanzi: '过来', pinyin: 'guòlái', level: 2, gloss: { en: 'to come over', id: 'datang ke sini' } },
  过去: { hanzi: '过去', pinyin: 'guòqù', level: 2, gloss: { en: 'to go over', id: 'pergi ke sana' } },
  起来: { hanzi: '起来', pinyin: 'qǐlái', level: 2, gloss: { en: 'to get up; to stand up', id: 'bangun; berdiri' } },
} as const satisfies Record<string, WordEntry>;
