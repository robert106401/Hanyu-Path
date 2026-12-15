import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { useUiPalette } from '../appearance/store';
import { FilterChip, SearchBox, ShelfTab } from '../components/ShelfControls';
import { Text } from '../components/Text';
import { unitNumber } from '../content/course';
import type { HskLevel, Locale } from '../content/types';
import { COLORS, FONT, UI } from '../theme';
import { GRAMMAR_BOOK, matchesQuery, pointStatus, PointStatus, type GrammarPoint, type LearnerRecord } from './book';
import { CATEGORY_NAMES, gt, localPattern, type GrammarStringKey } from './strings';
import { GrammarCategory } from './syllabus';

/** BOOK_LEVELS are the levels the grammar book covers, one shelf each. */
const BOOK_LEVELS: readonly HskLevel[] = [1, 2, 3, 4, 5, 6];

/** GrammarFilter narrows a level's list: everything, what the learner has reached, or what they keep missing. */
export const GrammarFilter = { All: 'all', Learned: 'learned', NeedsWork: 'needsWork' } as const;
export type GrammarFilter = (typeof GrammarFilter)[keyof typeof GrammarFilter];

const FILTER_LABELS: readonly { filter: GrammarFilter; label: GrammarStringKey }[] = [
  { filter: GrammarFilter.All, label: 'all' },
  { filter: GrammarFilter.Learned, label: 'learned' },
  { filter: GrammarFilter.NeedsWork, label: 'needsWork' },
];

/** passes tells whether a point with this status shows under a filter; needing work still counts as learned. */
const passes = (filter: GrammarFilter, status: PointStatus): boolean =>
  filter === GrammarFilter.All || (filter === GrammarFilter.NeedsWork ? status === PointStatus.NeedsWork : status !== PointStatus.Locked);

/** Row is a point with its status for this learner. */
type Row = { point: GrammarPoint; status: PointStatus };

/** Section is one group of rows under a heading: a syllabus category, and its level while searching. */
type Section = { key: string; level: HskLevel; category: GrammarCategory; rows: readonly Row[]; learned: number; total: number };

/** GrammarView is what the list shows: the level shelf, the filter and the search text. */
type GrammarView = { level: HskLevel; filter: GrammarFilter; query: string };

/** sectionsOf groups rows by level and category, in syllabus order, counting what is learned in each whole group. */
function sectionsOf(all: readonly Row[], shown: readonly Row[]): Section[] {
  const keyOf = (r: Row) => `${r.point.level}-${r.point.category}`;
  const keys = [...new Set(shown.map(keyOf))];
  return keys.map((key) => {
    const group = all.filter((r) => keyOf(r) === key);
    const first = group[0].point;
    return {
      key,
      level: first.level,
      category: first.category,
      rows: shown.filter((r) => keyOf(r) === key),
      learned: group.filter((r) => r.status !== PointStatus.Locked).length,
      total: group.length,
    };
  });
}

/**
 * GrammarScreen is the grammar book on the Review page: every HSK 1–6 syllabus grammar point by level and
 * syllabus group, with whether the learner has learned it, needs work on it or meets it later, a filter, and
 * a search by hanzi, pinyin, English or Indonesian across all levels. Tapping a point opens its page.
 */
