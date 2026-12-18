import { useRef, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import { tabScrollRef } from '../components/tabScroll';
import Animated, { FadeInDown, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { FlipAnchor, FlipDirection, FlipText } from '../components/FlipText';
import { COLLAPSE, fadeIn } from '../components/motion';
import Svg, { Path } from 'react-native-svg';
import { AnswerCard } from '../components/AnswerCard';
import { ChipRow } from '../components/ChipRow';
import { Text } from '../components/Text';
import { Button, ButtonTone, Chip } from '../components/ui';
import { grammarPointsOf, isUmbrella, type Tag } from '../content/grammarTags';
import { grammarTitle } from '../grammar/book';
import { answerOf, findItem, Skill, skillOf } from '../content/lookup';
import type { Locale } from '../content/types';
import { t } from '../i18n';
import type { MistakeEntry, Progress } from '../state/progress';
import { errorRate, WEAK_ROUND, weakSpots, type TagRecord } from '../state/weakSpots';
import { COLORS, UI, RADIUS, SPACE } from '../theme';
import { tagCategory, tagName, wt } from './mistakes/strings';

/** REVIEW_SIZE caps how many mistakes one review session practises. */
export const REVIEW_SIZE = 10;

/** BookFilter narrows the mistake book to one kind of question. */
const BookFilter = {
  All: 'all',
  Grammar: 'grammar',
  Words: 'words',
  Listening: 'listening',
  Tones: 'tones',
  Sentences: 'sentences',
  Reading: 'reading',
  Writing: 'writing',
  Speaking: 'speaking',
} as const;
type BookFilter = (typeof BookFilter)[keyof typeof BookFilter];

/** FILTER_SKILLS lists the question types each type filter keeps. */
const FILTER_SKILLS: Partial<Record<BookFilter, readonly Skill[]>> = {
  words: [Skill.Meaning, Skill.Words],
  listening: [Skill.Listening],
  tones: [Skill.Tones],
  sentences: [Skill.Sentences, Skill.Dialogue],
  reading: [Skill.Reading],
  writing: [Skill.Writing],
  speaking: [Skill.Speaking],
};

/** Row is one question in the book; a cleared row was answered right in the session just finished and folds away. */
type Row = { key: string; entry: MistakeEntry; found: NonNullable<ReturnType<typeof findItem>>; cleared: boolean };

/** CLEAR_DELAY is how long a cleared row stays in view before it folds away, so the learner sees which one went. */
const CLEAR_DELAY = 700;

const keeps = (filter: BookFilter, row: Row): boolean => {
  if (filter === BookFilter.All) return true;
  if (filter === BookFilter.Grammar) return grammarPointsOf(row.key).length > 0;
  const skill = skillOf(row.found.item.exercise);
  return skill !== null && (FILTER_SKILLS[filter] ?? []).includes(skill);
};

const filterName = (filter: BookFilter, locale: Locale): string => {
  switch (filter) {
    case BookFilter.All:
      return wt(locale, 'all');
    case BookFilter.Grammar:
      return wt(locale, 'grammar');
    case BookFilter.Words:
      return wt(locale, 'words');
    default:
      return t(locale, FILTER_SKILLS[filter]?.[0] ?? Skill.Meaning);
  }
};

type Props = {
  progress: Pick<Progress, 'mistakes' | 'tallies'>;
  locale: Locale;
  today: string;
  /** cleared holds the mistakes the session just finished cleared; their rows show once more and fold away. */
  cleared?: Readonly<Record<string, MistakeEntry>>;
  /** onPractiseWeak starts a weak-spot round over the given tags. */
  onPractiseWeak: (tags: readonly Tag[]) => void;
  /** onPractiseMistakes reviews the given mistake-book questions. */
  onPractiseMistakes: (keys: readonly string[]) => void;
};

/**
 * MistakesScreen is the Mistakes page under Review: weak spots worked out from the last 30 days of
 * answers on top, each with its own practice and one mixed round, and below it the mistake book,
 * filterable by kind of question, with the right answer and the grammar point of each missed question.
 */
export function MistakesScreen(props: Props) {
  const { locale } = props;
  const spots = weakSpots(props.progress, props.today);
  const book = { ...props.cleared, ...props.progress.mistakes };
  const rows = Object.entries(book)
    .flatMap(([key, entry]) => {
      const found = findItem(key);
      return found && answerOf(found.item.exercise) ? [{ key, entry, found, cleared: !(key in props.progress.mistakes) }] : [];
    })
    .sort((a, b) => b.entry.count - a.entry.count || b.entry.lastDay.localeCompare(a.entry.lastDay));

  return (
    <ScrollView ref={tabScrollRef} style={styles.screen} contentContainerStyle={styles.content}>
      <WeakSpots spots={spots} locale={locale} onPractise={props.onPractiseWeak} />
      <MistakeBook rows={rows} locale={locale} onPractise={props.onPractiseMistakes} />
    </ScrollView>
  );
}

/** WeakSpots lists up to three weak spots, each opening its own round, above one button that mixes them. */
function WeakSpots(props: { spots: readonly TagRecord[]; locale: Locale; onPractise: (tags: readonly Tag[]) => void }) {
  const { spots, locale } = props;
  return (
    <View style={styles.section}>
      <View>
        <Text style={styles.title} accessibilityRole="header">
          {wt(locale, 'weakSpots')}
        </Text>
        <Text style={styles.subtitle}>{wt(locale, 'weakSpotsHint')}</Text>
      </View>
      <View style={styles.card}>
        {spots.length === 0 ? (
          <View style={styles.none}>
            <Text style={styles.noneTitle}>{wt(locale, 'noWeakSpots')}</Text>
            <Text style={styles.noneHint}>{wt(locale, 'noWeakSpotsHint')}</Text>
          </View>
        ) : (
          <>
            {spots.map((spot, i) => (
              <SpotRow key={spot.tag} spot={spot} locale={locale} first={i === 0} onPress={() => props.onPractise([spot.tag])} />
            ))}
            <View style={styles.cardFooter}>
              <Button label={wt(locale, 'practiseWeak', { n: WEAK_ROUND })} onPress={() => props.onPractise(spots.map((s) => s.tag))} />
            </View>
          </>
        )}
      </View>
    </View>
  );
}

/** SpotRow is one weak spot: what it is, how often it went wrong, and a tap to practise only that. */
function SpotRow(props: { spot: TagRecord; locale: Locale; first: boolean; onPress: () => void }) {
  const { spot, locale } = props;
  const total = spot.right + spot.wrong;
  const rate = errorRate(spot);
  const name = tagName(spot.tag, locale);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={wt(locale, 'practiseOne', { name })}
      onPress={props.onPress}
      style={({ pressed }) => [styles.spot, !props.first && styles.spotDivided, pressed && styles.pressed]}
    >
      <View style={styles.flex}>
        <Text style={styles.category}>{tagCategory(spot.tag, locale)}</Text>
        <Text style={styles.spotName} numberOfLines={2}>
          {name}
        </Text>
        <View style={styles.spotStats}>
          {total > 0 && (
            <View style={styles.bar}>
              <View style={[styles.barFill, { width: `${Math.round(rate * 100)}%`, backgroundColor: rate >= 0.5 ? COLORS.bad : COLORS.flame }]} />
            </View>
          )}
          <Text style={styles.spotCount}>
            {total > 0 ? wt(locale, 'wrongOf', { wrong: spot.wrong, total }) : wt(locale, 'inBook', { n: spot.inBook })}
          </Text>
        </View>
      </View>
      <Chevron />
    </Pressable>
  );
}

function Chevron() {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24">
      <Path d="M9 5l7 7-7 7" stroke={COLORS.lockedEdge} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

/** MistakeBook lists missed questions, most-missed first, narrowed by a filter, with a button to practise what is shown. */
function MistakeBook(props: { rows: readonly Row[]; locale: Locale; onPractise: (keys: readonly string[]) => void }) {
  const { rows, locale } = props;
  const [filter, setFilter] = useState<BookFilter>(BookFilter.All);
  const filters = Object.values(BookFilter).filter((f) => f === BookFilter.All || rows.some((r) => keeps(f, r)));
  const shown = rows.filter((r) => keeps(filter, r));
  // Cleared rows are only on their way out: they count toward the number it turns over from, never toward what is left.
  const kept = rows.filter((r) => !r.cleared);
  const keptShown = shown.filter((r) => !r.cleared);
  return (
    <View style={styles.section}>
      <View style={styles.bookHead}>
        <Text style={styles.bookTitle} accessibilityRole="header">
          {wt(locale, 'mistakeBook')}
        </Text>
        <FlipText
          from={String(rows.length)}
          to={String(kept.length)}
          direction={FlipDirection.Down}
          anchor={FlipAnchor.Right}
          delay={CLEAR_DELAY}
          style={styles.bookCount}
        />
      </View>
      {rows.length === 0 ? (
        <Text style={styles.noneHint}>{wt(locale, 'emptyBook')}</Text>
      ) : (
        <>
          {filters.length > 2 && <ChipRow values={filters} selected={filter} name={(f) => filterName(f, locale)} onSelect={setFilter} />}
          {shown.length === 0 && <Text style={styles.noneHint}>{wt(locale, 'emptyFilter')}</Text>}
          {shown.map((row, i) =>
            row.cleared ? (
              <ClearedRow key={row.key}>
                <MistakeRow row={row} locale={locale} />
              </ClearedRow>
            ) : (
              <Animated.View key={row.key} entering={FadeInDown.delay(Math.min(i, 8) * 40)}>
                <MistakeRow row={row} locale={locale} />
              </Animated.View>
            ),
          )}
          {kept.length === 0 && (
            <Animated.View entering={fadeIn(CLEAR_DELAY + COLLAPSE.duration)}>
              <Text style={styles.noneHint}>{wt(locale, 'emptyBook')}</Text>
            </Animated.View>
          )}
          {keptShown.length > 0 && (
            <Button
              label={wt(locale, 'practiseThese', { n: Math.min(keptShown.length, REVIEW_SIZE) })}
              tone={ButtonTone.Quiet}
              onPress={() => props.onPractise(keptShown.slice(0, REVIEW_SIZE).map((r) => r.key))}
            />
          )}
        </>
      )}
    </View>
  );
}

/** MistakeRow is one missed question: its type and lesson, how often it was missed, the right answer and its grammar point. */
function MistakeRow(props: { row: Row; locale: Locale }) {
  const { row, locale } = props;
  const answer = answerOf(row.found.item.exercise);
  const skill = skillOf(row.found.item.exercise);
  const points = grammarPointsOf(row.key);
  const point = points.find((p) => !isUmbrella(p)) ?? points[0];
  if (!answer) return null;
  return (
    <View style={styles.row}>
      <View style={styles.rowHead}>
        {skill && <Chip label={t(locale, skill)} bg={UI.skySoft} ink={COLORS.skyEdge} />}
        <Text style={styles.lesson} numberOfLines={1}>
          {row.found.lesson.title[locale]}
        </Text>
        <View style={styles.flex} />
        <Text style={styles.times}>
          ×{row.entry.count} {t(locale, 'missedTimes')}
        </Text>
      </View>
      <AnswerCard answer={answer} locale={locale} compact />
      {point !== undefined && (
        <Text style={styles.grammarLine} numberOfLines={1}>
          {wt(locale, 'grammar')} · {grammarTitle(point, locale)}
        </Text>
      )}
    </View>
  );
}

/**
 * ClearedRow shows a mistake the learner just got right one last time, then fades it out and folds its
 * space away (closing the gap to the next row too), so the book visibly gets one shorter.
 */
function ClearedRow(props: { children: ReactNode }) {
  const height = useSharedValue(-1);
  const gone = useSharedValue(0);
  const started = useRef(false);
  const onLayout = (e: LayoutChangeEvent) => {
    if (started.current) return;
    started.current = true;
    height.value = e.nativeEvent.layout.height;
    gone.value = withDelay(CLEAR_DELAY, withTiming(1, COLLAPSE));
  };
  // Until it is measured the row takes its natural height; then it shrinks to nothing along with the gap above it.
  const fold = useAnimatedStyle(() => ({
    opacity: 1 - gone.value,
    height: height.value < 0 ? undefined : height.value * (1 - gone.value),
    marginTop: -ROW_GAP * gone.value,
  }));
  return (
    <Animated.View style={[styles.cleared, fold]}>
      <View onLayout={onLayout}>{props.children}</View>
    </Animated.View>
  );
}

/** ROW_GAP is the space between the book's rows (the section's gap). */
const ROW_GAP = 10;

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  content: { padding: SPACE.lg, paddingTop: 14, gap: 22, paddingBottom: SPACE.xxxl },
  section: { gap: ROW_GAP },
  cleared: { overflow: 'hidden' },
  title: { fontSize: 22, fontWeight: '900' },
  subtitle: { fontSize: 13, fontWeight: '600', color: UI.muted, marginTop: SPACE.xxs },
  card: { backgroundColor: UI.surface, borderRadius: RADIUS.lg, borderWidth: 1.5, borderColor: UI.line, overflow: 'hidden' },
  cardFooter: { padding: 14, paddingTop: 10 },
  none: { padding: SPACE.lg, gap: SPACE.xs },
  noneTitle: { fontSize: 15, fontWeight: '800' },
  noneHint: { fontSize: 14, lineHeight: 20, fontWeight: '600', color: UI.muted },
  spot: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: SPACE.lg, paddingVertical: SPACE.md },
  spotDivided: { borderTopWidth: 1, borderTopColor: UI.line },
  pressed: { backgroundColor: UI.locked },
  flex: { flex: 1 },
  category: { fontSize: 13, fontWeight: '700', color: UI.muted },
  spotName: { fontSize: 15, fontWeight: '800', marginTop: 1 },
  spotStats: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: SPACE.sm },
  bar: { flex: 1, height: 5, borderRadius: 3, backgroundColor: UI.locked, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 3 },
  spotCount: { fontSize: 13, fontWeight: '700', color: UI.muted, marginLeft: 'auto' },
  bookHead: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  bookTitle: { fontSize: 17, fontWeight: '900' },
  bookCount: { fontSize: 15, fontWeight: '800', color: UI.muted },
  row: { gap: 6 },
  rowHead: { flexDirection: 'row', alignItems: 'center', gap: SPACE.sm },
  lesson: { fontSize: 13, fontWeight: '700', color: UI.muted, flexShrink: 1 },
  times: { fontSize: 13, fontWeight: '900', color: COLORS.bad, flexShrink: 0 },
  grammarLine: { fontSize: 13, fontWeight: '700', color: UI.primaryInk, paddingHorizontal: SPACE.xs },
});
