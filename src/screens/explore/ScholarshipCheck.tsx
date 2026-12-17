import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { accounts, AccountStatus, useAccount } from '../../account/account';
import { ActionCard, PRIMARY_TONE } from '../../components/ActionCard';
import { NavButton, NavKind } from '../../components/NavButton';
import { Text } from '../../components/Text';
import { Button, ButtonTone } from '../../components/ui';
import type { Gloss, HskLevel, Locale } from '../../content/types';
import { currentLevel, levelPassed } from '../../state/course';
import type { Progress } from '../../state/progress';
import {
  CHECK_IS_DRAFT,
  CHECK_QUESTIONS,
  ChineseBand,
  Degree,
  QuestionId,
  scholarshipsFor,
  type CheckAnswers,
  type CheckResult,
  type StudyLibrary,
} from '../../partners/studyAdvice';
import { UI, SPACE, RADIUS } from '../../theme';
import { AuthSheet } from '../account/AuthPanel';
import { StepFrame } from '../onboarding/parts';

const COPY = {
  draft: {
    en: 'Sample questions. UPER Education’s advisors will set the final ones.',
    id: 'Contoh pertanyaan. Konsultan UPER Education akan menetapkan versi akhirnya.',
  },
  draftReport: {
    en: 'Sample report. UPER Education’s advisors will set the final checks and wording.',
    id: 'Contoh laporan. Konsultan UPER Education akan menetapkan isi dan kata-kata akhirnya.',
  },
  hint: { en: 'Pick one.', id: 'Pilih satu.' },
  fromProgress: {
    en: 'Filled in from your Mandarin Lines progress. Change it if you studied elsewhere.',
    id: 'Diisi dari kemajuanmu di Mandarin Lines. Ubah jika kamu belajar di tempat lain.',
  },
  next: { en: 'Next', id: 'Lanjut' },
  finish: { en: 'See my report', id: 'Lihat laporanku' },
  title: { en: 'Your scholarship check', id: 'Cek beasiswamu' },
  takenOn: { en: 'Taken {d}', id: 'Diisi {d}' },
  change: { en: 'Change answers', id: 'Ubah jawaban' },
  needHead: { en: 'What you still need', id: 'Yang masih kamu perlukan' },
  chineseTodo: { en: 'Reach HSK 4', id: 'Capai HSK 4' },
  chineseTodoBody: {
    en: 'Degrees taught in Chinese often ask for HSK 4 or higher. UPER’s advisors confirm each university’s rule.',
    id: 'Program kuliah berbahasa Mandarin sering mensyaratkan HSK 4 atau lebih tinggi. Konsultan UPER memastikan aturan tiap universitas.',
  },
  chineseDone: { en: 'Your Chinese is on track', id: 'Mandarin-mu sudah sesuai jalur' },
  chineseDoneBody: {
    en: 'Keep going: higher levels open more programmes taught in Chinese.',
    id: 'Teruskan: level yang lebih tinggi membuka lebih banyak program berbahasa Mandarin.',
  },
  chineseCta: { en: 'Continue HSK', id: 'Lanjut HSK' },
  cscaTodo: { en: 'Prepare for the CSCA', id: 'Bersiap untuk CSCA' },
  cscaBody: {
    en: "Many Chinese universities ask international bachelor's applicants to take the CSCA.",
    id: 'Banyak universitas di Tiongkok meminta pendaftar S1 internasional mengikuti CSCA.',
  },
  cscaCta: { en: 'Try a CSCA mock exam', id: 'Coba simulasi CSCA' },
  fitHead: { en: '{n} scholarships may fit', id: '{n} beasiswa mungkin cocok' },
  fitBody: {
    en: 'Matched to what you want to study. Check each one’s rules before you apply.',
    id: 'Dicocokkan dengan pilihan studimu. Cek aturan tiap beasiswa sebelum mendaftar.',
  },
  fitCta: { en: 'See scholarships', id: 'Lihat beasiswa' },
  fitNone: { en: 'Scholarships are on their way', id: 'Daftar beasiswa segera hadir' },
  fitNoneBody: {
    en: 'UPER Education is adding scholarships. They will be matched to your answers here.',
    id: 'UPER Education sedang menambahkan beasiswa. Nanti dicocokkan dengan jawabanmu di sini.',
  },
  adviceTag: { en: 'Next step · UPER Education', id: 'Langkah berikutnya · UPER Education' },
  adviceTitle: { en: 'Get a personal report', id: 'Dapatkan laporan pribadi' },
  adviceBody: {
    en: 'An advisor looks at your Chinese, your major and career, and life in China, then plans your applications with you.',
    id: 'Konsultan menilai Mandarin-mu, jurusan dan karier, serta kesiapan hidup di Tiongkok, lalu merencanakan pendaftaranmu bersamamu.',
  },
  adviceCta: { en: 'How it works', id: 'Cara kerjanya' },
  keep: { en: 'Keep this report', id: 'Simpan laporan ini' },
  keepBody: {
    en: 'It is saved on this device. Sign in to keep it with your account on any device.',
    id: 'Laporan ini tersimpan di perangkat ini. Masuk agar tersimpan di akunmu dan bisa dibuka di perangkat mana pun.',
  },
  signIn: { en: 'Sign in to keep it', id: 'Masuk untuk menyimpan' },
  kept: {
    en: 'Kept in Explore › Study in China. Take the check again any time.',
    id: 'Tersimpan di Jelajah › Kuliah di Tiongkok. Ulangi cek kapan saja.',
  },
} as const satisfies Record<string, Gloss>;

