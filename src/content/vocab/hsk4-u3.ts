import type { WordEntry } from '../types';

/** HSK4_U3_WORDS is the vocabulary of HSK 4 unit 3 (exams & grades). Every word is 2025 HSK level 4. */
export const HSK4_U3_WORDS = {
  期中: { hanzi: '期中', pinyin: 'qīzhōng', level: 4, gloss: { en: 'midterm', id: 'tengah semester' } },
  期末: { hanzi: '期末', pinyin: 'qīmò', level: 4, gloss: { en: 'end of term', id: 'akhir semester' } },
  笔试: { hanzi: '笔试', pinyin: 'bǐshì', level: 4, gloss: { en: 'written exam', id: 'ujian tertulis' } },
  紧张: { hanzi: '紧张', pinyin: 'jǐnzhāng', level: 4, gloss: { en: 'nervous; tense', id: 'tegang; gugup' } },
  放松: { hanzi: '放松', pinyin: 'fàngsōng', level: 4, gloss: { en: 'to relax', id: 'bersantai; rileks' } },
  背: {
    hanzi: '背',
    pinyin: 'bēi',
    level: 4,
    gloss: { en: 'to carry on the back', id: 'menggendong; memikul di punggung' },
  },
  试题: { hanzi: '试题', pinyin: 'shìtí', level: 4, gloss: { en: 'exam question', id: 'soal ujian' } },
  答: { hanzi: '答', pinyin: 'dá', level: 4, gloss: { en: 'to answer', id: 'menjawab' } },
  答案: { hanzi: '答案', pinyin: "dá'àn", level: 4, gloss: { en: 'answer (to a question)', id: 'jawaban' } },
  连: { hanzi: '连', pinyin: 'lián', level: 4, gloss: { en: 'even (连……都/也)', id: 'bahkan' } },
  轻松: { hanzi: '轻松', pinyin: 'qīngsōng', level: 4, gloss: { en: 'relaxed; easy', id: 'santai; ringan' } },
  正确: { hanzi: '正确', pinyin: 'zhèngquè', level: 4, gloss: { en: 'correct; right', id: 'benar; tepat' } },
  错误: { hanzi: '错误', pinyin: 'cuòwù', level: 4, gloss: { en: 'mistake; wrong', id: 'kesalahan; salah' } },
  判断: { hanzi: '判断', pinyin: 'pànduàn', level: 4, gloss: { en: 'to judge; to decide', id: 'menilai; menentukan' } },
  准确: { hanzi: '准确', pinyin: 'zhǔnquè', level: 4, gloss: { en: 'accurate; exact', id: 'akurat; tepat' } },
  标准: { hanzi: '标准', pinyin: 'biāozhǔn', level: 4, gloss: { en: 'standard', id: 'standar; baku' } },
  分数: { hanzi: '分数', pinyin: 'fēnshù', level: 4, gloss: { en: 'score; mark', id: 'nilai; skor' } },
  合格: {
    hanzi: '合格',
    pinyin: 'hégé',
    level: 4,
    gloss: { en: 'up to standard; passing', id: 'memenuhi syarat; lulus' },
  },
  结果: { hanzi: '结果', pinyin: 'jiéguǒ', level: 4, gloss: { en: 'result', id: 'hasil' } },
  通过: { hanzi: '通过', pinyin: 'tōngguò', level: 4, gloss: { en: 'to pass; to get through', id: 'lulus; melewati' } },
  失望: { hanzi: '失望', pinyin: 'shīwàng', level: 4, gloss: { en: 'disappointed', id: 'kecewa' } },
  高考: {
    hanzi: '高考',
    pinyin: 'gāokǎo',
    level: 4,
    gloss: { en: 'national university entrance exam', id: 'ujian masuk perguruan tinggi' },
  },
  考生: { hanzi: '考生', pinyin: 'kǎoshēng', level: 4, gloss: { en: 'exam candidate', id: 'peserta ujian' } },
  报考: {
    hanzi: '报考',
    pinyin: 'bàokǎo',
    level: 4,
    gloss: { en: 'to apply to sit an exam (for a school)', id: 'mendaftar ujian (masuk)' },
  },
} as const satisfies Record<string, WordEntry>;
