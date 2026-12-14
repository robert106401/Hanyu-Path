import type { WordEntry } from '../types';

/**
 * HSK6_U4_WORDS are the 33 level-6 words of HSK 6 unit 4 (Rina writes a news
 * article on hot topics in education). Levels follow the 2025 syllabus as
 * listed in data/hsk-levels-2025.json.
 */
export const HSK6_U4_WORDS = {
  升学: { hanzi: '升学', pinyin: 'shēngxué', level: 6, gloss: { en: 'to go on to a higher school', id: 'melanjutkan ke jenjang lebih tinggi' } },
  排名: { hanzi: '排名', pinyin: 'páimíng', level: 6, gloss: { en: 'ranking; to rank', id: 'peringkat; memeringkat' } },
  补课: { hanzi: '补课', pinyin: 'bǔkè', level: 6, gloss: { en: 'to make up a missed lesson; extra class', id: 'kelas pengganti; kelas tambahan' } },
  补习: { hanzi: '补习', pinyin: 'bǔxí', level: 6, gloss: { en: 'to take after-school tutoring', id: 'les tambahan; bimbel' } },
  辅导: { hanzi: '辅导', pinyin: 'fǔdǎo', level: 6, gloss: { en: 'to tutor; to coach', id: 'membimbing; mengajari privat' } },
  科目: { hanzi: '科目', pinyin: 'kēmù', level: 6, gloss: { en: 'school subject', id: 'mata pelajaran' } },
  薄弱: { hanzi: '薄弱', pinyin: 'bóruò', level: 6, gloss: { en: 'weak (in a subject or area)', id: 'lemah (dalam suatu bidang)' } },
  期望: { hanzi: '期望', pinyin: 'qīwàng', level: 6, gloss: { en: 'expectation; to expect of', id: 'harapan; mengharapkan' } },
  焦虑: { hanzi: '焦虑', pinyin: 'jiāolǜ', level: 6, gloss: { en: 'anxious; anxiety', id: 'cemas; kecemasan' } },
  担忧: { hanzi: '担忧', pinyin: 'dānyōu', level: 6, gloss: { en: 'to be concerned about', id: 'prihatin; khawatir' } },
  困扰: { hanzi: '困扰', pinyin: 'kùnrǎo', level: 6, gloss: { en: 'to trouble; to bother', id: 'mengganggu; meresahkan' } },
  迫切: { hanzi: '迫切', pinyin: 'pòqiè', level: 6, gloss: { en: 'urgent; eager', id: 'mendesak; sangat ingin' } },
  青春期: { hanzi: '青春期', pinyin: 'qīngchūnqī', level: 6, gloss: { en: 'adolescence; puberty', id: 'masa remaja; pubertas' } },
  未成年人: { hanzi: '未成年人', pinyin: 'wèichéngniánrén', level: 6, gloss: { en: 'minor (person under 18)', id: 'anak di bawah umur' } },
  引导: { hanzi: '引导', pinyin: 'yǐndǎo', level: 6, gloss: { en: 'to guide; to lead', id: 'membimbing; mengarahkan' } },
  忽略: { hanzi: '忽略', pinyin: 'hūlüè', level: 6, gloss: { en: 'to overlook; to neglect', id: 'mengabaikan' } },
  近视: { hanzi: '近视', pinyin: 'jìnshì', level: 6, gloss: { en: 'short-sighted', id: 'rabun jauh' } },
  视力: { hanzi: '视力', pinyin: 'shìlì', level: 6, gloss: { en: 'eyesight', id: 'penglihatan' } },
  少儿: { hanzi: '少儿', pinyin: 'shào’ér', level: 6, gloss: { en: 'children (as a group)', id: 'anak-anak' } },
  夏令营: { hanzi: '夏令营', pinyin: 'xiàlìngyíng', level: 6, gloss: { en: 'summer camp', id: 'perkemahan musim panas' } },
  念书: { hanzi: '念书', pinyin: 'niànshū', level: 6, gloss: { en: 'to study; to go to school', id: 'bersekolah; belajar' } },
  素质: { hanzi: '素质', pinyin: 'sùzhì', level: 6, gloss: { en: 'overall qualities (of a person)', id: 'kualitas diri' } },
  未必: { hanzi: '未必', pinyin: 'wèibì', level: 6, gloss: { en: 'not necessarily', id: 'belum tentu' } },
  凡是: { hanzi: '凡是', pinyin: 'fánshì', level: 6, gloss: { en: 'every; all (凡是……都)', id: 'semua; setiap (凡是……都)' } },
  初等: { hanzi: '初等', pinyin: 'chūděng', level: 6, gloss: { en: 'elementary; primary (level)', id: 'dasar (jenjang)' } },
  中等: { hanzi: '中等', pinyin: 'zhōngděng', level: 6, gloss: { en: 'secondary; middling', id: 'menengah' } },
  高等: { hanzi: '高等', pinyin: 'gāoděng', level: 6, gloss: { en: 'higher; advanced (level)', id: 'tinggi (jenjang)' } },
  专科: { hanzi: '专科', pinyin: 'zhuānkē', level: 6, gloss: { en: 'vocational college programme', id: 'program diploma' } },
  等级: { hanzi: '等级', pinyin: 'děngjí', level: 6, gloss: { en: 'grade; rank (of a scale)', id: 'tingkat; jenjang' } },
  分级: { hanzi: '分级', pinyin: 'fēnjí', level: 6, gloss: { en: 'to sort into levels', id: 'membagi dalam tingkat' } },
  筛选: { hanzi: '筛选', pinyin: 'shāixuǎn', level: 6, gloss: { en: 'to screen; to filter out', id: 'menyaring; menyeleksi' } },
  理科: { hanzi: '理科', pinyin: 'lǐkē', level: 6, gloss: { en: 'science subjects', id: 'jurusan IPA' } },
  文科: { hanzi: '文科', pinyin: 'wénkē', level: 6, gloss: { en: 'humanities subjects', id: 'jurusan IPS / humaniora' } },
} as const satisfies Record<string, WordEntry>;