const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ''));

const dayLabel = (iso: string, locale: Locale) =>
  new Date(iso).toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

/** LearnerFacts is what the app already knows about a learner's Chinese, so the check and the report can use it. */
export type LearnerFacts = { passedLevel: number; studyingLevel: number; words: number };

/** learnerFacts reads a learner's Chinese from their progress: the highest HSK level passed in a row from HSK 1, the level being studied, and words learned. */
export function learnerFacts(p: Progress): LearnerFacts {
  const levels: readonly HskLevel[] = [1, 2, 3, 4, 5, 6];
  const passedLevel = levels.findIndex((l) => !levelPassed(p, l));
  return { passedLevel: passedLevel === -1 ? 6 : passedLevel, studyingLevel: currentLevel(p), words: Object.keys(p.deck).length };
}

/**
 * ScholarshipCheck is the free self-check: five quick questions, one a screen, then an instant
 * report. The Chinese question comes filled in from the learner's progress. A finished check is
 * handed to the host, which keeps it so Explore can show the report again.
 */
export function ScholarshipCheck(props: {
  locale: Locale;
  facts: LearnerFacts;
  band: ChineseBand;
  onLeave: () => void;
  onDone: (result: CheckResult) => void;
}) {
  const { locale } = props;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<CheckAnswers>({ [QuestionId.Chinese]: String(props.band) });
  const question = CHECK_QUESTIONS[step];
  const picked = answers[question.id];
  const last = step === CHECK_QUESTIONS.length - 1;
  return (
    <StepFrame
      locale={locale}
      step={{ at: step + 1, of: CHECK_QUESTIONS.length }}
      onBack={step === 0 ? props.onLeave : () => setStep(step - 1)}
      title={question.ask[locale]}
      hint={question.fromProgress ? COPY.fromProgress[locale] : COPY.hint[locale]}
      cta={(last ? COPY.finish : COPY.next)[locale]}
      ctaDisabled={!picked}
      onCta={() => (last ? props.onDone({ answers, at: new Date().toISOString() }) : setStep(step + 1))}
    >
      <View style={styles.options}>
        {question.options.map((o) => (
          <OptionRow
            key={o.id}
            label={o.label[locale]}
            picked={o.id === picked}
            onPress={() => setAnswers({ ...answers, [question.id]: o.id })}
          />
        ))}
      </View>
      {CHECK_IS_DRAFT && <Text style={styles.draft}>{COPY.draft[locale]}</Text>}
    </StepFrame>
  );
}

