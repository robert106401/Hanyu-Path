import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { UI, SPACE, RADIUS } from '../theme';
import { Text } from './Text';
import { useCardShape } from './ui';

/** Section is a titled card, as used to group the Me tab into tidy blocks. */
export function Section(props: { title?: string; count?: string; children: ReactNode }) {
  return (
    <View style={[styles.section, useCardShape()]}>
      {props.title !== undefined && (
        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>{props.title}</Text>
          {props.count && <Text style={styles.sectionCount}>{props.count}</Text>}
        </View>
      )}
      {props.children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: SPACE.md,
    padding: SPACE.lg,
    borderRadius: RADIUS.xxl,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: UI.line,
    backgroundColor: UI.surface,
  },
  sectionHead: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  sectionTitle: { fontSize: 17, fontWeight: '900' },
  sectionCount: { fontSize: 14, fontWeight: '800', color: UI.muted },
});
