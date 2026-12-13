import { useRef } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type LayoutChangeEvent, type ScrollViewInstance } from 'react-native';
import Animated, { BounceIn, FadeInDown, ZoomIn } from 'react-native-reanimated';
import { levelTone, Medal } from '../celebration/art';
import Svg, { Circle, Path } from 'react-native-svg';
import { Lantern, Panda } from '../components/characters';
import { Text } from '../components/Text';
import { Chip, Coin, Flame, Press3D, SpeechBubble } from '../components/ui';
import { COURSE, unitNumber } from '../content/course';
import { Locale, type Lesson } from '../content/types';
import { LOCALE_LABELS, t } from '../i18n';
import type { Progress } from '../state/progress';
import { COLORS, FONT } from '../theme';

const NodeState = { Done: 'done', Current: 'current', Locked: 'locked' } as const;
type NodeState = (typeof NodeState)[keyof typeof NodeState];

/** ROW is the vertical space each lesson stop takes on the path. */
const ROW = 140;
/** WIGGLE offsets lesson stops sideways so the path winds like a trail. */
const WIGGLE = [0, 52, 74, 40, -24] as const;
/** TRAIL_WIDTH is the drawing width of the trail, centred on the screen. */
const TRAIL_WIDTH = 320;
/** NODE_CENTER is how far below its row's top a lesson stop's circle centre sits (ring margin + half ring). */
const NODE_CENTER = 70;

/**
 * CurrentStopLayout collects the measurements needed to centre the current lesson:
 * the viewport height, the unit's offset in the scroll content and the path's offset in the unit.
 */
type CurrentStopLayout = { lessonId?: string; viewport?: number; unitY?: number; pathY?: number; done: boolean };

type Props = {
  progress: Progress;
  onLocale: (locale: Locale) => void;
  onStart: (lesson: Lesson) => void;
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
  const centreCurrentStop = (patch: Partial<CurrentStopLayout>) => {
    if (layout.current.lessonId !== currentId) layout.current = { lessonId: currentId, done: false };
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

      <ScrollView
        key={currentId}
        ref={scrollRef}
        contentContainerStyle={styles.scroll}
        onLayout={(e) => centreCurrentStop({ viewport: e.nativeEvent.layout.height })}
      >
        {COURSE.map((unit, ui) => {
          const done = unit.lessons.filter((l) => completed.includes(l.id)).length;
          const holdsCurrent = ui === currentUnit;
          return (
            <View key={unit.id} onLayout={holdsCurrent ? (e) => centreCurrentStop({ unitY: measuredY(e) }) : undefined}>
              {unit.level !== COURSE[ui - 1]?.level && <Text style={styles.levelTitle}>HSK {unit.level}</Text>}
              <Animated.View entering={FadeInDown.duration(400)} style={styles.banner}>
                <View style={styles.bannerText}>
                  <Chip
                    label={`HSK ${unit.level} · ${t(locale, 'unit')} ${unitNumber(unit) ?? ui + 1}`}
                    bg="#ffffff33"
                    ink="#fff"
                  />
                  <Text style={styles.bannerTitle}>{unit.title[locale]}</Text>
                  <Text style={styles.bannerScene}>{unit.scene[locale]}</Text>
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
                style={[styles.path, { height: unit.lessons.length * ROW + 20 }]}
                onLayout={holdsCurrent ? (e) => centreCurrentStop({ pathY: measuredY(e) }) : undefined}
              >
                <Trail count={unit.lessons.length} doneCount={done} />
                {unit.lessons.map((lesson, i) => (
                  <LessonNode
                    key={lesson.id}
                    lesson={lesson}
                    locale={locale}
                    state={stateOf(lesson)}
                    review={lesson.teaches.length === 0}
                    offset={WIGGLE[i % WIGGLE.length]}
                    onStart={() => props.onStart(lesson)}
                  />
                ))}
                <View style={styles.mascot}>
                  <View style={styles.cheer}>
                    <SpeechBubble>
                      <Text style={styles.cheerText}>加油！</Text>
                    </SpeechBubble>
                  </View>
                  <Panda size={118} />
                </View>
                <View style={styles.lantern}>
                  <Lantern size={44} />
                </View>
              </View>
            </View>
          );
        })}

        <View style={styles.nextUnit}>
          <Text style={styles.nextHanzi}>几点</Text>
          <View style={styles.flexShrink}>
            <Text style={styles.nextLabel}>{t(locale, 'comingNext')}</Text>
            <Text style={styles.nextTitle}>{t(locale, 'nextUnitTitle')}</Text>
          </View>
        </View>
        <Text style={styles.note}>{t(locale, 'prototype')}</Text>
      </ScrollView>
    </View>
  );
}

/** Trail draws the winding dotted road that links the lesson stops; the walked part is gold. */
function Trail(props: { count: number; doneCount: number }) {
  const point = (i: number) => ({ x: TRAIL_WIDTH / 2 + WIGGLE[i % WIGGLE.length], y: i * ROW + NODE_CENTER });
  const segment = (i: number) => {
    const a = point(i);
    const b = point(i + 1);
    const my = (a.y + b.y) / 2;
    return `M${a.x} ${a.y} C${a.x} ${my} ${b.x} ${my} ${b.x} ${b.y}`;
  };
  return (
    <Svg width={TRAIL_WIDTH} height={props.count * ROW} style={styles.trail}>
      {Array.from({ length: props.count - 1 }, (_, i) => (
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
  levelTitle: { fontSize: 22, fontWeight: '900', color: COLORS.ink, marginTop: 8, marginBottom: 10 },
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
  mascot: { position: 'absolute', left: 0, top: 150, alignItems: 'center' },
  cheer: { marginBottom: -4, marginLeft: 30 },
  cheerText: { fontFamily: FONT.hanzi, fontWeight: '800', fontSize: 16, color: COLORS.red },
  lantern: { position: 'absolute', right: 6, top: 360 },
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
