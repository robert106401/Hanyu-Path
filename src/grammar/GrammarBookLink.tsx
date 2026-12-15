import { useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Text } from '../components/Text';
import type { Locale } from '../content/types';
import { COLORS, UI } from '../theme';
import { cardPoints, grammarPoint } from './book';
import { GrammarDetail } from './GrammarDetail';
import { gt } from './strings';

/**
 * GrammarBookLink is the "In your grammar book" line at the foot of a lesson's grammar card. It opens the
 * point's grammar book page over the lesson, so the learner sees the general rule and comes straight back.
 * Cards whose title names no syllabus point show nothing.
 */
export function GrammarBookLink(props: { cardTitle: string; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const point = grammarPoint(cardPoints(props.cardTitle)[0] ?? 0);
  if (!point) return null;
  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={gt(props.locale, 'inBook')}
        onPress={() => setOpen(true)}
        style={({ pressed }) => [styles.link, pressed && styles.pressed]}
      >
        <Svg width={18} height={18} viewBox="0 0 24 24">
          <Path d="M3 5.5C5.5 4.5 8.5 4.5 12 6.5v13c-3.5-2-6.5-2-9-1zM21 5.5c-2.5-1-5.5-1-9 1v13c3.5-2 6.5-2 9-1z" stroke={COLORS.jadeEdge} strokeWidth={1.8} strokeLinejoin="round" fill="none" />
        </Svg>
        <Text style={styles.label}>{gt(props.locale, 'inBook')}</Text>
        <Svg width={16} height={16} viewBox="0 0 24 24">
          <Path d="M9 5l7 7-7 7" stroke={COLORS.jadeEdge} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </Svg>
      </Pressable>
      <Modal visible={open} animationType="slide" onRequestClose={() => setOpen(false)}>
        <View style={styles.sheet}>
          <GrammarDetail point={point} locale={props.locale} onBack={() => setOpen(false)} />
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  link: { flexDirection: 'row', alignItems: 'center', gap: 8, borderTopWidth: 1, borderTopColor: UI.line, paddingHorizontal: 18, paddingVertical: 12 },
  pressed: { backgroundColor: UI.goodSoft },
  label: { flex: 1, fontSize: 15, fontWeight: '800', color: COLORS.jadeEdge },
  sheet: { flex: 1, backgroundColor: UI.bg },
});
