import { useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type LayoutChangeEvent, type ScrollViewInstance } from 'react-native';
import Animated, { BounceIn, FadeInDown, ZoomIn } from 'react-native-reanimated';
import { levelTone, Medal } from '../celebration/art';
import Svg, { Circle, Path } from 'react-native-svg';
import { Lantern } from '../components/characters';
import { Decor, PandaPose, PathDecor, PathPanda } from '../components/pathArt';
import { Text } from '../components/Text';
import { Chip, Coin, Flame, Press3D, SpeechBubble } from '../components/ui';
import { COURSE, unitNumber } from '../content/course';
import { Locale, type Gloss, type HskLevel, type Lesson, type Unit } from '../content/types';
import { MockExamCard } from '../exam/MockExamCard';
import { hasExams } from '../exam/papers';
import type { ExamPaper } from '../exam/types';
import { LOCALE_LABELS, t } from '../i18n';
import type { Progress } from '../state/progress';
import { COLORS, FONT } from '../theme';

const NodeState = { Done: 'done', Current: 'current', Locked: 'locked' } as const;
type NodeState = (typeof NodeState)[keyof typeof NodeState];

/** ROW is the vertical space each lesson stop takes on the path. */
const ROW = 140;
/**
 * TRAILS are the sideways offsets of each lesson stop. Units take turns through them,
 * so neighbouring units wind differently instead of repeating one curve.
 */
const TRAILS: readonly (readonly number[])[] = [
  [0, 55, 78, 45, -15, -62, -76],
  [-62, -20, 38, 74, 40, -18, -60],
  [0, 70, 0, -70, 0, 70, 0],
  [0, -55, -78, -45, 15, 62, 76],
  [-40, 40, 76, 40, -40, -76, -40],
  [62, 20, -38, -74, -40, 18, 60],
  [30, 76, 45, -30, -76, -45, 30],
  [0, -70, 0, 70, 0, -70, 0],
];
const POSES = Object.values(PandaPose);
const DECORS = Object.values(Decor);
const CHEERS = ['加油！', '你好！', '太好了！', '走吧！', '很好！'] as const;
/** MASCOT_HEIGHT is the panda plus its speech bubble, used to centre it on its row. */
const MASCOT_HEIGHT = 150;

/** Side is which edge of the path a piece of art leans against. */
const Side = { Left: 'left', Right: 'right' } as const;
type Side = (typeof Side)[keyof typeof Side];

/** UnitLook is one unit's trail shape and the art placed in the space the trail leaves open. */
type UnitLook = {
  offsets: readonly number[];
  mascot: { pose: PandaPose; cheer: string; row: number; side: Side };
  decor: { kind: Decor; row: number; side: Side } | null;
};

/** LevelTheme colours one HSK level's tab, cover and unit banners so levels feel like separate stages. */
type LevelTheme = { bg: string; edge: string; soft: string };
const LEVEL_THEMES: readonly LevelTheme[] = [
  { bg: COLORS.red, edge: COLORS.redEdge, soft: '#FFE3DC' },
  { bg: COLORS.jade, edge: COLORS.jadeEdge, soft: '#DFF7E8' },
  { bg: COLORS.sky, edge: COLORS.skyEdge, soft: '#E2F2FD' },
  { bg: '#8B5CF6', edge: '#6D3FD4', soft: '#EEE6FF' },
];
const themeOf = (level: HskLevel) => LEVEL_THEMES[(level - 1) % LEVEL_THEMES.length];

/** LEVEL_NAMES describes each HSK level in the learner's language. */
const LEVEL_NAMES: Record<number, Gloss> = {
  1: { en: 'Starter', id: 'Pemula' },
  2: { en: 'Elementary', id: 'Dasar' },
  3: { en: 'Intermediate', id: 'Menengah' },
  4: { en: 'Upper intermediate', id: 'Menengah atas' },
};

