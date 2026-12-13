import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useThemeStyle, useUiPalette } from '../appearance/store';
import { speakChinese } from '../audio';
import { WordPicture } from '../components/pictures';
import { Text } from '../components/Text';
import { Panda } from '../components/characters';
import { Button, Press3D, ScreenHeader } from '../components/ui';
import { COURSE } from '../content/course';
import type { Locale } from '../content/types';
import { getWord } from '../content/words';
import { t } from '../i18n';
import { daysUntilDue, dueWords, type Deck } from '../state/srs';
import { COLORS, UI, FONT, ThemeStyle } from '../theme';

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
  // Three equal columns on a phone (four on wider screens), so a short last row keeps the same card size.
  const width = Math.min(useWindowDimensions().width, 640) - CONTENT_PAD * 2;
  const columns = width >= 480 ? 4 : 3;
  const cell = { width: (width - GRID_GAP * (columns - 1)) / columns };
  const refined = useThemeStyle() === ThemeStyle.Refined;

  return (
    <View style={styles.screen}>
      <ScreenHeader
        title={t(locale, 'tabWords')}
        right={
          <View style={styles.countPill}>
            <Text style={styles.count}>
              {learned} / {total}
            </Text>
          </View>
        }
      />
      <ScrollView style={styles.body} contentContainerStyle={styles.content}>
        {learned > 0 && (
          <View style={[styles.review, due === 0 && styles.reviewDone, refined && styles.reviewQuiet]}>
            {refined ? <ReviewIcon done={due === 0} /> : <Panda size={72} mood={due === 0 ? 'cheer' : 'happy'} />}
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
              <View style={styles.sectionHead}>
                <Text style={styles.sectionTitle}>{lesson.title[locale]}</Text>
                <Text style={styles.sectionCount}>{lesson.teaches.length}</Text>
                <View style={styles.sectionRule} />
              </View>
              <View style={styles.grid}>
                {lesson.teaches.map((id) => {
                  const w = getWord(id);
                  return (
                    <Press3D
                      key={id}
                      label={w.hanzi}
                      disabled={!open}
                      onPress={() => speakChinese(w.hanzi)}
                      bg={UI.surface}
                      edge={UI.line}
                      style={cell}
                    >
                      <View style={!open && styles.locked}>
                        <View style={styles.art}>
                          <WordPicture word={id} width={84} />
                          <View style={styles.corner}>{open ? <SoundIcon /> : <LockIcon />}</View>
                        </View>
                        <View style={styles.card}>
                          <Text style={styles.pinyin} numberOfLines={1}>{w.pinyin}</Text>
                          <Text style={styles.hanzi} numberOfLines={1}>{w.hanzi}</Text>
                          <Text style={styles.meaning} numberOfLines={1}>
                            {w.gloss[locale]}
                          </Text>
                        </View>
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

/** DueTag is the card's footer strip saying when a word comes up for review next: now, or in N days. */
function DueTag(props: { days: number; locale: Locale }) {
  const now = props.days === 0;
  return (
    <View style={[styles.due, now && styles.dueNow]}>
      <View style={[styles.dueDot, { backgroundColor: now ? COLORS.sky : COLORS.jade }]} />
      <Text style={[styles.dueText, now && styles.dueNowText]}>
        {now ? t(props.locale, 'dueNow') : `${props.days} ${t(props.locale, 'dayShort')}`}
      </Text>
    </View>
  );
}

/** SoundIcon hints that a learned word card plays its sound when tapped. */
function SoundIcon() {
  return (
    <Svg width={12} height={12} viewBox="0 0 24 24">
      <Path d="M3 9v6h4l5 4V5L7 9H3z" fill={COLORS.sky} />
      <Path d="M16 8.5a5 5 0 0 1 0 7" stroke={COLORS.sky} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </Svg>
  );
}

/** LockIcon marks a word whose lesson is not finished yet. */
function LockIcon() {
  const ui = useUiPalette();
  return (
    <Svg width={11} height={11} viewBox="0 0 24 24">
      <Path d="M7 10V7a5 5 0 0 1 10 0v3" stroke={ui.muted} strokeWidth={3} fill="none" />
      <Path d="M5 10h14v11H5z" fill={ui.muted} />
    </Svg>
  );
}

/** ReviewIcon is the refined look's mark for the daily review card: a loop arrow, or a tick when caught up. */
function ReviewIcon(props: { done: boolean }) {
  const ui = useUiPalette();
  const ink = props.done ? ui.primaryEdge : COLORS.skyEdge;
  return (
    <View style={[styles.reviewIcon, { backgroundColor: props.done ? ui.primarySoft : ui.skySoft }]}>
      <Svg width={26} height={26} viewBox="0 0 24 24">
        {props.done ? (
          <Path d="M5 12.5l4.5 4.5L19 7.5" stroke={ink} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <Path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v4.5h-4.5" stroke={ink} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        )}
      </Svg>
    </View>
  );
}

const CONTENT_PAD = 16;
const GRID_GAP = 10;

const styles = StyleSheet.create({
  review: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: UI.skySoft, borderRadius: 20, padding: 14 },
  reviewDone: { backgroundColor: UI.goodSoft },
  reviewQuiet: { backgroundColor: UI.surface, borderWidth: 1.5, borderColor: UI.line, borderRadius: 16 },
  reviewText: { flex: 1, gap: 6 },
  reviewTitle: { fontSize: 18, fontWeight: '900' },
  reviewHint: { fontSize: 14, fontWeight: '700', color: UI.muted },
  reviewIcon: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  due: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 4,
    borderTopWidth: 1,
    borderTopColor: UI.line,
  },
  dueNow: { backgroundColor: UI.skySoft },
  dueDot: { width: 6, height: 6, borderRadius: 3 },
  dueText: { fontSize: 11, fontWeight: '800', color: UI.muted },
  dueNowText: { color: COLORS.skyEdge },
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  countPill: { backgroundColor: UI.goldSoft, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4 },
  count: { fontSize: 15, fontWeight: '900', color: UI.goldInk },
  body: { flex: 1 },
  content: { padding: CONTENT_PAD, paddingTop: 4, gap: 20 },
  section: { gap: 10 },
  sectionHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sectionTitle: { fontSize: 15, fontWeight: '900' },
  sectionCount: { fontSize: 13, fontWeight: '800', color: UI.muted },
  sectionRule: { flex: 1, height: 1, backgroundColor: UI.line },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: GRID_GAP },
  art: { height: 76, alignItems: 'center', justifyContent: 'center', backgroundColor: UI.bg, borderBottomWidth: 1, borderBottomColor: UI.line },
  corner: { position: 'absolute', top: 6, right: 6 },
  card: { alignItems: 'center', paddingTop: 6, paddingBottom: 8, paddingHorizontal: 6 },
  locked: { opacity: 0.4 },
  pinyin: { fontSize: 12, fontWeight: '700', color: UI.primary },
  hanzi: { fontFamily: FONT.hanzi, fontSize: 26, lineHeight: 34, fontWeight: '700' },
  meaning: { fontSize: 12, fontWeight: '600', color: UI.muted },
});
