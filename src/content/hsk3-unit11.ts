import { HSK3_U11_TEXT } from './hsk3-text/u11';
import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK3_UNIT11 teaches getting around by bike and asking the way: bikes, cars
 * and drivers, the four directions, streets, crossings and traffic lights,
 * and saying roughly how far or how long. Story: Rina rides her bike with Li
 * Ming to a street across Jakarta, reading the map, turning at junctions and
 * waiting at the lights; it takes about fifteen or sixteen minutes. Only 2025
 * HSK level 1 and 2 words and the level 3 words assigned to this unit appear;
 * grammar cards name their 2025 syllabus numbers. All text is original.
 */
export const HSK3_UNIT11: Unit = {
  id: 'hsk3-u11',
  level: 3,
  title: { en: 'By bike & asking the way', id: 'Naik sepeda & bertanya jalan' },
  scene: {
    en: 'Ride across town, read a map, follow directions at junctions and say roughly how long it takes',
    id: 'Bersepeda keliling kota, membaca peta, mengikuti arah di persimpangan, dan mengatakan kira-kira berapa lama',
  },
  goal: {
    en: 'I can read a map, give and follow directions and say roughly how long it takes.',
    id: 'Saya bisa membaca peta, memberi dan mengikuti petunjuk arah, dan memperkirakan lama perjalanan.',
  },
  emblem: '骑',
  lessons: [
    {
      id: 'hsk3-u11-l1',
      title: { en: 'Bikes, cars and drivers', id: 'Sepeda, mobil, dan sopir' },
      teaches: ['骑', '自行车', '辆', '汽车', '司机', '出发'],
      exercises: [
        {
          kind: K.NewWord,
          word: '骑',
          example: say(['丽娜', '每', '天', '骑', '车', '去', '学校', '。'], 'Rina rides to school every day.', 'Rina setiap hari naik sepeda ke sekolah.'),
        },
        {
          kind: K.NewWord,
          word: '自行车',
          example: say(['这', '是', '我', '的', '自行车', '。'], 'This is my bicycle.', 'Ini sepeda saya.'),
        },
        { kind: K.ChooseMeaning, word: '自行车', options: ['自行车', '出租车', '火车'] },
        {
          kind: K.NewWord,
          word: '辆',
          example: say(['我', '家', '有', '两', '辆', '自行车', '。'], 'My family has two bicycles.', 'Keluarga saya punya dua sepeda.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 160〕辆: measure word for vehicles', id: '〔三级 160〕辆: kata bantu bilangan kendaraan' },
            pattern: 'number / 这 / 那 + 辆 + bike, car …',
            rule: {
              en: 'Count bikes, cars, taxis and buses with 辆, not 个.',
              id: 'Hitung sepeda, mobil, taksi, dan bus dengan 辆, bukan 个.',
            },
            examples: [
              say(['那', '辆', '红色', '的', '自行车', '是', '我', '的', '。'], 'That red bicycle is mine.', 'Sepeda merah itu punya saya.'),
              say(['门口', '有', '一', '辆', '出租车', '。'], 'There is a taxi at the door.', 'Di depan pintu ada sebuah taksi.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '汽车',
          example: say(['路上', '汽车', '很', '多', '。'], 'There are lots of cars on the road.', 'Di jalan banyak mobil.'),
        },
        {
          kind: K.NewWord,
          word: '司机',
          example: say(['出租车', '司机', '认识', '这', '条', '路', '。'], 'The taxi driver knows this road.', 'Sopir taksi tahu jalan ini.'),
        },
        { kind: K.Listen, word: '司机', options: ['司机', '手机', '飞机'] },
        {
          kind: K.NewWord,
          word: '出发',
          example: say(['我们', '八', '点', '出发', '。'], "We'll set off at eight.", 'Kami berangkat jam delapan.'),
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '骑', '自行车', '去', '，', '九', '点', '出发', '。'],
            "We'll go by bike and set off at nine.",
            'Kita naik sepeda, berangkat jam sembilan.',
          ),
          distractors: ['汽车', '辆'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['我们', '怎么', '去', '？'], 'How shall we get there?', 'Kita ke sana naik apa?'),
          options: [
            say(['骑', '自行车', '去', '吧', '，', '不', '远', '。'], "Let's go by bike. It isn't far.", 'Naik sepeda saja, tidak jauh.'),
            say(['我', '有', '两', '个', '妹妹', '。'], 'I have two younger sisters.', 'Saya punya dua adik perempuan.'),
            say(['今天', '星期天', '。'], 'Today is Sunday.', 'Hari ini hari Minggu.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '家', '有', '几', '辆', '自行车', '？'], 'How many bicycles does your family have?', 'Keluargamu punya berapa sepeda?'),
          options: [
            say(['我', '家', '有', '三', '辆', '自行车', '。'], 'My family has three bicycles.', 'Keluarga saya punya tiga sepeda.'),
            say(['我们', '八', '点', '出发', '。'], "We'll set off at eight.", 'Kami berangkat jam delapan.'),
            say(['司机', '在', '车', '里', '。'], 'The driver is in the car.', 'Sopirnya di dalam mobil.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '骑', options: ['qī', 'qí', 'qǐ'] },
        {
          kind: K.Speak,
          sentence: say(['我', '每', '天', '骑', '自行车', '去', '学校', '。'], 'I ride my bike to school every day.', 'Setiap hari saya naik sepeda ke sekolah.'),
        },
        { kind: K.Write, word: '自行车', char: '自' },
        { kind: K.Match, words: ['骑', '自行车', '汽车', '司机', '出发'] },
      ],
    },
    {
      id: 'hsk3-u11-l2',
      title: { en: 'North, south, east, west', id: 'Utara, selatan, timur, barat' },
      teaches: ['地图', '东', '西', '南', '北', '方向'],
      exercises: [
        {
          kind: K.NewWord,
          word: '地图',
          example: say(['你', '看', '，', '这', '是', '雅加达', '的', '地图', '。'], 'Look, this is a map of Jakarta.', 'Lihat, ini peta Jakarta.'),
        },
        {
          kind: K.NewWord,
          word: '东',
          example: say(['车站', '在', '学校', '东', '边', '。'], 'The station is to the east of the school.', 'Stasiunnya di sebelah timur sekolah.'),
        },
        {
          kind: K.NewWord,
          word: '西',
          example: say(['饭店', '在', '学校', '西', '边', '。'], 'The restaurant is to the west of the school.', 'Restorannya di sebelah barat sekolah.'),
        },
        {
          kind: K.NewWord,
          word: '南',
          example: say(['南', '边', '有', '一', '个', '大', '商场', '。'], 'There is a big shopping mall to the south.', 'Di sebelah selatan ada mal besar.'),
        },
        {
          kind: K.NewWord,
          word: '北',
          example: say(['往', '北', '走', '十', '分钟', '就', '到', '了', '。'], "Walk north for ten minutes and you're there.", 'Jalan ke utara sepuluh menit, sudah sampai.'),
        },
        { kind: K.ChooseMeaning, word: '北', options: ['北', '南', '西'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 151〕东、南、西、北 + 边', id: '〔三级 151〕东、南、西、北 + 边' },
            pattern: 'A 在 B + 东 / 南 / 西 / 北 + 边 · 往 + 东 / 南 / 西 / 北 + 走',
            rule: {
              en: 'Put the place you start from first, then the direction and 边. With 往 the direction comes straight after it.',
              id: 'Sebutkan dulu tempat patokannya, lalu arah dan 边. Setelah 往 langsung disebutkan arahnya.',
            },
            examples: [
              say(['车站', '在', '学校', '东', '边', '。'], 'The station is to the east of the school.', 'Stasiunnya di sebelah timur sekolah.'),
              say(['往', '西', '走', '，', '就', '是', '医院', '。'], "Go west and you'll find the hospital.", 'Jalan ke barat, di situ rumah sakitnya.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '方向',
          example: say(['我们', '走', '错', '方向', '了', '。'], "We've gone the wrong way.", 'Kita salah arah.'),
        },
        { kind: K.ChooseHanzi, word: '东', options: ['东', '车', '西'] },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '走', '错', '方向', '了', '，', '往', '东', '走', '吧', '。'],
            "We've gone the wrong way. Let's go east.",
            'Kita salah arah, ayo jalan ke timur.',
          ),
          distractors: ['西', '地图'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['医院', '在', '哪儿', '？'], 'Where is the hospital?', 'Rumah sakitnya di mana?'),
          options: [
            say(['在', '学校', '北', '边', '，', '走路', '十', '分钟', '。'], "North of the school, ten minutes' walk.", 'Di sebelah utara sekolah, jalan kaki sepuluh menit.'),
            say(['我', '不', '想', '去', '。'], "I don't want to go.", 'Saya tidak mau pergi.'),
            say(['他', '是', '司机', '。'], 'He is a driver.', 'Dia sopir.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['我们', '往', '哪', '边', '走', '？'], 'Which way do we go?', 'Kita jalan ke arah mana?'),
          options: [
            say(['你', '看', '地图', '，', '往', '南', '走', '。'], 'Look at the map: go south.', 'Lihat petanya, jalan ke selatan.'),
            say(['我', '喜欢', '骑', '车', '。'], 'I like riding a bike.', 'Saya suka naik sepeda.'),
            say(['我', '八', '点', '出发', '。'], 'I set off at eight.', 'Saya berangkat jam delapan.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '方向', options: ['fāngxiàng', 'fángxiàng', 'fǎngxiàng'] },
        { kind: K.Speak, sentence: say(['我们', '走', '错', '方向', '了', '。'], "We've gone the wrong way.", 'Kita salah arah.') },
        { kind: K.Write, word: '东', char: '东' },
        { kind: K.Match, words: ['地图', '东', '南', '西', '北'] },
      ],
    },
    {
      id: 'hsk3-u11-l3',
      title: { en: 'Streets and traffic lights', id: 'Jalan dan lampu lalu lintas' },
      teaches: ['街', '马路', '路口', '红绿灯', '路边', '中间'],
      exercises: [
        {
          kind: K.NewWord,
          word: '街',
          example: say(['这', '条', '街', '很', '漂亮', '。'], 'This street is beautiful.', 'Jalan ini indah.'),
        },
        {
          kind: K.NewWord,
          word: '马路',
          example: say(['过', '马路', '的', '时候', '，', '要', '看', '车', '。'], 'When you cross the road, watch for cars.', 'Waktu menyeberang jalan, harus lihat kendaraan.'),
        },
        {
          kind: K.NewWord,
          word: '路口',
          example: say(['在', '前面', '的', '路口', '往', '左', '走', '。'], 'Turn left at the junction ahead.', 'Di persimpangan depan belok kiri.'),
        },
        {
          kind: K.NewWord,
          word: '红绿灯',
          example: say(['这', '个', '路口', '有', '红绿灯', '。'], 'This junction has traffic lights.', 'Persimpangan ini ada lampu lalu lintasnya.'),
        },
        { kind: K.ChooseMeaning, word: '红绿灯', options: ['红绿灯', '路口', '马路'] },
        {
          kind: K.NewWord,
          word: '路边',
          example: say(['我', '的', '自行车', '在', '路边', '。'], 'My bike is at the roadside.', 'Sepeda saya di pinggir jalan.'),
        },
        {
          kind: K.NewWord,
          word: '中间',
          example: say(['书店', '在', '饭店', '和', '超市', '中间', '。'], 'The bookshop is between the restaurant and the supermarket.', 'Toko buku ada di antara restoran dan supermarket.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 151〕A 和 B 中间 "between A and B"', id: '〔三级 151〕A 和 B 中间 "di antara A dan B"' },
            pattern: '在 + A 和 B + 中间 · 在 + place + 中间',
            rule: {
              en: '中间 comes after the two places, joined by 和. After one place it means "in the middle of".',
              id: '中间 diletakkan setelah dua tempat yang digabung dengan 和. Setelah satu tempat artinya "di tengah".',
            },
            examples: [
              say(['书店', '在', '饭店', '和', '超市', '中间', '。'], 'The bookshop is between the restaurant and the supermarket.', 'Toko buku ada di antara restoran dan supermarket.'),
              say(['不要', '在', '马路', '中间', '走', '。'], "Don't walk in the middle of the road.", 'Jangan berjalan di tengah jalan raya.'),
            ],
          },
        },
        { kind: K.Listen, word: '路口', options: ['路口', '路上', '门口'] },
        {
          kind: K.Build,
          sentence: say(['红绿灯', '在', '前面', '的', '路口', '。'], 'The traffic lights are at the junction ahead.', 'Lampu lalu lintas ada di persimpangan depan.'),
          distractors: ['路边', '街'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['现在', '能', '过', '马路', '吗', '？'], 'Can we cross the road now?', 'Sekarang boleh menyeberang?'),
          options: [
            say(['不', '能', '，', '你', '看', '红绿灯', '。'], 'No. Look at the traffic lights.', 'Belum, lihat lampu lalu lintasnya.'),
            say(['这', '条', '街', '很', '漂亮', '。'], 'This street is beautiful.', 'Jalan ini indah.'),
            say(['我', '家', '有', '两', '辆', '车', '。'], 'My family has two cars.', 'Keluarga saya punya dua mobil.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['超市', '在', '哪儿', '？'], 'Where is the supermarket?', 'Supermarketnya di mana?'),
          options: [
            say(['在', '书店', '和', '饭店', '中间', '。'], 'Between the bookshop and the restaurant.', 'Di antara toko buku dan restoran.'),
            say(['在', '七', '点', '。'], 'At seven.', 'Jam tujuh.'),
            say(['我', '不', '喜欢', '吃', '面包', '。'], "I don't like eating bread.", 'Saya tidak suka makan roti.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '街', options: ['jiē', 'jié', 'jiè'] },
        {
          kind: K.Speak,
          sentence: say(['过', '马路', '的', '时候', '，', '要', '看', '红绿灯', '。'], 'When you cross the road, look at the traffic lights.', 'Waktu menyeberang jalan, lihat lampu lalu lintas.'),
        },
        { kind: K.Write, word: '中间', char: '中' },
        { kind: K.Match, words: ['街', '马路', '路口', '路边', '中间'] },
      ],
    },
    {
      id: 'hsk3-u11-l4',
      title: { en: 'About fifteen minutes away', id: 'Kira-kira lima belas menit' },
      teaches: ['向', '经过', '大概', '地点', '北方', '南方'],
      exercises: [
        {
          kind: K.NewWord,
          word: '向',
          example: say(['我们', '向', '前', '走', '吧', '。'], "Let's walk on ahead.", 'Ayo kita jalan terus ke depan.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 173〕向 + direction + verb', id: '〔三级 173〕向 + arah + kata kerja' },
            pattern: '向 + 前 / 东 / place + 走 / 开',
            rule: {
              en: '向 shows which way a movement goes. Put it with the direction before the verb.',
              id: '向 menunjukkan arah gerakan. Letakkan bersama arahnya sebelum kata kerja.',
            },
            examples: [
              say(['向', '前', '走', '，', '就', '能', '看见', '红绿灯', '。'], "Walk ahead and you'll see the traffic lights.", 'Jalan terus ke depan, kamu akan melihat lampu lalu lintas.'),
              say(['他', '向', '门口', '走', '去', '。'], 'He walked towards the door.', 'Dia berjalan ke arah pintu.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '经过',
          example: say(['去', '学校', '要', '经过', '一', '个', '大', '路口', '。'], 'On the way to school you pass a big junction.', 'Ke sekolah harus melewati satu persimpangan besar.'),
        },
        {
          kind: K.NewWord,
          word: '大概',
          example: say(['从', '这儿', '到', '车站', '大概', '要', '十', '分钟', '。'], 'It takes about ten minutes from here to the station.', 'Dari sini ke stasiun kira-kira sepuluh menit.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 169、243〕大概 "probably; about"', id: '〔三级 169、243〕大概 "mungkin; kira-kira"' },
            pattern: '大概 + verb · 大概 + number',
            rule: {
              en: 'Before a verb, 大概 means "probably". Before a number, it means "about".',
              id: 'Sebelum kata kerja, 大概 berarti "mungkin". Sebelum angka, artinya "kira-kira".',
            },
            examples: [
              say(['他', '大概', '已经', '到', '了', '。'], 'He has probably arrived already.', 'Dia mungkin sudah sampai.'),
              say(['这', '辆', '自行车', '大概', '五', '百', '块', '钱', '。'], 'This bike costs about five hundred.', 'Sepeda ini kira-kira lima ratus.'),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 244〕Two numbers side by side: 十五六 "fifteen or sixteen"', id: '〔三级 244〕Dua angka berurutan: 十五六 "lima belas atau enam belas"' },
            pattern: 'n + (n+1) + measure word',
            rule: {
              en: 'Say two neighbouring numbers together, with no word between, to give a rough number.',
              id: 'Sebut dua angka yang berurutan tanpa kata di antaranya untuk menyatakan jumlah perkiraan.',
            },
            examples: [
              say(['骑', '车', '要', '十', '五', '六', '分钟', '。'], 'It takes fifteen or sixteen minutes by bike.', 'Naik sepeda lima belas atau enam belas menit.'),
              say(['教室', '里', '有', '七', '八', '个', '学生', '。'], 'There are seven or eight students in the classroom.', 'Di kelas ada tujuh atau delapan murid.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '地点',
          example: say(['我们', '出发', '的', '地点', '是', '学校', '门口', '。'], 'Our meeting point for setting off is the school gate.', 'Tempat kita berangkat adalah depan gerbang sekolah.'),
        },
        {
          kind: K.NewWord,
          word: '北方',
          example: say(['北京', '在', '中国', '的', '北方', '。'], 'Beijing is in the north of China.', 'Beijing ada di wilayah utara Tiongkok.'),
        },
        {
          kind: K.NewWord,
          word: '南方',
          example: say(['中国', '的', '南方', '雨', '很', '多', '。'], 'It rains a lot in the south of China.', 'Di wilayah selatan Tiongkok banyak hujan.'),
        },
        { kind: K.ChooseMeaning, word: '北方', options: ['北方', '南方', '北'] },
        {
          kind: K.Build,
          sentence: say(
            ['骑', '车', '到', '那', '条', '街', '，', '大概', '要', '十', '五', '六', '分钟', '。'],
            'Riding to that street takes about fifteen or sixteen minutes.',
            'Naik sepeda ke jalan itu kira-kira lima belas atau enam belas menit.',
          ),
          distractors: ['向', '地点'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['到', '那', '条', '街', '要', '多', '长', '时间', '？'], 'How long does it take to get to that street?', 'Ke jalan itu berapa lama?'),
          options: [
            say(['大概', '要', '十', '五', '六', '分钟', '。'], 'About fifteen or sixteen minutes.', 'Kira-kira lima belas atau enam belas menit.'),
            say(['我', '骑', '自行车', '。'], 'I ride a bike.', 'Saya naik sepeda.'),
            say(['北京', '在', '北方', '。'], 'Beijing is in the north.', 'Beijing ada di utara.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['去', '车站', '要', '经过', '学校', '吗', '？'], 'Do we pass the school on the way to the station?', 'Ke stasiun lewat sekolah tidak?'),
          options: [
            say(['要', '经过', '，', '向', '前', '走', '就', '是', '。'], "Yes, we pass it. Just walk on ahead.", 'Lewat, jalan terus ke depan saja.'),
            say(['我', '家', '有', '三', '个', '人', '。'], 'There are three people in my family.', 'Keluarga saya ada tiga orang.'),
            say(['他', '是', '司机', '。'], 'He is a driver.', 'Dia sopir.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '经过', options: ['jīngguò', 'jíngguò', 'jìngguò'] },
        {
          kind: K.Speak,
          sentence: say(['向', '前', '走', '，', '经过', '两', '个', '路口', '就', '到', '了', '。'], "Go ahead, pass two junctions and you're there.", 'Jalan terus, lewati dua persimpangan, sudah sampai.'),
        },
        { kind: K.Write, word: '北方', char: '北' },
        { kind: K.Match, words: ['向', '经过', '大概', '地点', '南方'] },
      ],
    },
    HSK3_U11_TEXT,
    {
      id: 'hsk3-u11-l5',
      title: { en: 'Review: finding the way', id: 'Ulangan: mencari jalan' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '司机', options: ['司机', '汽车', '自行车'] },
        { kind: K.Listen, word: '马路', options: ['马路', '走路', '路边'] },
        { kind: K.ChooseHanzi, word: '南', options: ['南', '北', '东'] },
        {
          kind: K.Build,
          sentence: say(['在', '第', '二', '个', '路口', '向', '西', '走', '。'], 'Go west at the second junction.', 'Di persimpangan kedua belok ke barat.'),
          distractors: ['东', '辆'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['地图', '上', '，', '我们', '在', '哪儿', '？'], 'Where are we on the map?', 'Di peta, kita di mana?'),
          options: [
            say(['我们', '在', '这', '两', '条', '街', '中间', '。'], 'We are between these two streets.', 'Kita di antara dua jalan ini.'),
            say(['我们', '八', '点', '出发', '。'], "We'll set off at eight.", 'Kita berangkat jam delapan.'),
            say(['自行车', '在', '路边', '。'], 'The bike is at the roadside.', 'Sepedanya di pinggir jalan.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['路上', '汽车', '多', '吗', '？'], 'Are there many cars on the road?', 'Di jalan banyak mobil?'),
          options: [
            say(['很', '多', '，', '骑', '车', '的', '时候', '要', '看', '红绿灯', '。'], 'Lots. When you ride, watch the traffic lights.', 'Banyak, waktu naik sepeda harus lihat lampu lalu lintas.'),
            say(['我', '有', '两', '个', '哥哥', '。'], 'I have two older brothers.', 'Saya punya dua kakak laki-laki.'),
            say(['北京', '在', '北方', '。'], 'Beijing is in the north.', 'Beijing ada di utara.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['司机', '说', '，', '大概', '七', '八', '分钟', '就', '到', '。'], "The driver says we'll be there in about seven or eight minutes.", 'Sopir bilang kira-kira tujuh atau delapan menit sudah sampai.'),
          distractors: ['骑', '南方'],
        },
        { kind: K.Tone, word: '辆', options: ['liāng', 'liáng', 'liàng'] },
        { kind: K.Speak, sentence: say(['我们', '骑', '自行车', '出发', '吧', '！'], "Let's set off by bike!", 'Ayo kita berangkat naik sepeda!') },
        { kind: K.Write, word: '西', char: '西' },
        { kind: K.Match, words: ['辆', '方向', '红绿灯', '北方', '地图'] },
      ],
    },
  ],
};
