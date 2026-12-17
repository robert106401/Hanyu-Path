import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Text } from '../../components/Text';
import { LINES, type LineId } from '../../content/lines';
import type { Gloss, Locale } from '../../content/types';
import { COLORS, FONT, UI, SPACE, RADIUS } from '../../theme';
import { currentHskLevel, levelDone, MetroMap, SLOGAN } from '../lines/LineHome';
import { StepFrame, type StepCount } from './parts';

/** TOUR_COPY is the wording of the first-run line map. */
const TOUR_COPY = {
  hint: {
    en: 'HSK is the trunk that builds the system. Daily life, Work and Study in China branch off it to put Chinese to use. Each line keeps its own progress.',
    id: 'HSK adalah batang utama yang membangun sistemnya. Hidup sehari-hari, Kerja, dan Kuliah di Tiongkok bercabang darinya untuk memakai Mandarin. Kemajuan tiap jalur tersimpan sendiri.',
  },
  open: { en: 'Open now', id: 'Sudah terbuka' },
  after: { en: 'Best after HSK', id: 'Paling pas setelah HSK' },
  tryNow: { en: 'you can still try it now', id: 'tetap bisa dicoba sekarang' },
  switchTitle: { en: 'Switch at the top of Learn', id: 'Ganti jalur di atas halaman Belajar' },
  switchDetail: { en: 'Tap HSK or any line any time', id: 'Ketuk HSK atau jalur mana pun kapan saja' },
  cta: { en: 'Start learning', id: 'Mulai belajar' },
} satisfies Record<string, Gloss>;

/**
 * LinesTourStep closes the first run with the line map: where the learner starts, when each
 * branch line they picked suits them best, and where to switch lines later on the home screen.
 */
export function LinesTourStep(props: {
  step?: StepCount;
  locale: Locale;
  onBack?: () => void;
  line: LineId;
  goals: readonly LineId[];
  /** passed holds the lessons already counted as done, such as those a placement test skipped. */
  passed: readonly string[];
  top?: ReactNode;
  onDone: () => void;
}) {
  const { locale, passed } = props;
  const picked = LINES.filter((l) => props.goals.includes(l.id));
  return (
    <StepFrame
      locale={locale}
      step={props.step}
      onBack={props.onBack}
      top={props.top}
      title={SLOGAN.hanzi}
      hint={`${SLOGAN.gloss[locale]} ${TOUR_COPY.hint[locale]}`}
      cta={TOUR_COPY.cta[locale]}
      onCta={props.onDone}
    >
      <MetroMap hskLevel={currentHskLevel(passed)} locale={locale} />
      {picked.map((l) => {
        const ready = levelDone(l.opensAfter, passed);
        return (
          <View key={l.id} style={styles.row}>
            <View style={[styles.bar, { backgroundColor: l.color }]} />
            <View style={styles.flex}>
              <Text style={styles.rowTitle}>{l.name[locale]}</Text>
              <Text style={[styles.rowDetail, ready && { color: l.edge }]}>
                {ready ? TOUR_COPY.open[locale] : `${TOUR_COPY.after[locale]} ${l.opensAfter} · ${TOUR_COPY.tryNow[locale]}`}
              </Text>
            </View>
          </View>
        );
      })}
      <View style={styles.row}>
        <View style={styles.icon}>
          <Svg width={20} height={20} viewBox="0 0 24 24">
            <Path d="M4 8h14l-4-4M20 16H6l4 4" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </Svg>
        </View>
        <View style={styles.flex}>
          <Text style={styles.rowTitle}>{TOUR_COPY.switchTitle[locale]}</Text>
          <Text style={styles.rowDetail}>{TOUR_COPY.switchDetail[locale]}</Text>
        </View>
      </View>
    </StepFrame>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACE.md,
    padding: SPACE.md,
    borderWidth: 1.5,
    borderColor: UI.line,
    borderRadius: RADIUS.lg,
    backgroundColor: UI.surface,
  },
  bar: { width: 6, alignSelf: 'stretch', borderRadius: 3 },
  icon: { width: 36, height: 36, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.skyEdge },
  rowTitle: { fontSize: 15, fontWeight: '800', color: UI.ink },
  rowDetail: { fontSize: 13, color: UI.muted, marginTop: 1, fontFamily: FONT.ui },
});
