import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Text } from '../../components/Text';
import { Button } from '../../components/ui';
import { Locale } from '../../content/types';
import { LOCALE_LABELS } from '../../i18n';
import { COLORS, FONT, UI } from '../../theme';

/**
 * StepFrame lays out one first-run screen the same way every time: a step count, a title and
 * a hint at the top, the step's own content in the middle (scrolling if it must), and the
 * call to action pinned to the bottom so it never leaves the screen.
 */
export function StepFrame(props: {
  /** step is an optional count such as "1 / 3"; the first-run flow leaves it out because the test makes its length vary. */
  step?: string;
  title: string;
  hint: string;
  cta: string;
  ctaDisabled?: boolean;
  onCta: () => void;
  /** top sits at the right of the step count, for the host's language switch. */
  top?: ReactNode;
  /** lead takes the step count's place at the left, for the brand on the very first screen. */
  lead?: ReactNode;
  children: ReactNode;
}) {
  return (
    <View style={styles.frame}>
      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.topRow}>
          {props.lead ?? <Text style={styles.step}>{props.step ?? ''}</Text>}
          {props.top}
        </View>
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
        picked && { borderWidth: 2, padding: 13, borderColor: color, backgroundColor: props.soft },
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
          picked ? { backgroundColor: color, borderColor: color } : { borderColor: UI.lineEdge },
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
  switch: { flexDirection: 'row', borderWidth: 1.5, borderColor: UI.line, borderRadius: 12, overflow: 'hidden' },
  switchItem: { paddingHorizontal: 9, paddingVertical: 5, minWidth: 34, alignItems: 'center' },
  switchOn: { backgroundColor: COLORS.sky },
  switchText: { fontWeight: '800', color: UI.muted, fontSize: 13 },
  flex: { flex: 1 },
  pressed: { opacity: 0.85 },
  frame: { flex: 1, width: '100%', maxWidth: 560, alignSelf: 'center', backgroundColor: UI.bg },
  body: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 16, gap: 10 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 32 },
  step: { fontSize: 12.5, fontWeight: '800', color: UI.muted, letterSpacing: 0.4 },
  title: { fontSize: 24, lineHeight: 30, fontWeight: '700', color: UI.ink, marginTop: 4 },
  hint: { fontSize: 14.5, lineHeight: 20, color: UI.muted, marginBottom: 6 },
  cta: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 18, borderTopWidth: 1, borderTopColor: UI.line, backgroundColor: UI.bg },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: UI.line,
    borderRadius: 14,
    backgroundColor: UI.surface,
  },
  badge: { width: 48, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  badgeText: { fontFamily: FONT.hanzi, fontSize: 22, fontWeight: '700', color: '#fff' },
  cardTitle: { fontSize: 16, fontWeight: '700', color: UI.ink },
  cardDetail: { fontSize: 13, lineHeight: 18, color: UI.muted, marginTop: 2 },
  tick: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  tickRound: { borderRadius: 11 },
});
