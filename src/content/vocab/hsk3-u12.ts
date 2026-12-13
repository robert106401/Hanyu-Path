import type { WordEntry } from '../types';

/** HSK3_U12_WORDS is the vocabulary of HSK 3 unit 12 (at the office); every word or sense is 2025 HSK level 3. */
export const HSK3_U12_WORDS = {
  办公室: { hanzi: '办公室', pinyin: 'bàngōngshì', level: 3, gloss: { en: 'office', id: 'kantor; ruang kerja' } },
  经理: { hanzi: '经理', pinyin: 'jīnglǐ', level: 3, gloss: { en: 'manager', id: 'manajer' } },
  同事: { hanzi: '同事', pinyin: 'tóngshì', level: 3, gloss: { en: 'colleague', id: 'rekan kerja' } },
  员: { hanzi: '员', pinyin: 'yuán', level: 3, gloss: { en: 'member (of a team or staff)', id: 'anggota (tim atau staf)' } },
  工作日: { hanzi: '工作日', pinyin: 'gōngzuòrì', level: 3, gloss: { en: 'working day', id: 'hari kerja' } },
  干: { hanzi: '干', pinyin: 'gàn', level: 3, gloss: { en: 'to do (work)', id: 'mengerjakan; melakukan' } },
  会议: { hanzi: '会议', pinyin: 'huìyì', level: 3, gloss: { en: 'meeting (formal)', id: 'rapat (resmi)' } },
  开会: { hanzi: '开会', pinyin: 'kāihuì', level: 3, gloss: { en: 'to have a meeting', id: 'rapat; mengadakan rapat' } },
  会_meeting: { hanzi: '会', pinyin: 'huì', level: 3, gloss: { en: 'meeting; gathering', id: 'rapat; pertemuan' } },
  刻: { hanzi: '刻', pinyin: 'kè', level: 3, gloss: { en: 'quarter (of an hour)', id: 'seperempat (jam)' } },
  要求: { hanzi: '要求', pinyin: 'yāoqiú', level: 3, gloss: { en: 'to require; to ask', id: 'meminta; menuntut' } },
  以上: { hanzi: '以上', pinyin: 'yǐshàng', level: 3, gloss: { en: 'more than; above', id: 'lebih dari; di atas' } },
  邮件: { hanzi: '邮件', pinyin: 'yóujiàn', level: 3, gloss: { en: 'email; mail', id: 'surel; surat' } },
  邮箱: { hanzi: '邮箱', pinyin: 'yóuxiāng', level: 3, gloss: { en: 'mailbox; email address', id: 'kotak surat; alamat surel' } },
  发: { hanzi: '发', pinyin: 'fā', level: 3, gloss: { en: 'to send', id: 'mengirim' } },
  号码: { hanzi: '号码', pinyin: 'hàomǎ', level: 3, gloss: { en: 'number (phone, room)', id: 'nomor' } },
  开机: { hanzi: '开机', pinyin: 'kāijī', level: 3, gloss: { en: 'to switch on (a device)', id: 'menyalakan (perangkat)' } },
  关机: { hanzi: '关机', pinyin: 'guānjī', level: 3, gloss: { en: 'to switch off (a device)', id: 'mematikan (perangkat)' } },
  完成: { hanzi: '完成', pinyin: 'wánchéng', level: 3, gloss: { en: 'to complete', id: 'menyelesaikan' } },
  行: { hanzi: '行', pinyin: 'xíng', level: 3, gloss: { en: 'OK; all right', id: 'boleh; bisa' } },
  休假: { hanzi: '休假', pinyin: 'xiūjià', level: 3, gloss: { en: 'to be on leave', id: 'cuti' } },
  以下: { hanzi: '以下', pinyin: 'yǐxià', level: 3, gloss: { en: 'less than; below', id: 'kurang dari; di bawah' } },
} as const satisfies Record<string, WordEntry>;
