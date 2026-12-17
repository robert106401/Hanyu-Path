import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Text } from '../../components/Text';
import { COURSE, unitNumber } from '../../content/course';
import { STAGES } from '../../content/stages';
import type { Locale, Unit } from '../../content/types';
import { UI, RADIUS, SPACE } from '../../theme';
import { pt } from './copy';

/**
 * PageFrame is the frame of every placement page: content that scrolls on its own
 * when the phone is short, and the actions pinned to the bottom so they never leave the screen.
 */
export function PageFrame(props: {
  top?: ReactNode;
  /** centered sits a short page a little above the middle of the screen instead of at its top. */
  centered?: boolean;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <View style={styles.page}>
      {props.top}
      <ScrollView style={styles.flex} contentContainerStyle={[styles.body, props.centered && styles.bodyCentered]}>
        {props.children}
      </ScrollView>
      <View style={styles.footer}>{props.footer}</View>
    </View>
  );
}

/** PageHead is a page's small kicker, big title and one-line hint. */
export function PageHead(props: { kicker?: string; title: string; hint?: string }) {
  return (
    <View style={styles.head}>
      {props.kicker && <Text style={styles.kicker}>{props.kicker}</Text>}
      <Text style={styles.title} accessibilityRole="header">
        {props.title}
      </Text>
      {props.hint && <Text style={styles.hint}>{props.hint}</Text>}
    </View>
  );
}

/** RowTone is how a level row on a result page reads: behind the learner, where they start, or ahead. */
export const RowTone = { Passed: 'passed', Start: 'start', Ahead: 'ahead' } as const;
export type RowTone = (typeof RowTone)[keyof typeof RowTone];

/** LevelRow is one line of the placement ladder: a marker, the level and what it means for the learner. */
export function LevelRow(props: { tone: RowTone; marker: string; title: string; detail: string; tag?: string }) {
  const start = props.tone === RowTone.Start;
  const passed = props.tone === RowTone.Passed;
  return (
    <View style={[styles.row, start && styles.rowStart, props.tone === RowTone.Ahead && styles.rowAhead]}>
      <View style={[styles.marker, passed && styles.markerPassed, start && styles.markerStart]}>
        {passed ? <Tick color={UI.primaryEdge} /> : <Text style={[styles.markerText, start && { color: '#fff' }]}>{props.marker}</Text>}
      </View>
      <View style={styles.flex}>
        <Text style={styles.rowTitle}>{props.title}</Text>
        <Text style={[styles.rowDetail, start && { color: UI.primaryInk }]}>{props.detail}</Text>
      </View>
      {props.tag && (
        <View style={styles.tag}>
          <Text style={styles.tagText}>{props.tag}</Text>
        </View>
      )}
    </View>
  );
}

/** Note is a soft gold box for the one thing on a page the learner should read twice. */
export function Note(props: { children: string }) {
  return (
    <View style={styles.note}>
      <Text style={styles.noteText}>{props.children}</Text>
    </View>
  );
}

/** TextLink is a quiet secondary action under the main button. */
export function TextLink(props: { label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={props.onPress} style={({ pressed }) => [styles.link, pressed && { opacity: 0.6 }]}>
      <Text style={styles.linkText}>{props.label}</Text>
    </Pressable>
  );
}

/** Tick is the check mark used for passed levels. */
export function Tick(props: { color: string; size?: number }) {
  const size = props.size ?? 14;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M5 12.5l4.5 4.5L19 7.5" stroke={props.color} strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

/** stageName names a stage for the learner: "HSK 3" for a level's first stage, "HSK 3 · Stage 2" after that, or the course's end. */
export function stageName(locale: Locale, stage: number): string {
  const s = STAGES[stage];
  if (!s) return pt(locale, 'theEnd');
  return s.number === 1 ? `HSK ${s.level}` : `HSK ${s.level} · ${pt(locale, 'stage', { n: s.number })}`;
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  page: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center', backgroundColor: UI.bg },
  body: { flexGrow: 1, paddingHorizontal: SPACE.xl, paddingTop: SPACE.xl, paddingBottom: SPACE.lg, gap: 10 },
  bodyCentered: { justifyContent: 'center', paddingTop: SPACE.md, paddingBottom: 44 },
  footer: { paddingHorizontal: SPACE.xl, paddingTop: SPACE.md, paddingBottom: SPACE.lg, gap: SPACE.xs, borderTopWidth: 1, borderTopColor: UI.line },
  head: { gap: 6, marginBottom: SPACE.sm },
  kicker: { fontSize: 13, fontWeight: '700', color: UI.muted },
  title: { fontSize: 25, fontWeight: '800', color: UI.ink, lineHeight: 31 },
  hint: { fontSize: 15, color: UI.muted, lineHeight: 21 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACE.md,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: UI.line,
    backgroundColor: UI.surface,
  },
  rowStart: { borderWidth: 2, borderColor: UI.primary, backgroundColor: UI.primarySoft },
  rowAhead: { opacity: 0.6 },
  marker: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: UI.stroke,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerPassed: { borderColor: UI.primary },
  markerStart: { borderColor: UI.primary, backgroundColor: UI.primary },
  markerText: { fontSize: 13, fontWeight: '800', color: UI.muted },
  rowTitle: { fontSize: 15, fontWeight: '700', color: UI.ink },
  rowDetail: { fontSize: 13, color: UI.muted, marginTop: SPACE.xxs },
  tag: { borderRadius: RADIUS.pill, paddingHorizontal: 9, paddingVertical: 3, backgroundColor: UI.primarySoft },
  tagText: { fontSize: 13, fontWeight: '700', color: UI.primaryInk },
  note: { borderRadius: RADIUS.lg, padding: 14, backgroundColor: UI.goldSoft, marginTop: 6 },
  noteText: { fontSize: 14, lineHeight: 21, color: UI.goldInk },
  link: { alignItems: 'center', paddingVertical: 10 },
  linkText: { fontSize: 15, fontWeight: '700', color: UI.primaryInk },
});

/** unitRange names a run of units, e.g. "HSK 2 · Units 5–13". */
export function unitRange(locale: Locale, units: readonly Unit[]): string {
  const first = units[0];
  const last = units[units.length - 1];
  if (!first || !last) return '';
  const n = (u: Unit) => unitNumber(u) ?? COURSE.indexOf(u) + 1;
  if (first.level !== last.level) return `HSK ${first.level}–${last.level}`;
  return first === last ? `HSK ${first.level} · ${pt(locale, 'unitN', { n: n(first) })}` : `HSK ${first.level} · ${pt(locale, 'unitN', { n: `${n(first)}–${n(last)}` })}`;
}


/** levelSpan names the HSK levels a run of units covers: "HSK 2" or "HSK 1–2". */
export function levelSpan(units: readonly Unit[]): string {
  const first = units[0]?.level;
  const last = units[units.length - 1]?.level;
  return first === last ? `HSK ${first}` : `HSK ${first}–${last}`;
}
