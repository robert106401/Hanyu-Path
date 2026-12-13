import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import { AnswerCard } from '../components/AnswerCard';
import { Panda } from '../components/characters';
import { Text } from '../components/Text';
import { Button, Chip, ScreenHeader } from '../components/ui';
import { answerOf, findItem, skillOf } from '../content/lookup';
import type { Locale } from '../content/types';
import { t } from '../i18n';
import type { MistakeEntry } from '../state/progress';
import { COLORS, UI } from '../theme';

/** REVIEW_SIZE caps how many mistakes one review session practises. */
export const REVIEW_SIZE = 10;

type Props = {
  mistakes: Readonly<Record<string, MistakeEntry>>;
  locale: Locale;
  onPractice: (keys: readonly string[]) => void;
};

/**
 * MistakesScreen is the mistake book: every exercise the learner has missed,
 * most-missed first, with the correct answer and audio, and a button that
 * turns the list into a review session.
 */
export function MistakesScreen(props: Props) {
  const { locale } = props;
  const rows = Object.entries(props.mistakes)
    .flatMap(([key, entry]) => {
      const found = findItem(key);
      return found ? [{ key, entry, found }] : [];
    })
    .sort((a, b) => b.entry.count - a.entry.count || b.entry.lastDay.localeCompare(a.entry.lastDay));

  return (
    <View style={styles.screen}>
      <ScreenHeader
        title={t(locale, 'mistakeBook')}
        right={
          rows.length > 0 && (
            <View style={styles.count}>
              <Text style={styles.countText}>{rows.length}</Text>
            </View>
          )
        }
      />

      {rows.length === 0 ? (
        <Empty locale={locale} />
      ) : (
        <List rows={rows} locale={locale} onPractice={props.onPractice} />
      )}
    </View>
  );
}

type Row = { key: string; entry: MistakeEntry; found: NonNullable<ReturnType<typeof findItem>> };

/** Empty is the clean slate: a cheering panda and what the book will hold, with nothing to press yet. */
function Empty(props: { locale: Locale }) {
  return (
    <View style={styles.empty}>
      <Animated.View entering={ZoomIn.springify().damping(12)}>
        <Panda size={150} mood="cheer" />
      </Animated.View>
      <Text style={styles.emptyTitle}>{t(props.locale, 'noMistakes')}</Text>
      <Text style={styles.emptyHint}>{t(props.locale, 'mistakeBookHint')}</Text>
    </View>
  );
}

/** List shows every missed exercise, most-missed first, above the button that practises them. */
function List(props: { rows: readonly Row[]; locale: Locale; onPractice: (keys: readonly string[]) => void }) {
  const { rows, locale } = props;
  return (
    <>
      <ScrollView style={styles.body} contentContainerStyle={styles.content}>
        <View style={styles.intro}>
          <Panda size={72} mood="happy" />
          <Text style={styles.introText}>{t(locale, 'mistakeBookHint')}</Text>
        </View>
        {rows.map(({ key, entry, found }, i) => {
          const answer = answerOf(found.item.exercise);
          const skill = skillOf(found.item.exercise);
          if (!answer) return null;
          return (
            <Animated.View key={key} entering={FadeInDown.delay(i * 50)} style={styles.row}>
              <View style={styles.rowHead}>
                {skill && <Chip label={t(locale, skill)} bg={UI.skySoft} ink={COLORS.skyEdge} />}
                <Text style={styles.lesson}>{found.lesson.title[locale]}</Text>
                <View style={styles.flex} />
                <Text style={styles.times}>
                  ×{entry.count} {t(locale, 'missedTimes')}
                </Text>
              </View>
              <AnswerCard answer={answer} locale={locale} compact />
            </Animated.View>
          );
        })}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label={t(locale, 'practiceMistakes')}
          onPress={() => props.onPractice(rows.slice(0, REVIEW_SIZE).map((r) => r.key))}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  count: {
    backgroundColor: UI.primary,
    borderRadius: 999,
    minWidth: 32,
    paddingHorizontal: 10,
    paddingVertical: 3,
    alignItems: 'center',
  },
  countText: { color: '#fff', fontWeight: '900', fontSize: 15 },
  body: { flex: 1 },
  content: { padding: 16, paddingTop: 4, gap: 14 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 36, paddingBottom: 48, gap: 10 },
  emptyTitle: { fontSize: 20, fontWeight: '900', textAlign: 'center', marginTop: 8 },
  emptyHint: { fontSize: 15, lineHeight: 22, fontWeight: '600', color: UI.muted, textAlign: 'center' },
  intro: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: UI.goldSoft,
    borderRadius: 18,
    padding: 12,
  },
  introText: { flex: 1, fontSize: 15, fontWeight: '700', lineHeight: 21 },
  row: { gap: 6 },
  rowHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  lesson: { fontSize: 13, fontWeight: '700', color: UI.muted },
  flex: { flex: 1 },
  times: { fontSize: 13, fontWeight: '900', color: COLORS.bad },
  footer: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16, borderTopWidth: 2, borderTopColor: UI.line },
});
