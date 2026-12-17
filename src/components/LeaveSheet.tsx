import { StyleSheet, View } from 'react-native';
import type { Locale } from '../content/types';
import { UI, SPACE } from '../theme';
import { Sheet, SheetKind } from './Sheet';
import { Text } from './Text';
import { Button, ButtonTone } from './ui';

const LEAVE_COPY = {
  stay: { en: 'Keep going', id: 'Lanjutkan' },
} as const;

/**
 * LeaveSheet asks before the learner walks away from a task in progress, such as a lesson or a
 * mock exam, whose answers would be lost (design rule G11). Keep going is the main button, so a
 * stray tap on ✕ costs nothing; closing the sheet any other way also keeps the learner in the task.
 */
export function LeaveSheet(props: {
  locale: Locale;
  title: string;
  /** body says what leaving loses, in numbers where there are some. */
  body: string;
  leaveLabel: string;
  onStay: () => void;
  onLeave: () => void;
}) {
  return (
    <Sheet
      locale={props.locale}
      title={props.title}
      kind={SheetKind.Choice}
      onClose={props.onStay}
      footer={
        <View style={styles.buttons}>
          <Button label={LEAVE_COPY.stay[props.locale]} onPress={props.onStay} />
          <Button label={props.leaveLabel} tone={ButtonTone.Quiet} onPress={props.onLeave} />
        </View>
      }
    >
      <Text style={styles.body}>{props.body}</Text>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  body: { fontSize: 15, lineHeight: 22, color: UI.muted, paddingBottom: SPACE.md },
  buttons: { gap: SPACE.sm },
});
