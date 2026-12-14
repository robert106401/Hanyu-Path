import type { WordEntry } from '../types';

/**
 * HSK5_U11_WORDS are the level-5 words of HSK 5 unit 11 (How I learned Chinese).
 * Levels follow the 2025 syllabus as listed in data/hsk-levels-2025.json.
 */
export const HSK5_U11_WORDS = {
  初: { hanzi: '初', pinyin: 'chū', level: 5, gloss: { en: 'at the beginning of; first', id: 'awal; pertama' } },
  初级: { hanzi: '初级', pinyin: 'chūjí', level: 5, gloss: { en: 'beginner; elementary', id: 'tingkat dasar' } },
  中级: { hanzi: '中级', pinyin: 'zhōngjí', level: 5, gloss: { en: 'intermediate', id: 'tingkat menengah' } },
  高级: { hanzi: '高级', pinyin: 'gāojí', level: 5, gloss: { en: 'advanced; high-level', id: 'tingkat lanjut' } },
  级: { hanzi: '级', pinyin: 'jí', level: 5, gloss: { en: 'level; grade', id: 'tingkat; kelas' } },
  阶段: { hanzi: '阶段', pinyin: 'jiēduàn', level: 5, gloss: { en: 'stage; phase', id: 'tahap' } },
  难度: { hanzi: '难度', pinyin: 'nándù', level: 5, gloss: { en: 'difficulty', id: 'tingkat kesulitan' } },
  进步: { hanzi: '进步', pinyin: 'jìnbù', level: 5, gloss: { en: 'to make progress; progress', id: 'maju; kemajuan' } },
  专心: {
    hanzi: '专心',
    pinyin: 'zhuānxīn',
    level: 5,
    gloss: { en: 'to concentrate; absorbed', id: 'fokus; konsentrasi' },
  },
  集中: {
    hanzi: '集中',
    pinyin: 'jízhōng',
    level: 5,
    gloss: { en: 'to focus; to gather', id: 'memusatkan; mengumpulkan' },
  },
  勤奋: { hanzi: '勤奋', pinyin: 'qínfèn', level: 5, gloss: { en: 'hard-working; diligent', id: 'rajin; tekun' } },
  虚心: { hanzi: '虚心', pinyin: 'xūxīn', level: 5, gloss: { en: 'open-minded; humble', id: 'rendah hati; terbuka' } },
  请教: {
    hanzi: '请教',
    pinyin: 'qǐngjiào',
    level: 5,
    gloss: { en: 'to ask for advice', id: 'meminta nasihat; bertanya' },
  },
  尽量: { hanzi: '尽量', pinyin: 'jǐnliàng', level: 5, gloss: { en: 'as far as possible', id: 'sebisa mungkin' } },
  足够: { hanzi: '足够', pinyin: 'zúgòu', level: 5, gloss: { en: 'enough', id: 'cukup' } },
  尝试: { hanzi: '尝试', pinyin: 'chángshì', level: 5, gloss: { en: 'to try; attempt', id: 'mencoba; percobaan' } },
  重复: { hanzi: '重复', pinyin: 'chóngfù', level: 5, gloss: { en: 'to repeat', id: 'mengulang' } },
  反复: { hanzi: '反复', pinyin: 'fǎnfù', level: 5, gloss: { en: 'again and again', id: 'berulang-ulang' } },
  记忆: { hanzi: '记忆', pinyin: 'jìyì', level: 5, gloss: { en: 'memory; to remember', id: 'ingatan; mengingat' } },
  改正: { hanzi: '改正', pinyin: 'gǎizhèng', level: 5, gloss: { en: 'to correct', id: 'memperbaiki (kesalahan)' } },
  参考: { hanzi: '参考', pinyin: 'cānkǎo', level: 5, gloss: { en: 'to consult; reference', id: 'merujuk; referensi' } },
  写作: { hanzi: '写作', pinyin: 'xiězuò', level: 5, gloss: { en: 'writing', id: 'menulis; tulisan' } },
  概括: { hanzi: '概括', pinyin: 'gàikuò', level: 5, gloss: { en: 'to sum up', id: 'meringkas; menyimpulkan' } },
  思考: { hanzi: '思考', pinyin: 'sīkǎo', level: 5, gloss: { en: 'to think deeply', id: 'berpikir; merenung' } },
  试卷: { hanzi: '试卷', pinyin: 'shìjuàn', level: 5, gloss: { en: 'exam paper', id: 'kertas ujian' } },
  题目: { hanzi: '题目', pinyin: 'tímù', level: 5, gloss: { en: 'question; title', id: 'soal; judul' } },
  及格: { hanzi: '及格', pinyin: 'jígé', level: 5, gloss: { en: 'to pass (an exam)', id: 'lulus (ujian)' } },
  自从: { hanzi: '自从', pinyin: 'zìcóng', level: 5, gloss: { en: 'since', id: 'sejak' } },
  乐趣: { hanzi: '乐趣', pinyin: 'lèqù', level: 5, gloss: { en: 'joy; fun', id: 'kegembiraan; kesenangan' } },
  体会: {
    hanzi: '体会',
    pinyin: 'tǐhuì',
    level: 5,
    gloss: { en: 'to learn from experience; understanding', id: 'memahami lewat pengalaman; pemahaman' },
  },
  或是: { hanzi: '或是', pinyin: 'huòshì', level: 5, gloss: { en: 'or', id: 'atau' } },
  及: { hanzi: '及', pinyin: 'jí', level: 5, gloss: { en: 'and (formal)', id: 'dan; serta (formal)' } },
} as const satisfies Record<string, WordEntry>;
