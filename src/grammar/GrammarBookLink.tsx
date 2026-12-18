import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Sheet } from '../components/Sheet';
import { Text } from '../components/Text';
import type { GrammarCard, Locale } from '../content/types';
import { COLORS, UI, SPACE } from '../theme';
import { cardFocus, cardPoints, grammarPoint, type GrammarPoint } from './book';
import { GrammarPointBody } from './GrammarDetail';
import { gt } from './strings';

/**
 * GrammarBookLink is the foot of a lesson's grammar card: one "In your grammar book" line for each syllabus point the
 * card names. Each line opens that one point in a sheet over the lesson, with the items this card teaches marked
 * (吗 on a card about 吗), so the lesson links to the book one to one and the learner comes straight back.
 * The book itself does not link back to units: a point is often taught over several lessons, and any course can map onto it.
 */
export function GrammarBookLink(props: { card: GrammarCard; locale: Locale }) {
  const text = `${props.card.title.en} ${props.card.pattern} ${props.card.rule.en}`;
  const points = cardPoints(props.card.title.en).flatMap((id) => grammarPoint(id) ?? []);
  return points.map((point) => (
    <PointLink
      key={point.id}
      point={point}
      focus={cardFocus(point, text)}
      label={points.length > 1 ? point.title[props.locale] : gt(props.locale, 'inBook')}
      locale={props.locale}
    />
  ));
}

/**
 * MistakeGrammarLink is the "why" under a wrong answer: one line naming the grammar point the question practises,
 * which opens that point in a sheet. It reuses the grammar book rather than a reason written per question.
 */
export function MistakeGrammarLink(props: { point: number; locale: Locale }) {
  const point = grammarPoint(props.point);
  if (!point) return null;
  return <PointLink point={point} focus={[]} label={`${gt(props.locale, 'grammarCard')}: ${point.title[props.locale]}`} locale={props.locale} inFeedback />;
}

/** PointLink is one line to one grammar point; inFeedback drops the divider and side padding to sit inside the answer card. */
function PointLink(props: { point: GrammarPoint; focus: readonly string[]; label: string; locale: Locale; inFeedback?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={props.label}
        onPress={() => setOpen(true)}
        style={({ pressed }) => [styles.link, props.inFeedback && styles.feedbackLink, pressed && styles.pressed]}
      >
        <Svg width={18} height={18} viewBox="0 0 24 24">
          <Path d="M3 5.5C5.5 4.5 8.5 4.5 12 6.5v13c-3.5-2-6.5-2-9-1zM21 5.5c-2.5-1-5.5-1-9 1v13c3.5-2 6.5-2 9-1z" stroke={COLORS.jadeEdge} strokeWidth={1.8} strokeLinejoin="round" fill="none" />
        </Svg>
        <Text style={styles.label} numberOfLines={1}>
          {props.label}
        </Text>
        <Svg width={16} height={16} viewBox="0 0 24 24">
          <Path d="M9 5l7 7-7 7" stroke={COLORS.jadeEdge} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </Svg>
      </Pressable>
      {open && (
        <Sheet locale={props.locale} title={props.point.title[props.locale]} onClose={() => setOpen(false)}>
          <GrammarPointBody point={props.point} focus={props.focus} locale={props.locale} untitled />
        </Sheet>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  link: { flexDirection: 'row', alignItems: 'center', gap: SPACE.sm, borderTopWidth: 1, borderTopColor: UI.line, paddingHorizontal: 18, paddingVertical: SPACE.md },
  feedbackLink: { borderTopWidth: 0, paddingHorizontal: 0, paddingVertical: SPACE.xs },
  pressed: { backgroundColor: UI.goodSoft },
  label: { flex: 1, fontSize: 15, fontWeight: '800', color: UI.goodInk },
});
