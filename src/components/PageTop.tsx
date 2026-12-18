import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { NavButton, NavKind } from './NavButton';
import { Text } from './Text';
import type { Locale } from '../content/types';
import { SPACE, UI } from '../theme';

/**
 * PageTop is the top row of a page opened from somewhere else, such as Me and each Me sub-page:
 * the back arrow and the page's title on one row, with an optional action on the right. Keeping
 * the way back and the name of the page together means a learner always knows where they are and
 * how to leave (docs/design-system.md, page headers).
 */
export function PageTop(props: { locale: Locale; title: string; onBack: () => void; right?: ReactNode }) {
  return (
    <View style={styles.row}>
      <NavButton kind={NavKind.Back} locale={props.locale} onPress={props.onBack} />
      <Text style={styles.title} numberOfLines={1} accessibilityRole="header">
        {props.title}
      </Text>
      {props.right}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: SPACE.xs, paddingLeft: SPACE.sm, paddingRight: SPACE.xl, paddingTop: SPACE.sm, minHeight: 56 },
  title: { flex: 1, fontSize: 22, lineHeight: 28, fontWeight: '700', color: UI.ink },
});
