import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Text } from '../../components/Text';
import { useCardShape } from '../../components/ui';
import { LineId, LINES } from '../../content/lines';
import type { Gloss, Locale } from '../../content/types';
import { COLORS, UI, RADIUS, SPACE } from '../../theme';
import { colorOf, MapButton } from './LineHome';

/** MY_LINES_COPY is the wording of the Me page's learning-lines card. */
const MY_LINES_COPY = {
  title: { en: 'My learning lines', id: 'Jalur belajarku' },
  hint: { en: 'Star the lines you are learning for. Tap a line to go to it.', id: 'Beri bintang jalur yang kamu pelajari. Ketuk jalur untuk membukanya.' },
  hsk: { en: 'HSK path', id: 'Jalur HSK' },
  current: { en: 'Now learning', id: 'Sedang dipelajari' },
  star: { en: 'Goal', id: 'Tujuan' },
  goals: { en: '{n} goals', id: '{n} tujuan' },
  oneGoal: { en: '1 goal', id: '1 tujuan' },
} satisfies Record<string, Gloss>;

/** MY_LINES_TITLE is the name of the Me page's learning-lines card, also used for its row on Me. */
export const MY_LINES_TITLE = MY_LINES_COPY.title;

/** linesSummary says which line is being learned now and how many are starred, for the Me page's row. */
export function linesSummary(line: LineId, goals: readonly LineId[], locale: Locale): string {
  const name = line === LineId.Hsk ? MY_LINES_COPY.hsk[locale] : (LINES.find((l) => l.id === line)?.name[locale] ?? '');
  if (goals.length === 0) return `${MY_LINES_COPY.current[locale]}: ${name}`;
  const count = goals.length === 1 ? MY_LINES_COPY.oneGoal[locale] : MY_LINES_COPY.goals[locale].replace('{n}', String(goals.length));
  return `${MY_LINES_COPY.current[locale]}: ${name} · ${count}`;
}

/**
 * MyLines is the Me page's entry to the learning lines: every line with its goal star, which can be
 * toggled, the line being learned now, and the button that opens the full line map.
 */
export function MyLines(props: {
  line: LineId;
  goals: readonly LineId[];
  locale: Locale;
  onGoals: (goals: readonly LineId[]) => void;
  onOpen: (line: LineId) => void;
  onMap: () => void;
}) {
  const { locale } = props;
  const cardShape = useCardShape();
  const rows = [{ id: LineId.Hsk, name: MY_LINES_COPY.hsk[locale] }, ...LINES.map((l) => ({ id: l.id, name: l.name[locale] }))];
  // At least one goal stays starred, so the home switch always shows what the learner is here for.
  const toggle = (id: LineId) => {
    const next = props.goals.includes(id) ? props.goals.filter((g) => g !== id) : [...props.goals, id];
    if (next.length > 0) props.onGoals(rows.map((r) => r.id).filter((r) => next.includes(r)));
  };
  return (
    <View style={[styles.card, cardShape]}>
      <View style={styles.head}>
        <Text style={styles.title} accessibilityRole="header">
          {MY_LINES_COPY.title[locale]}
        </Text>
        <MapButton locale={locale} onPress={props.onMap} />
      </View>
      <Text style={styles.hint}>{MY_LINES_COPY.hint[locale]}</Text>
      {rows.map((r) => {
        const color = colorOf(r.id);
        const starred = props.goals.includes(r.id);
        return (
          <View key={r.id} style={styles.row}>
            <Pressable accessibilityRole="button" accessibilityLabel={r.name} onPress={() => props.onOpen(r.id)} style={({ pressed }) => [styles.open, pressed && styles.pressed]}>
              <View style={[styles.bar, { backgroundColor: color }]} />
              <View style={styles.flex}>
                <Text style={styles.name}>{r.name}</Text>
                {r.id === props.line && <Text style={[styles.current, { color }]}>{MY_LINES_COPY.current[locale]}</Text>}
              </View>
            </Pressable>
            <Pressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: starred }}
              accessibilityLabel={`${MY_LINES_COPY.star[locale]}: ${r.name}`}
              onPress={() => toggle(r.id)}
              hitSlop={8}
              style={({ pressed }) => [styles.star, pressed && styles.pressed]}
            >
              <Svg width={22} height={22} viewBox="0 0 24 24">
                <Path
                  d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"
                  fill={starred ? color : 'none'}
                  stroke={starred ? color : COLORS.lockedEdge}
                  strokeWidth={1.8}
                  strokeLinejoin="round"
                />
              </Svg>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  pressed: { opacity: 0.85 },
  card: { borderWidth: 1.5, borderColor: UI.line, borderRadius: RADIUS.lg, backgroundColor: UI.surface, padding: 14, gap: SPACE.sm },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 17, fontWeight: '800', color: UI.ink },
  hint: { fontSize: 13, color: UI.muted, lineHeight: 18 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, borderTopWidth: 1, borderTopColor: UI.line, paddingTop: SPACE.sm },
  open: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: SPACE.xxs },
  bar: { width: 6, height: 28, borderRadius: 3 },
  name: { fontSize: 15, fontWeight: '700', color: UI.ink },
  current: { fontSize: 12, fontWeight: '800', marginTop: 1 },
  star: { padding: SPACE.xs },
});
