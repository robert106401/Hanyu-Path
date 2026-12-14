import {
  Character,
  ExerciseKind as K,
  MaterialKind,
  OverhearSetting,
  type ChatLine,
  type Material,
  type Sentence,
  type Token,
  type Unit,
} from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });
const they = (sentence: Sentence): ChatLine => ({ mine: false, sentence });
const me = (sentence: Sentence): ChatLine => ({ mine: true, sentence });

/** LINE_2 is a made-up metro line sign: its stations in order, with the lines you can change to. */
const LINE_2: Material = {
  kind: MaterialKind.Directory,
  title: say(['二', '号线'], 'Line 2', 'Jalur 2'),
  rows: [
    { words: say(['火车', '站'], 'Railway Station', 'Stasiun Kereta'), side: '1' },
    { words: say(['大学'], 'University', 'Universitas') },
    { words: say(['医院'], 'Hospital', 'Rumah Sakit'), side: '3' },
    { words: say(['公园'], 'Park', 'Taman') },
    { words: say(['机场'], 'Airport', 'Bandara'), side: '终' },
  ],
};

const NEXT_HOSPITAL = say(
  ['下', '一', '站', '，', '医院', '站', '。', '可以', '换', '三', '号线', '。'],
  'Next stop: Hospital. Change here for Line 3.',
  'Stasiun berikutnya: Rumah Sakit. Bisa pindah ke Jalur 3.',
);
const AIRPORT_END = say(
  ['机场', '站', '到', '了', '，', '这', '是', '终点站', '。', '请', '带', '好', '你', '的', '东西', '。'],
  'This is Airport, the last stop. Please take all your belongings.',
  'Sudah sampai Bandara, ini stasiun terakhir. Jangan lupa barang bawaan Anda.',
);

// The role-play in lesson 3, line by line, so later turns can show what was said before.
const WHERE_TO = say(['你好', '，', '你', '要', '去', '哪儿', '？'], 'Hello, where are you going?', 'Halo, mau ke mana?');
const TO_PARK = say(['我', '要', '去', '公园', '。', '坐', '几', '号线', '？'], "I'm going to the park. Which line do I take?", 'Saya mau ke taman. Naik jalur berapa?');
const LINE_TWO = say(['坐', '二', '号线', '，', '坐', '三', '站', '就', '到', '了', '。'], "Take Line 2; you're there in three stops.", 'Naik Jalur 2, tiga stasiun langsung sampai.');
const CHANGE = say(['要', '换', '车', '吗', '？'], 'Do I need to change?', 'Perlu pindah kereta?');
const NO_CHANGE = say(['不用', '换', '。', '你', '有', '票', '吗', '？'], "No need to change. Do you have a ticket?", 'Tidak perlu pindah. Kamu punya tiket?');
const BUY_WHERE = say(['没有', '。', '在', '哪儿', '买', '票', '？'], "No. Where do I buy a ticket?", 'Belum. Beli tiketnya di mana?');
const OVER_THERE = say(
  ['在', '那', '边', '买', '，', '也', '可以', '用', '手机', '。'],
  'Over there, or you can use your phone.',
  'Belinya di sebelah sana, bisa juga pakai ponsel.',
);

/**
 * LIFE_GO_METRO is the life line's metro scene: reading a line sign, catching the station
 * announcements, asking staff the way and changing lines. HSK 3 words plus two scene words
 * (号线, 终点站) that the 2025 syllabus does not list. The learner plays themself.
 */