/** LEVEL_COPY holds the home screen's level wording. */
const LEVEL_COPY = {
  units: { en: 'units done', id: 'unit selesai' },
  jumpTitle: { en: 'Already know this level?', id: 'Sudah menguasai level ini?' },
  jumpSoon: { en: 'Placement test · coming soon', id: 'Tes penempatan · segera hadir' },
  nextLevel: { en: 'Next level', id: 'Level berikutnya' },
} satisfies Record<string, Gloss>;

/** LEVELS lists the HSK levels the course covers, in order. */
const LEVELS: readonly HskLevel[] = [...new Set(COURSE.map((u) => u.level))];

/** opposite returns the side away from a stop with the given offset. */
const awayFrom = (offset: number, fallback: Side): Side => {
  if (offset === 0) return fallback;
  return offset > 0 ? Side.Left : Side.Right;
};

/**
 * lookOf picks a unit's trail, mascot pose and scenery. The panda sits beside the stop that
 * swings furthest out, and the scenery beside the furthest stop at least two rows away.
 */
function lookOf(unit: Unit, ui: number): UnitLook {
  const trail = TRAILS[ui % TRAILS.length];
  const offsets = unit.lessons.map((_, i) => trail[i % trail.length]);
  const widest = (rows: number[]) => rows.reduce((a, b) => (Math.abs(offsets[b]) > Math.abs(offsets[a]) ? b : a));
  const rows = offsets.map((_, i) => i);
  const mascotRow = widest(rows);
  const mascotSide = awayFrom(offsets[mascotRow], Side.Left);
  const far = rows.filter((r) => Math.abs(r - mascotRow) >= 2);
  const decorRow = far.length ? widest(far) : -1;
  return {
    offsets,
    mascot: { pose: POSES[(ui * 3) % POSES.length], cheer: CHEERS[ui % CHEERS.length], row: mascotRow, side: mascotSide },
    decor:
      decorRow < 0
        ? null
        : {
            kind: DECORS[ui % DECORS.length],
            row: decorRow,
            side: awayFrom(offsets[decorRow], mascotSide === Side.Left ? Side.Right : Side.Left),
          },
  };
}
/** TRAIL_WIDTH is the drawing width of the trail, centred on the screen. */
const TRAIL_WIDTH = 320;
/** NODE_CENTER is how far below its row's top a lesson stop's circle centre sits (ring margin + half ring). */
const NODE_CENTER = 70;

/**
 * CurrentStopLayout collects the measurements needed to centre the current lesson:
 * the viewport height, the unit's offset in the scroll content and the path's offset in the unit.
 */
type CurrentStopLayout = { key?: string; viewport?: number; unitY?: number; pathY?: number; done: boolean };

type Props = {
  progress: Progress;
  onLocale: (locale: Locale) => void;
  onStart: (lesson: Lesson) => void;
  onExam: (paper: ExamPaper) => void;
};

