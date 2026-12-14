import type { WordEntry } from '../types';

/**
 * WORK_3F_WORDS is the vocabulary the work line's third floor ("On the job", HSK 4) adds: scene
 * words the 2025 syllabus lists nowhere at levels 1–6, not even as a compound of listed words
 * (the checker proves it), and the names of the people and places Dewi meets there. Everything
 * else in those units is HSK 1–4 vocabulary the HSK line already teaches.
 */
export const WORK_3F_WORDS = {
  王工: { hanzi: '王工', pinyin: 'Wáng gōng', level: 4, proper: true, gloss: { en: 'Engineer Wang', id: 'Insinyur Wang' } },
  布迪: { hanzi: '布迪', pinyin: 'Bùdí', level: 4, proper: true, gloss: { en: 'Budi (colleague)', id: 'Budi (rekan kerja)' } },
  苏拉威西: { hanzi: '苏拉威西', pinyin: 'Sūlāwēixī', level: 4, proper: true, gloss: { en: 'Sulawesi', id: 'Sulawesi' } },
  周报: { hanzi: '周报', pinyin: 'zhōubào', level: 4, scene: true, gloss: { en: 'weekly report', id: 'laporan mingguan' } },
  截图: { hanzi: '截图', pinyin: 'jiétú', level: 4, scene: true, gloss: { en: 'screenshot', id: 'tangkapan layar' } },
  分机: { hanzi: '分机', pinyin: 'fēnjī', level: 4, scene: true, gloss: { en: 'phone extension', id: 'nomor ekstensi' } },
  充电桩: { hanzi: '充电桩', pinyin: 'chōngdiànzhuāng', level: 4, scene: true, gloss: { en: 'charging station', id: 'stasiun pengisian daya' } },
  试驾: { hanzi: '试驾', pinyin: 'shìjià', level: 4, scene: true, gloss: { en: 'test drive', id: 'uji kemudi' } },
  续航: { hanzi: '续航', pinyin: 'xùháng', level: 4, scene: true, gloss: { en: 'driving range', id: 'jarak tempuh' } },
  镍: { hanzi: '镍', pinyin: 'niè', level: 4, scene: true, gloss: { en: 'nickel', id: 'nikel' } },
  报销: { hanzi: '报销', pinyin: 'bàoxiāo', level: 4, scene: true, gloss: { en: 'to claim expenses', id: 'klaim biaya; reimburse' } },
  审批: { hanzi: '审批', pinyin: 'shěnpī', level: 4, scene: true, gloss: { en: 'to approve (officially)', id: 'menyetujui (resmi)' } },
  安全帽: { hanzi: '安全帽', pinyin: 'ānquánmào', level: 4, scene: true, gloss: { en: 'safety helmet', id: 'helm keselamatan' } },
  反光衣: { hanzi: '反光衣', pinyin: 'fǎnguāngyī', level: 4, scene: true, gloss: { en: 'hi-vis vest', id: 'rompi reflektif' } },
  灭火器: { hanzi: '灭火器', pinyin: 'mièhuǒqì', level: 4, scene: true, gloss: { en: 'fire extinguisher', id: 'alat pemadam api' } },
  售后: { hanzi: '售后', pinyin: 'shòuhòu', level: 4, scene: true, gloss: { en: 'after-sales service', id: 'layanan purnajual' } },
  质保: { hanzi: '质保', pinyin: 'zhìbǎo', level: 4, scene: true, gloss: { en: 'warranty', id: 'garansi' } },
  委婉: { hanzi: '委婉', pinyin: 'wěiwǎn', level: 4, scene: true, gloss: { en: 'tactful; indirect', id: 'halus; tidak langsung' } },
  绩效: { hanzi: '绩效', pinyin: 'jìxiào', level: 4, scene: true, gloss: { en: 'performance (rating)', id: 'kinerja' } },
  升职: { hanzi: '升职', pinyin: 'shēngzhí', level: 4, scene: true, gloss: { en: 'to be promoted', id: 'naik jabatan' } },
  加薪: { hanzi: '加薪', pinyin: 'jiāxīn', level: 4, scene: true, gloss: { en: 'pay rise', id: 'kenaikan gaji' } },
} as const satisfies Record<string, WordEntry>;
