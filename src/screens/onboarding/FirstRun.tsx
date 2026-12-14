import { useState } from 'react';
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
type FirstRunStep = { kind: 'goal' } | { kind: 'tour'; goals: readonly LineId[]; line: LineId };

/**
 * FirstRun greets a new learner: what they want Chinese for, then the line map with where they
 * start and how to switch. The level question from the placement work slots in between them.
 */
export function FirstRun(props: {
  locale: Locale;
  completed: readonly string[];
  onLocale: (locale: Locale) => void;
  onGoals: (goals: readonly LineId[], line: LineId) => void;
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
        onPick={(goals) => {
          const line = startingLine(goals, props.completed);
          props.onGoals(goals, line);
          setStep({ kind: 'tour', goals, line });
        }}
      />
    );

  return (
    <LinesTourStep
      locale={props.locale}
      line={step.line}
      goals={step.goals}
      passed={props.completed}
      top={top}
      onDone={props.onDone}
    />
  );
}

const styles = StyleSheet.create({
  switch: { flexDirection: 'row', borderWidth: 1.5, borderColor: UI.line, borderRadius: 12, overflow: 'hidden' },
  switchItem: { paddingHorizontal: 9, paddingVertical: 5, minWidth: 34, alignItems: 'center' },
  switchOn: { backgroundColor: COLORS.sky },
  switchText: { fontWeight: '800', color: UI.muted, fontSize: 13 },
});
