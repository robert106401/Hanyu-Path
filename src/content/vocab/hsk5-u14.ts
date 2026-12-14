import type { WordEntry } from '../types';

/**
 * HSK5_U14_WORDS are the level-5 words of HSK 5 unit 14 (Campus life).
 * Levels follow the 2025 syllabus as listed in data/hsk-levels-2025.json.
 * 便 is assigned to HSK 5 unit 8; it is defined here too (not taught) because this unit’s grammar point 395 needs it.
 */
export const HSK5_U14_WORDS = {
  组织: { hanzi: '组织', pinyin: 'zǔzhī', level: 5, gloss: { en: 'to organize; organization', id: 'mengorganisasi; organisasi' } },
  开展: { hanzi: '开展', pinyin: 'kāizhǎn', level: 5, gloss: { en: 'to carry out; to launch (an activity)', id: 'menyelenggarakan; menggalakkan' } },
  参与: { hanzi: '参与', pinyin: 'cānyù', level: 5, gloss: { en: 'to take part in', id: 'ikut serta; berpartisipasi' } },
  集体: { hanzi: '集体', pinyin: 'jítǐ', level: 5, gloss: { en: 'collective; group', id: 'kolektif; bersama-sama' } },
  集合: { hanzi: '集合', pinyin: 'jíhé', level: 5, gloss: { en: 'to gather; to assemble', id: 'berkumpul' } },
  宿舍: { hanzi: '宿舍', pinyin: 'sùshè', level: 5, gloss: { en: 'dormitory', id: 'asrama' } },
  学年: { hanzi: '学年', pinyin: 'xuénián', level: 5, gloss: { en: 'school year', id: 'tahun ajaran' } },
  讲座: { hanzi: '讲座', pinyin: 'jiǎngzuò', level: 5, gloss: { en: 'lecture; talk', id: 'ceramah; kuliah umum' } },
  舞台: { hanzi: '舞台', pinyin: 'wǔtái', level: 5, gloss: { en: 'stage', id: 'panggung' } },
  舞蹈: { hanzi: '舞蹈', pinyin: 'wǔdǎo', level: 5, gloss: { en: 'dance', id: 'tarian' } },
  演讲: { hanzi: '演讲', pinyin: 'yǎnjiǎng', level: 5, gloss: { en: 'speech; to give a speech', id: 'pidato; berpidato' } },
  讲话: { hanzi: '讲话', pinyin: 'jiǎnghuà', level: 5, gloss: { en: 'to give a talk; speech', id: 'berbicara (di depan umum); sambutan' } },
  掌声: { hanzi: '掌声', pinyin: 'zhǎngshēng', level: 5, gloss: { en: 'applause', id: 'tepuk tangan' } },
  鼓掌: { hanzi: '鼓掌', pinyin: 'gǔzhǎng', level: 5, gloss: { en: 'to clap; to applaud', id: 'bertepuk tangan' } },
  鼓: { hanzi: '鼓', pinyin: 'gǔ', level: 5, gloss: { en: 'drum', id: 'gendang; drum' } },
  称赞: { hanzi: '称赞', pinyin: 'chēngzàn', level: 5, gloss: { en: 'to praise', id: 'memuji' } },
  美术: { hanzi: '美术', pinyin: 'měishù', level: 5, gloss: { en: 'fine arts; art', id: 'seni rupa' } },
  书法: { hanzi: '书法', pinyin: 'shūfǎ', level: 5, gloss: { en: 'calligraphy', id: 'kaligrafi' } },
  图画: { hanzi: '图画', pinyin: 'túhuà', level: 5, gloss: { en: 'picture; drawing', id: 'gambar; lukisan' } },
  五颜六色: { hanzi: '五颜六色', pinyin: 'wǔyán-liùsè', level: 5, gloss: { en: 'colourful; multicoloured', id: 'warna-warni' } },
  丰富多彩: { hanzi: '丰富多彩', pinyin: 'fēngfù-duōcǎi', level: 5, gloss: { en: 'rich and varied', id: 'beraneka ragam dan meriah' } },
  气球: { hanzi: '气球', pinyin: 'qìqiú', level: 5, gloss: { en: 'balloon', id: 'balon' } },
  评: { hanzi: '评', pinyin: 'píng', level: 5, gloss: { en: 'to judge; to assess', id: 'menilai' } },
  剪刀: { hanzi: '剪刀', pinyin: 'jiǎndāo', level: 5, gloss: { en: 'scissors', id: 'gunting' } },
  尺子: { hanzi: '尺子', pinyin: 'chǐzi', level: 5, gloss: { en: 'ruler', id: 'penggaris' } },
  橡皮: { hanzi: '橡皮', pinyin: 'xiàngpí', level: 5, gloss: { en: 'eraser; rubber', id: 'penghapus karet' } },
  铃: { hanzi: '铃', pinyin: 'líng', level: 5, gloss: { en: 'bell', id: 'bel; lonceng' } },
  提问: { hanzi: '提问', pinyin: 'tíwèn', level: 5, gloss: { en: 'to ask a question', id: 'bertanya; mengajukan pertanyaan' } },
  合影: { hanzi: '合影', pinyin: 'héyǐng', level: 5, gloss: { en: 'group photo; to take a group photo', id: 'foto bersama' } },
  国庆: { hanzi: '国庆', pinyin: 'guóqìng', level: 5, gloss: { en: 'National Day', id: 'Hari Nasional' } },
  哈: { hanzi: '哈', pinyin: 'hā', level: 5, gloss: { en: 'ha (laughter)', id: 'ha (tawa)' } },
  便: { hanzi: '便', pinyin: 'biàn', level: 5, gloss: { en: 'then; thereupon (written style)', id: 'lalu; maka' } },
} satisfies Record<string, WordEntry>;
