import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../../components/Text';
import { Button } from '../../components/ui';
import { Locale, type HskLevel } from '../../content/types';
import { LOCALE_LABELS } from '../../i18n';
import type { Progress } from '../../state/progress';
import { COLORS, FONT, UI } from '../../theme';
import { pt, type PlacementKey } from '../placement/copy';
import { firstStageOfLevel } from '../../content/stages';
import { unitsBeforeStage } from '../../state/course';
import { PageFrame, PageHead, TextLink, Tick } from '../placement/parts';
import { TestScreen, type SkipChoice } from '../placement/TestScreen';

/** Step is where a new learner is in the first-run flow: choosing their level, or taking the placement test. */
type Step = { kind: 'level' } | { kind: 'test'; level: HskLevel; attempt: number };

type Props = {
  progress: Progress;
  onLocale: (locale: Locale) => void;
  /** onPlaced ends the flow after a test, or with empty units when the learner starts at the very beginning. */
  onPlaced: (choice: SkipChoice) => void;
  /** onStartAt ends the flow at the level the learner chose, skipping the units before it without a test. */
  onStartAt: (units: readonly string[]) => void;
};

/**
 * OnboardingFlow is what a new learner sees before the home screen. It asks how much Chinese
 * they know and starts them there; the placement test is an offer for anyone unsure, never a gate.
 * The learning-lines intro (goal before, line map after) slots in around this step.
 */
export function OnboardingFlow(props: Props) {
  const [step, setStep] = useState<Step>({ kind: 'level' });
  if (step.kind === 'test') {
    return (
      <TestScreen
        key={step.attempt}
        spec={{ kind: 'placement', level: step.level }}
        progress={props.progress}
        locale={props.progress.locale}
        onAccept={props.onPlaced}
        onLeave={() => setStep({ kind: 'level' })}
        onRetry={() => setStep({ ...step, attempt: Date.now() })}
      />
    );
  }
  return (
    <LevelStep
      locale={props.progress.locale}
      onLocale={props.onLocale}
      onBrandNew={() => props.onPlaced({ units: [], known: [] })}
      onStartAt={(level) => props.onStartAt(unitsBeforeStage(firstStageOfLevel(level)).map((u) => u.id))}
      onTest={(level) => setStep({ kind: 'test', level, attempt: Date.now() })}
    />
  );
}

/**
 * LevelChoice is one answer to "where should you start?": a level of the course, what a learner
 * ready for it can already do, and a sentence from the level before it to check against. HSK 1
 * has no sentence because it starts from nothing.
 */
type LevelChoice = { level: HskLevel; title: PlacementKey; hint: PlacementKey; reads: string | null };

const CHOICES: readonly LevelChoice[] = [
  { level: 1, title: 'level1Title', hint: 'level1Hint', reads: null },
  { level: 2, title: 'level2Title', hint: 'level2Hint', reads: '你叫什么名字？' },
  { level: 3, title: 'level3Title', hint: 'level3Hint', reads: '我一下课就回家。' },
  { level: 4, title: 'level4Title', hint: 'level4Hint', reads: '我决定明年去中国留学。' },
];

/** LevelBadge names the level an option starts at, so the option and the start button say the same thing. */
function LevelBadge(props: { level: HskLevel; on: boolean }) {
  return (
    <View style={[styles.badge, props.on && styles.badgeOn]}>
      <Text style={[styles.badgeHsk, props.on && { color: '#fff' }]}>HSK</Text>
      <Text style={[styles.badgeNumber, props.on && { color: '#fff' }]}>{props.level}</Text>
    </View>
  );
}

type LevelStepProps = {
  locale: Locale;
  onLocale: (l: Locale) => void;
  onBrandNew: () => void;
  onStartAt: (level: HskLevel) => void;
  onTest: (level: HskLevel) => void;
};

/**
 * LevelStep asks how much Chinese the learner knows and starts them at that level. The test is a
 * second, quieter option for anyone unsure, and Skip starts from the beginning without answering.
 */
