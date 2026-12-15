import { ScrollView, StyleSheet, View } from 'react-native';
import { NavButton, NavKind } from '../components/NavButton';
import { Text } from '../components/Text';
import { Button, SentenceView, useCardShape } from '../components/ui';
import { unitNumber } from '../content/course';
import { sentenceText } from '../content/sentence';
import type { HskLevel, Locale, Unit } from '../content/types';
import { COLORS, FONT, UI } from '../theme';
import { missedCount, pointStatus, PointStatus, PRACTICE_SIZE, type GrammarPoint, type LearnerRecord } from './book';
import { CATEGORY_NAMES, gt, localPattern } from './strings';

/** CLAUSE_BREAK splits a pattern into its clauses at a comma, so "A，也 + B" shows A and 也 as separate blocks. */
const CLAUSE_BREAK = /\s*，\s*/;

/** HAS_HANZI tells a pattern block that carries Chinese (highlighted) from a slot name. */
const HAS_HANZI = /[㐀-鿿]/;

/** homeLabel names where a point is taught: "HSK 3 · Unit 6 · Moving house". */
const homeLabel = (point: GrammarPoint, locale: Locale): string | null => {
  const home = point.home;
  if (!home) return null;
  const n = unitNumber(home.unit);
  return [`HSK ${home.unit.level}`, n ? gt(locale, 'unitTag', { n }) : null, home.unit.title[locale]].filter(Boolean).join(' · ');
};

/**
 * taughtLabel names every unit that teaches a point, by level: "HSK 1 · Units 1, 8, 11", or
 * "HSK 4 · Unit 33 / HSK 6 · Unit 34". A point taught in one unit gets homeLabel, with the unit's name.
 */
const taughtLabel = (point: GrammarPoint, locale: Locale): string | null => {
  if (point.units.length < 2) return homeLabel(point, locale);
  const byLevel = new Map<HskLevel, Unit[]>();
  for (const u of point.units) byLevel.set(u.level, [...(byLevel.get(u.level) ?? []), u]);
  return [...byLevel]
    .map(([level, units]) => {
      const names = units.map((u) => unitNumber(u) ?? u.title[locale]).join(', ');
      return `HSK ${level} · ${gt(locale, units.length > 1 ? 'unitsTag' : 'unitTag', { n: names })}`;
    })
    .join(' / ');
};

/**
 * GrammarDetail is one grammar book page on the Review tab: a full-screen page with a back arrow, the
 * point itself and a button that practises just this point. A lesson's grammar card shows the same
 * point in a sheet instead (GrammarBookLink), since the learner only glances and goes back.
 */
export function GrammarDetail(props: {
  point: GrammarPoint;
  locale: Locale;
  record: LearnerRecord;
  onBack: () => void;
  onPractise: () => void;
}) {
  const { point, locale } = props;
  const status = pointStatus(point, props.record);
  return (
    <View style={styles.screen}>
      <View style={styles.top}>
        <NavButton kind={NavKind.Back} locale={locale} onPress={props.onBack} />
      </View>
      <ScrollView style={styles.body} contentContainerStyle={styles.content}>
        <GrammarPointBody point={point} locale={locale} record={props.record} />
      </ScrollView>
      <PractiseFooter point={point} status={status} locale={locale} home={homeLabel(point, locale)} onPractise={props.onPractise} />
    </View>
  );
}

/**
 * GrammarPointBody is the point itself: the pattern as blocks, the rule, examples with audio, the common
 * mistake, where the course teaches it and, with the learner's record, how often it was missed.
 * Without a record (opened from a lesson) the point counts as learned, since the learner is on its lesson.
 * untitled leaves out the title, for a sheet that already shows it in its title row.
 */
export function GrammarPointBody(props: { point: GrammarPoint; locale: Locale; record?: LearnerRecord; untitled?: boolean }) {
  const { point, locale } = props;
  const status = props.record ? pointStatus(point, props.record) : PointStatus.Learned;
  const missed = props.record ? missedCount(point, props.record) : 0;
  const home = taughtLabel(point, locale);
  const card = useCardShape();
  const category = CATEGORY_NAMES[point.category];
  return (
    <View style={styles.pointBody}>
      <Text style={styles.kicker}>
        HSK {point.level} · {category.gloss[locale]}
      </Text>
      {!props.untitled && (
        <Text style={styles.title} accessibilityRole="header">
          {point.title[locale]}
        </Text>
      )}
      <PatternBlocks pattern={point.pattern} locale={locale} />
      <Text style={styles.rule}>{point.rule[locale]}</Text>

      {point.examples.length > 0 && (
        <View style={[styles.examples, card]}>
          {point.examples.map((s, i) => (
            <View key={sentenceText(s)} style={[styles.example, i > 0 && styles.exampleDivider]}>
              <SentenceView sentence={s} locale={locale} size={20} />
            </View>
          ))}
        </View>
      )}

      {point.watch && (
        <View style={styles.watch}>
          <Text style={styles.watchLabel}>{gt(locale, 'watchOut')}</Text>
          <Text style={styles.wrong}>✕ {point.watch.wrong}</Text>
          <Text style={styles.right}>✓ {point.watch.right}</Text>
          <Text style={styles.why}>{point.watch.why[locale]}</Text>
        </View>
      )}

      {home && (
        <View style={styles.fact}>
          <Text style={styles.factLabel}>{gt(locale, status === PointStatus.Locked ? 'comesIn' : 'learnedIn')}</Text>
          <Text style={styles.factValue} numberOfLines={2}>
            {home}
          </Text>
        </View>
      )}
      {missed > 0 && (
        <View style={styles.fact}>
          <Text style={styles.factLabel}>{gt(locale, 'inMistakeBook')}</Text>
          <Text style={[styles.factValue, styles.factBad]}>{gt(locale, 'missedQuestions', { n: missed })}</Text>
        </View>
      )}
    </View>
  );
}

