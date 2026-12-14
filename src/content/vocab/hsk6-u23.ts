import type { WordEntry } from '../types';

/**
 * HSK6_U23_WORDS are the 36 level-6 words of HSK 6 unit 23 (technology in
 * everyday life: appliances, materials, faults and repairs). Levels follow the
 * 2025 syllabus as listed in data/hsk-levels-2025.json.
 */
export const HSK6_U23_WORDS = {
  新款: { hanzi: '新款', pinyin: 'xīnkuǎn', level: 6, gloss: { en: 'new model; new style', id: 'model baru' } },
  型号: { hanzi: '型号', pinyin: 'xínghào', level: 6, gloss: { en: 'model (number)', id: 'tipe; nomor model' } },
  性能: { hanzi: '性能', pinyin: 'xìngnéng', level: 6, gloss: { en: 'performance', id: 'kinerja; performa' } },
  性价比: {
    hanzi: '性价比',
    pinyin: 'xìngjiàbǐ',
    level: 6,
    gloss: { en: 'value for money', id: 'sepadan dengan harga' },
  },
  高端: { hanzi: '高端', pinyin: 'gāoduān', level: 6, gloss: { en: 'high-end', id: 'kelas atas' } },
  国产: {
    hanzi: '国产',
    pinyin: 'guóchǎn',
    level: 6,
    gloss: { en: 'made in China; domestic', id: 'buatan dalam negeri (Tiongkok)' },
  },
  版本: { hanzi: '版本', pinyin: 'bǎnběn', level: 6, gloss: { en: 'version', id: 'versi' } },
  尺寸: { hanzi: '尺寸', pinyin: 'chǐcùn', level: 6, gloss: { en: 'size; dimensions', id: 'ukuran' } },
  容量: { hanzi: '容量', pinyin: 'róngliàng', level: 6, gloss: { en: 'capacity', id: 'kapasitas' } },
  电饭锅: { hanzi: '电饭锅', pinyin: 'diànfànguō', level: 6, gloss: { en: 'rice cooker', id: 'penanak nasi' } },
  热水器: { hanzi: '热水器', pinyin: 'rèshuǐqì', level: 6, gloss: { en: 'water heater', id: 'pemanas air' } },
  插座: { hanzi: '插座', pinyin: 'chāzuò', level: 6, gloss: { en: 'power socket', id: 'stopkontak' } },
  开关: { hanzi: '开关', pinyin: 'kāiguān', level: 6, gloss: { en: 'switch', id: 'sakelar' } },
  定时: {
    hanzi: '定时',
    pinyin: 'dìngshí',
    level: 6,
    gloss: { en: 'to set a timer; at fixed times', id: 'mengatur waktu; tepat waktu' },
  },
  按摩: { hanzi: '按摩', pinyin: 'ànmó', level: 6, gloss: { en: 'massage; to massage', id: 'pijat; memijat' } },
  保暖: { hanzi: '保暖', pinyin: 'bǎonuǎn', level: 6, gloss: { en: 'to keep warm', id: 'menjaga kehangatan' } },
  自助: { hanzi: '自助', pinyin: 'zìzhù', level: 6, gloss: { en: 'self-service', id: 'swalayan; layanan mandiri' } },
  快捷: {
    hanzi: '快捷',
    pinyin: 'kuàijié',
    level: 6,
    gloss: { en: 'quick; fast and convenient', id: 'cepat dan praktis' },
  },
  材质: { hanzi: '材质', pinyin: 'cáizhì', level: 6, gloss: { en: 'material (of an object)', id: 'bahan' } },
  结实: { hanzi: '结实', pinyin: 'jiēshi', level: 6, gloss: { en: 'sturdy; solid', id: 'kokoh; kuat' } },
  弹性: {
    hanzi: '弹性',
    pinyin: 'tánxìng',
    level: 6,
    gloss: { en: 'elasticity; flexible', id: 'kelenturan; fleksibel' },
  },
  牢: { hanzi: '牢', pinyin: 'láo', level: 6, gloss: { en: 'firm; secure', id: 'kuat; kokoh' } },
  松: { hanzi: '松', pinyin: 'sōng', level: 6, gloss: { en: 'loose', id: 'longgar; kendur' } },
  粘: { hanzi: '粘', pinyin: 'zhān', level: 6, gloss: { en: 'to stick; to glue', id: 'menempel; merekatkan' } },
  胶水: { hanzi: '胶水', pinyin: 'jiāoshuǐ', level: 6, gloss: { en: 'glue', id: 'lem' } },
  胶带: { hanzi: '胶带', pinyin: 'jiāodài', level: 6, gloss: { en: 'adhesive tape', id: 'selotip' } },
  专用: {
    hanzi: '专用',
    pinyin: 'zhuānyòng',
    level: 6,
    gloss: { en: 'for a special purpose; dedicated', id: 'khusus' },
  },
  故障: { hanzi: '故障', pinyin: 'gùzhàng', level: 6, gloss: { en: 'breakdown; fault', id: 'kerusakan; gangguan' } },
  损坏: { hanzi: '损坏', pinyin: 'sǔnhuài', level: 6, gloss: { en: 'to damage; damaged', id: 'merusak; rusak' } },
  缺陷: { hanzi: '缺陷', pinyin: 'quēxiàn', level: 6, gloss: { en: 'defect; flaw', id: 'cacat; kekurangan' } },
  保修: { hanzi: '保修', pinyin: 'bǎoxiū', level: 6, gloss: { en: 'to guarantee repairs; warranty', id: 'garansi' } },
  烫: { hanzi: '烫', pinyin: 'tàng', level: 6, gloss: { en: 'scalding hot; to burn', id: 'sangat panas; melepuh' } },
  通话: {
    hanzi: '通话',
    pinyin: 'tōnghuà',
    level: 6,
    gloss: { en: 'to talk on the phone; call', id: 'bertelepon; panggilan' },
  },
  压缩: {
    hanzi: '压缩',
    pinyin: 'yāsuō',
    level: 6,
    gloss: { en: 'to compress; to reduce', id: 'memampatkan; mengurangi' },
  },
  便捷: {
    hanzi: '便捷',
    pinyin: 'biànjié',
    level: 6,
    gloss: { en: 'convenient; quick and easy', id: 'praktis; mudah' },
  },
  定制: {
    hanzi: '定制',
    pinyin: 'dìngzhì',
    level: 6,
    gloss: { en: 'to customise; made to order', id: 'memesan khusus; dibuat khusus' },
  },
} as const satisfies Record<string, WordEntry>;