/** OptionRow is one answer: its label and a round tick that fills when picked. */
function OptionRow(props: { label: string; picked: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: props.picked }}
      onPress={props.onPress}
      style={({ pressed }) => [styles.option, props.picked && styles.optionOn, pressed && styles.pressed]}
    >
      <Text style={styles.optionText}>{props.label}</Text>
      <View style={[styles.tick, props.picked && styles.tickOn]}>
        {props.picked && (
          <Svg width={12} height={12} viewBox="0 0 24 24">
            <Path d="M5 12.5l4.5 4.5L19 7.5" stroke={UI.surface} strokeWidth={3.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </Svg>
        )}
      </View>
    </Pressable>
  );
}

/** Step is one line of the report's "what you still need": its title, why, and where to go about it. */
type Step = { done: boolean; title: string; body: string; cta?: string; onPress?: () => void };

/**
 * CheckReport is the instant report after the self-check: the answers in one line, what the
 * learner still needs (each with a way to work on it inside the app), the scholarships that may
 * fit, and the way on to UPER's personal report. Guests are asked to sign in to keep it.
 */
export function CheckReport(props: {
  locale: Locale;
  result: CheckResult;
  facts: LearnerFacts;
  library: StudyLibrary;
  onClose: () => void;
  onRetake: () => void;
  onHsk: () => void;
  onCsca: () => void;
  onScholarships: () => void;
  onAdvice: () => void;
}) {
  const { locale, result, facts } = props;
  const { account } = useAccount();
  const [signIn, setSignIn] = useState(false);
  const degree = result.answers[QuestionId.Degree] as Degree | undefined;
  const band = Number(result.answers[QuestionId.Chinese] ?? 0);
  const fits = scholarshipsFor(props.library, degree);
  const summary = CHECK_QUESTIONS.map((q) => q.options.find((o) => o.id === result.answers[q.id])?.label[locale]).filter(Boolean);
  const degreeTaught = degree !== undefined && degree !== Degree.Language;
  const studying = Math.min(Math.max(facts.studyingLevel, 1), 6);
  const steps: Step[] = [
    band >= ChineseBand.Hsk4 || !degreeTaught
      ? { done: true, title: COPY.chineseDone[locale], body: COPY.chineseDoneBody[locale] }
      : {
          done: false,
          title: COPY.chineseTodo[locale],
          body: COPY.chineseTodoBody[locale],
          cta: `${COPY.chineseCta[locale]} ${studying}`,
          onPress: props.onHsk,
        },
    ...(degree === Degree.Bachelor
      ? [{ done: false, title: COPY.cscaTodo[locale], body: COPY.cscaBody[locale], cta: COPY.cscaCta[locale], onPress: props.onCsca }]
      : []),
    fits.length > 0
      ? {
          done: false,
          title: fill(COPY.fitHead[locale], { n: fits.length }),
          body: COPY.fitBody[locale],
          cta: COPY.fitCta[locale],
          onPress: props.onScholarships,
        }
      : { done: false, title: COPY.fitNone[locale], body: COPY.fitNoneBody[locale] },
  ];
  const guest = account.status !== AccountStatus.SignedIn;
  return (
    <View style={styles.page}>
      <View style={styles.top}>
        <NavButton kind={NavKind.Quit} locale={locale} onPress={props.onClose} />
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.reportTitle} accessibilityRole="header">
          {COPY.title[locale]}
        </Text>
        <Text style={styles.meta}>{fill(COPY.takenOn[locale], { d: dayLabel(result.at, locale) })}</Text>
        {CHECK_IS_DRAFT && <Text style={styles.draftNote}>{COPY.draftReport[locale]}</Text>}
        <View style={styles.answers}>
          <Text style={styles.answersText}>{summary.join(' · ')}</Text>
          <Pressable accessibilityRole="button" onPress={props.onRetake} hitSlop={8}>
            <Text style={styles.link}>{COPY.change[locale]}</Text>
          </Pressable>
        </View>
        <Text style={styles.sectionHead}>{COPY.needHead[locale]}</Text>
        {steps.map((s) => (
          <StepRow key={s.title} step={s} />
        ))}
        <ActionCard
          tag={COPY.adviceTag[locale]}
          title={COPY.adviceTitle[locale]}
          body={COPY.adviceBody[locale]}
          action={COPY.adviceCta[locale]}
          tone={PRIMARY_TONE}
          onPress={props.onAdvice}
        />
        {guest ? (
          <View style={styles.keep}>
            <Text style={styles.keepTitle}>{COPY.keep[locale]}</Text>
            <Text style={styles.stepBody}>{COPY.keepBody[locale]}</Text>
            <Button label={COPY.signIn[locale]} tone={ButtonTone.Quiet} onPress={() => {
                accounts.prefetch();
                setSignIn(true);
              }} />
          </View>
        ) : (
          <Text style={styles.kept}>{COPY.kept[locale]}</Text>
        )}
      </ScrollView>
      {signIn && guest && <AuthSheet locale={locale} google onClose={() => setSignIn(false)} />}
    </View>
  );
}

