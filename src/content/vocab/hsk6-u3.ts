import type { WordEntry } from '../types';

/**
 * HSK6_U3_WORDS are the 28 level-6 words of HSK 6 unit 3 (Rina meets her
 * supervisor and starts her thesis). Levels follow the 2025 syllabus as listed
 * in data/hsk-levels-2025.json; 卷 is the juàn "volume" measure word of 六级语法点 413.
 */
export const HSK6_U3_WORDS = {
  导师: { hanzi: '导师', pinyin: 'dǎoshī', level: 6, gloss: { en: 'supervisor; tutor', id: 'dosen pembimbing' } },
  课题: { hanzi: '课题', pinyin: 'kètí', level: 6, gloss: { en: 'research topic', id: 'topik penelitian' } },
  研讨: { hanzi: '研讨', pinyin: 'yántǎo', level: 6, gloss: { en: 'to discuss academically; seminar', id: 'berdiskusi ilmiah; seminar' } },
  探讨: { hanzi: '探讨', pinyin: 'tàntǎo', level: 6, gloss: { en: 'to explore (a question) in depth', id: 'mengkaji; membahas mendalam' } },
  倾听: { hanzi: '倾听', pinyin: 'qīngtīng', level: 6, gloss: { en: 'to listen attentively', id: 'mendengarkan dengan saksama' } },
  传授: { hanzi: '传授', pinyin: 'chuánshòu', level: 6, gloss: { en: 'to pass on (knowledge, skills)', id: 'mewariskan; mengajarkan (ilmu)' } },
  疑惑: { hanzi: '疑惑', pinyin: 'yíhuò', level: 6, gloss: { en: 'doubt; puzzled', id: 'keraguan; bingung' } },
  文献: { hanzi: '文献', pinyin: 'wénxiàn', level: 6, gloss: { en: 'literature; academic sources', id: 'literatur; sumber pustaka' } },
  书籍: { hanzi: '书籍', pinyin: 'shūjí', level: 6, gloss: { en: 'books (in general)', id: 'buku-buku' } },
  卷: { hanzi: '卷', pinyin: 'juàn', level: 6, gloss: { en: 'volume (of a book)', id: 'jilid' } },
  章: { hanzi: '章', pinyin: 'zhāng', level: 6, gloss: { en: 'chapter', id: 'bab' } },
  目录: { hanzi: '目录', pinyin: 'mùlù', level: 6, gloss: { en: 'table of contents; catalogue', id: 'daftar isi; katalog' } },
  搜集: { hanzi: '搜集', pinyin: 'sōují', level: 6, gloss: { en: 'to gather; to collect (materials)', id: 'mengumpulkan (bahan)' } },
  要点: { hanzi: '要点', pinyin: 'yàodiǎn', level: 6, gloss: { en: 'main points', id: 'poin utama' } },
  思路: { hanzi: '思路', pinyin: 'sīlù', level: 6, gloss: { en: 'line of thought', id: 'alur pikiran' } },
  编写: { hanzi: '编写', pinyin: 'biānxiě', level: 6, gloss: { en: 'to compile; to write (a book)', id: 'menyusun (buku)' } },
  稿子: { hanzi: '稿子', pinyin: 'gǎozi', level: 6, gloss: { en: 'draft', id: 'draf; naskah' } },
  稿件: { hanzi: '稿件', pinyin: 'gǎojiàn', level: 6, gloss: { en: 'manuscript (sent to an editor)', id: 'naskah kiriman' } },
  图表: { hanzi: '图表', pinyin: 'túbiǎo', level: 6, gloss: { en: 'chart; diagram', id: 'grafik; diagram' } },
  文档: { hanzi: '文档', pinyin: 'wéndàng', level: 6, gloss: { en: 'document (file)', id: 'dokumen (berkas)' } },
  附件: { hanzi: '附件', pinyin: 'fùjiàn', level: 6, gloss: { en: 'attachment', id: 'lampiran' } },
  修订: { hanzi: '修订', pinyin: 'xiūdìng', level: 6, gloss: { en: 'to revise (a text)', id: 'merevisi' } },
  进度: { hanzi: '进度', pinyin: 'jìndù', level: 6, gloss: { en: 'progress; pace of work', id: 'kemajuan; laju kerja' } },
  拖延: { hanzi: '拖延', pinyin: 'tuōyán', level: 6, gloss: { en: 'to put off; to procrastinate', id: 'menunda-nunda' } },
  一再: { hanzi: '一再', pinyin: 'yízài', level: 6, gloss: { en: 'again and again', id: 'berulang kali' } },
  再三: { hanzi: '再三', pinyin: 'zàisān', level: 6, gloss: { en: 'over and over (carefully)', id: 'berkali-kali (dengan saksama)' } },
  抄: { hanzi: '抄', pinyin: 'chāo', level: 6, gloss: { en: 'to copy; to plagiarise', id: 'menyalin; menjiplak' } },
  粘贴: { hanzi: '粘贴', pinyin: 'zhāntiē', level: 6, gloss: { en: 'to paste', id: 'menempel (paste)' } },
} as const satisfies Record<string, WordEntry>;
