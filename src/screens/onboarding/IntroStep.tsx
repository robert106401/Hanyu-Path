import { useRef, useState, type ReactNode } from 'react';
import { at } from '../../account/strings';
import { Link } from '../account/AuthPanel';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View, type ScrollViewInstance } from 'react-native';
import Svg, { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import { useUiPalette } from '../../appearance/store';
import { BrandLockup } from '../../brand/Brand';
import { BRAND_COLORS, markParts } from '../../brand/mark';
import { themeOf } from '../../components/levelTheme';
import { Text } from '../../components/Text';
import { Button } from '../../components/ui';
import { COURSE } from '../../content/course';
import { EXAM_PAPERS } from '../../exam/papers';
import { GRAMMAR_BOOK } from '../../grammar/book';
import { LIFE, LineId, STUDY, WORK, type Line } from '../../content/lines';
import { Locale, type Gloss, type HskLevel } from '../../content/types';
import { FONT, UI, UI_FONT, type UiPalette } from '../../theme';
import { colorOf, SLOGAN } from '../lines/LineHome';

/** FRAME_WIDTH matches StepFrame, so the intro and the questions after it share one column. */
const FRAME_WIDTH = 560;

/** INTRO_COPY is the wording around the slides. */
const INTRO_COPY = {
  skip: { en: 'Skip', id: 'Lewati' },
  next: { en: 'Next', id: 'Lanjut' },
  start: { en: 'Choose my line', id: 'Pilih jalurku' },
  units: { en: 'units', id: 'unit' },
  skipped: { en: 'Skipped', id: 'Dilewati' },
  startHere: { en: 'Start here', id: 'Mulai di sini' },
  test: { en: 'Not sure? A 10-minute test is optional', id: 'Belum yakin? Tes 10 menit, opsional' },
} satisfies Record<string, Gloss>;

/** builtUnits counts the units a branch line has ready to play. */
const builtUnits = (line: Line) => line.sections.flatMap((s) => s.stops).filter((s) => s.unit).length;

/** HSK_LEVELS are the levels the course covers end to end. */
const HSK_LEVELS: readonly HskLevel[] = [1, 2, 3, 4, 5, 6];

/** Slide is one stop of the intro: an illustration, then what the learner gains (title) and why it holds (body). */
type Slide = {
  id: string;
  /** color tints the stop's kicker and its stretch of the route along the bottom. */
  color: string;
  kicker: Gloss;
  title: Gloss;
  body: Gloss;
  art: (locale: Locale, ui: UiPalette) => ReactNode;
};

/** HSK_INK is the HSK red dark enough to read as small text. */
const HSK_INK = '#B83A32';

/** VALUE is the brand page's one-line promise under the slogan. */
const VALUE: Gloss = {
  en: 'Learn the Chinese you actually need, on the line that takes you there.',
  id: 'Belajar Mandarin yang benar-benar kamu butuhkan, lewat jalur yang membawamu ke sana.',
};

/** count writes a number with the thousands mark of the learner's language: 5,334 in English, 5.334 in Indonesian. */
const count = (n: number, locale: Locale) => n.toLocaleString(locale === Locale.Id ? 'id-ID' : 'en-US');

/**
 * SLIDES are the stops after the brand page, told in order: what you learn (the HSK standard, then real
 * scenes), where you start, how you learn, how it sticks, where to look things up, and where it leads.
 */
/** SLIDES after the brand page, each one thing the learner gets. */
const SLIDES: readonly Slide[] = [
  {
    id: 'hsk',
    color: colorOf(LineId.Hsk),
    kicker: { en: 'Syllabus-aligned', id: 'Sesuai silabus' },
    title: { en: '100% on the 2025 HSK syllabus', id: '100% sesuai silabus HSK 2025' },
    body: {
      en: `HSK 1–6 teach every word of the syllabus released in November 2025, each at its own level and never above yours. ${EXAM_PAPERS.length} mock papers follow the new exam format.`,
      id: `HSK 1–6 mengajarkan semua kata dari silabus yang terbit November 2025, masing-masing di levelnya dan tak pernah di atas levelmu. ${EXAM_PAPERS.length} soal simulasi mengikuti format ujian baru.`,
    },
    art: (locale, ui) => <SyllabusArt locale={locale} ui={ui} />,
  },
  {
    id: 'use',
    color: LIFE.color,
    kicker: { en: 'Real scenes', id: 'Situasi nyata' },
    title: { en: 'Use it the day you learn it', id: 'Hari ini belajar, hari ini dipakai' },
    body: {
      en: 'Order food and ride the metro, get hired at a Chinese company, settle in at a Chinese university. Words beyond HSK are clearly marked.',
      id: 'Pesan makanan dan naik MRT, diterima kerja di perusahaan Tiongkok, menetap di kampus Tiongkok. Kata di luar HSK diberi tanda jelas.',
    },
    art: (locale, ui) => <CardListArt cards={LINE_CARDS} locale={locale} ui={ui} />,
  },
  {
    id: 'time',
    color: STUDY.color,
    kicker: { en: 'Your time counts', id: 'Waktumu berharga' },
    title: { en: 'Start at your level', id: 'Mulai dari levelmu' },
    body: {
      en: 'Already know some Chinese? Skip what you have mastered and start where you are, not from zero. A short test can find your level for you.',
      id: 'Sudah bisa sedikit Mandarin? Lewati yang sudah kamu kuasai dan mulai dari posisimu, bukan dari nol. Tes singkat bisa menentukan levelmu.',
    },
    art: (locale, ui) => <StartArt locale={locale} ui={ui} />,
  },
  {
    id: 'skills',
    color: WORK.color,
    kicker: { en: 'All four skills', id: 'Empat keterampilan' },
    title: { en: 'Listen, speak, read, write', id: 'Dengar, bicara, baca, tulis' },
    body: {
      en: 'Match pairs, drag words into sentences, trace each character stroke by stroke, say it aloud and get checked, read stories with pinyin a tap away.',
      id: 'Cocokkan pasangan, seret kata jadi kalimat, tulis tiap karakter goresan demi goresan, ucapkan dan langsung dicek, baca cerita dengan pinyin sekali ketuk.',
    },
    art: (locale, ui) => <SkillsArt locale={locale} ui={ui} />,
  },
  {
    id: 'review',
    color: colorOf(LineId.Hsk),
    kicker: { en: 'Smart review', id: 'Ulasan pintar' },
    title: { en: 'Remember what you learn', id: 'Ingat yang kamu pelajari' },
    body: {
      en: 'Words come back right before you would forget them. Every wrong answer goes into your mistake book, and the grammar you keep missing becomes short drills.',
      id: 'Kata muncul lagi tepat sebelum kamu lupa. Setiap jawaban salah masuk buku kesalahan, dan tata bahasa yang sering salah jadi latihan singkat.',
    },
    art: (locale, ui) => <CardListArt cards={REVIEW_CARDS} locale={locale} ui={ui} />,
  },
  {
    id: 'library',
    color: LIFE.color,
    kicker: { en: 'Your library', id: 'Perpustakaanmu' },
    title: { en: 'Look it up any time', id: 'Cari kapan saja' },
    body: {
      en: `Every word you have met, by level and unit. All ${count(GRAMMAR_BOOK.length, Locale.En)} grammar points with examples. Short videos to watch again what you learned.`,
      id: `Semua kata yang pernah kamu temui, per level dan unit. Seluruh ${count(GRAMMAR_BOOK.length, Locale.Id)} poin tata bahasa dengan contoh. Video pendek untuk mengulang materi.`,
    },
    art: (locale, ui) => <CardListArt cards={LIBRARY_CARDS} locale={locale} ui={ui} />,
  },
  {
    id: 'china',
    color: STUDY.color,
    kicker: { en: 'Beyond the app', id: 'Lebih dari aplikasi' },
    title: { en: 'All the way to China', id: 'Sampai ke Tiongkok' },
    body: {
      en: 'Live online classes and study-in-China advice from UPER Education, our official partner, and intensive pre-study programmes on the Express Line.',
      id: 'Kelas online langsung dan konsultasi kuliah di Tiongkok dari UPER Education, mitra resmi kami, serta program persiapan intensif di Express Line.',
    },
    art: (locale, ui) => <ExploreArt locale={locale} ui={ui} />,
  },
];

/** STOPS is how many pages the route along the bottom has: the brand page, then each slide. */
const STOPS = SLIDES.length + 1;

/**
 * IntroStep is the first thing a new learner sees, laid out as a metro ride: the brand page with
 * the slogan, then one stop per thing the app gives them, and the goal question as the next stop.
 * Skip and the last page's button both lead to that question; the button stays pinned below the
 * pages so it never leaves the screen.
 */
export function IntroStep(props: {
  locale: Locale;
  top: ReactNode;
  onDone: () => void;
  /** onSignIn, when accounts are on, puts "Already have an account? Sign in" under every page's button. */
  onSignIn?: () => void;
}) {
  const { locale } = props;
  const ui = useUiPalette();
  const width = Math.min(useWindowDimensions().width, FRAME_WIDTH);
  const pager = useRef<ScrollViewInstance>(null);
  const [page, setPage] = useState(0);
  // A horizontal pager does not stretch its pages to its own height, so each page is given it once measured.
  const [height, setHeight] = useState(0);
  const last = page === STOPS - 1;
  const goTo = (i: number) => pager.current?.scrollTo({ x: i * width, animated: true });

  return (
    <View style={styles.frame}>
      <View style={styles.top}>
        {/* The brand page carries the mark large, so the small lockup joins from the first stop on. */}
        <View style={page === 0 && styles.hidden}>
          <BrandLockup />
        </View>
        <View style={styles.topRight}>
          {props.top}
          <Pressable accessibilityRole="button" onPress={props.onDone} hitSlop={8}>
            <Text style={styles.skip}>{INTRO_COPY.skip[locale]}</Text>
          </Pressable>
        </View>
      </View>
      <ScrollView
        ref={pager}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={32}
        onScroll={(e) => setPage(Math.round(e.nativeEvent.contentOffset.x / width))}
        onLayout={(e) => setHeight(e.nativeEvent.layout.height)}
        style={styles.pager}
      >
        <View style={[styles.slide, { width, height }]}>
          <View style={styles.hero}>
            <HeroMark ui={ui} />
          </View>
          <Text style={styles.slogan} accessibilityRole="header">
            {SLOGAN.hanzi}
          </Text>
          <Text style={styles.sloganGloss}>{SLOGAN.gloss[locale]}</Text>
          <Text style={styles.value}>{VALUE[locale]}</Text>
        </View>
        {SLIDES.map((s) => (
          <View key={s.id} style={[styles.slide, { width, height }]}>
            <View style={styles.art}>{s.art(locale, ui)}</View>
            <Text style={[styles.kicker, { color: s.color === colorOf(LineId.Hsk) ? HSK_INK : s.color }]}>{s.kicker[locale]}</Text>
            <Text style={styles.title} accessibilityRole="header">
              {s.title[locale]}
            </Text>
            <Text style={styles.body}>{s.body[locale]}</Text>
          </View>
        ))}
      </ScrollView>
      <View style={styles.footer}>
        <Route page={page} ui={ui} onStop={goTo} />
        <Button label={last ? INTRO_COPY.start[locale] : INTRO_COPY.next[locale]} onPress={() => (last ? props.onDone() : goTo(page + 1))} />
        {props.onSignIn && (
          <View style={styles.signIn}>
            <Text style={styles.signInAsk}>{at(locale, 'haveAccountAsk')}</Text>
            <Link label={at(locale, 'signIn')} onPress={props.onSignIn} />
          </View>
        )}
      </View>
    </View>
  );
}

/**
 * HERO_LINES are the mark's lines carried far past its frame, so on the brand page they run in from
 * the screen's edges: the branches from the left and out in three directions, the HSK trunk from
 * top to bottom. The station box sits on top of them, as in the icon.
 */
const HERO_LINES: readonly { d: string; color: number; width: number }[] = [
  { d: 'M-600 42 L68 42 Q76 42 81.66 36.34 L700 -582', color: 1, width: 5.5 },
  { d: 'M-600 50 L700 50', color: 2, width: 5.5 },
  { d: 'M-600 58 L68 58 Q76 58 81.66 63.66 L700 682', color: 3, width: 5.5 },
];
const HERO_TRUNK = { d: 'M50 -600 V700', color: 0, width: 7 } as const;

/** HeroMark is the 中 interchange drawn large, its four lines running in from the page's edges. */
function HeroMark({ ui }: { ui: UiPalette }) {
  const station = markParts(true).find((p) => p.kind === 'station');
  return (
    <Svg width="100%" height="100%" viewBox="-40 -5 180 110">
      {HERO_LINES.map((l) => (
        <Path key={l.d} d={l.d} fill="none" stroke={BRAND_COLORS.lines[l.color]} strokeWidth={l.width} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {station?.kind === 'station' && (
        <Rect x={station.x} y={station.y} width={station.w} height={station.h} rx={station.r} fill={ui.bg} stroke={ui.ink} strokeWidth={station.width} />
      )}
      <Path d={HERO_TRUNK.d} stroke={BRAND_COLORS.lines[HERO_TRUNK.color]} strokeWidth={HERO_TRUNK.width} strokeLinecap="round" />
    </Svg>
  );
}

/** ROUTE_COLORS colours the stretch leading to each stop: the HSK trunk, then the line of each slide. */
const ROUTE_COLORS: readonly string[] = SLIDES.map((s) => s.color);

/**
 * Route is the page indicator as a stretch of metro line: one station per page, the line coloured
 * up to the page the learner has reached. Tapping a station rides straight to it.
 */
function Route(props: { page: number; ui: UiPalette; onStop: (i: number) => void }) {
  const { page, ui } = props;
  const xs = Array.from({ length: STOPS }, (_, i) => 12 + (i * 276) / (STOPS - 1));
  return (
    <View style={styles.route}>
      <Svg width="100%" height={24} viewBox="0 0 300 24">
        {xs.slice(1).map((x, i) => (
          <Path key={x} d={`M${xs[i]} 12 H${x}`} stroke={i < page ? ROUTE_COLORS[i] : ui.line} strokeWidth={5} strokeLinecap="round" />
        ))}
        {xs.map((x, i) => {
          const color = i === 0 ? ui.ink : ROUTE_COLORS[i - 1];
          const reached = i <= page;
          if (i === 0) return <Rect key={x} x={x - 7} y={5} width={14} height={14} rx={4} fill={ui.bg} stroke={color} strokeWidth={3} />;
          return i === page ? (
            <G key={x}>
              <Circle cx={x} cy={12} r={10} fill="none" stroke={color} strokeWidth={2} opacity={0.35} />
              <Circle cx={x} cy={12} r={6.5} fill={color} />
            </G>
          ) : (
            <Circle key={x} cx={x} cy={12} r={5.5} fill={ui.bg} stroke={reached ? color : ui.lineEdge} strokeWidth={3} />
          );
        })}
      </Svg>
      <View style={styles.routeHits}>
        {xs.map((x, i) => (
          <Pressable key={x} accessibilityRole="button" accessibilityLabel={`${i + 1} / ${STOPS}`} onPress={() => props.onStop(i)} style={styles.routeHit} />
        ))}
      </View>
    </View>
  );
}

/** artText is the type every illustration label shares. */
const artText = { fontFamily: UI_FONT, fontWeight: '700' as const };

/** ArtProps is what each slide's illustration needs: the language for its labels and the theme's colours. */
type ArtProps = { locale: Locale; ui: UiPalette };

/** Station draws the white-filled stop ring of the line maps. */
function Station(props: { x: number; y: number; color: string; ui: UiPalette }) {
  return <Circle cx={props.x} cy={props.y} r={6.5} fill={props.ui.surface} stroke={props.color} strokeWidth={3.5} />;
}

/** NetworkArt is the whole network: the HSK trunk with its six levels and the three branch lines. */
function NetworkArt({ locale, ui }: ArtProps) {
  const x0 = 64;
  const ys = [26, 66, 106, 146, 186, 226];
  const red = colorOf(LineId.Hsk);
  // Each branch leaves the trunk at the level it suits, turns down 45 degrees, then runs right.
  const branches = [
    { line: LIFE, from: 0, y: 56 },
    { line: WORK, from: 2, y: 136 },
    { line: STUDY, from: 3, y: 206 },
  ];
  return (
    <Svg width="100%" height="100%" viewBox="0 0 320 250">
      {branches.map(({ line, from, y }) => {
        const y0 = ys[from];
        return (
          <G key={line.id}>
            <Path d={`M${x0} ${y0} H${x0 + 40} L${x0 + 40 + (y - y0)} ${y} H306`} stroke={line.color} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <SvgText x={x0 + 50 + (y - y0)} y={y - 14} fontSize={12} fill={line.edge} {...artText}>
              {line.name[locale]}
            </SvgText>
            {[196, 246, 296].map((x) => (
              <Station key={x} x={x} y={y} color={line.color} ui={ui} />
            ))}
          </G>
        );
      })}
      <Path d={`M${x0} ${ys[0]} V${ys[5]}`} stroke={red} strokeWidth={8} strokeLinecap="round" />
      {ys.map((y, i) => {
        const interchange = branches.some((b) => b.from === i);
        return (
          <G key={y}>
            {interchange ? (
              <Rect x={x0 - 10} y={y - 10} width={20} height={20} rx={6} fill={ui.surface} stroke={ui.ink} strokeWidth={3} />
            ) : (
              <Station x={x0} y={y} color={red} ui={ui} />
            )}
            <SvgText x={x0 - 18} y={y + 4.5} fontSize={12} fill={ui.ink} textAnchor="end" {...artText}>
              HSK {i + 1}
            </SvgText>
          </G>
        );
      })}
    </Svg>
  );
}

/**
 * SYLLABUS_WORDS counts the new words of each level in the 2025 HSK syllabus (data/hsk-levels-2025.json).
 * The content check makes the course teach every one of them at its level, so the intro can say 100%.
 */
const SYLLABUS_WORDS: Readonly<Partial<Record<HskLevel, number>>> = { 1: 300, 2: 197, 3: 491, 4: 990, 5: 1579, 6: 1777 };

/** wordsAt is a level's new-word count, zero for the levels above 6 the course does not teach. */
const wordsAt = (level: HskLevel) => SYLLABUS_WORDS[level] ?? 0;

/** SYLLABUS_GRAMMAR is how many grammar points the 2025 syllabus lists for HSK 1–6: the grammar book holds every one. */
const SYLLABUS_GRAMMAR = GRAMMAR_BOOK.length;

/** HSK_UNITS and HSK_EXERCISES count what the course holds for HSK 1–6, so the page grows with it. */
const HSK_UNITS = COURSE.length;
const HSK_EXERCISES = COURSE.reduce((n, u) => n + u.lessons.reduce((m, l) => m + l.exercises.length, 0), 0);

/** SYLLABUS_COPY is the wording on the syllabus page's illustration. */
const SYLLABUS_COPY = {
  name: { en: 'Aligned to the 2025 HSK syllabus', id: 'Selaras silabus HSK 2025' },
  dates: { en: 'Released Nov 2025 · in force Jul 2026', id: 'Terbit Nov 2025 · berlaku Jul 2026' },
  words: { en: 'words', id: 'kata' },
  grammar: { en: 'grammar', id: 'tata bahasa' },
  units: { en: 'units', id: 'unit' },
  mocks: { en: 'mock papers', id: 'soal simulasi' },
  perLevel: { en: 'New words per level', id: 'Kata baru per level' },
} satisfies Record<string, Gloss>;

/**
 * SyllabusSeal is Mandarin Lines's own stamp for courses built on the 2025 HSK syllabus, centred
 * at (x, y). It is our mark, not an exam body's, so it says "aligned", never "certified".
 */
function SyllabusSeal(props: { x: number; y: number }) {
  const { x, y } = props;
  const red = colorOf(LineId.Hsk);
  return (
    <G>
      <Circle cx={x} cy={y} r={26} fill={red} />
      <Circle cx={x} cy={y} r={22} fill="none" stroke="#fff" strokeWidth={1} strokeDasharray="1.6 2.2" />
      <SvgText x={x} y={y - 8} fontSize={7.5} fill="#fff" textAnchor="middle" {...artText} letterSpacing={1}>
        HSK
      </SvgText>
      <SvgText x={x} y={y + 5} fontSize={13.5} fill="#fff" textAnchor="middle" {...artText} fontWeight="800">
        2025
      </SvgText>
      <SvgText x={x} y={y + 15} fontSize={5.8} fill="#fff" textAnchor="middle" {...artText} letterSpacing={0.8}>
        ALIGNED
      </SvgText>
    </G>
  );
}

/** SyllabusArt is the syllabus page: the edition with a seal, four counts of what is covered (words, grammar, units, mock papers), and the new words level by level. */
function SyllabusArt({ locale, ui }: ArtProps) {
  const red = colorOf(LineId.Hsk);
  const most = Math.max(...HSK_LEVELS.map(wordsAt));
  const total = HSK_LEVELS.reduce((n, l) => n + wordsAt(l), 0);
  const facts = [
    { big: count(total, locale), small: SYLLABUS_COPY.words[locale] },
    { big: count(SYLLABUS_GRAMMAR, locale), small: SYLLABUS_COPY.grammar[locale] },
    { big: count(HSK_UNITS, locale), small: SYLLABUS_COPY.units[locale] },
    { big: count(EXAM_PAPERS.length, locale), small: SYLLABUS_COPY.mocks[locale] },
  ];
  return (
    <Svg width="100%" height="100%" viewBox="0 0 320 250">
      <Rect x={2} y={2} width={316} height={64} rx={14} fill={ui.surface} stroke={ui.line} strokeWidth={1.5} />
      <SyllabusSeal x={36} y={34} />
      <SvgText x={72} y={30} fontSize={14} fill={ui.ink} {...artText}>
        {SYLLABUS_COPY.name[locale]}
      </SvgText>
      <SvgText x={72} y={48} fontSize={11.5} fill={ui.muted} {...artText} fontWeight="500">
        {SYLLABUS_COPY.dates[locale]}
      </SvgText>
      {facts.map((f, i) => {
        const x = 2 + i * 80;
        return (
          <G key={f.small}>
            <Rect x={x} y={76} width={76} height={60} rx={12} fill={ui.surface} stroke={ui.line} strokeWidth={1.5} />
            <SvgText x={x + 38} y={104} fontSize={18} fill={red} textAnchor="middle" {...artText}>
              {f.big}
            </SvgText>
            <SvgText x={x + 38} y={123} fontSize={10} fill={ui.muted} textAnchor="middle" {...artText} fontWeight="500">
              {f.small}
            </SvgText>
          </G>
        );
      })}
      <SvgText x={4} y={156} fontSize={11.5} fill={ui.muted} {...artText}>
        {SYLLABUS_COPY.perLevel[locale]}
      </SvgText>
      {HSK_LEVELS.map((level, i) => {
        const x = 6 + i * 53;
        const words = wordsAt(level);
        const h = 8 + (58 * words) / most;
        return (
          <G key={level}>
            <SvgText x={x + 22} y={228 - h - 6} fontSize={11} fill={ui.ink} textAnchor="middle" {...artText}>
              {count(words, locale)}
            </SvgText>
            <Rect x={x} y={228 - h} width={44} height={h} rx={6} fill={themeOf(level).bg} />
            <SvgText x={x + 22} y={245} fontSize={11} fill={ui.muted} textAnchor="middle" {...artText}>
              HSK {level}
            </SvgText>
          </G>
        );
      })}
    </Svg>
  );
}

/** Card is one row of a card-list illustration: a hanzi badge in the row's colour, a name, a detail line and an optional note on the right. */
type Card = { key: string; badge: string; color: string; edge?: string; title: (locale: Locale) => string; detail: (locale: Locale) => string; note?: (locale: Locale) => string };

/** SECTION_CHARS is how much of a card's second line the section names may fill before it runs off the card. */
const SECTION_CHARS = 32;

/** sectionNames lists as many of a line's first sections as fit, without their floor prefixes. */
const sectionNames = (line: Line, locale: Locale) =>
  line.sections
    .slice(0, 3)
    .map((s) => s.name[locale].replace(/^\dF /, ''))
    .reduce((shown, name) => (shown === '' ? name : `${shown} · ${name}`.length <= SECTION_CHARS ? `${shown} · ${name}` : shown), '');

/** lineCard is a branch line's card, with the same hanzi badge as on the goal question. */
const lineCard = (line: Line, badge: string): Card => ({
  key: line.id,
  badge,
  color: line.color,
  edge: line.edge,
  title: (locale) => line.name[locale],
  detail: (locale) => sectionNames(line, locale),
  note: (locale) => `${builtUnits(line)} ${INTRO_COPY.units[locale]}`,
});

/** LINE_CARDS are the three branch lines: where they go and how many units are ready. */
const LINE_CARDS: readonly Card[] = [lineCard(LIFE, '生'), lineCard(WORK, '职'), lineCard(STUDY, '留')];

/** glossCard is a card whose name and detail are fixed wording. */
const glossCard = (key: string, badge: string, color: string, title: Gloss, detail: Gloss): Card => ({
  key,
  badge,
  color,
  title: (locale) => title[locale],
  detail: (locale) => detail[locale],
});

/** REVIEW_CARDS are the three ways the Review tab keeps what was learned: spaced word review, the mistake book and weak-spot drills. */
const REVIEW_CARDS: readonly Card[] = [
  glossCard('words', '记', colorOf(LineId.Hsk), { en: 'Daily word review', id: 'Ulasan kata harian' }, { en: 'Back just before you would forget', id: 'Muncul tepat sebelum kamu lupa' }),
  glossCard('mistakes', '错', WORK.color, { en: 'Mistake book', id: 'Buku kesalahan' }, { en: 'Every wrong answer, ready to retry', id: 'Semua jawaban salah, siap diulang' }),
  glossCard('weak', '练', STUDY.color, { en: 'Weak spots', id: 'Titik lemah' }, { en: 'Drills on the grammar you keep missing', id: 'Latihan tata bahasa yang sering salah' }),
];

/** LIBRARY_CARDS are what a learner can look up at any time: the words, the grammar book and the videos. */
const LIBRARY_CARDS: readonly Card[] = [
  glossCard('words', '词', LIFE.color, { en: 'Words', id: 'Kata' }, { en: 'By level and unit, with search', id: 'Per level dan unit, bisa dicari' }),
  glossCard('grammar', '语', colorOf(LineId.Hsk), { en: 'Grammar book', id: 'Buku tata bahasa' }, { en: `All ${GRAMMAR_BOOK.length} points, with examples`, id: `Semua ${GRAMMAR_BOOK.length} poin, dengan contoh` }),
  glossCard('videos', '视', STUDY.color, { en: 'Videos', id: 'Video' }, { en: 'Short dramas and explainers', id: 'Drama pendek dan video penjelasan' }),
];

/** CardListArt draws up to three cards stacked: badge, name, detail and the note on the right. */
function CardListArt({ cards, locale, ui }: ArtProps & { cards: readonly Card[] }) {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 320 250">
      {cards.map((c, i) => {
        const y = 10 + i * 80;
        return (
          <G key={c.key}>
            <Rect x={8} y={y} width={304} height={68} rx={14} fill={ui.surface} stroke={ui.line} strokeWidth={1.5} />
            <Rect x={8} y={y} width={6} height={68} rx={3} fill={c.color} />
            <Rect x={28} y={y + 12} width={44} height={44} rx={11} fill={c.color} />
            <SvgText x={50} y={y + 42} fontSize={22} fill="#fff" textAnchor="middle" fontFamily={FONT.hanzi} fontWeight="700">
              {c.badge}
            </SvgText>
            <SvgText x={86} y={y + 30} fontSize={14.5} fill={ui.ink} {...artText}>
              {c.title(locale)}
            </SvgText>
            <SvgText x={86} y={y + 49} fontSize={11.5} fill={ui.muted} {...artText} fontWeight="500">
              {c.detail(locale)}
            </SvgText>
            {c.note && (
              <SvgText x={298} y={y + 30} fontSize={12} fill={c.edge ?? c.color} textAnchor="end" {...artText}>
                {c.note(locale)}
              </SvgText>
            )}
          </G>
        );
      })}
    </Svg>
  );
}

/** SKILLS are the four skills page's tiles: the hanzi for each skill, its name and what the learner does. */
const SKILLS: readonly { badge: string; color: string; title: Gloss; detail: Gloss }[] = [
  { badge: '听', color: LIFE.color, title: { en: 'Listen', id: 'Dengar' }, detail: { en: 'Dialogues, stories', id: 'Dialog, cerita' } },
  { badge: '说', color: colorOf(LineId.Hsk), title: { en: 'Speak', id: 'Bicara' }, detail: { en: 'Say it, get checked', id: 'Ucapkan, lalu dicek' } },
  { badge: '读', color: STUDY.color, title: { en: 'Read', id: 'Baca' }, detail: { en: 'Pinyin a tap away', id: 'Pinyin sekali ketuk' } },
  { badge: '写', color: WORK.color, title: { en: 'Write', id: 'Tulis' }, detail: { en: 'Stroke by stroke', id: 'Goresan demi goresan' } },
];

/** EXERCISE_KINDS counts the kinds of exercise the HSK course uses. */
const EXERCISE_KINDS = new Set(COURSE.flatMap((u) => u.lessons.flatMap((l) => l.exercises.map((e) => e.kind)))).size;

/** SKILLS_COPY is the line under the four skills. */
const SKILLS_COPY = {
  kinds: { en: 'kinds of exercise', id: 'jenis latihan' },
  exercises: { en: 'exercises', id: 'latihan' },
} satisfies Record<string, Gloss>;

/** SkillsArt is the four skills as a two-by-two grid, with how many kinds of exercise and exercises train them. */
function SkillsArt({ locale, ui }: ArtProps) {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 320 250">
      {SKILLS.map((s, i) => {
        const x = 8 + (i % 2) * 156;
        const y = 6 + Math.floor(i / 2) * 104;
        return (
          <G key={s.badge}>
            <Rect x={x} y={y} width={148} height={96} rx={14} fill={ui.surface} stroke={ui.line} strokeWidth={1.5} />
            <Rect x={x + 14} y={y + 14} width={40} height={40} rx={10} fill={s.color} />
            <SvgText x={x + 34} y={y + 42} fontSize={21} fill="#fff" textAnchor="middle" fontFamily={FONT.hanzi} fontWeight="700">
              {s.badge}
            </SvgText>
            <SvgText x={x + 64} y={y + 40} fontSize={15} fill={ui.ink} {...artText}>
              {s.title[locale]}
            </SvgText>
            <SvgText x={x + 14} y={y + 78} fontSize={11.5} fill={ui.muted} {...artText} fontWeight="500">
              {s.detail[locale]}
            </SvgText>
          </G>
        );
      })}
      <SvgText x={160} y={238} fontSize={12} fill={ui.muted} textAnchor="middle" {...artText} fontWeight="500">
        {`${EXERCISE_KINDS} ${SKILLS_COPY.kinds[locale]} · ${count(HSK_EXERCISES, locale)} ${SKILLS_COPY.exercises[locale]}`}
      </SvgText>
    </Svg>
  );
}

/** StartArt is the level picker in miniature: two levels skipped, the third chosen, the test offered below. */
function StartArt({ locale, ui }: ArtProps) {
  const chosen = 3;
  return (
    <Svg width="100%" height="100%" viewBox="0 0 320 250">
      {([1, 2, 3, 4] as const).map((level, i) => {
        const y = 8 + i * 52;
        const on = level === chosen;
        const done = level < chosen;
        const theme = themeOf(level);
        return (
          <G key={level} opacity={level > chosen ? 0.55 : 1}>
            <Rect x={8} y={y} width={304} height={44} rx={12} fill={on ? theme.soft : ui.surface} stroke={on ? theme.bg : ui.line} strokeWidth={on ? 2.5 : 1.5} />
            <Rect x={20} y={y + 8} width={52} height={28} rx={8} fill={on ? theme.bg : ui.line} />
            <SvgText x={46} y={y + 27} fontSize={13} fill={on ? '#fff' : ui.ink} textAnchor="middle" {...artText}>
              HSK {level}
            </SvgText>
            {done && (
              <G>
                <Path d={`M88 ${y + 22} l5 5 l10 -11`} stroke={ui.muted} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                <SvgText x={112} y={y + 27} fontSize={12.5} fill={ui.muted} {...artText}>
                  {INTRO_COPY.skipped[locale]}
                </SvgText>
              </G>
            )}
            {on && (
              <G>
                <SvgText x={88} y={y + 27} fontSize={13.5} fill={theme.edge} {...artText}>
                  {INTRO_COPY.startHere[locale]}
                </SvgText>
                <Circle cx={290} cy={y + 22} r={10} fill={theme.bg} />
                <Path d={`M285 ${y + 22} l3.5 3.5 l6.5 -7`} stroke="#fff" strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </G>
            )}
          </G>
        );
      })}
      <SvgText x={160} y={238} fontSize={12} fill={ui.muted} textAnchor="middle" {...artText} fontWeight="500">
        {INTRO_COPY.test[locale]}
      </SvgText>
    </Svg>
  );
}

/** TileKind names the icon on each of the last stop's tiles. */
type TileKind = 'class' | 'express' | 'advice';

/** EXPLORE_TILES are the three ways the app reaches past its lessons toward China. */
const EXPLORE_TILES: readonly { color: string; title: Gloss; detail: Gloss; icon: TileKind }[] = [
  {
    color: STUDY.color,
    icon: 'class',
    title: { en: 'Live online classes', id: 'Kelas online langsung' },
    detail: { en: 'UPER Education · official partner', id: 'UPER Education · mitra resmi' },
  },
  {
    color: colorOf(LineId.Hsk),
    icon: 'express',
    title: { en: 'Express Line', id: 'Express Line' },
    detail: { en: 'Intensive pre-study programmes', id: 'Program persiapan kuliah intensif' },
  },
  {
    color: LIFE.color,
    icon: 'advice',
    title: { en: 'Study-in-China advice', id: 'Konsultasi kuliah di Tiongkok' },
    detail: { en: 'Talk to UPER advisors on WhatsApp', id: 'Konsultan UPER via WhatsApp' },
  },
];

/** TileIcon draws each Explore tile's white icon inside its 44-unit square, top left at (x, y). */
function TileIcon(props: { icon: TileKind; x: number; y: number }) {
  const { x, y } = props;
  const stroke = { stroke: '#fff', strokeWidth: 2.6, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  if (props.icon === 'class')
    return (
      <G>
        <Path d={`M${x + 10} ${y + 18} L${x + 22} ${y + 12} L${x + 34} ${y + 18} L${x + 22} ${y + 24} Z`} {...stroke} />
        <Path d={`M${x + 15} ${y + 21} V${y + 28} C${x + 18} ${y + 32} ${x + 26} ${y + 32} ${x + 29} ${y + 28} V${y + 21}`} {...stroke} />
      </G>
    );
  if (props.icon === 'express')
    return (
      <G>
        <Path d={`M${x + 11} ${y + 22} H${x + 31} M${x + 24} ${y + 15} L${x + 31} ${y + 22} L${x + 24} ${y + 29}`} {...stroke} />
        <Path d={`M${x + 11} ${y + 15} H${x + 17} M${x + 11} ${y + 29} H${x + 17}`} {...stroke} />
      </G>
    );
  // A speech bubble with a tail at the bottom left.
  return <Path d={`M${x + 12} ${y + 14} H${x + 32} V${y + 27} H${x + 19} L${x + 13} ${y + 32} V${y + 27} H${x + 12} Z`} {...stroke} />;
}

/** ExploreArt lists the partner's live classes, the Express Line and study-in-China advice. */
function ExploreArt({ locale, ui }: ArtProps) {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 320 250">
      {EXPLORE_TILES.map((t, i) => {
        const y = 10 + i * 80;
        return (
          <G key={t.icon}>
            <Rect x={8} y={y} width={304} height={68} rx={14} fill={ui.surface} stroke={ui.line} strokeWidth={1.5} />
            <Rect x={22} y={y + 12} width={44} height={44} rx={11} fill={t.color} />
            <TileIcon icon={t.icon} x={22} y={y + 12} />
            <SvgText x={80} y={y + 30} fontSize={14.5} fill={ui.ink} {...artText}>
              {t.title[locale]}
            </SvgText>
            <SvgText x={80} y={y + 49} fontSize={11.5} fill={ui.muted} {...artText} fontWeight="500">
              {t.detail[locale]}
            </SvgText>
          </G>
        );
      })}
    </Svg>
  );
}

const styles = StyleSheet.create({
  frame: { flex: 1, width: '100%', maxWidth: FRAME_WIDTH, alignSelf: 'center', backgroundColor: UI.bg },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 18, minHeight: 50 },
  topRight: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  skip: { fontSize: 15, fontWeight: '700', color: UI.muted },
  hidden: { opacity: 0 },
  pager: { flex: 1 },
  // The brand page's mark runs edge to edge, past the page's side padding.
  hero: { flex: 1, minHeight: 160, marginHorizontal: -20, marginBottom: 22, overflow: 'hidden' },
  slogan: { fontFamily: FONT.hanzi, fontSize: 34, lineHeight: 44, fontWeight: '700', color: UI.ink, paddingHorizontal: 4 },
  sloganGloss: { fontSize: 20, lineHeight: 26, fontWeight: '700', color: UI.ink, marginTop: 2, paddingHorizontal: 4 },
  value: { fontSize: 15.5, lineHeight: 23, color: UI.muted, marginTop: 10, paddingHorizontal: 4, minHeight: 88 },
  slide: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 8 },
  // The illustration takes whatever height is left and scales to fit it.
  art: { flex: 1, minHeight: 150, maxHeight: 360, marginBottom: 20, justifyContent: 'center' },
  kicker: { fontSize: 13, fontWeight: '700', color: UI.primary, letterSpacing: 0.3, paddingHorizontal: 4 },
  title: { fontSize: 25, lineHeight: 31, fontWeight: '700', color: UI.ink, marginTop: 4, paddingHorizontal: 4 },
  body: { fontSize: 15, lineHeight: 22, color: UI.muted, marginTop: 8, paddingHorizontal: 4, minHeight: 88 },
  footer: { paddingHorizontal: 20, paddingTop: 6, paddingBottom: 18, gap: 14 },
  signIn: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 6, marginTop: -4 },
  signInAsk: { fontSize: 15, color: UI.muted },
  route: { alignSelf: 'center', width: '72%', maxWidth: 300, height: 24 },
  routeHits: { ...StyleSheet.absoluteFill, flexDirection: 'row' },
  routeHit: { flex: 1 },
});
