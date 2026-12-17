import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Text } from '../components/Text';
import { Flame, useCardShape } from '../components/ui';
import type { Locale } from '../content/types';
import type { Moment } from '../state/achievements';
import { UI } from '../theme';
import { BadgeSeal } from './art';
import { ct } from './strings';

/** ROW_ORDER is the order the rows are listed in, whatever order the moments arrive in. */
const ROW_ORDER: readonly Moment['kind'][] = ['streak', 'levelUp', 'badges'];

/** MARK is the width every row's picture sits in, so the rows' words line up. */
const MARK = 40;

/**
 * EarnedList names what a session earned besides XP (the streak day, a new learner level, new badges), one quiet
 * row each, on the summary page. These used to be full screens of their own after every lesson.
 */
export function EarnedList(props: { moments: readonly Moment[]; locale: Locale; delay: number }) {
  const { locale } = props;
  const shape = useCardShape();
  // Every day's gain first (the streak), then the rarer ones.
  const rows = ROW_ORDER.flatMap((kind) => props.moments.filter((m) => m.kind === kind)).flatMap((m) => rowsOf(m, locale));
  if (rows.length === 0) return null;
  return (
    <Animated.View entering={FadeInDown.delay(props.delay)} style={[styles.card, shape]}>
      {rows.map((row, i) => (
        <View key={row.key} style={[styles.row, i > 0 && styles.rowNext]}>
          <View style={styles.mark}>{row.mark}</View>
          <View style={styles.words}>
            {row.eyebrow && <Text style={styles.eyebrow}>{row.eyebrow}</Text>}
            <Text style={styles.title}>{row.title}</Text>
            {row.detail && <Text style={styles.detail}>{row.detail}</Text>}
          </View>
        </View>
      ))}
    </Animated.View>
  );
}

type Row = { key: string; mark: ReactNode; eyebrow?: string; title: string; detail?: string };

function rowsOf(moment: Moment, locale: Locale): Row[] {
  switch (moment.kind) {
    case 'streak':
      return [
        {
          key: 'streak',
          mark: <Flame lit size={30} />,
          title: `${moment.days} ${ct(locale, 'dayStreak')}`,
          detail: ct(locale, moment.days === 1 ? 'streakStarted' : 'streakGoing'),
        },
      ];
    case 'levelUp':
      return [
        {
          key: 'level',
          mark: (
            <View style={styles.level}>
              <Text style={styles.levelText}>{moment.level}</Text>
            </View>
          ),
          title: ct(locale, 'levelUp'),
          detail: ct(locale, 'levelUpHint', { n: moment.level }),
        },
      ];
    case 'badges':
      return moment.badges.map((b) => ({
        key: b.id,
        mark: <BadgeSeal id={b.id} glyph={b.glyph} tone={b.tone} size={MARK} />,
        eyebrow: ct(locale, 'newBadge'),
        title: b.title[locale],
        detail: b.detail[locale],
      }));
    default:
      return [];
  }
}

const styles = StyleSheet.create({
  card: { alignSelf: 'stretch', backgroundColor: UI.surface, borderWidth: 1.5, borderColor: UI.line, borderRadius: 16, paddingHorizontal: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 },
  rowNext: { borderTopWidth: 1, borderColor: UI.line },
  mark: { width: MARK, alignItems: 'center' },
  words: { flex: 1, gap: 2 },
  eyebrow: { fontSize: 11, fontWeight: '800', color: UI.goldInk, letterSpacing: 0.4, textTransform: 'uppercase' },
  title: { fontSize: 15, fontWeight: '800' },
  detail: { fontSize: 13, lineHeight: 18, fontWeight: '600', color: UI.muted },
  level: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: UI.primarySoft },
  levelText: { fontSize: 15, fontWeight: '900', color: UI.primaryInk },
});