function LevelStep(props: LevelStepProps) {
  const { locale } = props;
  const [picked, setPicked] = useState<LevelChoice | null>(null);
  const level = picked?.level ?? null;
  const fresh = level === null || level === 1;
  return (
    <PageFrame
      top={
        <View style={styles.top}>
          <TextLink label={pt(locale, 'skipStep')} onPress={props.onBrandNew} />
          <View style={styles.switch}>
            {Object.values(Locale).map((l) => (
              <Pressable key={l} accessibilityRole="button" onPress={() => props.onLocale(l)} style={[styles.switchItem, l === locale && styles.switchOn]}>
                <Text style={[styles.switchText, l === locale && { color: '#fff' }]}>{LOCALE_LABELS[l]}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      }
      footer={
        <>
          <Button
            label={level === null ? pt(locale, 'startNow') : pt(locale, 'startAt', { n: level })}
            disabled={!picked}
            onPress={() => (fresh ? props.onBrandNew() : props.onStartAt(level))}
          />
          {!fresh && <TextLink label={pt(locale, 'testInstead')} onPress={() => props.onTest(level)} />}
          <Text style={styles.note}>
            {fresh ? pt(locale, 'welcomeNote') : pt(locale, 'startAtNote', { from: level > 2 ? `1–${level - 1}` : '1' })}
          </Text>
        </>
      }
    >
      <PageHead title={pt(locale, 'welcomeTitle')} hint={pt(locale, 'welcomeHint')} />
      {CHOICES.map((c) => {
        const on = picked === c;
        return (
          <Pressable
            key={c.title}
            accessibilityRole="radio"
            accessibilityState={{ checked: on }}
            onPress={() => setPicked(c)}
            style={({ pressed }) => [styles.option, on && styles.optionOn, pressed && { opacity: 0.85 }]}
          >
            <LevelBadge level={c.level} on={on} />
            <View style={styles.flex}>
              <Text style={styles.optionTitle}>{pt(locale, c.title)}</Text>
              <Text style={styles.optionHint}>{pt(locale, c.hint)}</Text>
              {c.reads && (
                <View style={styles.reads}>
                  <Text style={styles.readsLabel}>{pt(locale, 'canRead')}</Text>
                  <Text style={[styles.sample, on && { color: UI.primaryEdge }]}>{c.reads}</Text>
                </View>
              )}
            </View>
            <View style={[styles.radio, on && styles.radioOn]}>{on && <Tick color="#fff" size={12} />}</View>
          </Pressable>
        );
      })}
    </PageFrame>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 14 },
  switch: { flexDirection: 'row', borderWidth: 1, borderColor: UI.line, borderRadius: 12, overflow: 'hidden' },
  switchItem: { paddingHorizontal: 10, paddingVertical: 6, minWidth: 36, alignItems: 'center' },
  switchOn: { backgroundColor: COLORS.sky },
  switchText: { fontWeight: '700', color: UI.muted, fontSize: 13 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: UI.line,
    backgroundColor: UI.surface,
  },
  optionOn: { borderWidth: 2, borderColor: UI.primary, backgroundColor: UI.primarySoft },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: UI.lineEdge, alignItems: 'center', justifyContent: 'center' },
  radioOn: { borderColor: UI.primary, backgroundColor: UI.primary },
  badge: { width: 52, height: 52, borderRadius: 12, backgroundColor: UI.locked, alignItems: 'center', justifyContent: 'center' },
  badgeOn: { backgroundColor: UI.primary },
  badgeHsk: { fontSize: 10, fontWeight: '800', letterSpacing: 0.5, color: UI.muted },
  badgeNumber: { fontSize: 22, fontWeight: '800', color: UI.ink, lineHeight: 24 },
  reads: { flexDirection: 'row', alignItems: 'baseline', flexWrap: 'wrap', columnGap: 8, marginTop: 6 },
  readsLabel: { fontSize: 11, fontWeight: '700', color: UI.muted, textTransform: 'uppercase', letterSpacing: 0.4 },
  sample: { fontFamily: FONT.hanzi, fontSize: 15, color: UI.ink },
  optionTitle: { fontSize: 16, fontWeight: '700', color: UI.ink },
  optionHint: { fontSize: 13, color: UI.muted, marginTop: 2 },
  note: { textAlign: 'center', fontSize: 12, color: UI.muted, marginTop: 6 },
});
