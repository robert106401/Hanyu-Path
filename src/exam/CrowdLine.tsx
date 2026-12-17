import { StyleSheet } from 'react-native';
import { Text } from '../components/Text';
import { Locale } from '../content/types';
import { UI } from '../theme';
import { MIN_SHOWN, useExamStats } from './stats';
import { et } from './strings';

/**
 * CrowdLine tells how many times a paper has been handed in (every hand-in counts, so it is times, not people), once often enough for the number
 * to mean something. It never shows their average: before a try that only adds pressure
 * (Hui, 12-17); the average appears beside the learner's own score after they hand in.
 * Every mock paper card uses it (design-system.md).
 */
export function CrowdLine(props: { paperId: string; locale: Locale }) {
  const crowd = useExamStats()[props.paperId];
  if (!crowd || crowd.n < MIN_SHOWN) return null;
  const n = crowd.n.toLocaleString(props.locale === Locale.Id ? 'id-ID' : 'en-US');
  return <Text style={styles.crowd}>{et(props.locale, 'tookThis', { n })}</Text>;
}

/** useCrowdAverage is a paper's average total across learners, or undefined until enough have handed it in. */
export function useCrowdAverage(paperId: string): number | undefined {
  const crowd = useExamStats()[paperId];
  return crowd && crowd.n >= MIN_SHOWN ? crowd.avg : undefined;
}

const styles = StyleSheet.create({
  crowd: { fontSize: 12.5, color: UI.muted, fontWeight: '500' },
});
