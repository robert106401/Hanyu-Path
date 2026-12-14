import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../../components/Text';
import type { LineId } from '../../content/lines';
import { Locale } from '../../content/types';
import { LOCALE_LABELS } from '../../i18n';
import { COLORS, UI } from '../../theme';
import { startingLine } from '../lines/LineHome';
import { GoalStep } from './GoalStep';
import { LinesTourStep } from './LinesTourStep';

/** FirstRunStep is where a new learner is in the first-run flow; the tour knows the goals picked. */
type FirstRunStep =
  | { kind: 'goal' }
  | { kind: 'level'; goals: readonly LineId[] }
  | { kind: 'tour'; goals: readonly LineId[] };

/**
 * FirstRun greets a new learner: what they want Chinese for, then the line map with where they
 * start and how to switch. The level question from the placement work slots in between them.
 */
export function FirstRun(props: {
  locale: Locale;
  /** passed holds the lessons behind the learner, including any a placement test skipped. */
  passed: readonly string[];
  onLocale: (locale: Locale) => void;
  onGoals: (goals: readonly LineId[], line: LineId) => void;
  /** level renders the placement step between goals and the tour; it calls next when the learner is placed. */
  level?: (next: () => void) => ReactNode;
  onDone: () => void;
}) {
  const [step, setStep] = useState<FirstRunStep>({ kind: 'goal' });
  const top = (
    <View style={styles.switch}>
      {Object.values(Locale).map((l) => (
        <Pressable
          key={l}
          accessibilityRole="button"
          onPress={() => props.onLocale(l)}
          style={[styles.switchItem, l === props.locale && styles.switchOn]}
        >
          <Text style={[styles.switchText, l === props.locale && { color: '#fff' }]}>{LOCALE_LABELS[l]}</Text>
        </Pressable>
      ))}
    </View>
  );

  if (step.kind === 'goal')
    return (
      <GoalStep
        locale={props.locale}
        top={top}
        onPick={(goals) => setStep(props.level ? { kind: 'level', goals } : { kind: 'tour', goals })}
      />
    );

  // The starting line depends on the placement result, so it is settled when the learner reaches the tour.
  const toTour = (goals: readonly LineId[]) => setStep({ kind: 'tour', goals });
  if (step.kind === 'level' && props.level) return props.level(() => toTour(step.goals));

  const line = startingLine(step.kind === 'tour' ? step.goals : [], props.passed);
  return (
    <LinesTourStep
      locale={props.locale}
      line={line}
      goals={step.kind === 'tour' ? step.goals : []}
      passed={props.passed}
      top={top}
      onDone={() => {
        if (step.kind === 'tour') props.onGoals(step.goals, line);
        props.onDone();
      }}
    />
  );
}

const styles = StyleSheet.create({
  switch: { flexDirection: 'row', borderWidth: 1.5, borderColor: UI.line, borderRadius: 12, overflow: 'hidden' },
  switchItem: { paddingHorizontal: 9, paddingVertical: 5, minWidth: 34, alignItems: 'center' },
  switchOn: { backgroundColor: COLORS.sky },
  switchText: { fontWeight: '800', color: UI.muted, fontSize: 13 },
});
