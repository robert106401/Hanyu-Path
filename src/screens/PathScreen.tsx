import { memo, useDeferredValue, useRef, useState } from 'react';
import { EventName, LevelArea } from '../analytics/events';
import { usageData } from '../analytics/usageData';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View, type LayoutChangeEvent, type ScrollViewInstance } from 'react-native';
import Animated, { Easing, FadeIn, FadeInDown, Keyframe } from 'react-native-reanimated';
import { levelTone, Medal } from '../celebration/art';
import Svg, { Circle, Path } from 'react-native-svg';
import { Lantern } from '../components/characters';
import { Decor, PandaPose, PathDecor, PathPanda } from '../components/pathArt';
import { FlipText, flipDirection } from '../components/FlipText';
import { Text } from '../components/Text';
import { Chip, Coin, Flame, Press3D, SpeechBubble } from '../components/ui';
import { COURSE, unitNumber } from '../content/course';
import { Locale, type Gloss, type HskLevel, type Lesson, type Unit } from '../content/types';
import { themeOf } from '../components/levelTheme';
import { LOCALE_LABELS, t } from '../i18n';
import type { Progress } from '../state/progress';
import { COLORS, lineInk, UI, FONT, ThemeStyle, RADIUS, SPACE } from '../theme';
import { useHomeLayout, useThemeStyle, useUiPalette } from '../appearance/store';
import { HomeLayout } from '../appearance/themes';
import { getWord } from '../content/words';
import { CSCA, LIFE, LineId, STUDY, WORK } from '../content/lines';
import { STAGES } from '../content/stages';
import { currentLesson, currentLevel, currentStageIndex, LessonState, lessonState, levelPassed, passedLessons, unitFinished, unitPassed, unitsToSkip } from '../state/course';
import { JumpSheet } from './placement/JumpSheet';
import { pt } from './placement/copy';
import { at } from '../account/strings';
import { AccountAvatar } from './account/AccountAvatar';
import { CampusMap, colorOf, ExamHall, ForkSign, levelDone, LifeTown, LineMap, LineSwitch, MapButton, WorkTower } from './lines/LineHome';
import { StationStrip } from '../components/StationStrip';
import { EASE_OUT, fadeIn, popIn } from '../components/motion';

/** NodeState is a lesson stop's look; it is the lesson's place in the course (done, tested out, next, locked). */
const NodeState = LessonState;
type NodeState = LessonState;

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


/** LEVEL_NAMES describes each HSK level in the learner's language. */
const LEVEL_NAMES: Record<number, Gloss> = {
  1: { en: 'Starter', id: 'Pemula' },
  2: { en: 'Elementary', id: 'Dasar' },
  3: { en: 'Intermediate', id: 'Menengah' },
  4: { en: 'Upper intermediate', id: 'Menengah atas' },
  5: { en: 'Advanced', id: 'Mahir' },
  6: { en: 'Upper advanced', id: 'Mahir atas' },
};

