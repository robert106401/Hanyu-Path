import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useUiPalette } from '../appearance/store';
import { Text } from '../components/Text';
import { Button, SentenceView, useCardShape } from '../components/ui';
import { unitNumber } from '../content/course';
import { sentenceText } from '../content/sentence';
import type { Locale } from '../content/types';
import { COLORS, FONT, UI } from '../theme';
import { missedCount, pointStatus, PointStatus, PRACTICE_SIZE, type GrammarPoint, type LearnerRecord } from './book';
import { CATEGORY_NAMES, gt, localPattern } from './strings';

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
 * GrammarDetail is one grammar book page: the pattern as blocks, the rule, two examples with audio,
 * the common mistake, where the course teaches it and, on the Review page, a button that practises just this point.
 * Without onPractise (opened from a lesson's grammar card) it is a read-only page with a close button.
 */
export function GrammarDetail(props: {
  point: GrammarPoint;
  locale: Locale;
  /** record is the learner's progress; a page opened from a lesson leaves it out, since the learner is on the point's lesson. */
  record?: LearnerRecord;
  onBack: () => void;
  onPractise?: () => void;
}) {
  const { point, locale } = props;
  const status = props.record ? pointStatus(point, props.record) : PointStatus.Learned;
  const missed = props.record ? missedCount(point, props.record) : 0;
  const home = homeLabel(point, locale);
  const card = useCardShape();
  const category = CATEGORY_NAMES[point.category];
  return (
    <View style={styles.screen}>
      <View style={styles.top}>
        <Pressable accessibilityRole="button" accessibilityLabel={gt(locale, props.onPractise ? 'back' : 'close')} onPress={props.onBack} hitSlop={12} style={styles.backButton}>
          <BackIcon close={!props.onPractise} />
        </Pressable>
      </View>
      <ScrollView style={styles.body} contentContainerStyle={styles.content}>
        <Text style={styles.kicker}>
          HSK {point.level} · {point.id} · {category.gloss[locale]}
        </Text>
        <Text style={styles.title} accessibilityRole="header">
          {point.title[locale]}
        </Text>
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
      </ScrollView>
      {props.onPractise && <PractiseFooter point={point} status={status} locale={locale} home={home} onPractise={props.onPractise} />}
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
          {alt.split(' + ').map((block, i) => (
            <View key={`${i}-${block}`} style={styles.patternPiece}>
              {i > 0 && <Text style={styles.plus}>+</Text>}
              <View style={[styles.block, HAS_HANZI.test(block) && styles.blockHanzi, props.compact && styles.blockCompact]}>
                <Text style={[styles.blockText, HAS_HANZI.test(block) && styles.blockTextHanzi]}>{localPattern(block, props.locale)}</Text>
              </View>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

/** BackIcon is the page's top-left control: a back chevron, or a cross when the page floats over a lesson. */
function BackIcon(props: { close: boolean }) {
  const ui = useUiPalette();
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24">
      <Path d={props.close ? 'M6 6l12 12M18 6L6 18' : 'M15 5l-7 7 7 7'} stroke={ui.ink} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center', backgroundColor: UI.bg },
  top: { flexDirection: 'row', paddingHorizontal: 12, paddingTop: 10 },
  backButton: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: 20 },
  body: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 28, gap: 14 },
  kicker: { fontSize: 13, fontWeight: '700', color: UI.muted },
  title: { fontSize: 26, lineHeight: 33, fontWeight: '900', color: UI.ink, marginTop: -6 },
  pattern: { gap: 8 },
  patternRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', rowGap: 8 },
  patternPiece: { flexDirection: 'row', alignItems: 'center' },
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
