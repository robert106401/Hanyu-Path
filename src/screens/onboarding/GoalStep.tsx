import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { CSCA, HSK_SOFT, LIFE, LineId, STUDY, WORK } from '../../content/lines';
import type { Gloss, Locale } from '../../content/types';
import { colorOf } from '../lines/LineHome';
import { ChoiceCard, StepFrame, type StepCount } from './parts';
import { SPACE } from '../../palette';

/** GOAL_COPY is the wording of the first-run goal question. */
const GOAL_COPY = {
  title: { en: 'What do you want Chinese for?', id: 'Untuk apa kamu belajar Mandarin?' },
  hint: { en: 'Pick all that apply. You can change this any time.', id: 'Pilih semua yang cocok. Bisa diubah kapan saja.' },
  cta: { en: 'Continue', id: 'Lanjut' },
} satisfies Record<string, Gloss>;

/** GOALS lists one choice per learning line, in the order the lines appear on the home screen. */
const GOALS: readonly { line: LineId; badge: string; soft: string; title: Gloss; detail: Gloss }[] = [
  {
    line: LineId.Hsk,
    badge: '考',
    soft: HSK_SOFT,
    title: { en: 'Pass HSK exams', id: 'Lulus ujian HSK' },
    detail: { en: 'Words and grammar, level by level', id: 'Kosakata dan tata bahasa, level demi level' },
  },
  {
    line: LineId.Life,
    badge: '生',
    soft: LIFE.soft,
    title: { en: 'Daily life', id: 'Hidup sehari-hari' },
    detail: { en: 'Order food, ride the metro, pay by phone', id: 'Pesan makanan, naik MRT, bayar pakai HP' },
  },
  {
    line: LineId.Work,
    badge: '职',
    soft: WORK.soft,
    title: { en: 'Work at a Chinese company', id: 'Kerja di perusahaan Tiongkok' },
    detail: { en: 'Meetings, work chats, clients', id: 'Rapat, chat kerja, klien' },
  },
  {
    line: LineId.Study,
    badge: '留',
    soft: STUDY.soft,
    title: { en: 'Study in China', id: 'Kuliah di Tiongkok' },
    detail: { en: 'Apply, settle in, degree classes in Chinese', id: 'Mendaftar, beradaptasi, kuliah dalam bahasa Mandarin' },
  },
  {
    line: LineId.Csca,
    badge: '测',
    soft: CSCA.soft,
    title: { en: 'Prepare for the CSCA', id: 'Persiapan CSCA' },
    detail: { en: "China's entrance test for bachelor's degrees", id: 'Tes masuk kuliah S1 di Tiongkok' },
  },
];

/**
 * GoalStep is the first-run question about why the learner wants Chinese. Several lines can be
 * picked; the picks get a star on the home screen's line switch and decide which line opens first.
 */
export function GoalStep(props: {
  step?: StepCount;
  locale: Locale;
  top?: ReactNode;
  /** initial is what the learner picked before stepping back to this question. */
  initial: readonly LineId[];
  onBack?: () => void;
  onPick: (lines: readonly LineId[]) => void;
}) {
  const [picked, setPicked] = useState<readonly LineId[]>(props.initial);
  const toggle = (line: LineId) => setPicked((p) => (p.includes(line) ? p.filter((l) => l !== line) : [...p, line]));
  const { locale } = props;
  return (
    <StepFrame
      locale={locale}
      step={props.step}
      onBack={props.onBack}
      top={props.top}
      title={GOAL_COPY.title[locale]}
      hint={GOAL_COPY.hint[locale]}
      cta={GOAL_COPY.cta[locale]}
      ctaDisabled={picked.length === 0}
      // Keep the lines in map order whatever order they were tapped in.
      onCta={() => props.onPick(GOALS.map((g) => g.line).filter((l) => picked.includes(l)))}
    >
      <View style={styles.list}>
        {GOALS.map((g) => (
          <ChoiceCard
            key={g.line}
            badge={g.badge}
            color={colorOf(g.line)}
            soft={g.soft}
            title={g.title[locale]}
            detail={g.detail[locale]}
            picked={picked.includes(g.line)}
            multi
            onPress={() => toggle(g.line)}
          />
        ))}
      </View>
    </StepFrame>
  );
}

const styles = StyleSheet.create({ list: { gap: SPACE.md, marginTop: SPACE.xs } });