/** PractiseFooter offers practice of a learned point, or says where a point not reached yet is taught. */
function PractiseFooter(props: { point: GrammarPoint; status: PointStatus; locale: Locale; home: string | null; onPractise: () => void }) {
  const { point, locale } = props;
  const count = Math.min(point.practice.length, PRACTICE_SIZE);
  if (props.status === PointStatus.Locked)
    return (
      <View style={styles.footer}>
        <Text style={styles.footerHint}>{gt(locale, 'lockedHint', { unit: props.home ?? `HSK ${point.level}` })}</Text>
      </View>
    );
  if (count === 0)
    return (
      <View style={styles.footer}>
        <Text style={styles.footerHint}>{gt(locale, 'noQuestions')}</Text>
      </View>
    );
  return (
    <View style={styles.footer}>
      <Button label={gt(locale, 'practise', { n: count })} onPress={props.onPractise} />
    </View>
  );
}

/** PatternBlocks lays a pattern out as blocks joined by +, one row per alternative, with the Chinese blocks highlighted. */
export function PatternBlocks(props: { pattern: string; locale: Locale; compact?: boolean }) {
  return (
    <View style={styles.pattern}>
      {props.pattern.split(' · ').map((alt) => (
        <View key={alt} style={styles.patternRow}>
          {alt.split(CLAUSE_BREAK).flatMap((clause, c) =>
            clause
              .replace(/^\+\s*/, '')
              .split(' + ')
              .map((block, i) => (
                <View key={`${c}-${i}-${block}`} style={styles.patternPiece}>
                  {i > 0 && <Text style={styles.plus}>+</Text>}
                  {i === 0 && c > 0 && <Text style={styles.comma}>，</Text>}
                  <View style={[styles.block, HAS_HANZI.test(block) && styles.blockHanzi, props.compact && styles.blockCompact]}>
                    <Text style={[styles.blockText, HAS_HANZI.test(block) && styles.blockTextHanzi]}>{localPattern(block, props.locale)}</Text>
                  </View>
                </View>
              )),
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center', backgroundColor: UI.bg },
  top: { flexDirection: 'row', paddingHorizontal: 8, paddingTop: 6 },
  body: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 28 },
  pointBody: { gap: 14 },
  kicker: { fontSize: 13, fontWeight: '700', color: UI.muted },
  title: { fontSize: 24, lineHeight: 31, fontWeight: '900', color: UI.ink, marginTop: -6 },
  pattern: { gap: 8 },
  patternRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', rowGap: 8 },
  patternPiece: { flexDirection: 'row', alignItems: 'center' },
  comma: { color: UI.muted, fontSize: 17, fontWeight: '800', marginRight: 2, fontFamily: FONT.hanzi },
  plus: { color: UI.muted, fontSize: 15, fontWeight: '700', marginHorizontal: 6 },
  block: { borderWidth: 1.5, borderColor: UI.line, backgroundColor: UI.surface, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6 },
  blockCompact: { paddingHorizontal: 8, paddingVertical: 4 },
  blockHanzi: { backgroundColor: UI.goldSoft, borderColor: UI.goldSoft },
  blockText: { fontSize: 15, fontWeight: '700', color: UI.ink },
  blockTextHanzi: { fontFamily: FONT.hanzi, color: UI.goldInk, fontWeight: '800' },
  rule: { fontSize: 16, lineHeight: 24, color: UI.ink },
  examples: { backgroundColor: UI.surface, borderWidth: 2, borderColor: UI.line, borderRadius: 16, paddingHorizontal: 14, paddingVertical: 6 },
  example: { paddingVertical: 6 },
  exampleDivider: { borderTopWidth: 1, borderTopColor: UI.line },
  watch: { backgroundColor: UI.badSoft, borderRadius: 16, padding: 14, gap: 4 },
  watchLabel: { fontSize: 13, fontWeight: '900', color: COLORS.badEdge },
  wrong: { fontFamily: FONT.hanzi, fontSize: 17, color: COLORS.badEdge, textDecorationLine: 'line-through' },
  right: { fontFamily: FONT.hanzi, fontSize: 17, color: COLORS.jadeEdge, fontWeight: '700' },
  why: { fontSize: 14.5, lineHeight: 21, color: UI.ink, marginTop: 2 },
  fact: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, borderTopWidth: 1, borderTopColor: UI.line, paddingTop: 12 },
  factLabel: { flexShrink: 0, fontSize: 14.5, color: UI.muted, fontWeight: '700' },
  factValue: { flexShrink: 1, textAlign: 'right', fontSize: 14.5, color: COLORS.jadeEdge, fontWeight: '800' },
  factBad: { color: COLORS.badEdge },
  footer: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 16, borderTopWidth: 1, borderTopColor: UI.line, backgroundColor: UI.bg },
  footerHint: { textAlign: 'center', fontSize: 14, fontWeight: '700', color: UI.muted, paddingVertical: 8 },
});