export const LIFE_GO_METRO: Unit = {
  id: 'life-go-metro',
  level: 3,
  title: { en: 'Ride the metro', id: 'Naik kereta bawah tanah' },
  scene: {
    en: 'In a metro station: read the line sign, ask the way and catch the announcements',
    id: 'Di stasiun MRT: membaca papan jalur, bertanya arah, dan memahami pengumuman',
  },
  goal: {
    en: 'I can find my line, change trains and know when to get off.',
    id: 'Saya bisa menemukan jalur, pindah kereta, dan tahu kapan harus turun.',
  },
  emblem: '铁',
  lessons: [
    {
      id: 'life-go-metro-l1',
      title: { en: 'Metro words', id: 'Kata-kata MRT' },
      teaches: ['号线', '终点站'],
      exercises: [
        {
          kind: K.NewWord,
          word: '号线',
          example: say(['我', '坐', '二', '号线', '。'], 'I take Line 2.', 'Saya naik Jalur 2.'),
        },
        {
          kind: K.NewWord,
          word: '换',
          example: say(['在', '火车', '站', '换', '一', '号线', '。'], 'Change to Line 1 at the Railway Station.', 'Pindah ke Jalur 1 di Stasiun Kereta.'),
        },
        { kind: K.ChooseMeaning, word: '号线', options: ['号线', '地铁', '票'] },
        {
          kind: K.NewWord,
          word: '终点站',
          example: say(['机场', '是', '终点站', '。'], 'The airport is the last stop.', 'Bandara adalah stasiun terakhir.'),
        },
        { kind: K.Listen, word: '终点站', options: ['终点站', '号线', '火车'] },
        { kind: K.Match, words: ['号线', '终点站', '地铁', '票', '换'] },
        { kind: K.ChooseHanzi, word: '号线', options: ['号线', '终点站', '地铁'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Security check, then the gates', id: 'Pemeriksaan keamanan, lalu gerbang' },
            body: {
              en: 'Almost every metro station in China has a security check at the entrance: bags go through an X-ray machine, and staff may ask to see your water bottle. It is quick and normal. Lines are known by number (一号线, 二号线) and colour. Buy a ticket at the machines, or open a metro QR code on your phone and scan it at the gate.',
              id: 'Hampir setiap stasiun MRT di Tiongkok punya pemeriksaan keamanan di pintu masuk: tas masuk mesin X-ray, dan petugas kadang minta melihat botol minum. Prosesnya cepat dan biasa. Jalur disebut dengan nomor (一号线, 二号线) dan warna. Beli tiket di mesin, atau buka kode QR MRT di ponsel dan pindai di gerbang.',
            },
            example: say(['要', '换', '车', '吗', '？'], 'Do I need to change?', 'Perlu pindah kereta?'),
          },
        },
      ],
    },
    {
      id: 'life-go-metro-l2',
      title: { en: 'Read the line sign', id: 'Membaca papan jalur' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: LINE_2,
          question: say(['在', '哪', '一', '站', '可以', '换', '一', '号线', '？'], 'At which stop can you change to Line 1?', 'Di stasiun mana bisa pindah ke Jalur 1?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: LINE_2,
          question: say(['二', '号线', '的', '终点站', '是', '哪儿', '？'], 'Where is the last stop of Line 2?', 'Di mana stasiun terakhir Jalur 2?'),
          answer: 4,
        },
        {
          kind: K.Spot,
          material: LINE_2,
          question: say(
            ['我', '在', '火车', '站', '上', '车', '，', '坐', '三', '站', '。', '我', '在', '哪儿', '下', '车', '？'],
            'I get on at the Railway Station and ride three stops. Where do I get off?',
            'Saya naik di Stasiun Kereta dan naik tiga stasiun. Saya turun di mana?',
          ),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: NEXT_HOSPITAL,
          question: { en: 'What can you do at the next stop?', id: 'Apa yang bisa dilakukan di stasiun berikutnya?' },
          options: [
            { en: 'Change to Line 3', id: 'Pindah ke Jalur 3' },
            { en: 'Get off at the last stop', id: 'Turun di stasiun terakhir' },
            { en: 'Buy a train ticket', id: 'Membeli tiket kereta' },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['在', '火车', '站', '换', '一', '号线', '。'], 'Change to Line 1 at the Railway Station.', 'Pindah ke Jalur 1 di Stasiun Kereta.'),
          distractors: ['终点站', '票'],
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['你', '在', '哪', '一', '站', '下', '车', '？'], 'Which stop are you getting off at?', 'Kamu turun di stasiun mana?'),
          options: [
            say(['我', '在', '公园', '站', '下', '车', '。'], "I'm getting off at Park.", 'Saya turun di stasiun Taman.'),
            say(['我', '坐', '了', '三', '个', '小时', '。'], 'I rode for three hours.', 'Saya naik selama tiga jam.'),
            say(['我', '有', '一', '张', '票', '。'], 'I have a ticket.', 'Saya punya satu tiket.'),
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'life-go-metro-l3',
      title: { en: 'Ask the station staff', id: 'Bertanya ke petugas stasiun' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: WHERE_TO,
          options: [
            { reply: say(['我', '是', '学生', '。'], "I'm a student.", 'Saya pelajar.'), reaction: say(['好', '。', '你', '要', '去', '哪儿', '？'], 'OK. Where are you going?', 'Oke. Mau ke mana?') },
            { reply: TO_PARK },
            { reply: say(['我', '要', '一', '杯', '可乐', '。'], "I'd like a cola.", 'Saya mau satu kola.'), reaction: say(['这', '是', '地铁', '站', '，', '你', '要', '去', '哪儿', '？'], 'This is a metro station. Where are you going?', 'Ini stasiun MRT. Mau ke mana?') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(WHERE_TO), me(TO_PARK)],
          prompt: LINE_TWO,
          options: [
            { reply: CHANGE },
            { reply: say(['三', '块', '钱', '。'], 'Three yuan.', 'Tiga yuan.'), reaction: say(['不', '是', '三', '块', '，', '是', '坐', '三', '站', '。'], 'Not three yuan: ride three stops.', 'Bukan tiga yuan, tapi naik tiga stasiun.') },
            { reply: say(['谢谢', '，', '再见', '！'], 'Thanks, bye!', 'Terima kasih, sampai jumpa!'), reaction: say(['等', '一下', '，', '你', '有', '票', '吗', '？'], 'Wait, do you have a ticket?', 'Tunggu, kamu punya tiket?') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(LINE_TWO), me(CHANGE)],
          prompt: NO_CHANGE,
          options: [
            { reply: say(['我', '去', '公园', '。'], "I'm going to the park.", 'Saya ke taman.'), reaction: say(['我', '知道', '。', '你', '有', '票', '吗', '？'], 'I know. Do you have a ticket?', 'Saya tahu. Kamu punya tiket?') },
            { reply: say(['不客气', '。'], "You're welcome.", 'Sama-sama.'), reaction: say(['你', '有', '地铁', '票', '吗', '？'], 'Do you have a metro ticket?', 'Kamu punya tiket MRT?') },
            { reply: BUY_WHERE },
          ],
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(NO_CHANGE), me(BUY_WHERE)],
          prompt: OVER_THERE,
          options: [
            { reply: say(['好', '，', '谢谢', '你', '！'], 'OK, thank you!', 'Oke, terima kasih!') },
            { reply: say(['我', '没有', '时间', '。'], "I don't have time.", 'Saya tidak punya waktu.'), reaction: say(['买', '票', '很', '快', '。'], 'Buying a ticket is quick.', 'Beli tiket cepat kok.') },
            { reply: say(['我', '要', '换', '车', '。'], 'I need to change trains.', 'Saya perlu pindah kereta.'), reaction: say(['不用', '换', '，', '二', '号线', '就', '到', '。'], 'No need to change, Line 2 goes there.', 'Tidak perlu pindah, Jalur 2 langsung sampai.') },
          ],
          answer: 0,
        },
        {
          kind: K.Speak,
          sentence: TO_PARK,
        },
      ],
    },
    {
      id: 'life-go-metro-l4',
      title: { en: 'Challenge: to the airport', id: 'Tantangan: ke bandara' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['你', '在', '火车', '站', '上', '车', '，', '坐', '二', '号线', '，', '到', '医院', '站', '换', '三', '号线', '。'],
            'Get on at the Railway Station, take Line 2, and change to Line 3 at Hospital.',
            'Naik di Stasiun Kereta, naik Jalur 2, lalu pindah ke Jalur 3 di stasiun Rumah Sakit.',
          ),
          question: { en: 'Where does your friend tell you to change?', id: 'Di mana temanmu menyuruhmu pindah?' },
          options: [
            { en: 'At Hospital, to Line 3', id: 'Di Rumah Sakit, ke Jalur 3' },
            { en: 'At the Railway Station, to Line 1', id: 'Di Stasiun Kereta, ke Jalur 1' },
            { en: 'At the Airport, to Line 2', id: 'Di Bandara, ke Jalur 2' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: LINE_2,
          question: say(['朋友', '说', '换', '三', '号线', '。', '我', '在', '哪', '一', '站', '下', '车', '？'], 'My friend says to change to Line 3. At which stop do I get off?', 'Temanku bilang pindah ke Jalur 3. Saya turun di stasiun mana?'),
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: AIRPORT_END,
          question: { en: 'What does the announcement say?', id: 'Apa isi pengumumannya?' },
          options: [
            { en: 'Last stop; take your things.', id: 'Stasiun terakhir; bawa barangmu.' },
            { en: 'Change here for Line 3.', id: 'Pindah ke Jalur 3 di sini.' },
            { en: 'The train will be late.', id: 'Keretanya akan terlambat.' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [],
          prompt: say(['请问', '，', '去', '机场', '坐', '几', '号线', '？'], 'Excuse me, which line goes to the airport?', 'Permisi, ke bandara naik jalur berapa?'),
          options: [
            { reply: say(['机场', '很', '远', '。'], 'The airport is far.', 'Bandaranya jauh.'), reaction: say(['我', '知道', '，', '坐', '几', '号线', '呢', '？'], 'I know, but which line?', 'Saya tahu, tapi naik jalur berapa?') },
            { reply: say(['坐', '二', '号线', '，', '机场', '是', '终点站', '。'], 'Take Line 2; the airport is the last stop.', 'Naik Jalur 2, bandara itu stasiun terakhir.') },
            { reply: say(['我', '不', '坐', '地铁', '。'], "I don't take the metro.", 'Saya tidak naik MRT.'), reaction: say(['好', '，', '谢谢', '。'], 'OK, thanks anyway.', 'Oke, terima kasih.') },
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['机场', '是', '二', '号线', '的', '终点站', '。'], 'The airport is the last stop of Line 2.', 'Bandara adalah stasiun terakhir Jalur 2.'),
          distractors: ['换', '票'],
        },
        {
          kind: K.Speak,
          sentence: say(['坐', '二', '号线', '，', '机场', '是', '终点站', '。'], 'Take Line 2; the airport is the last stop.', 'Naik Jalur 2, bandara itu stasiun terakhir.'),
        },
      ],
    },
  ],
};
