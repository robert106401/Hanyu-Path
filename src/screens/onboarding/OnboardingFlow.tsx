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
 * LevelChoice is one answer to "how much Chinese do you know?": what the learner can do, a
 * sentence from that level of the course to check against, and how many of the five meter
 * bars it fills. A null level means brand new.
 */
type LevelChoice = { title: PlacementKey; hint: PlacementKey; level: HskLevel | null; sample: string | null; bars: number };

const CHOICES: readonly LevelChoice[] = [
  { title: 'brandNew', hint: 'brandNewHint', level: null, sample: null, bars: 0 },
  { title: 'someWords', hint: 'someWordsHint', level: 1, sample: '你叫什么名字？', bars: 1 },
  { title: 'dailyLife', hint: 'dailyLifeHint', level: 2, sample: '我一下课就回家。', bars: 2 },
  { title: 'studied3', hint: 'studied3Hint', level: 3, sample: '我决定明年去中国留学。', bars: 3 },
  { title: 'studied4', hint: 'studied4Hint', level: 4, sample: '我对北京的历史很感兴趣。', bars: 5 },
];

const METER_BARS = 5;

/** LevelMeter is a small signal-strength meter: the more bars filled, the more Chinese the answer stands for. */
function LevelMeter(props: { bars: number; on: boolean }) {
  return (
    <View style={[styles.meterTile, props.on && styles.meterTileOn]}>
      {Array.from({ length: METER_BARS }, (_, i) => (
        <View
          key={i}
          style={[styles.meterBar, { height: 6 + i * 4 }, i < props.bars && (props.on ? styles.meterBarOnSelected : styles.meterBarOn)]}
        />
      ))}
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
            onPress={() => (level === null ? props.onBrandNew() : props.onStartAt(level))}
          />
          {level !== null && <TextLink label={pt(locale, 'testInstead')} onPress={() => props.onTest(level)} />}
          <Text style={styles.note}>
            {level !== null && level > 1 ? pt(locale, 'startAtNote', { from: level > 2 ? `1–${level - 1}` : '1' }) : pt(locale, 'welcomeNote')}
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
            <LevelMeter bars={c.bars} on={on} />
            <View style={styles.flex}>
              <Text style={styles.optionTitle}>{pt(locale, c.title)}</Text>
              <Text style={styles.optionHint}>{pt(locale, c.hint)}</Text>
              {c.sample && <Text style={[styles.sample, on && { color: UI.primaryEdge }]}>{c.sample}</Text>}
            </View>
            <View style={[styles.radio, on && styles.radioOn]}>{on && <Tick color="#fff" size={12} />}</View>
          </Pressable>
        );
      })}
      <Text style={styles.tip}>{pt(locale, 'pickTip')}</Text>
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
  meterTile: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: UI.locked,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 3,
    paddingBottom: 12,
  },
  meterTileOn: { backgroundColor: UI.surface },
  meterBar: { width: 5, borderRadius: 2, backgroundColor: UI.lineEdge },
  meterBarOn: { backgroundColor: UI.ink },
  meterBarOnSelected: { backgroundColor: UI.primary },
  sample: { fontFamily: FONT.hanzi, fontSize: 15, color: UI.ink, marginTop: 6 },
  tip: { fontSize: 13, color: UI.muted, textAlign: 'center', marginTop: 4 },
  optionTitle: { fontSize: 16, fontWeight: '700', color: UI.ink },
  optionHint: { fontSize: 13, color: UI.muted, marginTop: 2 },
  note: { textAlign: 'center', fontSize: 12, color: UI.muted, marginTop: 6 },
});