/** StepRow is one thing the learner still needs: a status mark, why it matters, and a link to work on it. */
function StepRow(props: { step: Step }) {
  const { step } = props;
  return (
    <View style={styles.step}>
      <View style={[styles.mark, step.done && styles.markDone]}>
        {step.done && (
          <Svg width={11} height={11} viewBox="0 0 24 24">
            <Path d="M5 12.5l4.5 4.5L19 7.5" stroke={UI.surface} strokeWidth={3.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </Svg>
        )}
      </View>
      <View style={styles.flex}>
        <Text style={styles.stepTitle}>{step.title}</Text>
        <Text style={styles.stepBody}>{step.body}</Text>
        {step.cta && step.onPress && (
          <Pressable accessibilityRole="button" onPress={step.onPress} hitSlop={6}>
            <Text style={styles.link}>{step.cta} →</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, gap: SPACE.xs },
  pressed: { opacity: 0.85 },
  options: { gap: 10, marginTop: SPACE.sm },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACE.md,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    borderColor: UI.line,
    backgroundColor: UI.surface,
    paddingHorizontal: SPACE.lg,
    paddingVertical: 14,
  },
  optionOn: { borderColor: UI.primary, backgroundColor: UI.primarySoft },
  optionText: { flex: 1, fontSize: 15, fontWeight: '600', color: UI.ink },
  tick: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, borderColor: UI.muted, alignItems: 'center', justifyContent: 'center' },
  tickOn: { backgroundColor: UI.primary, borderColor: UI.primary },
  draft: { marginTop: SPACE.lg, fontSize: 13, color: UI.muted, textAlign: 'center' },
  page: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  top: { paddingHorizontal: SPACE.sm, paddingTop: 6 },
  body: { paddingHorizontal: SPACE.xl, paddingBottom: 40 },
  reportTitle: { fontSize: 26, fontWeight: '800', color: UI.ink },
  meta: { marginTop: SPACE.xxs, fontSize: 13, color: UI.muted },
  draftNote: {
    marginTop: SPACE.md,
    fontSize: 13,
    lineHeight: 17,
    color: UI.muted,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: UI.lineEdge,
    padding: 10,
  },
  answers: { marginTop: 14, gap: 6 },
  answersText: { fontSize: 14, lineHeight: 20, color: UI.ink },
  link: { fontSize: 14, fontWeight: '700', color: UI.primaryInk },
  sectionHead: { marginTop: SPACE.xxl, marginBottom: SPACE.xs, fontSize: 13, fontWeight: '700', color: UI.muted, textTransform: 'uppercase', letterSpacing: 0.4 },
  step: { flexDirection: 'row', gap: SPACE.md, paddingVertical: SPACE.md, borderBottomWidth: 1, borderBottomColor: UI.line },
  mark: { marginTop: SPACE.xxs, width: 20, height: 20, borderRadius: 10, borderWidth: 1.5, borderColor: UI.muted, alignItems: 'center', justifyContent: 'center' },
  markDone: { backgroundColor: UI.primary, borderColor: UI.primary },
  stepTitle: { fontSize: 15, fontWeight: '700', color: UI.ink },
  stepBody: { fontSize: 14, lineHeight: 20, color: UI.muted },
  keep: { marginTop: SPACE.xl, gap: SPACE.sm },
  keepTitle: { fontSize: 15, fontWeight: '700', color: UI.ink },
  kept: { marginTop: SPACE.xl, fontSize: 13, color: UI.muted },
});