/** PathScreen is the home screen: streak and XP, then each unit's winding lesson path. */
export function PathScreen(props: Props) {
  const { locale, completed, xp, streak } = props.progress;
  const lessons = COURSE.flatMap((u) => u.lessons);
  const firstOpen = lessons.findIndex((l) => !completed.includes(l.id));

  const stateOf = (lesson: Lesson): NodeState => {
    if (completed.includes(lesson.id)) return NodeState.Done;
    return lessons.indexOf(lesson) === firstOpen ? NodeState.Current : NodeState.Locked;
  };

  // The home screen remounts every time the learner comes back from a lesson, so centring the
  // current stop once its layout is known covers both the first open and the return trip.
  // The scroll view is keyed by the current lesson, so a cloud merge that moves it re-measures and re-centres.
  const scrollRef = useRef<ScrollViewInstance>(null);
  const layout = useRef<CurrentStopLayout>({ done: false });
  const currentId = lessons[firstOpen]?.id;
  const currentUnit = COURSE.findIndex((u) => u.lessons.some((l) => l.id === currentId));
  const currentRow = currentUnit < 0 ? -1 : COURSE[currentUnit].lessons.findIndex((l) => l.id === currentId);
  const currentLevel = COURSE[currentUnit]?.level ?? LEVELS[LEVELS.length - 1];
  const [level, setLevel] = useState<HskLevel>(currentLevel);
  const viewKey = `${level}-${currentId}`;
  const centreCurrentStop = (patch: Partial<CurrentStopLayout>) => {
    if (layout.current.key !== viewKey) layout.current = { key: viewKey, done: false };
    const l = Object.assign(layout.current, patch);
    if (l.done || l.viewport === undefined || l.unitY === undefined || l.pathY === undefined) return;
    l.done = true;
    const stopY = l.unitY + l.pathY + currentRow * ROW + NODE_CENTER;
    scrollRef.current?.scrollTo({ y: Math.max(0, stopY - l.viewport / 2), animated: false });
  };
  const measuredY = (e: LayoutChangeEvent) => e.nativeEvent.layout.y;

  return (
    <View style={styles.screen}>
      <View style={styles.topBar}>
        <View style={styles.switch}>
          {Object.values(Locale).map((l) => (
            <Pressable
              key={l}
              accessibilityRole="button"
              onPress={() => props.onLocale(l)}
              style={[styles.switchItem, l === locale && styles.switchOn]}
            >
              <Text style={[styles.switchText, l === locale && { color: '#fff' }]}>{LOCALE_LABELS[l]}</Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Flame lit={streak.days > 0} size={26} />
            <Text style={[styles.statText, { color: streak.days > 0 ? COLORS.flame : COLORS.lockedEdge }]}>{streak.days}</Text>
          </View>
          <View style={styles.stat}>
            <Coin size={24} />
            <Text style={[styles.statText, { color: COLORS.goldEdge }]}>{xp}</Text>
          </View>
        </View>
      </View>

      <LevelTabs
        selected={level}
        reached={currentLevel}
        completedLevels={LEVELS.filter((lv) => COURSE.filter((u) => u.level === lv).every((u) => u.lessons.every((l) => completed.includes(l.id))))}
        onSelect={setLevel}
      />

      <ScrollView
        key={viewKey}
        ref={scrollRef}
        contentContainerStyle={styles.scroll}
        onLayout={(e) => centreCurrentStop({ viewport: e.nativeEvent.layout.height })}
      >
        <LevelCover
          level={level}
          locale={locale}
          unitsDone={COURSE.filter((u) => u.level === level && u.lessons.every((l) => completed.includes(l.id))).length}
          unitCount={COURSE.filter((u) => u.level === level).length}
          ahead={level > currentLevel}
        />
        {COURSE.map((unit, ui) => {
          if (unit.level !== level) return null;
          const done = unit.lessons.filter((l) => completed.includes(l.id)).length;
          const holdsCurrent = ui === currentUnit;
          const look = lookOf(unit, ui);
          const pathHeight = unit.lessons.length * ROW + 20;
          const mascotTop = Math.min(
            Math.max(0, look.mascot.row * ROW + NODE_CENTER - MASCOT_HEIGHT / 2 - 10),
            pathHeight - MASCOT_HEIGHT,
          );
          return (
            <View key={unit.id} onLayout={holdsCurrent ? (e) => centreCurrentStop({ unitY: measuredY(e) }) : undefined}>
              <Animated.View
                entering={FadeInDown.duration(400)}
                style={[styles.banner, { backgroundColor: themeOf(level).bg, borderBottomColor: themeOf(level).edge }]}
              >
                <View style={styles.bannerText}>
                  <Chip
                    label={`HSK ${unit.level} · ${t(locale, 'unit')} ${unitNumber(unit) ?? ui + 1}`}
                    bg="#ffffff33"
                    ink="#fff"
                  />
                  <Text style={styles.bannerTitle}>{unit.title[locale]}</Text>
                  <Text style={[styles.bannerScene, { color: themeOf(level).soft }]}>{unit.scene[locale]}</Text>
                  <View style={styles.unitTrack}>
                    <View style={[styles.unitFill, { width: `${(done / unit.lessons.length) * 100}%` }]} />
                  </View>
                  <Text style={styles.unitCount}>
                    {done} / {unit.lessons.length}
                  </Text>
                </View>
                <View style={styles.bannerArt}>
                  {done === unit.lessons.length ? (
                    <Animated.View entering={ZoomIn.springify()}>
                      <Medal emblem={unit.emblem} tone={levelTone(unit.level)} size={64} />
                    </Animated.View>
                  ) : (
                    <>
                      <Text style={styles.bannerHanzi}>{unit.emblem}</Text>
                      <View style={styles.bannerLantern}>
                        <Lantern size={40} />
                      </View>
                    </>
                  )}
                </View>
              </Animated.View>

              <View
                style={[styles.path, { height: pathHeight }]}
                onLayout={holdsCurrent ? (e) => centreCurrentStop({ pathY: measuredY(e) }) : undefined}
              >
                <Trail offsets={look.offsets} doneCount={done} />
                {unit.lessons.map((lesson, i) => (
                  <LessonNode
                    key={lesson.id}
                    lesson={lesson}
                    locale={locale}
                    state={stateOf(lesson)}
                    review={lesson.teaches.length === 0}
                    offset={look.offsets[i]}
                    onStart={() => props.onStart(lesson)}
                  />
                ))}
                <View style={[styles.mascot, { top: mascotTop, [look.mascot.side]: 0 }]}>
                  <View style={styles.cheer}>
                    <SpeechBubble>
                      <Text style={styles.cheerText}>{look.mascot.cheer}</Text>
                    </SpeechBubble>
                  </View>
                  <PathPanda pose={look.mascot.pose} emblem={unit.emblem} />
                </View>
                {look.decor && (
                  <View style={[styles.decor, { top: look.decor.row * ROW + 30, [look.decor.side]: 6 }]}>
                    <PathDecor kind={look.decor.kind} />
                  </View>
                )}
              </View>
              {unit.level !== COURSE[ui + 1]?.level && hasExams(unit.level) && (
                <MockExamCard level={unit.level} locale={locale} onOpen={props.onExam} />
              )}
            </View>
          );
        })}

        <NextLevel level={level} locale={locale} onSelect={setLevel} />
        <Text style={styles.note}>{t(locale, 'prototype')}</Text>
      </ScrollView>
    </View>
  );
}

/** LevelTabs switches the home path between HSK levels; levels not reached yet show a lock. */
function LevelTabs(props: {
  selected: HskLevel;
  reached: HskLevel;
  completedLevels: readonly HskLevel[];
  onSelect: (level: HskLevel) => void;
}) {
  return (
    <View style={styles.levelTabs}>
      {LEVELS.map((lv) => {
        const on = lv === props.selected;
        const theme = themeOf(lv);
        const locked = lv > props.reached;
        return (
          <Pressable
            key={lv}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            accessibilityLabel={`HSK ${lv}`}
            onPress={() => props.onSelect(lv)}
            style={[
              styles.levelTab,
              { borderColor: on ? theme.edge : COLORS.line, backgroundColor: on ? theme.bg : COLORS.card },
            ]}
          >
            <Text style={[styles.levelTabText, { color: on ? '#fff' : locked ? COLORS.lockedEdge : theme.edge }]}>HSK {lv}</Text>
            {locked && <LockIcon color={on ? '#fff' : COLORS.lockedEdge} />}
            {props.completedLevels.includes(lv) && <CheckIcon color={on ? '#fff' : theme.edge} />}
          </Pressable>
        );
      })}
    </View>
  );
}

/** LevelCover heads a level's path with its name, unit progress and, for levels ahead, the placement-test entry. */
function LevelCover(props: { level: HskLevel; locale: Locale; unitsDone: number; unitCount: number; ahead: boolean }) {
  const theme = themeOf(props.level);
  return (
    <View style={[styles.cover, { backgroundColor: theme.soft, borderColor: theme.bg }]}>
      <View style={styles.coverHead}>
        <Text style={[styles.coverLevel, { color: theme.edge }]}>HSK {props.level}</Text>
        <Text style={[styles.coverName, { color: theme.edge }]}>{LEVEL_NAMES[props.level]?.[props.locale]}</Text>
      </View>
      <View style={styles.coverTrack}>
        <View style={[styles.coverFill, { backgroundColor: theme.bg, width: `${(props.unitsDone / props.unitCount) * 100}%` }]} />
      </View>
      <Text style={styles.coverCount}>
        {props.unitsDone} / {props.unitCount} {LEVEL_COPY.units[props.locale]}
      </Text>
      {props.ahead && (
        <View style={styles.jump}>
          <Text style={styles.jumpTitle}>{LEVEL_COPY.jumpTitle[props.locale]}</Text>
          <Text style={styles.jumpSoon}>{LEVEL_COPY.jumpSoon[props.locale]}</Text>
        </View>
      )}
    </View>
  );
}

/** NextLevel closes a level's path with a card that opens the following level, if there is one. */
function NextLevel(props: { level: HskLevel; locale: Locale; onSelect: (level: HskLevel) => void }) {
  const next = LEVELS[LEVELS.indexOf(props.level) + 1];
  if (next === undefined) return null;
  const theme = themeOf(next);
  return (
    <Pressable accessibilityRole="button" onPress={() => props.onSelect(next)} style={[styles.nextUnit, { borderColor: theme.bg }]}>
      <Text style={[styles.nextHanzi, { color: theme.bg }]}>HSK {next}</Text>
      <View style={styles.flexShrink}>
        <Text style={styles.nextLabel}>{LEVEL_COPY.nextLevel[props.locale]}</Text>
        <Text style={[styles.nextTitle, { color: theme.edge }]}>{LEVEL_NAMES[next]?.[props.locale]}</Text>
      </View>
    </Pressable>
  );
}

function LockIcon(props: { color: string }) {
  return (
    <Svg width={14} height={14} viewBox="0 0 24 24">
      <Path d="M7 10V7a5 5 0 0 1 10 0v3" stroke={props.color} strokeWidth={3} fill="none" />
      <Path d="M5 10h14v11H5z" fill={props.color} />
    </Svg>
  );
}

function CheckIcon(props: { color: string }) {
  return (
    <Svg width={14} height={14} viewBox="0 0 24 24">
      <Path d="M5 12.5l4.5 4.5L19 7.5" stroke={props.color} strokeWidth={3.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

/** Trail draws the winding dotted road that links the lesson stops; the walked part is gold. */
function Trail(props: { offsets: readonly number[]; doneCount: number }) {
  const count = props.offsets.length;
  const point = (i: number) => ({ x: TRAIL_WIDTH / 2 + props.offsets[i], y: i * ROW + NODE_CENTER });
  const segment = (i: number) => {
    const a = point(i);
    const b = point(i + 1);
    const my = (a.y + b.y) / 2;
    return `M${a.x} ${a.y} C${a.x} ${my} ${b.x} ${my} ${b.x} ${b.y}`;
  };
  return (
    <Svg width={TRAIL_WIDTH} height={count * ROW} style={styles.trail}>
      {Array.from({ length: count - 1 }, (_, i) => (
        <Path
          key={i}
          d={segment(i)}
          stroke={i < props.doneCount ? COLORS.gold : COLORS.locked}
          strokeWidth={10}
          strokeDasharray="2 16"
          strokeLinecap="round"
          fill="none"
        />
      ))}
    </Svg>
  );
}

const NODE_COLORS: Record<NodeState, { bg: string; edge: string; icon: string }> = {
  done: { bg: COLORS.gold, edge: COLORS.goldEdge, icon: '#fff' },
  current: { bg: COLORS.red, edge: COLORS.redEdge, icon: '#fff' },
  locked: { bg: COLORS.locked, edge: COLORS.lockedEdge, icon: '#B7AFA3' },
};

/** LessonNode is one round stop on the path, with its title and start action. */
function LessonNode(props: {
  lesson: Lesson;
  locale: Locale;
  state: NodeState;
  review: boolean;
  offset: number;
  onStart: () => void;
}) {
  const c = NODE_COLORS[props.state];
  const current = props.state === NodeState.Current;
  return (
    <View style={[styles.node, { transform: [{ translateX: props.offset }] }]}>
      {current && (
        <Animated.View entering={BounceIn.delay(300)} style={styles.startTip}>
          <Text style={styles.startText}>{t(props.locale, 'start')}</Text>
          <View style={styles.startArrow} />
        </Animated.View>
      )}
      <View style={[styles.ring, current && styles.ringOn]}>
        <Press3D
          label={props.lesson.title[props.locale]}
          disabled={props.state === NodeState.Locked}
          onPress={props.onStart}
          bg={c.bg}
          edge={c.edge}
          radius={40}
        >
          <View style={styles.circle}>
            <NodeIcon state={props.state} review={props.review} color={c.icon} />
          </View>
        </Press3D>
      </View>
      <Text style={[styles.nodeLabel, props.state === NodeState.Locked && { color: COLORS.muted }]}>
        {props.lesson.title[props.locale]}
      </Text>
    </View>
  );
}

function NodeIcon(props: { state: NodeState; review: boolean; color: string }) {
  if (props.state === NodeState.Done) {
    return (
      <Svg width={36} height={36} viewBox="0 0 24 24">
        <Path
          d="M5 12.5l4.5 4.5L19 7.5"
          stroke={props.color}
          strokeWidth={3.4}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    );
  }
  if (props.review) {
    return (
      <Svg width={36} height={36} viewBox="0 0 24 24">
        <Path
          d="M7 4h10v4a5 5 0 0 1-10 0z M5 5H3v2a3 3 0 0 0 4 3 M19 5h2v2a3 3 0 0 1-4 3 M10 14h4v3h-4z M8 20h8v-3H8z"
          fill={props.color}
        />
      </Svg>
    );
  }
  return (
    <Svg width={36} height={36} viewBox="0 0 24 24">
      <Path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" fill={props.color} />
      <Circle cx={9.5} cy={9.5} r={1.2} fill="#ffffff66" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.line,
    backgroundColor: COLORS.paper,
  },
  stats: { flexDirection: 'row', alignItems: 'center', gap: 18 },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statText: { fontSize: 18, fontWeight: '900' },
  switch: { flexDirection: 'row', borderWidth: 2, borderColor: COLORS.line, borderRadius: 14, overflow: 'hidden' },
  switchItem: { paddingHorizontal: 14, paddingVertical: 9, minWidth: 48, alignItems: 'center' },
  switchOn: { backgroundColor: COLORS.sky },
  switchText: { fontWeight: '900', color: COLORS.muted, fontSize: 14 },
  scroll: { padding: 16, paddingBottom: 48 },
  levelTabs: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: COLORS.paper,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.line,
  },
  levelTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 2,
    borderBottomWidth: 4,
  },
  levelTabText: { fontSize: 14, fontWeight: '900' },
  cover: { borderRadius: 22, borderWidth: 2, padding: 16, marginBottom: 16, gap: 6 },
  coverHead: { flexDirection: 'row', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' },
  coverLevel: { fontSize: 28, fontWeight: '900' },
  coverName: { fontSize: 16, fontWeight: '800' },
  coverTrack: { height: 10, borderRadius: 5, backgroundColor: '#ffffffaa', overflow: 'hidden' },
  coverFill: { height: '100%', borderRadius: 5 },
  coverCount: { fontSize: 13, fontWeight: '800', color: COLORS.muted },
  jump: { marginTop: 6, paddingTop: 10, borderTopWidth: 2, borderTopColor: '#ffffffcc', gap: 2 },
  jumpTitle: { fontSize: 15, fontWeight: '900', color: COLORS.ink },
  jumpSoon: { fontSize: 13, fontWeight: '700', color: COLORS.muted },
  flexShrink: { flexShrink: 1 },
  banner: {
    backgroundColor: COLORS.red,
    borderRadius: 22,
    borderBottomWidth: 6,
    borderBottomColor: COLORS.redEdge,
    padding: 18,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  bannerText: { flex: 1, gap: 6 },
  bannerTitle: { fontSize: 30, fontWeight: '900', color: '#fff' },
  bannerScene: { fontSize: 15, color: '#FFE3DC', lineHeight: 21, fontWeight: '600' },
  unitTrack: { height: 10, borderRadius: 5, backgroundColor: '#ffffff40', marginTop: 8, overflow: 'hidden' },
  unitFill: { height: '100%', backgroundColor: COLORS.gold, borderRadius: 5 },
  unitCount: { color: '#fff', fontWeight: '800', fontSize: 13 },
  bannerArt: { width: 96, alignItems: 'center', justifyContent: 'center' },
  bannerHanzi: { fontSize: 46, lineHeight: 56, fontFamily: FONT.hanzi, color: '#ffffff55', fontWeight: '900' },
  bannerLantern: { position: 'absolute', top: -4, right: -4 },
  path: { alignItems: 'center', marginTop: 24 },
  trail: { position: 'absolute', top: 0, left: '50%', marginLeft: -TRAIL_WIDTH / 2 },
  node: { alignItems: 'center', width: 150, height: ROW, justifyContent: 'flex-start' },
  ring: { width: 92, height: 92, borderRadius: 46, alignItems: 'center', justifyContent: 'center', marginTop: 24 },
  ringOn: { borderWidth: 6, borderColor: COLORS.redSoft },
  circle: { width: 72, height: 64, alignItems: 'center', justifyContent: 'center' },
  nodeLabel: {
    marginTop: 2,
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'center',
    backgroundColor: COLORS.paper,
    paddingHorizontal: 6,
    borderRadius: 6,
  },
  startTip: {
    position: 'absolute',
    top: -10,
    zIndex: 2,
    backgroundColor: COLORS.card,
    borderWidth: 2,
    borderColor: COLORS.line,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 5,
    alignItems: 'center',
  },
  startText: { color: COLORS.red, fontWeight: '900', fontSize: 14, letterSpacing: 0.6, textTransform: 'uppercase' },
  startArrow: {
    position: 'absolute',
    bottom: -7,
    width: 12,
    height: 12,
    backgroundColor: COLORS.card,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderColor: COLORS.line,
    transform: [{ rotate: '45deg' }],
  },
  mascot: { position: 'absolute', alignItems: 'center' },
  cheer: { marginBottom: -4 },
  cheerText: { fontFamily: FONT.hanzi, fontWeight: '800', fontSize: 16, color: COLORS.red },
  decor: { position: 'absolute' },
  nextUnit: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 18,
    borderRadius: 22,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: COLORS.lockedEdge,
  },
  nextHanzi: { fontFamily: FONT.hanzi, fontSize: 30, fontWeight: '900', color: COLORS.lockedEdge },
  nextLabel: { fontSize: 12, fontWeight: '900', color: COLORS.muted, letterSpacing: 0.6, textTransform: 'uppercase' },
  nextTitle: { fontSize: 18, fontWeight: '900', color: COLORS.muted },
  note: { marginTop: 28, textAlign: 'center', color: COLORS.muted, fontSize: 13 },
});
