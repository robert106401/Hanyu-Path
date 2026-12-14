import type { WordEntry } from '../types';

/**
 * HSK6_U30_WORDS are the 34 level-6 words of HSK 6 unit 30 (stage shows,
 * performing, recording and voting). Levels follow the 2025 syllabus as listed
 * in data/hsk-levels-2025.json.
 */
export const HSK6_U30_WORDS = {
  文艺: {
    hanzi: '文艺',
    pinyin: 'wényì',
    level: 6,
    gloss: { en: 'literature and art; performing arts', id: 'sastra dan seni; seni pertunjukan' },
  },
  主办: { hanzi: '主办', pinyin: 'zhǔbàn', level: 6, gloss: { en: 'to host; to organize', id: 'menyelenggarakan' } },
  承办: {
    hanzi: '承办',
    pinyin: 'chéngbàn',
    level: 6,
    gloss: { en: 'to undertake; to run (an event)', id: 'melaksanakan (acara)' },
  },
  筹备: {
    hanzi: '筹备',
    pinyin: 'chóubèi',
    level: 6,
    gloss: { en: 'to prepare; to get ready (for an event)', id: 'mempersiapkan (acara)' },
  },
  策划: {
    hanzi: '策划',
    pinyin: 'cèhuà',
    level: 6,
    gloss: { en: 'to plan; planning', id: 'merencanakan; perencanaan' },
  },
  精心: { hanzi: '精心', pinyin: 'jīngxīn', level: 6, gloss: { en: 'careful; meticulous', id: 'cermat; teliti' } },
  场次: {
    hanzi: '场次',
    pinyin: 'chǎngcì',
    level: 6,
    gloss: { en: 'number of shows; showing', id: 'jumlah pertunjukan; jadwal tayang' },
  },
  评选: {
    hanzi: '评选',
    pinyin: 'píngxuǎn',
    level: 6,
    gloss: { en: 'to choose by judging', id: 'memilih melalui penilaian' },
  },
  排练: {
    hanzi: '排练',
    pinyin: 'páiliàn',
    level: 6,
    gloss: { en: 'to rehearse; rehearsal', id: 'berlatih (pertunjukan); gladi' },
  },
  上台: { hanzi: '上台', pinyin: 'shàngtái', level: 6, gloss: { en: 'to go on stage', id: 'naik panggung' } },
  话筒: { hanzi: '话筒', pinyin: 'huàtǒng', level: 6, gloss: { en: 'microphone', id: 'mikrofon' } },
  麦克风: { hanzi: '麦克风', pinyin: 'màikèfēng', level: 6, gloss: { en: 'microphone', id: 'mikrofon' } },
  清晰: { hanzi: '清晰', pinyin: 'qīngxī', level: 6, gloss: { en: 'clear; distinct', id: 'jelas' } },
  演奏: {
    hanzi: '演奏',
    pinyin: 'yǎnzòu',
    level: 6,
    gloss: { en: 'to play (music); to perform', id: 'memainkan (musik)' },
  },
  乐器: { hanzi: '乐器', pinyin: 'yuèqì', level: 6, gloss: { en: 'musical instrument', id: 'alat musik' } },
  乐曲: {
    hanzi: '乐曲',
    pinyin: 'yuèqǔ',
    level: 6,
    gloss: { en: 'piece of music', id: 'karya musik; lagu instrumental' },
  },
  指挥: {
    hanzi: '指挥',
    pinyin: 'zhǐhuī',
    level: 6,
    gloss: { en: 'to conduct; conductor', id: 'memimpin (orkestra); dirigen' },
  },
  戏曲: {
    hanzi: '戏曲',
    pinyin: 'xìqǔ',
    level: 6,
    gloss: { en: 'traditional Chinese opera', id: 'opera tradisional Tiongkok' },
  },
  喜剧: { hanzi: '喜剧', pinyin: 'xǐjù', level: 6, gloss: { en: 'comedy', id: 'komedi' } },
  扮演: { hanzi: '扮演', pinyin: 'bànyǎn', level: 6, gloss: { en: 'to play (a role)', id: 'memerankan' } },
  主演: {
    hanzi: '主演',
    pinyin: 'zhǔyǎn',
    level: 6,
    gloss: { en: 'to star in; leading actor', id: 'membintangi; pemeran utama' },
  },
  艺人: {
    hanzi: '艺人',
    pinyin: 'yìrén',
    level: 6,
    gloss: { en: 'performer; entertainer', id: 'seniman pertunjukan; artis' },
  },
  场景: { hanzi: '场景', pinyin: 'chǎngjǐng', level: 6, gloss: { en: 'scene; setting', id: 'adegan; latar' } },
  场面: {
    hanzi: '场面',
    pinyin: 'chǎngmiàn',
    level: 6,
    gloss: { en: 'scene; spectacle; occasion', id: 'adegan; suasana' },
  },
  十足: { hanzi: '十足', pinyin: 'shízú', level: 6, gloss: { en: 'full of; complete', id: 'penuh; sepenuhnya' } },
  录制: { hanzi: '录制', pinyin: 'lùzhì', level: 6, gloss: { en: 'to record (audio or video)', id: 'merekam' } },
  录像: {
    hanzi: '录像',
    pinyin: 'lùxiàng',
    level: 6,
    gloss: { en: 'video recording; to video-record', id: 'rekaman video; merekam video' },
  },
  摄像: {
    hanzi: '摄像',
    pinyin: 'shèxiàng',
    level: 6,
    gloss: { en: 'to film; video camera work', id: 'merekam dengan kamera video' },
  },
  镜头: { hanzi: '镜头', pinyin: 'jìngtóu', level: 6, gloss: { en: 'camera lens; shot', id: 'lensa kamera; bidikan' } },
  后期: {
    hanzi: '后期',
    pinyin: 'hòuqī',
    level: 6,
    gloss: { en: 'later stage; post-production', id: 'tahap akhir; pascaproduksi' },
  },
  字幕: {
    hanzi: '字幕',
    pinyin: 'zìmù',
    level: 6,
    gloss: { en: 'subtitles; captions', id: 'teks terjemahan; takarir' },
  },
  投票: { hanzi: '投票', pinyin: 'tóupiào', level: 6, gloss: { en: 'to vote', id: 'memberi suara' } },
  入选: { hanzi: '入选', pinyin: 'rùxuǎn', level: 6, gloss: { en: 'to be selected', id: 'terpilih' } },
  感想: { hanzi: '感想', pinyin: 'gǎnxiǎng', level: 6, gloss: { en: 'thoughts; impressions', id: 'kesan; pemikiran' } },
} as const satisfies Record<string, WordEntry>;