/** LEVEL_COPY holds the home screen's level wording. */
const LEVEL_COPY = {
  nextLevel: { en: 'Next level', id: 'Level berikutnya' },
  mixedPractice: { en: 'Mixed practice of the whole unit', id: 'Latihan campuran satu unit' },
  words: { en: 'words', id: 'kata' },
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

/** STEP is the height of one lesson row in the refined look's timeline, gap included. */
const STEP = 74;
/** STEP_CARD is the height of a timeline lesson card; its middle is where the stop is centred. */
const STEP_CARD = 62;

/** GEOMETRY is where each layout puts its lesson stops, for centring the current one on screen. */
const GEOMETRY: Record<HomeLayout, { row: number; center: number }> = {
  map: { row: ROW, center: NODE_CENTER },
  list: { row: STEP, center: STEP_CARD / 2 },
};

/**
 * CurrentStopLayout collects the measurements needed to centre the current lesson:
 * the viewport height, the unit's offset in the scroll content and the path's offset in the unit.
 */
type CurrentStopLayout = { key?: string; viewport?: number; unitY?: number; pathY?: number; done: boolean };

type Props = {
  progress: Progress;
  /** arrived is a lesson the learner has just finished for the first time; the path shows the move from its stop to the next. */
  arrived?: string;
  /** streakFrom is the streak before the session just finished; the head turns the streak over from it once. */
  streakFrom?: number;
  onLocale: (locale: Locale) => void;
  onLine: (line: LineId) => void;
  onStart: (lesson: Lesson) => void;
  /** onExplore opens the Explore tab, where the study line's courses and partner help live. */
  onExplore: () => void;
  /** onJumpTest starts a jump test to the start of a stage, once the learner has read what it involves. */
  onJumpTest: (stage: number) => void;
  /** onMe opens the Me page from the avatar and stats at the head of the screen; left out when accounts are off and there is no Me. */
  onMe?: () => void;
};

/** shortCount writes a big number in a few characters, such as 12.4k or 12,4 rb, for the narrowest top bar. */
const shortCount = (n: number, locale: Locale): string =>
  n < 10000 ? String(n) : new Intl.NumberFormat(locale === Locale.Id ? 'id-ID' : 'en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n);

/** STREAK_FLIP_DELAY lets the path settle on screen before the streak turns over, so the eye is free to catch it. */
const STREAK_FLIP_DELAY = 450;

/** PathScreen is the home screen: the avatar, streak and XP that lead to Me, then each unit's winding lesson path. */
export function PathScreen(props: Props) {
  const { locale, completed, xp, streak, line, goals } = props.progress;
  const [mapOpen, setMapOpen] = useState(false);
  // On the narrowest phones (320 wide) the top bar tightens so the avatar, stats, map and language switch share one row.
  const narrow = useWindowDimensions().width < 360;
  // The stage a jump test is being offered for; the sheet explaining it shows while this is set.
  const [offer, setOffer] = useState<number | null>(null);
  // Gates such as "past HSK 3" count tested-out units as passed; done counts below do not.
  const passed = passedLessons(props.progress);
  const reached = currentLevel(props.progress);
  const [level, setLevel] = useState<HskLevel>(reached);
  const showLevel = (next: HskLevel) => {
    usageData.track({ name: EventName.LevelView, item: LevelArea.Learn, value: next });
    setLevel(next);
  };
  // The tab lights up at once while the level's path, thousands of views on HSK 4–6, renders behind
  // it at low priority. A tap that comes before it is done drops the half-built path instead of
  // queueing behind it, so quick taps never leave the tabs, the bar or Me waiting.
  // The first render, and the one that switches back to the HSK line, leave the path out too, so opening
  // Learn from the bar answers at once and the path fills in a moment later, still giving way to any tap.
  const shownLevel = useDeferredValue<HskLevel | null>(line === LineId.Hsk ? level : null, null);
  // The arrival plays once: switching level and back shows the path as it now stands.
  const [arrived, setArrived] = useState(props.arrived && completed.includes(props.arrived) ? props.arrived : undefined);

  return (
    <View style={styles.screen}>
      <View style={styles.topBar}>
        {/* The head of the screen is the shortcut to Me: avatar, streak and XP open it together. */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={at(locale, 'tabMe')}
          disabled={!props.onMe}
          onPress={props.onMe}
          hitSlop={6}
          style={({ pressed }) => [styles.stats, narrow && styles.statsNarrow, pressed && styles.statsPressed]}
        >
          {props.onMe && <AccountAvatar size={narrow ? 32 : 36} />}
          <View style={styles.stat}>
            <Flame lit={streak.days > 0} size={narrow ? 22 : 26} />
            <FlipText
              from={String(props.streakFrom ?? streak.days)}
              to={String(streak.days)}
              direction={flipDirection(props.streakFrom ?? streak.days, streak.days)}
              delay={STREAK_FLIP_DELAY}
              style={[styles.statText, narrow && styles.statTextNarrow, { color: streak.days > 0 ? COLORS.flame : UI.lockedEdge }]}
            />
          </View>
          <View style={styles.stat}>
            <Coin size={narrow ? 20 : 24} />
            <Text style={[styles.statText, narrow && styles.statTextNarrow, { color: UI.goldInk }]}>{narrow ? shortCount(xp, locale) : xp}</Text>
          </View>
        </Pressable>
        <View style={[styles.topRight, narrow && styles.topRightNarrow]}>
          <MapButton locale={locale} iconOnly={narrow} onPress={() => setMapOpen(true)} />
          <View style={styles.switch}>
            {Object.values(Locale).map((l) => (
              <Pressable
                key={l}
                accessibilityRole="button"
                onPress={() => props.onLocale(l)}
                style={[styles.switchItem, narrow && styles.switchItemNarrow, l === locale && styles.switchOn]}
              >
                <Text style={[styles.switchText, l === locale && { color: '#fff' }]}>{LOCALE_LABELS[l]}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
      <LineSwitch line={line} goals={goals} locale={locale} onSelect={props.onLine} />

      {line === LineId.Life && <LifeTown line={LIFE} completed={passed} locale={locale} onStart={props.onStart} />}
      {line === LineId.Work && <WorkTower line={WORK} completed={passed} locale={locale} onStart={props.onStart} />}
      {line === LineId.Study && (
        <CampusMap line={STUDY} completed={passed} locale={locale} onStart={props.onStart} onExplore={props.onExplore} onCsca={() => props.onLine(LineId.Csca)} />
      )}
      {line === LineId.Csca && <ExamHall line={CSCA} completed={passed} locale={locale} onStart={props.onStart} />}
      {line === LineId.Hsk && (
      <>
      <LevelNav
        selected={level}
        reached={reached}
        unitsDone={(lv) => COURSE.filter((u) => u.level === lv && unitFinished(props.progress, u)).length}
        unitsSkipped={(lv) => COURSE.filter((u) => u.level === lv && !unitFinished(props.progress, u) && unitPassed(props.progress, u)).length}
        testedOut={(lv) => levelPassed(props.progress, lv)}
        locale={locale}
        onSelect={(next) => {
          setArrived(undefined);
          showLevel(next);
        }}
      />

      {shownLevel === null ? (
        <View style={styles.pathSlot} />
      ) : (
      // Until the chosen level's path is ready the old one stays, dimmed and untouchable, so it never passes for the new level.
      <View style={[styles.flexFill, shownLevel !== level && styles.stale]} pointerEvents={shownLevel !== level ? 'none' : 'auto'}>
      <LevelPath
        key={shownLevel}
        level={shownLevel}
        progress={props.progress}
        arrived={arrived}
        onStart={props.onStart}
        onLine={props.onLine}
        onLevel={showLevel}
        onOffer={setOffer}
      />
      </View>
      )}
      </>
      )}

      {offer !== null && (
        <JumpSheet
          target={offer}
          units={unitsToSkip(props.progress, offer)}
          locale={locale}
          onClose={() => setOffer(null)}
          onStart={() => props.onJumpTest(offer)}
        />
      )}

      {mapOpen && (
        <LineMap
          line={line}
          hskLevel={reached}
          completed={passed}
          locale={locale}
          onClose={() => setMapOpen(false)}
          onSelect={(next) => {
            setMapOpen(false);
            props.onLine(next);
          }}
        />
      )}
    </View>
  );
}

/**
 * LevelPath is one HSK level's lessons, unit by unit, scrolled so the current lesson is in view.
 * It is memoised so a tap on a level tab re-renders only the tabs at once; the path follows as a
 * deferred render that the next tap can interrupt.
 */
const LevelPath = memo(function LevelPath(props: {
  level: HskLevel;
  progress: Progress;
  arrived?: string;
  onStart: (lesson: Lesson) => void;
  onLine: (line: LineId) => void;
  onLevel: (level: HskLevel) => void;
  onOffer: (stage: number) => void;
}) {
  const { level, arrived } = props;
  const { locale, completed } = props.progress;
  // The theme decides how unit headers and the mascot look; the learner's layout pick decides map or outline.
  const refined = useThemeStyle() === ThemeStyle.Refined;
  const homeLayout = useHomeLayout();
  const outline = homeLayout === HomeLayout.List;
  const geo = GEOMETRY[homeLayout];
  const current = currentLesson(props.progress);
  const stateOf = (lesson: Lesson): NodeState => lessonState(props.progress, lesson, current);
  // Gates such as "past HSK 3" count tested-out units as passed; done counts below do not.
  const passed = passedLessons(props.progress);
  const hereStage = currentStageIndex(props.progress);

  // The home screen remounts every time the learner comes back from a lesson, so centring the
  // current stop once its layout is known covers both the first open and the return trip.
  // The scroll view is keyed by the current lesson, so a cloud merge that moves it re-measures and re-centres.
  const scrollRef = useRef<ScrollViewInstance>(null);
  const layout = useRef<CurrentStopLayout>({ done: false });
  const currentId = current?.id;
  const currentUnit = COURSE.findIndex((u) => u.lessons.some((l) => l.id === currentId));
  const currentRow = currentUnit < 0 ? -1 : COURSE[currentUnit].lessons.findIndex((l) => l.id === currentId);
  const currentLevel = COURSE[currentUnit]?.level ?? LEVELS[LEVELS.length - 1];
  // Like the line homes, only the unit holding the current lesson starts open; the rest show just their
  // header, and a tap on any header opens or closes it. This also keeps HSK 4–6 to a few hundred views.
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set(currentUnit < 0 ? [] : [COURSE[currentUnit].id]));
  const toggleUnit = (id: string) =>
    setOpen((was) => {
      const next = new Set(was);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  const arrivalOf = (lesson: Lesson): Arrival | undefined => {
    if (!arrived) return undefined;
    if (lesson.id === arrived) return Arrival.Left;
    return lesson.id === currentId ? Arrival.Reached : undefined;
  };
  const viewKey = `${level}-${currentId}-${homeLayout}`;
  const centreCurrentStop = (patch: Partial<CurrentStopLayout>) => {
    if (layout.current.key !== viewKey) layout.current = { key: viewKey, done: false };
    const l = Object.assign(layout.current, patch);
    if (l.done || l.viewport === undefined || l.unitY === undefined || l.pathY === undefined) return;
    l.done = true;
    const stopY = l.unitY + l.pathY + currentRow * geo.row + geo.center;
    // Start at the unit's banner when it and the stop (with its title) fit on screen together, so
    // neither the banner nor the end of the previous unit shows half cut off at the top; else centre the stop.
    const bannerTop = l.unitY - 8;
    const fitsWithBanner = stopY + geo.row / 2 - bannerTop <= l.viewport;
    const y = fitsWithBanner ? bannerTop : stopY - l.viewport / 2;
    scrollRef.current?.scrollTo({ y: Math.max(0, y), animated: false });
  };
  const measuredY = (e: LayoutChangeEvent) => e.nativeEvent.layout.y;

  return (
    <ScrollView
      key={viewKey}
      ref={scrollRef}
      contentContainerStyle={styles.scroll}
      onLayout={(e) => centreCurrentStop({ viewport: e.nativeEvent.layout.height })}
    >
      {level > currentLevel && <JumpLevelCard level={level} locale={locale} onPress={() => props.onOffer(STAGES.findIndex((s) => s.level === level))} />}
      {COURSE.map((unit, ui) => {
        if (unit.level !== level) return null;
        const stage = STAGES.findIndex((s) => s.units[0] === unit);
        const stageInfo = STAGES[stage];
        const divider = stageInfo && stage > hereStage && stageInfo.number > 1 && (
          <StageDivider key={`d-${unit.id}`} stage={stage} locale={locale} onJump={() => props.onOffer(stage)} />
        );
        const done = unit.lessons.filter((l) => completed.includes(l.id)).length;
        const holdsCurrent = ui === currentUnit;
        // A locked lesson in a later stage opens that stage's jump test, so the lock explains how to get past it.
        const unitStage = STAGES.findIndex((s) => s.units.includes(unit));
        const pressOf = (lesson: Lesson): (() => void) | undefined => {
          if (stateOf(lesson) !== NodeState.Locked) return () => props.onStart(lesson);
          return unitStage > hereStage ? () => props.onOffer(unitStage) : undefined;
        };
        const unitOpen = open.has(unit.id);
        const look = lookOf(unit, ui);
        const pathHeight = unit.lessons.length * ROW + 20;
        const mascotTop = Math.min(
          Math.max(0, look.mascot.row * ROW + NODE_CENTER - MASCOT_HEIGHT / 2 - 10),
          pathHeight - MASCOT_HEIGHT,
        );
        return (
          <View key={unit.id} onLayout={holdsCurrent ? (e) => centreCurrentStop({ unitY: measuredY(e) }) : undefined}>
            {divider}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={unit.title[locale]}
              accessibilityState={{ expanded: unitOpen }}
              onPress={() => toggleUnit(unit.id)}
            >
            {refined ? (
              <UnitCard
                unit={unit}
                index={ui}
                done={done}
                skipped={props.progress.skipped.includes(unit.id) && done < unit.lessons.length}
                open={unitOpen}
                locale={locale}
              />
            ) : (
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
                  <View style={styles.unitCountRow}>
                    <Text style={styles.unitCount}>
                      {done} / {unit.lessons.length}
                    </Text>
                    <UnitChevron open={unitOpen} color="#fff" />
                  </View>
                </View>
                <View style={styles.bannerArt}>
                  {done === unit.lessons.length ? (
                    <Animated.View entering={popIn()}>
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
            )}
            </Pressable>

            {!unitOpen ? null : outline ? (
              <View style={styles.timeline} onLayout={holdsCurrent ? (e) => centreCurrentStop({ pathY: measuredY(e) }) : undefined}>
                {unit.lessons.map((lesson, i) => (
                  <LessonStep
                    key={lesson.id}
                    lesson={lesson}
                    number={i + 1}
                    last={i === unit.lessons.length - 1}
                    locale={locale}
                    state={stateOf(lesson)}
                    arrival={arrivalOf(lesson)}
                    onPress={pressOf(lesson)}
                  />
                ))}
              </View>
            ) : (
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
                    onPress={pressOf(lesson)}
                  />
                ))}
                {!refined && (
                <View style={[styles.mascot, { top: mascotTop, [look.mascot.side]: 0 }]}>
                  <View style={styles.cheer}>
                    <SpeechBubble>
                      <Text style={styles.cheerText}>{look.mascot.cheer}</Text>
                    </SpeechBubble>
                  </View>
                  <PathPanda pose={look.mascot.pose} emblem={unit.emblem} />
                </View>
                )}
                {!refined && look.decor && (
                  <View style={[styles.decor, { top: look.decor.row * ROW + 30, [look.decor.side]: 6 }]}>
                    <PathDecor kind={look.decor.kind} />
                  </View>
                )}
              </View>
            )}
          </View>
        );
      })}

      {level === 1 && levelDone(1, passed) && <ForkSign line={LIFE} locale={locale} onPress={() => props.onLine(LineId.Life)} />}
      {level === 3 && levelDone(3, passed) && <ForkSign line={WORK} locale={locale} onPress={() => props.onLine(LineId.Work)} />}
      {level === 4 && levelDone(4, passed) && <ForkSign line={STUDY} locale={locale} onPress={() => props.onLine(LineId.Study)} />}
      <NextLevel level={level} locale={locale} onSelect={props.onLevel} />
      <Text style={styles.note}>{t(locale, 'prototype')}</Text>
    </ScrollView>
  );
});

/**
 * LevelStations switches the home path between HSK levels in the Standard and Night looks: the six
 * levels are stations on the HSK line, drawn with the same strip as every other line's stages, in
 * the line's one colour. A level not reached yet is grey; one tested out of says so under its name.
 */
function LevelStations(props: LevelNavProps) {
  const stations = LEVELS.map((lv) => {
    const total = COURSE.filter((u) => u.level === lv).length;
    const done = props.unitsDone(lv) + props.unitsSkipped(lv);
    const skipped = done < total && props.testedOut(lv);
    return {
      key: `hsk-${lv}`,
      mark: String(lv),
      name: `HSK ${lv}`,
      done: skipped ? total : done,
      total,
      locked: lv > props.reached,
      note: skipped ? pt(props.locale, 'skippedTag') : undefined,
    };
  });
  return (
    <View style={styles.levelStations}>
      <StationStrip
        color={colorOf(LineId.Hsk)}
        ink={lineInk(LineId.Hsk, COLORS.redEdge)}
        stations={stations}
        selected={LEVELS.indexOf(props.selected)}
        onSelect={(i) => props.onSelect(LEVELS[i])}
      />
    </View>
  );
}

/** LevelNav picks the level navigator for the look in use: stations for Standard and Night, the chunky tabs for Kids. */
function LevelNav(props: LevelNavProps) {
  const refined = useThemeStyle() === ThemeStyle.Refined;
  return refined ? <LevelStations {...props} /> : <LevelTabs {...props} />;
}

/** LevelNavProps is what either HSK level navigator needs: where the learner is and how far each level has got. */
type LevelNavProps = {
  selected: HskLevel;
  reached: HskLevel;
  unitsDone: (level: HskLevel) => number;
  /** unitsSkipped counts a level's units tested out of and not studied since; they count toward its progress, shown fainter. */
  unitsSkipped: (level: HskLevel) => number;
  /** testedOut reports a level that is behind the learner, studied or tested out of. */
  testedOut: (level: HskLevel) => boolean;
  locale: Locale;
  onSelect: (level: HskLevel) => void;
};

/**
 * LevelTabs switches the home path between HSK levels in the Kids look. Each tab carries the level's unit
 * progress as a thin bar and count; levels not reached yet carry a lock badge on the corner,
 * finished or skipped ones a tick badge, so the label itself stays centred.
 */
function LevelTabs(props: LevelNavProps) {
  const ui = useUiPalette();
  return (
    <View style={styles.levelTabs}>
      {LEVELS.map((lv) => {
        const on = lv === props.selected;
        const theme = themeOf(lv);
        const locked = lv > props.reached;
        const total = COURSE.filter((u) => u.level === lv).length;
        const done = props.unitsDone(lv);
        const tested = props.unitsSkipped(lv);
        const skipped = done < total && props.testedOut(lv);
        const ink = on ? '#fff' : locked ? ui.lockedEdge : theme.edge;
        return (
          <Pressable
            key={lv}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            accessibilityLabel={`HSK ${lv}`}
            accessibilityHint={`${done} / ${total}`}
            onPress={() => props.onSelect(lv)}
            style={[
              styles.levelTab,
              { borderColor: on ? theme.edge : UI.line, backgroundColor: on ? theme.bg : UI.surface },
            ]}
          >
            <Text numberOfLines={1} style={[styles.levelTabText, { color: ink }]}>HSK {lv}</Text>
            {locked && (
              <View style={[styles.levelTabBadge, { backgroundColor: UI.surface, borderColor: UI.line }]}>
                <LockIcon color={ui.lockedEdge} size={9} />
              </View>
            )}
            {!locked && (done === total || skipped) && (
              <View style={[styles.levelTabBadge, { backgroundColor: theme.bg, borderColor: UI.surface }]}>
                <CheckIcon color="#fff" size={10} />
              </View>
            )}
            <View style={[styles.levelTabTrack, { backgroundColor: on ? '#ffffff55' : UI.line }]}>
              <View style={[styles.levelTabFill, { width: `${(done / total) * 100}%`, backgroundColor: on ? '#fff' : theme.bg }]} />
              <View
                style={[
                  styles.levelTabFill,
                  { width: `${(tested / total) * 100}%`, backgroundColor: on ? '#fff' : theme.bg, opacity: 0.4 },
                ]}
              />
            </View>
            <Text style={[styles.levelTabCount, { color: on ? '#fff' : UI.muted }]}>
              {skipped ? pt(props.locale, 'skippedTag') : `${done + tested}/${total}`}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** JumpLevelCard heads a level the learner has not reached yet with the offer to test into it. */
function JumpLevelCard(props: { level: HskLevel; locale: Locale; onPress: () => void }) {
  return (
    <View style={styles.jumpCard}>
      <View style={styles.jumpCardText}>
        <Text style={styles.jumpCardTitle}>{pt(props.locale, 'jumpLevelCard', { n: props.level })}</Text>
        <Text style={styles.jumpCardHint}>{pt(props.locale, 'jumpLevelHint')}</Text>
      </View>
      <Pressable accessibilityRole="button" onPress={props.onPress} style={({ pressed }) => [styles.jumpButton, pressed && { opacity: 0.85 }]}>
        <Text style={styles.jumpButtonText}>{pt(props.locale, 'jumpTest')}</Text>
      </Pressable>
    </View>
  );
}

/** StageDivider marks where a later stage of a level begins, with a "Jump here" test. */
function StageDivider(props: { stage: number; locale: Locale; onJump: () => void }) {
  const s = STAGES[props.stage];
  const first = unitNumber(s.units[0]);
  const last = unitNumber(s.units[s.units.length - 1]);
  return (
    <View style={styles.divider}>
      <Text style={styles.dividerText}>
        {pt(props.locale, 'stage', { n: s.number })} · {t(props.locale, 'unit')} {first}–{last}
      </Text>
      <View style={styles.dividerLine} />
      <Pressable accessibilityRole="button" onPress={props.onJump} style={({ pressed }) => [styles.dividerJump, pressed && { opacity: 0.7 }]}>
        <Text style={styles.dividerJumpText}>{pt(props.locale, 'jumpHere')}</Text>
      </Pressable>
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

function LockIcon(props: { color: string; size?: number }) {
  const size = props.size ?? 12;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M7 10V7a5 5 0 0 1 10 0v3" stroke={props.color} strokeWidth={3} fill="none" />
      <Path d="M5 10h14v11H5z" fill={props.color} />
    </Svg>
  );
}

function CheckIcon(props: { color: string; size?: number }) {
  const size = props.size ?? 12;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M5 12.5l4.5 4.5L19 7.5" stroke={props.color} strokeWidth={3.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

/**
 * UnitCard is the refined look's unit header: a plain card with the level tag, the
 * unit's title and scene, a slim progress bar and the unit's emblem as a small seal at the top right.
 */
function UnitCard(props: { unit: Unit; index: number; done: number; skipped: boolean; open: boolean; locale: Locale }) {
  const { unit, locale } = props;
  const theme = themeOf(unit.level);
  const total = unit.lessons.length;
  const complete = props.done === total;
  // A closed unit is a slim row, so a level's units read as a table of contents; the open one shows its scene too.
  const closed = !props.open;
  return (
    <View style={[styles.unitCard, closed && styles.unitCardClosed]}>
      <View style={styles.bannerText}>
        <Text style={[styles.unitKicker, { color: theme.edge }]}>
          HSK {unit.level} · {t(locale, 'unit')} {unitNumber(unit) ?? props.index + 1}
          {props.skipped && <Text style={{ color: UI.muted }}> · {pt(locale, 'skippedTag')}</Text>}
          {closed && <Text style={{ color: UI.muted }}> · {props.done}/{total}</Text>}
        </Text>
        <Text style={[styles.unitTitle, closed && styles.unitTitleClosed]}>{unit.title[locale]}</Text>
        {!closed && <Text style={styles.unitScene}>{unit.scene[locale]}</Text>}
        {!closed && (
        <View style={styles.unitMeter}>
          <View style={styles.unitMeterTrack}>
            <View style={[styles.unitMeterFill, { width: `${(props.done / total) * 100}%`, backgroundColor: theme.bg }]} />
          </View>
          <Text style={styles.unitMeterCount}>
            {props.done}/{total}
          </Text>
          <UnitChevron open={props.open} color={UI.muted} />
        </View>
        )}
      </View>
      {complete ? (
        <Medal emblem={unit.emblem} tone={levelTone(unit.level)} size={closed ? 36 : 48} />
      ) : (
        <View style={[styles.emblemTile, closed && styles.emblemTileClosed, { borderColor: theme.edge }]}>
          <Text style={[styles.emblemText, { color: theme.edge }]}>{unit.emblem}</Text>
        </View>
      )}
      {closed && <UnitChevron open={false} color={UI.muted} />}
    </View>
  );
}

/** UnitChevron points right on a closed unit header and down on an open one. */
function UnitChevron(props: { open: boolean; color: string }) {
  return (
    <Svg width={14} height={14} viewBox="0 0 24 24" style={props.open ? styles.chevronOpen : undefined}>
      <Path d="M9 5l7 7-7 7" stroke={props.color} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

/**
 * LessonStep is one lesson in the refined look's timeline: a numbered stop on a rail
 * beside a card with the lesson's title and the words it teaches. The current lesson
 * is outlined and carries the start button; locked ones are greyed out.
 */
function LessonStep(props: {
  lesson: Lesson;
  number: number;
  last: boolean;
  locale: Locale;
  state: NodeState;
  /** arrival marks the stop just left or just reached, when the learner comes back from finishing a lesson. */
  arrival?: Arrival;
  /** onPress starts the lesson, or offers a jump test past a locked one; without it the step does nothing. */
  onPress?: () => void;
}) {
  const { lesson, locale, state } = props;
  const done = state === NodeState.Done;
  const leaving = done && props.arrival === Arrival.Left;
  const reaching = state === NodeState.Current && props.arrival === Arrival.Reached;
  // A stop being reached starts plain and lights up as the dot arrives.
  const current = state === NodeState.Current && !reaching;
  const locked = state === NodeState.Locked;
  const skipped = state === NodeState.Skipped;
  const words = lesson.teaches.map((id) => getWord(id).hanzi);
  const about = words.length === 0
    ? LEVEL_COPY.mixedPractice[locale]
    : `${words.length} ${LEVEL_COPY.words[locale]} · ${words.slice(0, 4).join(' ')}${words.length > 4 ? ' …' : ''}`;
  const detail = skipped ? `${pt(locale, 'skippedTag')} · ${about}` : about;
  return (
    <View style={styles.step}>
      <View style={styles.rail}>
        {!props.last && <View style={[styles.railLine, done && !leaving && { backgroundColor: UI.primary }]} />}
        {!props.last && leaving && (
          <View style={[styles.railLine, styles.railClip]}>
            <Animated.View entering={RAIL_FILL} style={styles.railFill} />
          </View>
        )}
        {!props.last && leaving && <Animated.View entering={RIDER} style={styles.rider} />}
        <View
          style={[
            styles.stop,
            done && !leaving && { backgroundColor: UI.primary, borderColor: UI.primary },
            (current || leaving) && { borderColor: UI.primary, backgroundColor: UI.surface },
            skipped && styles.stopSkipped,
          ]}
        >
          {skipped ? (
            <CheckIcon color={UI.primary} />
          ) : done && !leaving ? (
            <CheckIcon color="#fff" />
          ) : (
            <Text style={[styles.stopText, current && { color: UI.primaryInk }]}>{props.number}</Text>
          )}
          {leaving && (
            <Animated.View entering={popIn(ARRIVAL.start)} style={[styles.stopCover, { backgroundColor: UI.primary }]}>
              <CheckIcon color="#fff" />
            </Animated.View>
          )}
          {reaching && (
            <Animated.View entering={LIGHT_UP} style={[styles.stopCover, styles.stopCoverRing]}>
              <Text style={[styles.stopText, { color: UI.primaryInk }]}>{props.number}</Text>
            </Animated.View>
          )}
        </View>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={lesson.title[locale]}
        disabled={!props.onPress}
        onPress={props.onPress}
        style={({ pressed }) => [
          styles.stepCard,
          current && styles.stepCardOn,
          locked && styles.stepCardLocked,
          pressed && { opacity: 0.85 },
        ]}
      >
        {leaving && <Animated.View entering={GLOW_OFF} pointerEvents="none" style={[styles.stepGlow, styles.stepCardOn, styles.gone]} />}
        {reaching && <Animated.View entering={LIGHT_UP} pointerEvents="none" style={[styles.stepGlow, styles.stepCardOn]} />}
        <View style={styles.stepText}>
          <Text numberOfLines={1} style={[styles.stepTitle, locked && { color: UI.muted }]}>
            {lesson.title[locale]}
          </Text>
          <Text numberOfLines={1} style={styles.stepDetail}>
            {detail}
          </Text>
        </View>
        {(current || reaching) && (
          <Animated.View entering={reaching ? LIGHT_UP : undefined} style={styles.stepStart}>
            <Text style={styles.stepStartText}>{t(locale, 'start')}</Text>
          </Animated.View>
        )}
        {locked && <LockIcon color={UI.lockedEdge} />}
      </Pressable>
    </View>
  );
}

/**
 * Arrival is a stop's part in the move after a first-time finish: the stop just left fills and ticks,
 * a dot runs down the rail to the next stop, and that stop and its card light up as the dot arrives.
 */
const Arrival = { Left: 'left', Reached: 'reached' } as const;
type Arrival = (typeof Arrival)[keyof typeof Arrival];

/**
 * ARRIVAL is the move's timing in ms: a pause for the screen to settle, the tick, the run down the rail and
 * the light-up. It all eases to a stop with no overshoot, in about a second and a half.
 */
const ARRIVAL = { start: 250, tick: 240, run: 640, light: 320 };
const RUN_AT = ARRIVAL.start + ARRIVAL.tick;
const REACH_AT = RUN_AT + ARRIVAL.run;
/** RUN eases in and out, like a train leaving one station and pulling into the next. */
const RUN = Easing.inOut(Easing.cubic);

/** RAIL_FILL draws the line between the two stops, top to bottom, behind the running dot. */
const RAIL_FILL = new Keyframe({
  0: { transform: [{ translateY: -STEP }] },
  100: { transform: [{ translateY: 0 }], easing: RUN },
})
  .delay(RUN_AT)
  .duration(ARRIVAL.run);

/** RIDER is the dot that runs from the stop just left to the next one, then fades into it. */
const RIDER = new Keyframe({
  0: { opacity: 0, transform: [{ translateY: 0 }] },
  8: { opacity: 1, transform: [{ translateY: STEP * 0.04 }] },
  80: { opacity: 1, transform: [{ translateY: STEP }], easing: RUN },
  100: { opacity: 0, transform: [{ translateY: STEP }] },
})
  .delay(RUN_AT)
  .duration(ARRIVAL.run * 1.25);

/** LIGHT_UP fades in the reached stop's ring, card outline and Start button as the dot arrives. */
const LIGHT_UP = FadeIn.delay(REACH_AT).duration(ARRIVAL.light).easing(EASE_OUT);

/** GLOW_OFF lets the outline leave the card just finished as its stop ticks; the glow's own style keeps it gone afterwards. */
const GLOW_OFF = new Keyframe({ 0: { opacity: 1 }, 100: { opacity: 0, easing: EASE_OUT } })
  .delay(ARRIVAL.start)
  .duration(ARRIVAL.tick + ARRIVAL.run / 2);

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
  current: { bg: UI.primary, edge: UI.primaryEdge, icon: '#fff' },
  skipped: { bg: UI.primarySoft, edge: UI.primaryLine, icon: UI.primaryEdge },
  locked: { bg: UI.locked, edge: UI.lockedEdge, icon: '#B7AFA3' },
};

/** LessonNode is one round stop on the path, with its title and start action. */
function LessonNode(props: {
  lesson: Lesson;
  locale: Locale;
  state: NodeState;
  review: boolean;
  offset: number;
  /** onPress starts the lesson, or offers a jump test past a locked one; without it the stop does nothing. */
  onPress?: () => void;
}) {
  const c = NODE_COLORS[props.state];
  const current = props.state === NodeState.Current;
  return (
    <View style={[styles.node, { transform: [{ translateX: props.offset }] }]}>
      {current && (
        <Animated.View entering={fadeIn(300)} style={styles.startTip}>
          <Text style={styles.startText}>{t(props.locale, 'start')}</Text>
          <View style={styles.startArrow} />
        </Animated.View>
      )}
      <View style={[styles.ring, current && styles.ringOn]}>
        <Press3D
          label={props.lesson.title[props.locale]}
          disabled={!props.onPress}
          onPress={props.onPress ?? (() => undefined)}
          bg={c.bg}
          edge={c.edge}
          radius={40}
        >
          <View style={styles.circle}>
            <NodeIcon state={props.state} review={props.review} color={c.icon} />
          </View>
        </Press3D>
      </View>
      <Text style={[styles.nodeLabel, props.state === NodeState.Locked && { color: UI.muted }]}>
        {props.lesson.title[props.locale]}
      </Text>
    </View>
  );
}

function NodeIcon(props: { state: NodeState; review: boolean; color: string }) {
  if (props.state === NodeState.Done || props.state === NodeState.Skipped) {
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
  flexFill: { flex: 1 },
  stale: { opacity: 0.35 },
  pathSlot: { flex: 1 },
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  stopSkipped: { borderColor: UI.primary, borderStyle: 'dashed', backgroundColor: UI.surface },
  jumpCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACE.md,
    padding: 14,
    marginBottom: 14,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: UI.primaryLine,
    backgroundColor: UI.primarySoft,
  },
  jumpCardText: { flex: 1 },
  jumpCardTitle: { fontSize: 15, fontWeight: '700', color: UI.ink },
  jumpCardHint: { fontSize: 13, color: UI.muted, marginTop: SPACE.xxs },
  jumpButton: { borderRadius: RADIUS.md, paddingHorizontal: SPACE.md, paddingVertical: SPACE.sm, backgroundColor: UI.primary },
  jumpButtonText: { fontSize: 14, fontWeight: '700', color: '#fff' },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 6, marginBottom: 14 },
  dividerLine: { flex: 1, height: 1, backgroundColor: UI.line },
  dividerText: { fontSize: 13, fontWeight: '700', color: UI.muted },
  dividerJump: { borderRadius: RADIUS.pill, borderWidth: 1, borderColor: UI.primaryLine, backgroundColor: UI.surface, paddingHorizontal: 10, paddingVertical: 5 },
  dividerJumpText: { fontSize: 13, fontWeight: '700', color: UI.primaryInk },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACE.lg,
    paddingTop: 10,
    backgroundColor: UI.bg,
  },
  topRight: { flexDirection: 'row', alignItems: 'center', gap: SPACE.sm },
  topRightNarrow: { gap: 6 },
  stats: { flexDirection: 'row', alignItems: 'center', gap: SPACE.md },
  statsNarrow: { gap: 7 },
  statsPressed: { opacity: 0.7 },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statText: { fontSize: 17, fontWeight: '900' },
  statTextNarrow: { fontSize: 15 },
  switch: { flexDirection: 'row', borderWidth: 2, borderColor: UI.line, borderRadius: RADIUS.lg, overflow: 'hidden' },
  switchItem: { paddingHorizontal: 9, paddingVertical: 6, minWidth: 34, alignItems: 'center' },
  switchItemNarrow: { paddingHorizontal: 6, minWidth: 30 },
  switchOn: { backgroundColor: COLORS.sky },
  switchText: { fontWeight: '900', color: UI.muted, fontSize: 14 },
  scroll: { padding: SPACE.lg, paddingBottom: 48 },
  levelStations: { paddingHorizontal: SPACE.sm, paddingBottom: 10, backgroundColor: UI.bg, borderBottomWidth: 2, borderBottomColor: UI.line },
  levelTabs: {
    flexDirection: 'row',
    gap: SPACE.sm,
    paddingHorizontal: SPACE.lg,
    paddingVertical: 10,
    backgroundColor: UI.bg,
    borderBottomWidth: 2,
    borderBottomColor: UI.line,
  },
  levelTab: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
    paddingTop: 6,
    paddingBottom: SPACE.xs,
    paddingHorizontal: SPACE.xxs,
    borderRadius: RADIUS.md,
    borderWidth: 2,
    borderBottomWidth: 4,
  },
  // The status badge sits on the tab's top-right corner so the "HSK n" label stays centred.
  levelTabBadge: {
    position: 'absolute',
    top: -7,
    right: -7,
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelTabText: { fontSize: 13, fontWeight: '900', letterSpacing: -0.2 },
  levelTabTrack: { alignSelf: 'stretch', flexDirection: 'row', height: 5, borderRadius: 3, overflow: 'hidden' },
  levelTabFill: { height: '100%' },
  levelTabCount: { fontSize: 11, fontWeight: '800' },
  flexShrink: { flexShrink: 1 },
  banner: {
    backgroundColor: UI.primary,
    borderRadius: RADIUS.xxl,
    borderBottomWidth: 6,
    borderBottomColor: UI.primaryEdge,
    padding: 18,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  bannerText: { flex: 1, gap: 6 },
  bannerTitle: { fontSize: 30, fontWeight: '900', color: '#fff' },
  bannerScene: { fontSize: 15, color: '#FFE3DC', lineHeight: 21, fontWeight: '600' },
  unitTrack: { height: 10, borderRadius: 5, backgroundColor: '#ffffff40', marginTop: SPACE.sm, overflow: 'hidden' },
  unitFill: { height: '100%', backgroundColor: COLORS.gold, borderRadius: RADIUS.xs },
  unitCount: { color: '#fff', fontWeight: '800', fontSize: 13 },
  bannerArt: { width: 96, alignItems: 'center', justifyContent: 'center' },
  bannerHanzi: { fontSize: 46, lineHeight: 56, fontFamily: FONT.hanzi, color: '#ffffff55', fontWeight: '900' },
  bannerLantern: { position: 'absolute', top: -4, right: -4 },
  path: { alignItems: 'center', marginTop: SPACE.xxl },
  unitCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    padding: SPACE.lg,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    borderColor: UI.line,
    backgroundColor: UI.surface,
  },
  unitCardClosed: { alignItems: 'center', paddingVertical: SPACE.md, marginBottom: 10 },
  unitTitleClosed: { fontSize: 17, lineHeight: 23 },
  emblemTileClosed: { minWidth: 38, height: 38 },
  unitKicker: { fontSize: 13, fontWeight: '700' },
  unitTitle: { fontSize: 22, lineHeight: 28, fontWeight: '700' },
  unitScene: { fontSize: 14, lineHeight: 20, color: UI.muted },
  unitMeter: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 6 },
  unitMeterTrack: { flex: 1, height: 6, borderRadius: 3, backgroundColor: UI.line, overflow: 'hidden' },
  unitMeterFill: { height: '100%', borderRadius: 3 },
  unitMeterCount: { fontSize: 13, fontWeight: '600', color: UI.muted },
  // A small seal in the card's top-right corner: a thin level-coloured frame around the unit's hanzi.
  emblemTile: { minWidth: 46, height: 46, paddingHorizontal: 6, borderRadius: RADIUS.md, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', opacity: 0.9 },
  emblemText: { fontFamily: FONT.hanzi, fontSize: 17, lineHeight: 24, fontWeight: '700' },
  timeline: { marginTop: 14, marginBottom: 18 },
  chevronOpen: { transform: [{ rotate: '90deg' }] },
  unitCountRow: { flexDirection: 'row', alignItems: 'center', gap: SPACE.sm },
  step: { flexDirection: 'row', height: STEP },
  rail: { width: 40, alignItems: 'center' },
  railLine: { position: 'absolute', top: STEP_CARD / 2, bottom: -STEP_CARD / 2, width: 2, backgroundColor: UI.line },
  railClip: { backgroundColor: 'transparent', overflow: 'hidden' },
  railFill: { position: 'absolute', top: 0, left: 0, right: 0, height: STEP, backgroundColor: UI.primary },
  // The running dot starts on the stop just left: its centre on the rail, level with the stop's centre.
  rider: {
    position: 'absolute',
    top: STEP_CARD / 2 - 5,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: UI.primary,
    borderWidth: 2,
    borderColor: UI.surface,
  },
  stopCover: { position: 'absolute', top: -2, left: -2, right: -2, bottom: -2, borderRadius: RADIUS.lg, alignItems: 'center', justifyContent: 'center' },
  stopCoverRing: { borderWidth: 2, borderColor: UI.primary, backgroundColor: UI.surface },
  gone: { opacity: 0 },
  stepGlow: { position: 'absolute', top: -1.5, left: -1.5, right: -1.5, bottom: -1.5, borderRadius: RADIUS.lg },
  stop: {
    marginTop: STEP_CARD / 2 - 14,
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: UI.stroke,
    backgroundColor: UI.locked,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stopText: { fontSize: 13, fontWeight: '700', color: UI.muted },
  stepCard: {
    flex: 1,
    height: STEP_CARD,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACE.md,
    marginLeft: SPACE.sm,
    paddingHorizontal: 14,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    borderColor: UI.line,
    backgroundColor: UI.surface,
  },
  stepCardOn: { borderColor: UI.primary, borderWidth: 2, backgroundColor: UI.primarySoft },
  stepCardLocked: { backgroundColor: 'transparent' },
  stepText: { flex: 1, gap: SPACE.xxs },
  stepTitle: { fontSize: 15, fontWeight: '600' },
  stepDetail: { fontSize: 13, color: UI.muted },
  stepStart: { backgroundColor: UI.primary, borderRadius: RADIUS.md, paddingHorizontal: 14, paddingVertical: SPACE.sm },
  stepStartText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  trail: { position: 'absolute', top: 0, left: '50%', marginLeft: -TRAIL_WIDTH / 2 },
  node: { alignItems: 'center', width: 150, height: ROW, justifyContent: 'flex-start' },
  ring: { width: 92, height: 92, borderRadius: 46, alignItems: 'center', justifyContent: 'center', marginTop: SPACE.xxl },
  ringOn: { borderWidth: 6, borderColor: UI.primarySoft },
  circle: { width: 72, height: 64, alignItems: 'center', justifyContent: 'center' },
  nodeLabel: {
    marginTop: SPACE.xxs,
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'center',
    backgroundColor: UI.bg,
    paddingHorizontal: 6,
    borderRadius: RADIUS.sm,
  },
  startTip: {
    position: 'absolute',
    top: -2,
    zIndex: 2,
    backgroundColor: UI.surface,
    borderWidth: 2,
    borderColor: UI.line,
    borderRadius: RADIUS.md,
    paddingHorizontal: 14,
    paddingVertical: 5,
    alignItems: 'center',
  },
  startText: { color: UI.primaryInk, fontWeight: '900', fontSize: 14, letterSpacing: 0.6, textTransform: 'uppercase' },
  startArrow: {
    position: 'absolute',
    bottom: -7,
    width: 12,
    height: 12,
    backgroundColor: UI.surface,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderColor: UI.line,
    transform: [{ rotate: '45deg' }],
  },
  mascot: { position: 'absolute', alignItems: 'center' },
  cheer: { marginBottom: -4 },
  cheerText: { fontFamily: FONT.hanzi, fontWeight: '800', fontSize: 15, color: UI.primaryInk },
  decor: { position: 'absolute' },
  nextUnit: {
    marginTop: SPACE.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACE.lg,
    padding: 18,
    borderRadius: RADIUS.xxl,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: UI.lockedEdge,
  },
  nextHanzi: { fontFamily: FONT.hanzi, fontSize: 30, fontWeight: '900', color: UI.lockedEdge },
  nextLabel: { fontSize: 13, fontWeight: '900', color: UI.muted, letterSpacing: 0.6, textTransform: 'uppercase' },
  nextTitle: { fontSize: 17, fontWeight: '900', color: UI.muted },
  note: { marginTop: 28, textAlign: 'center', color: UI.muted, fontSize: 13 },
});