export function GrammarScreen(props: { record: LearnerRecord; locale: Locale; startLevel: HskLevel; onOpen: (id: number) => void }) {
  const { locale } = props;
  const [view, setView] = useState<GrammarView>({ level: props.startLevel, filter: GrammarFilter.All, query: '' });
  const rows: Row[] = GRAMMAR_BOOK.map((point) => ({ point, status: pointStatus(point, props.record) }));
  const searching = view.query.trim() !== '';
  const levelRows = searching ? rows.filter((r) => matchesQuery(r.point, view.query)) : rows.filter((r) => r.point.level === view.level);
  const counts: Record<GrammarFilter, number> = {
    all: levelRows.length,
    learned: levelRows.filter((r) => passes(GrammarFilter.Learned, r.status)).length,
    needsWork: levelRows.filter((r) => passes(GrammarFilter.NeedsWork, r.status)).length,
  };
  const shown = levelRows.filter((r) => passes(view.filter, r.status));
  const sections = sectionsOf(searching ? rows : levelRows, shown);

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.body} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.toolRow}>
          <SearchBox
            query={view.query}
            placeholder={gt(locale, 'search')}
            clearLabel={gt(locale, 'clear')}
            onChange={(query) => setView({ ...view, query })}
          />
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.shelves}>
          {BOOK_LEVELS.map((level) => {
            const inLevel = rows.filter((r) => r.point.level === level);
            return (
              <ShelfTab
                key={level}
                name={`HSK ${level}`}
                learned={inLevel.filter((r) => r.status !== PointStatus.Locked).length}
                total={inLevel.length}
                on={!searching && level === view.level}
                onPress={() => setView({ ...view, level, query: '' })}
              />
            );
          })}
        </ScrollView>
        <View style={styles.filters}>
          {FILTER_LABELS.map((f) => (
            <FilterChip
              key={f.filter}
              label={gt(locale, f.label)}
              count={counts[f.filter]}
              on={view.filter === f.filter}
              onPress={() => setView({ ...view, filter: f.filter })}
            />
          ))}
        </View>
        {sections.length === 0 && <Text style={styles.empty}>{gt(locale, searching ? 'noMatch' : 'nothingHere')}</Text>}
        {sections.map((s) => (
          <View key={s.key} style={styles.section}>
            <View style={styles.sectionHead}>
              <Text style={styles.sectionTitle}>
                {searching ? `HSK ${s.level} · ` : ''}
                {CATEGORY_NAMES[s.category].gloss[locale]} · <Text style={styles.sectionZh}>{CATEGORY_NAMES[s.category].zh}</Text>
              </Text>
              <Text style={styles.sectionCount}>
                {s.learned} / {s.total}
              </Text>
            </View>
            <View style={styles.list}>
              {s.rows.map((r, i) => (
                <PointRow key={r.point.id} row={r} first={i === 0} locale={locale} onPress={() => props.onOpen(r.point.id)} />
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

/** lockLabel names the unit a point not reached yet is taught in: "Unit 9", or "HSK 2 · Unit 3" from another level. */
function lockLabel(point: GrammarPoint, locale: Locale): string {
  const home = point.home;
  if (!home) return `HSK ${point.level}`;
  const n = unitNumber(home.unit);
  const unit = n ? gt(locale, 'unitTag', { n }) : home.unit.title[locale];
  return home.unit.level === point.level ? unit : `HSK ${home.unit.level} · ${unit}`;
}

/** PointRow is one point in the list: number, title, its pattern on one line and the learner's status. */
function PointRow(props: { row: Row; first: boolean; locale: Locale; onPress: () => void }) {
  const { point, status } = props.row;
  const locked = status === PointStatus.Locked;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={point.title[props.locale]}
      onPress={props.onPress}
      style={({ pressed }) => [styles.row, !props.first && styles.rowDivider, pressed && styles.rowPressed]}
    >
      <Text style={[styles.number, locked && styles.dim]}>{point.id}</Text>
      <View style={styles.rowText}>
        <Text style={[styles.rowTitle, locked && styles.dim]} numberOfLines={2}>
          {point.title[props.locale]}
        </Text>
        <Text style={[styles.rowPattern, locked && styles.dim]} numberOfLines={1}>
          {localPattern(point.pattern, props.locale)}
        </Text>
      </View>
      <StatusMark status={status} label={locked ? lockLabel(point, props.locale) : gt(props.locale, 'needsWork')} />
    </Pressable>
  );
}

/** StatusMark is a row's right edge: a red "needs work" pill, a green tick, or a lock with the unit it opens in. */
function StatusMark(props: { status: PointStatus; label: string }) {
  const ui = useUiPalette();
  if (props.status === PointStatus.NeedsWork)
    return (
      <View style={styles.needsWork}>
        <View style={styles.dot} />
        <Text style={styles.needsWorkText}>{props.label}</Text>
      </View>
    );
  if (props.status === PointStatus.Learned)
    return (
      <Svg width={20} height={20} viewBox="0 0 24 24">
        <Rect x={2} y={2} width={20} height={20} rx={10} fill={COLORS.jadeSoft} />
        <Path d="M7.5 12.5l3 3 6-6.5" stroke={COLORS.jadeEdge} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </Svg>
    );
  return (
    <View style={styles.lock}>
      <Svg width={12} height={12} viewBox="0 0 24 24">
        <Rect x={4} y={10} width={16} height={12} rx={3} fill={ui.lineEdge} />
        <Path d="M8 10V7a4 4 0 018 0v3" stroke={ui.lineEdge} strokeWidth={2.6} fill="none" />
      </Svg>
      <Text style={styles.lockText}>{props.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  body: { flex: 1 },
  content: { padding: 16, paddingTop: 12, gap: 12, paddingBottom: 32 },
  toolRow: { flexDirection: 'row' },
  shelves: { gap: 6, paddingVertical: 2 },
  filters: { flexDirection: 'row', gap: 6 },
  empty: { textAlign: 'center', color: UI.muted, fontSize: 14, fontWeight: '700', paddingVertical: 24 },
  section: { gap: 6 },
  sectionHead: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', paddingHorizontal: 4, paddingTop: 4 },
  sectionTitle: { fontSize: 13.5, fontWeight: '800', color: UI.muted },
  sectionZh: { fontFamily: FONT.hanzi, fontSize: 13, color: UI.muted },
  sectionCount: { fontSize: 13, fontWeight: '700', color: UI.muted },
  list: { backgroundColor: UI.surface, borderWidth: 2, borderColor: UI.line, borderRadius: 16, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 11 },
  rowDivider: { borderTopWidth: 1, borderTopColor: UI.line },
  rowPressed: { backgroundColor: UI.locked },
  number: { width: 30, fontSize: 12.5, fontWeight: '700', color: UI.muted },
  rowText: { flex: 1, gap: 2 },
  rowTitle: { fontSize: 15.5, fontWeight: '800', color: UI.ink },
  rowPattern: { fontFamily: FONT.hanzi, fontSize: 13.5, color: UI.muted },
  dim: { opacity: 0.55 },
  needsWork: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: UI.badSoft, borderRadius: 999, paddingHorizontal: 9, paddingVertical: 3 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.bad },
  needsWorkText: { fontSize: 12, fontWeight: '800', color: COLORS.badEdge },
  lock: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  lockText: { fontSize: 12, fontWeight: '700', color: UI.muted },
});
