import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Text } from '../../components/Text';
import { Button } from '../../components/ui';
import { Locale } from '../../content/types';
import { LOCALE_LABELS } from '../../i18n';
import { COLORS, FONT, UI, RADIUS, SPACE } from '../../theme';

/** StepCount is where a question sits in the first run: the at-th of `of` questions, counted from 1. */
export type StepCount = { at: number; of: number };

/** BACK_LABEL names the back arrow for screen readers. */
const BACK_LABEL = { en: 'Back', id: 'Kembali' } as const;

/**
 * QuestionTop is the bar over every first-run question: a back arrow to the step before, the
 * question's place in the run as a short row of segments, and the host's controls at the right.
 */
export function QuestionTop(props: { locale: Locale; onBack?: () => void; step?: StepCount; right?: ReactNode }) {
  const { step } = props;
  return (
    <View style={styles.qTop}>
      <View style={styles.qSide}>
        {props.onBack && (
          <Pressable accessibilityRole="button" accessibilityLabel={BACK_LABEL[props.locale]} onPress={props.onBack} hitSlop={10} style={styles.back}>
            <Svg width={22} height={22} viewBox="0 0 24 24">
              <Path d="M15 5l-7 7 7 7" stroke={UI.ink} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
          </Pressable>
        )}
      </View>
      <View style={styles.segments}>
        {step &&
          Array.from({ length: step.of }, (_, i) => <View key={i} style={[styles.segment, i < step.at && styles.segmentOn]} />)}
      </View>
      <View style={[styles.qSide, styles.qRight]}>{props.right}</View>
    </View>
  );
}

/**
 * StepFrame lays out one first-run question the same way every time: the question bar, then the
 * title, hint and the step's own content sitting a little above the middle of the screen (and
 * scrolling if the phone is short), with the call to action pinned to the bottom so it never
 * leaves the screen.
 */
export function StepFrame(props: {
  locale: Locale;
  step?: StepCount;
  onBack?: () => void;
  title: string;
  hint: string;
  cta: string;
  ctaDisabled?: boolean;
  onCta: () => void;
  /** top sits at the right of the question bar, for the host's language switch. */
  top?: ReactNode;
  children: ReactNode;
}) {
  return (
    <View style={styles.frame}>
      <QuestionTop locale={props.locale} onBack={props.onBack} step={props.step} right={props.top} />
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.title} accessibilityRole="header">
          {props.title}
        </Text>
        <Text style={styles.hint}>{props.hint}</Text>
        {props.children}
      </ScrollView>
      <View style={styles.cta}>
        <Button label={props.cta} onPress={props.onCta} disabled={props.ctaDisabled} />
      </View>
    </View>
  );
}

/**
 * ChoiceCard is one option on a first-run screen: a coloured badge with a single hanzi, a title
 * and a one-line description of what the learner will be able to do. Picking it outlines the
 * whole card in its colour and fills the tick box, so the choice reads at a glance.
 */
export function ChoiceCard(props: {
  badge: string;
  color: string;
  soft: string;
  title: string;
  detail: string;
  picked: boolean;
  /** multi shows a square tick box (pick several); otherwise a round one (pick one). */
  multi: boolean;
  onPress: () => void;
}) {
  const { color, picked } = props;
  return (
    <Pressable
      accessibilityRole={props.multi ? 'checkbox' : 'radio'}
      accessibilityState={{ checked: picked }}
      accessibilityLabel={props.title}
      onPress={props.onPress}
      style={({ pressed }) => [
        styles.card,
        picked && { borderWidth: 2, padding: 15, borderColor: color, backgroundColor: props.soft },
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.badge, { backgroundColor: color }]}>
        <Text style={styles.badgeText}>{props.badge}</Text>
      </View>
      <View style={styles.flex}>
        <Text style={styles.cardTitle}>{props.title}</Text>
        <Text style={styles.cardDetail}>{props.detail}</Text>
      </View>
      <View
        style={[
          styles.tick,
          !props.multi && styles.tickRound,
          picked ? { backgroundColor: color, borderColor: color } : { borderColor: UI.stroke },
        ]}
      >
        {picked && (
          <Svg width={12} height={12} viewBox="0 0 24 24">
            <Path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth={3.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </Svg>
        )}
      </View>
    </Pressable>
  );
}

/** LocaleSwitch is the small EN / ID toggle at the top of the first screens a new learner sees. */
export function LocaleSwitch(props: { locale: Locale; onLocale: (locale: Locale) => void }) {
  return (
    <View style={styles.switch}>
      {Object.values(Locale).map((l) => (
        <Pressable
          key={l}
          accessibilityRole="button"
          onPress={() => props.onLocale(l)}
          style={[styles.switchItem, l === props.locale && styles.switchOn]}
        >
          <Text style={[styles.switchText, l === props.locale && { color: '#fff' }]}>{LOCALE_LABELS[l]}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  switch: { flexDirection: 'row', borderWidth: 1.5, borderColor: UI.line, borderRadius: RADIUS.md, overflow: 'hidden' },
  switchItem: { paddingHorizontal: 9, paddingVertical: 5, minWidth: 34, alignItems: 'center' },
  switchOn: { backgroundColor: COLORS.sky },
  switchText: { fontWeight: '800', color: UI.muted, fontSize: 13 },
  flex: { flex: 1 },
  pressed: { opacity: 0.85 },
  frame: { flex: 1, width: '100%', maxWidth: 560, alignSelf: 'center', backgroundColor: UI.bg },
  // The question sits a little above the middle: centred, with more room left below than above.
  body: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: SPACE.xl, paddingTop: SPACE.md, paddingBottom: 44, gap: 10 },
  qTop: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: SPACE.lg, paddingTop: 14, minHeight: 50, gap: SPACE.md },
  qSide: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  qRight: { justifyContent: 'flex-end', gap: 14 },
  back: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginLeft: -6 },
  segments: { flexDirection: 'row', gap: 5 },
  segment: { width: 22, height: 5, borderRadius: 3, backgroundColor: UI.line },
  segmentOn: { backgroundColor: UI.primary },
  title: { fontSize: 26, lineHeight: 32, fontWeight: '700', color: UI.ink },
  hint: { fontSize: 14, lineHeight: 20, color: UI.muted, marginBottom: 6 },
  cta: { paddingHorizontal: SPACE.xl, paddingTop: 10, paddingBottom: 18, borderTopWidth: 1, borderTopColor: UI.line, backgroundColor: UI.bg },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: SPACE.lg,
    borderWidth: 1,
    borderColor: UI.line,
    borderRadius: RADIUS.lg,
    backgroundColor: UI.surface,
  },
  badge: { width: 50, height: 50, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center' },
  badgeText: { fontFamily: FONT.hanzi, fontSize: 22, fontWeight: '700', color: '#fff' },
  cardTitle: { fontSize: 15, fontWeight: '700', color: UI.ink },
  cardDetail: { fontSize: 13, lineHeight: 18, color: UI.muted, marginTop: SPACE.xxs },
  tick: { width: 22, height: 22, borderRadius: RADIUS.sm, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  tickRound: { borderRadius: RADIUS.md },
});
