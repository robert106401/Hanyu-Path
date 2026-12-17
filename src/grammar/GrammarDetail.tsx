import { ScrollView, StyleSheet, View } from 'react-native';
import { NavButton, NavKind } from '../components/NavButton';
import { Text } from '../components/Text';
import { Button, SentenceView, useCardShape } from '../components/ui';
import { sentenceText } from '../content/sentence';
import type { Locale, Sentence } from '../content/types';
import { COLORS, FONT, UI, RADIUS, SPACE } from '../theme';
import { missedCount, pointStatus, PointStatus, PRACTICE_SIZE, showsItem, splitsVerbs, syllabusItems, type GrammarPoint, type LearnerRecord } from './book';
import { CATEGORY_NAMES, gt, localPattern } from './strings';

/** CLAUSE_BREAK splits a pattern into its clauses at a comma, so "A，也 + B" shows A and 也 as separate blocks. */
const CLAUSE_BREAK = /\s*，\s*/;

/** HAS_HANZI tells a pattern block that carries Chinese (highlighted) from a slot name. */
const HAS_HANZI = /[㐀-鿿]/;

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
      <PractiseFooter point={point} status={status} locale={locale} onPractise={props.onPractise} />
    </View>
  );
}

/**
 * GrammarPointBody is the point itself: the pattern as blocks, the rule, examples with audio, the common
 * mistake, where the course teaches it and, with the learner's record, how often it was missed.
 * Without a record (opened from a lesson) the point counts as learned, since the learner is on its lesson.
 * untitled leaves out the title, for a sheet that already shows it in its title row.
 */
export function GrammarPointBody(props: { point: GrammarPoint; locale: Locale; record?: LearnerRecord; untitled?: boolean; focus?: readonly string[] }) {
  const { point, locale } = props;
  const status = props.record ? pointStatus(point, props.record) : PointStatus.Learned;
  const missed = props.record ? missedCount(point, props.record) : 0;
  const card = useCardShape();
  const items = syllabusItems(point);
  const focus = props.focus ?? [];
  // The lesson's own items lead and are marked, so the learner finds what the card just taught.
  const shows = (s: Sentence) => focus.some((item) => showsItem(sentenceText(s), item, splitsVerbs(point)));
  const examples = [...point.examples.filter(shows), ...point.examples.filter((s) => !shows(s))];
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

      {items.length > 1 && (
        <View style={styles.items}>
          {items.map((item) => (
            <View key={item} style={[styles.item, focus.includes(item) && styles.itemFocus]}>
              <Text style={[styles.itemText, focus.includes(item) && styles.itemTextFocus]}>{item}</Text>
            </View>
          ))}
        </View>
      )}

      {examples.length > 0 && (
        <View style={[styles.examples, card]}>
          {examples.map((s, i) => (
            <View key={sentenceText(s)} style={[styles.example, i > 0 && styles.exampleDivider, shows(s) && styles.exampleFocus]}>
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

      {missed > 0 && (
        <View style={styles.fact}>
          <Text style={styles.factLabel}>{gt(locale, 'inMistakeBook')}</Text>
          <Text style={[styles.factValue, styles.factBad]}>{gt(locale, 'missedQuestions', { n: missed })}</Text>
        </View>
      )}
    </View>
  );
}

/** PractiseFooter offers practice of a learned point; a point the lessons have not reached shows no footer. */
function PractiseFooter(props: { point: GrammarPoint; status: PointStatus; locale: Locale; onPractise: () => void }) {
  const { point, locale } = props;
  const count = Math.min(point.practice.length, PRACTICE_SIZE);
  if (props.status === PointStatus.Locked || count === 0) return null;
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
  top: { flexDirection: 'row', paddingHorizontal: SPACE.sm, paddingTop: 6 },
  body: { flex: 1 },
  content: { paddingHorizontal: SPACE.xl, paddingBottom: 28 },
  pointBody: { gap: 14 },
  kicker: { fontSize: 13, fontWeight: '700', color: UI.muted },
  title: { fontSize: 24, lineHeight: 31, fontWeight: '900', color: UI.ink, marginTop: -6 },
  pattern: { gap: SPACE.sm },
  patternRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', rowGap: SPACE.sm },
  patternPiece: { flexDirection: 'row', alignItems: 'center' },
  comma: { color: UI.muted, fontSize: 17, fontWeight: '800', marginRight: SPACE.xxs, fontFamily: FONT.hanzi },
  plus: { color: UI.muted, fontSize: 15, fontWeight: '700', marginHorizontal: 6 },
  block: { borderWidth: 1.5, borderColor: UI.line, backgroundColor: UI.surface, borderRadius: RADIUS.md, paddingHorizontal: 10, paddingVertical: 6 },
  blockCompact: { paddingHorizontal: SPACE.sm, paddingVertical: SPACE.xs },
  blockHanzi: { backgroundColor: UI.goldSoft, borderColor: UI.goldSoft },
  blockText: { fontSize: 15, fontWeight: '700', color: UI.ink },
  blockTextHanzi: { fontFamily: FONT.hanzi, color: UI.goldInk, fontWeight: '800' },
  rule: { fontSize: 15, lineHeight: 24, color: UI.ink },
  items: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  item: { borderRadius: RADIUS.pill, borderWidth: 1.5, borderColor: UI.line, paddingHorizontal: 10, paddingVertical: 3 },
  itemFocus: { backgroundColor: UI.goldSoft, borderColor: UI.goldInk },
  itemText: { fontFamily: FONT.hanzi, fontSize: 15, fontWeight: '700', color: UI.muted },
  itemTextFocus: { color: UI.goldInk },
  exampleFocus: { backgroundColor: UI.goldSoft, marginHorizontal: -14, paddingHorizontal: 14 },
  examples: { backgroundColor: UI.surface, borderWidth: 2, borderColor: UI.line, borderRadius: RADIUS.lg, paddingHorizontal: 14, paddingVertical: 6 },
  example: { paddingVertical: 6 },
  exampleDivider: { borderTopWidth: 1, borderTopColor: UI.line },
  watch: { backgroundColor: UI.badSoft, borderRadius: RADIUS.lg, padding: 14, gap: SPACE.xs },
  watchLabel: { fontSize: 13, fontWeight: '900', color: UI.badInk },
  wrong: { fontFamily: FONT.hanzi, fontSize: 17, color: UI.badInk, textDecorationLine: 'line-through' },
  right: { fontFamily: FONT.hanzi, fontSize: 17, color: UI.goodInk, fontWeight: '700' },
  why: { fontSize: 14, lineHeight: 21, color: UI.ink, marginTop: SPACE.xxs },
  fact: { flexDirection: 'row', justifyContent: 'space-between', gap: SPACE.md, borderTopWidth: 1, borderTopColor: UI.line, paddingTop: SPACE.md },
  factLabel: { flexShrink: 0, fontSize: 14, color: UI.muted, fontWeight: '700' },
  factValue: { flexShrink: 1, textAlign: 'right', fontSize: 14, color: UI.goodInk, fontWeight: '800' },
  factBad: { color: UI.badInk },
  footer: { paddingHorizontal: SPACE.xl, paddingTop: 10, paddingBottom: SPACE.lg, borderTopWidth: 1, borderTopColor: UI.line, backgroundColor: UI.bg },
  footerHint: { textAlign: 'center', fontSize: 14, fontWeight: '700', color: UI.muted, paddingVertical: SPACE.sm },
});
