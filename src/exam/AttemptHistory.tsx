import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Text } from '../components/Text';
import { Sheet } from '../components/Sheet';
import { Locale } from '../content/types';
import type { ExamAttempt } from '../state/progress';
import { COLORS, FONT, UI, SPACE, RADIUS } from '../theme';
import { et } from './strings';

/** AttemptPart names one part of a paper's score, as attempts store it, and its full marks. */
export type AttemptPart = { name: string; max: number };

/** AttemptColors are the bar colours of a paper's history: the filled share and the track behind it. */
export type AttemptColors = { fill: string; track: string };

/**
 * AttemptsLine closes a taken paper's card below a dashed rule with one row: the latest
 * score and the best. Tapping it opens every attempt with its part scores, so the card itself
 * stays light however often the paper was taken. Every mock paper card uses it (design-system.md).
 */
export function AttemptsLine(props: {
  title: string;
  attempts: readonly ExamAttempt[];
  parts: readonly AttemptPart[];
  colors: AttemptColors;
  /** average is every learner's mean total, once enough have handed in; it shows only here, after the learner's own try. */
  average?: number;
  locale: Locale;
}) {
  const [open, setOpen] = useState(false);
  const { attempts, locale } = props;
  const last = attempts[attempts.length - 1];
  const best = attempts.reduce((b, a) => (a.total > b.total ? a : b), last);
  return (
    <>
      <Pressable accessibilityRole="button" onPress={() => setOpen(true)} style={({ pressed }) => [styles.record, pressed && { opacity: 0.7 }]}>
        <View style={styles.flex}>
          <Text style={styles.lastText}>
            {et(locale, 'lastScore', { score: last.total, max: last.max })} <Text style={styles.meta}>· {shortDate(last.at, locale)}</Text>
          </Text>
          {attempts.length > 1 && (
            <View style={styles.best}>
              <Trophy />
              <Text style={styles.bestText}>{et(locale, 'bestOf', { score: best.total, n: attempts.length })}</Text>
            </View>
          )}
          {props.average !== undefined && (
            <View style={styles.compare}>
              <CompareBar label={et(locale, 'you')} score={last.total} max={last.max} fill={props.colors.fill} track={props.colors.track} />
              <CompareBar label={et(locale, 'everyone')} score={props.average} max={last.max} fill={UI.muted} track={UI.line} />
            </View>
          )}
        </View>
        <Text style={styles.historyLink}>{et(locale, attempts.length > 1 ? 'history' : 'details')} ›</Text>
      </Pressable>
      {open && <HistorySheet {...props} best={best} onClose={() => setOpen(false)} />}
    </>
  );
}

/** CompareBar is one row of the record's comparison: who, a bar of the score out of full marks, and the score. */
function CompareBar(props: { label: string; score: number; max: number; fill: string; track: string }) {
  return (
    <View style={styles.compareRow}>
      <Text numberOfLines={1} style={styles.compareLabel}>
        {props.label}
      </Text>
      <View style={[styles.compareTrack, { backgroundColor: props.track }]}>
        <View style={[styles.compareFill, { width: `${(props.score / props.max) * 100}%`, backgroundColor: props.fill }]} />
      </View>
      <Text style={styles.compareScore}>{props.score}</Text>
    </View>
  );
}

/** HistorySheet lists every attempt at a paper in the app's bottom sheet, newest first, with each part's score as a bar. */
function HistorySheet(props: {
  title: string;
  attempts: readonly ExamAttempt[];
  parts: readonly AttemptPart[];
  colors: AttemptColors;
  best: ExamAttempt;
  locale: Locale;
  onClose: () => void;
}) {
  const { locale, colors } = props;
  return (
    <Sheet locale={locale} onClose={props.onClose} title={props.title}>
      <View style={styles.sheetList}>
        {[...props.attempts].reverse().map((a) => (
          <View key={a.at} style={styles.attempt}>
            <View style={styles.attemptHead}>
              <Text style={styles.attemptTotal}>
                {a.total}/{a.max}
              </Text>
              {a === props.best && props.attempts.length > 1 && <Trophy />}
              <Text style={[styles.meta, styles.flex, styles.dateRight]}>{shortDate(a.at, locale)}</Text>
            </View>
            <View style={styles.parts}>
              {props.parts.map((p, i) => {
                const score = a.points[i] ?? 0;
                return (
                  <View key={p.name} style={styles.part}>
                    <View style={styles.scoreLine}>
                      <Text style={styles.partName}>{p.name}</Text>
                      <Text style={styles.scoreText}>{score}</Text>
                    </View>
                    <View style={[styles.track, { backgroundColor: colors.track }]}>
                      <View style={[styles.fill, { width: `${Math.round((score / p.max) * 100)}%`, backgroundColor: colors.fill }]} />
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        ))}
      </View>
    </Sheet>
  );
}

/** shortDate formats an attempt time as day and month in the learner's language. */
const shortDate = (iso: string, locale: Locale): string =>
  new Date(iso).toLocaleDateString(locale === Locale.Id ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'short' });

/** Trophy marks the best attempt. */
export function Trophy() {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24">
      <Path d="M7 4h10v4a5 5 0 0 1-10 0z M5 5H3v2a3 3 0 0 0 4 3 M19 5h2v2a3 3 0 0 1-4 3 M10 14h4v3h-4z M8 20h8v-3H8z" fill={COLORS.goldEdge} />
    </Svg>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  meta: { fontSize: 13, color: UI.muted, fontWeight: '500' },
  record: { flexDirection: 'row', alignItems: 'flex-start', borderTopWidth: 1.5, borderStyle: 'dashed', borderColor: UI.line, paddingTop: 10, gap: 10 },
  lastText: { fontSize: 14, fontWeight: '700', color: UI.ink },
  compare: { gap: 5, marginTop: SPACE.sm },
  compareRow: { flexDirection: 'row', alignItems: 'center', gap: SPACE.sm },
  compareLabel: { width: 76, fontSize: 13, fontWeight: '600', color: UI.muted },
  compareTrack: { flex: 1, height: 6, borderRadius: 3, overflow: 'hidden' },
  compareFill: { height: '100%', borderRadius: 3 },
  compareScore: { width: 30, textAlign: 'right', fontSize: 13, fontWeight: '700', color: UI.ink, fontVariant: ['tabular-nums'] },
  best: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  bestText: { fontSize: 14, fontWeight: '700', color: UI.goldInk },
  historyLink: { fontSize: 13, fontWeight: '700', color: UI.muted },
  sheetList: { gap: SPACE.md },
  attempt: { backgroundColor: UI.surface, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: UI.line, paddingHorizontal: SPACE.lg, paddingVertical: 14, gap: 10 },
  attemptHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dateRight: { textAlign: 'right' },
  attemptTotal: { fontSize: 17, fontWeight: '700', color: UI.ink },
  parts: { flexDirection: 'row', gap: 18 },
  part: { flex: 1, gap: 3, minWidth: 0 },
  partName: { fontSize: 13, fontWeight: '700', color: UI.ink, fontFamily: FONT.hanzi },
  scoreLine: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  scoreText: { fontSize: 13, fontWeight: '700', color: UI.ink },
  track: { height: 6, borderRadius: 3, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 3 },
});
