import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AnswerCard } from '../components/AnswerCard';
import { Panda } from '../components/characters';
import { Text } from '../components/Text';
import { Button, Chip } from '../components/ui';
import { answerOf, findItem, skillOf } from '../content/lookup';
import type { Locale } from '../content/types';
import { t } from '../i18n';
import type { MistakeEntry } from '../state/progress';
import { COLORS } from '../theme';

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
    .map(([key, entry]) => ({ key, entry, found: findItem(key) }))
    .filter((r) => r.found !== null)
    .sort((a, b) => b.entry.count - a.entry.count || b.entry.lastDay.localeCompare(a.entry.lastDay));

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>{t(locale, 'mistakeBook')}</Text>
        <View style={styles.count}>
          <Text style={styles.countText}>{rows.length}</Text>
        </View>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={styles.content}>
        <View style={styles.intro}>
          <Panda size={84} mood={rows.length === 0 ? 'cheer' : 'happy'} />
          <Text style={styles.introText}>{t(locale, rows.length === 0 ? 'noMistakes' : 'mistakeBookHint')}</Text>
        </View>
        {rows.map(({ key, entry, found }, i) => {
          const answer = found && answerOf(found.item.exercise);
          const skill = found && skillOf(found.item.exercise);
          if (!found || !answer) return null;
          return (
            <Animated.View key={key} entering={FadeInDown.delay(i * 50)} style={styles.row}>
              <View style={styles.rowHead}>
                {skill && <Chip label={t(locale, skill)} bg={COLORS.skySoft} ink={COLORS.skyEdge} />}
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
          disabled={rows.length === 0}
          onPress={() => props.onPractice(rows.slice(0, REVIEW_SIZE).map((r) => r.key))}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.line,
  },
  back: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '900', flex: 1 },
  count: {
    backgroundColor: COLORS.red,
    borderRadius: 999,
    minWidth: 32,
    paddingHorizontal: 10,
    paddingVertical: 3,
    alignItems: 'center',
  },
  countText: { color: '#fff', fontWeight: '900', fontSize: 15 },
  body: { flex: 1 },
  content: { padding: 16, gap: 14 },
  intro: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.goldSoft,
    borderRadius: 18,
    padding: 12,
  },
  introText: { flex: 1, fontSize: 15, fontWeight: '700', lineHeight: 21 },
  row: { gap: 6 },
  rowHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  lesson: { fontSize: 13, fontWeight: '700', color: COLORS.muted },
  flex: { flex: 1 },
  times: { fontSize: 13, fontWeight: '900', color: COLORS.bad },
  footer: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16, borderTopWidth: 2, borderTopColor: COLORS.line },
});
