import { useRef, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View, type ScrollViewInstance } from 'react-native';
import Svg, { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import { useUiPalette } from '../../appearance/store';
import { BrandLockup } from '../../brand/Brand';
import { BRAND_COLORS, markParts } from '../../brand/mark';
import { themeOf } from '../../components/levelTheme';
import { Text } from '../../components/Text';
import { Button } from '../../components/ui';
import { COURSE } from '../../content/course';
import { LIFE, LineId, STUDY, WORK, type Line } from '../../content/lines';
import type { Gloss, HskLevel, Locale } from '../../content/types';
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
  syllabus: { en: '2025 HSK syllabus', id: 'Silabus HSK 2025' },
  skipped: { en: 'Skipped', id: 'Dilewati' },
  startHere: { en: 'Start here', id: 'Mulai di sini' },
  test: { en: 'Not sure? A 10-minute test is optional', id: 'Belum yakin? Tes 10 menit, opsional' },
} satisfies Record<string, Gloss>;

/** unitsAt counts the units built for one HSK level, so the slides never claim more than the app has. */
const unitsAt = (level: HskLevel) => COURSE.filter((u) => u.level === level).length;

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

/** SLIDES are the stops after the brand page, each one thing the learner gets. */
const SLIDES: readonly Slide[] = [
  {
    id: 'hsk',
    color: colorOf(LineId.Hsk),
    kicker: { en: 'HSK, done right', id: 'HSK yang benar' },
    title: { en: 'Walk into the exam ready', id: 'Masuk ruang ujian dengan siap' },
    body: {
      en: 'HSK 1–6 follow the 2025 syllabus: no word above your level, grammar in its order, and mock papers in the new exam format.',
      id: 'HSK 1–6 mengikuti silabus 2025: tak ada kata di atas levelmu, tata bahasa sesuai urutannya, dan soal simulasi format ujian baru.',
    },
    art: (locale, ui) => <LevelsArt locale={locale} ui={ui} />,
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
    art: (locale, ui) => <LinesArt locale={locale} ui={ui} />,
  },
  {
    id: 'time',
    color: WORK.color,
    kicker: { en: 'Your time counts', id: 'Waktumu berharga' },
    title: { en: 'No minute wasted', id: 'Tak ada waktu terbuang' },
    body: {
      en: 'Start at the level you already have instead of from zero. Each day, review brings back the words you are about to forget.',
      id: 'Mulai dari level yang sudah kamu kuasai, bukan dari nol. Setiap hari, ulasan memunculkan kata yang hampir kamu lupa.',
    },
    art: (locale, ui) => <StartArt locale={locale} ui={ui} />,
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
export function IntroStep(props: { locale: Locale; top: ReactNode; onDone: () => void }) {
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

/** LevelsArt sets the six HSK levels side by side as bars, each as long as the units it holds. */
function LevelsArt({ locale, ui }: ArtProps) {
  const most = Math.max(...HSK_LEVELS.map(unitsAt));
  const total = HSK_LEVELS.reduce((n, l) => n + unitsAt(l), 0);
  return (
    <Svg width="100%" height="100%" viewBox="0 0 320 250">
      <SvgText x={16} y={22} fontSize={12} fill={ui.muted} {...artText}>
        {INTRO_COPY.syllabus[locale]}
      </SvgText>
      <SvgText x={304} y={22} fontSize={12} fill={ui.muted} textAnchor="end" {...artText}>
        {`${total} ${INTRO_COPY.units[locale]}`}
      </SvgText>
      {HSK_LEVELS.map((level, i) => {
        const y = 40 + i * 35;
        const units = unitsAt(level);
        const w = 24 + (178 * units) / most;
        const theme = themeOf(level);
        return (
          <G key={level}>
            <SvgText x={16} y={y + 18} fontSize={13} fill={ui.ink} {...artText}>
              HSK {level}
            </SvgText>
            <Rect x={70} y={y + 2} width={202} height={24} rx={7} fill={ui.line} />
            <Rect x={70} y={y + 2} width={w} height={24} rx={7} fill={theme.bg} />
            <SvgText x={304} y={y + 18} fontSize={12.5} fill={ui.muted} textAnchor="end" {...artText}>
              {units}
            </SvgText>
          </G>
        );
      })}
    </Svg>
  );
}

/** LINE_BADGES is the hanzi on each branch line's card, as on the goal question. */
const LINE_BADGES: readonly { line: Line; badge: string }[] = [
  { line: LIFE, badge: '生' },
  { line: WORK, badge: '职' },
  { line: STUDY, badge: '留' },
];

/** SECTION_CHARS is how much of a card's second line the section names may fill before it runs off the card. */
const SECTION_CHARS = 32;

/** sectionNames lists as many of a line's first sections as fit, without their floor prefixes. */
const sectionNames = (line: Line, locale: Locale) =>
  line.sections
    .slice(0, 3)
    .map((s) => s.name[locale].replace(/^\dF /, ''))
    .reduce((shown, name) => (shown === '' ? name : `${shown} · ${name}`.length <= SECTION_CHARS ? `${shown} · ${name}` : shown), '');

/** LinesArt shows the three branch lines as cards: badge, name, where they go and how many units are ready. */
function LinesArt({ locale, ui }: ArtProps) {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 320 250">
      {LINE_BADGES.map(({ line, badge }, i) => {
        const y = 10 + i * 80;
        return (
          <G key={line.id}>
            <Rect x={8} y={y} width={304} height={68} rx={14} fill={ui.surface} stroke={ui.line} strokeWidth={1.5} />
            <Rect x={8} y={y} width={6} height={68} rx={3} fill={line.color} />
            <Rect x={28} y={y + 12} width={44} height={44} rx={11} fill={line.color} />
            <SvgText x={50} y={y + 42} fontSize={22} fill="#fff" textAnchor="middle" fontFamily={FONT.hanzi} fontWeight="700">
              {badge}
            </SvgText>
            <SvgText x={86} y={y + 30} fontSize={14.5} fill={ui.ink} {...artText}>
              {line.name[locale]}
            </SvgText>
            <SvgText x={86} y={y + 49} fontSize={11.5} fill={ui.muted} {...artText} fontWeight="500">
              {sectionNames(line, locale)}
            </SvgText>
            <SvgText x={298} y={y + 30} fontSize={12} fill={line.edge} textAnchor="end" {...artText}>
              {`${builtUnits(line)} ${INTRO_COPY.units[locale]}`}
            </SvgText>
          </G>
        );
      })}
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
  route: { alignSelf: 'center', width: '72%', maxWidth: 300, height: 24 },
  routeHits: { ...StyleSheet.absoluteFill, flexDirection: 'row' },
  routeHit: { flex: 1 },
});
