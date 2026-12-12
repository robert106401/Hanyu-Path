import { ScrollView, StyleSheet, View } from 'react-native';
import { speakChinese } from '../audio';
import { WordPicture } from '../components/pictures';
import { Text } from '../components/Text';
import { Panda } from '../components/characters';
import { Button, Press3D } from '../components/ui';
import { COURSE } from '../content/course';
import type { Locale } from '../content/types';
import { getWord } from '../content/words';
import { t } from '../i18n';
import { daysUntilDue, dueWords, type Deck } from '../state/srs';
import { COLORS, FONT } from '../theme';

/**
 * WordsScreen is the word list: every word in the course grouped by lesson,
 * with its picture, pinyin and meaning. Words from finished lessons are
 * tappable to hear them; the rest stay greyed out until learned.
 */
export function WordsScreen(props: { completed: readonly string[]; deck: Deck; locale: Locale; onReview: () => void }) {
  const { locale } = props;
  const lessons = COURSE.flatMap((u) => u.lessons).filter((l) => l.teaches.length > 0);
  const learned = lessons.filter((l) => props.completed.includes(l.id)).flatMap((l) => l.teaches).length;
  const total = lessons.flatMap((l) => l.teaches).length;
  const now = new Date();
  const due = dueWords(props.deck, now).length;

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>{t(locale, 'tabWords')}</Text>
        <Text style={styles.count}>
          {learned} / {total}
        </Text>
      </View>
      <ScrollView style={styles.body} contentContainerStyle={styles.content}>
        {learned > 0 && (
          <View style={[styles.review, due === 0 && styles.reviewDone]}>
            <Panda size={72} mood={due === 0 ? 'cheer' : 'happy'} />
            <View style={styles.reviewText}>
              <Text style={styles.reviewTitle}>{t(locale, 'reviewDue')}</Text>
              <Text style={styles.reviewHint}>{due === 0 ? t(locale, 'allCaughtUp') : `${due} ${t(locale, 'wordsDue')}`}</Text>
              {due > 0 && <Button label={t(locale, 'startReview')} onPress={props.onReview} />}
            </View>
          </View>
        )}
        {lessons.map((lesson) => {
          const open = props.completed.includes(lesson.id);
          return (
            <View key={lesson.id} style={styles.section}>
              <Text style={styles.sectionTitle}>{lesson.title[locale]}</Text>
              <View style={styles.grid}>
                {lesson.teaches.map((id) => {
                  const w = getWord(id);
                  return (
                    <Press3D
                      key={id}
                      label={w.hanzi}
                      disabled={!open}
                      onPress={() => speakChinese(w.hanzi)}
                      bg={COLORS.card}
                      edge={COLORS.line}
                      style={styles.cell}
                    >
                      <View style={[styles.card, !open && styles.locked]}>
                        <WordPicture word={id} width={92} />
                        <Text style={styles.pinyin}>{w.pinyin}</Text>
                        <Text style={styles.hanzi}>{w.hanzi}</Text>
                        <Text style={styles.meaning} numberOfLines={1}>
                          {w.gloss[locale]}
                        </Text>
                        {props.deck[id] && <DueTag days={daysUntilDue(props.deck[id], now)} locale={locale} />}
                      </View>
                    </Press3D>
                  );
                })}
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

/** DueTag shows when a word comes up for review next: now, or in N days. */
function DueTag(props: { days: number; locale: Locale }) {
  const now = props.days === 0;
  return (
    <View style={[styles.due, now && styles.dueNow]}>
      <Text style={[styles.dueText, now && styles.dueNowText]}>
        {now ? t(props.locale, 'dueNow') : `${props.days} ${t(props.locale, 'dayShort')}`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  review: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: COLORS.skySoft, borderRadius: 20, padding: 14 },
  reviewDone: { backgroundColor: COLORS.jadeSoft },
  reviewText: { flex: 1, gap: 6 },
  reviewTitle: { fontSize: 18, fontWeight: '900' },
  reviewHint: { fontSize: 14, fontWeight: '700', color: COLORS.muted },
  due: { marginTop: 4, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 1, backgroundColor: COLORS.jadeSoft },
  dueNow: { backgroundColor: COLORS.sky },
  dueText: { fontSize: 11, fontWeight: '900', color: COLORS.jadeEdge },
  dueNowText: { color: '#fff' },
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.line,
  },
  title: { fontSize: 22, fontWeight: '900' },
  count: { fontSize: 16, fontWeight: '900', color: COLORS.goldEdge },
  body: { flex: 1 },
  content: { padding: 16, gap: 20 },
  section: { gap: 10 },
  sectionTitle: { fontSize: 16, fontWeight: '900', color: COLORS.muted },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  cell: { flexBasis: 100, flexGrow: 1, maxWidth: 160 },
  card: { alignItems: 'center', paddingVertical: 8, paddingHorizontal: 4 },
  locked: { opacity: 0.35 },
  pinyin: { fontSize: 12, fontWeight: '700', color: COLORS.muted },
  hanzi: { fontFamily: FONT.hanzi, fontSize: 24, lineHeight: 32, fontWeight: '700' },
  meaning: { fontSize: 12, fontWeight: '700', color: COLORS.muted },
});
